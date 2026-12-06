(() => {
    "use strict";

    const occasions = {
        encontro: {label: "Encontro em casa", first: 400, extra: 150},
        refeicao: {label: "Almoço ou jantar", first: 450, extra: 175},
        arlivre: {label: "Evento ao ar livre", first: 550, extra: 200}
    };
    const profiles = {
        equilibrado: {label: "Água, cajuína e suco", parts: [["agua", 50], ["cajuina", 25], ["suco", 25]]},
        regional: {label: "Sabores regionais", parts: [["agua", 40], ["cajuina", 35], ["coco", 25]]},
        semrefri: {label: "Água e suco", parts: [["agua", 60], ["suco", 40]]}
    };
    const names = {agua: "Água", cajuina: "Cajuína", suco: "Suco", coco: "Água de coco"};
    const funds = new Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"});
    const decimal = new Intl.NumberFormat("pt-BR", {maximumFractionDigits: 2});
    const liters = ml => `${decimal.format(ml / 1000)} L`;
    const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/gu, "").trim().toLowerCase();

    function volume(unit) {
        const match = /(?:^|\s)(\d+(?:[.,]\d+)?)\s*(ml|l)(?:\s|$)/iu.exec(String(unit || ""));
        if (!match) return 0;
        const ml = Math.round(Number(match[1].replace(",", ".")) * (match[2].toLowerCase() === "l" ? 1000 : 1));
        return ml >= 50 && ml <= 20000 ? ml : 0;
    }

    function groupOf(product) {
        const name = normalize(product.name);
        const category = normalize(product.cat);
        if (category === "agua e gelo" && /^agua\b/u.test(name)) return "agua";
        if (category === "bebidas regionais" && /^cajuina\b/u.test(name)) return "cajuina";
        if (category === "bebidas regionais" && /^agua de coco\b/u.test(name)) return "coco";
        if (category === "sucos" && /^suco\b/u.test(name)) return "suco";
        return "";
    }

    function plan(products, basket, setup) {
        const {guests, hours, occasion, profile} = setup;
        if (!Number.isInteger(guests) || guests < 1 || guests > 120 ||
            !Number.isInteger(hours) || hours < 1 || hours > 8 ||
            !Object.hasOwn(occasions, occasion) || !Object.hasOwn(profiles, profile)) return null;

        const limits = occasions[occasion];
        const baseMl = guests * (limits.first + (hours - 1) * limits.extra);
        const targetMl = Math.floor((baseMl * 110 + 99) / 100);
        const productsReady = products.flatMap(p => {
            const ml = volume(p.unit), category = groupOf(p), cents = Math.round(p.price * 100);
            if (!Number.isSafeInteger(p.id) || p.id <= 0 || !category || !ml || !Number.isSafeInteger(cents) || cents < 1) return [];
            const stock = Number.isInteger(p.stock) ? Math.max(0, p.stock) : 99;
            const inCart = Math.max(0, Number(basket?.[p.id]) || 0);
            const available = Math.max(0, Math.min(99, stock) - inCart);
            return available ? [{...p, category, ml, cents, available}] : [];
        });
        const insufficient = [], lines = [];
        for (const [key, portion] of profiles[profile].parts) {
            const wantedMl = Math.ceil(targetMl * portion / 100);
            let left = wantedMl;
            let choices = productsReady.filter(p => p.category === key);
            // Prefer low cost per litre, then smaller packages to reduce excess when tied.
            choices.sort((a,b) => (a.cents*b.ml - b.cents*a.ml) || a.ml-b.ml || a.id-b.id);
            for (const p of choices) {
                if (left <= 0) break;
                const qty = Math.min(p.available, Math.ceil(left / p.ml));
                lines.push({...p, qty});
                left -= p.ml * qty;
            }
            if (left > 0) insufficient.push({key, ml: left});
        }
        return {
            baseMl, targetMl, lines, shortages: insufficient, limits,
            shortageMl: insufficient.reduce((sum, x) => sum + x.ml, 0),
            providedMl: lines.reduce((sum, p) => sum + p.ml * p.qty, 0),
            totalCents: lines.reduce((sum, p) => sum + p.cents * p.qty, 0),
        };
    }

    function make(tag, className = "", text = "") {
        const e = document.createElement(tag);
        if (className) e.className = className;
        if (text) e.textContent = text;
        return e;
    }

    function mount(host) {
        if (!host || host.querySelector("#dp-plan-title")) return;
        const card = make("div", "dp-plan-card");
        const editor = make("div", "dp-plan-editor");
        const output = make("div", "dp-plan-result");
        const eyebrow = make("p", "dp-plan-kicker", "Organize seu encontro");
        const title = make("h2", "", "Calcule bebidas para sua ocasião");
        title.id = "dp-plan-title";
        host.setAttribute("aria-labelledby", title.id);
        const lead = make("p", "dp-plan-lead", "Informe quantas pessoas vão participar. A gente transforma litros em embalagens do catálogo para você revisar.");
        const form = make("form", "dp-plan-form");
        const fields = make("div", "dp-plan-fields");

        function field(name, label, input) {
            const wrapper = make("label", "dp-plan-field");
            wrapper.append(make("span", "", label), input);
            input.id = `dp-plan-${name}`;
            input.name = name;
            fields.append(wrapper);
            return input;
        }
        function numeric(name,label,min,max,val) {
            const input = make("input");
            Object.assign(input, {type: "number", min, max, step: 1, value: val, required: true, inputMode: "numeric"});
            return field(name,label,input);
        }
        function options(name,label,values) {
            const select = make("select");
            for (const [key,{label: text}] of Object.entries(values)) select.add(new Option(text,key));
            return field(name,label,select);
        }
        const guests = numeric("guests", "Pessoas", 1, 120, 10);
        const hours = numeric("hours", "Duração (horas)", 1, 8, 3);
        const occasion = options("occasion", "Ocasião", occasions);
        const profile = options("profile", "Mistura sem álcool", profiles);
        const calculate = make("button", "dp-plan-calc", "Calcular bebidas");
        calculate.type = "submit";
        form.append(fields,calculate);
        editor.append(eyebrow,title,lead,form);
        card.append(editor,output);
        host.append(card);

        const head = make("div", "dp-plan-output-head");
        const status = make("p","dp-plan-status");
        status.id = "dp-plan-status";
        status.setAttribute("role","status");
        const reading = make("div", "dp-plan-target");
        reading.id = "dp-plan-target";
        const lineItems = make("ul", "dp-plan-items");
        lineItems.id = "dp-plan-items";
        const totals = make("p", "dp-plan-total");
        const note = make("p","dp-plan-note");
        const add = make("button", "dp-plan-add", "Adicionar sugestão à sacola");
        add.id = "dp-plan-add";
        add.type = "button";
        head.append(make("p","dp-plan-kicker","Seu kit sugerido"),reading);
        output.append(head,lineItems,totals,add,note,status);

        const getCatalog = () => typeof catalog !== "undefined" && Array.isArray(catalog) ? catalog : [];
        const getCart = () => typeof cart !== "undefined" && cart && typeof cart === "object" ? cart : {};
        const input = () => ({guests:guests.valueAsNumber, hours:hours.valueAsNumber, occasion:occasion.value, profile:profile.value});
        let selected = null;
        let busy = false;

        function render(data, message = "") {
            selected = data;
            lineItems.replaceChildren();
            add.disabled = busy || !data || !data.lines.length || data.shortageMl > 0;
            if (!data) {
                reading.textContent = "Revise os dados do encontro";
                totals.textContent = "";
                note.textContent = "Use entre 1 e 120 pessoas e entre 1 e 8 horas, sempre em números inteiros.";
                status.textContent = message;
                return;
            }
            reading.replaceChildren(make("strong","",liters(data.targetMl)),make("span",""," de referência"));
            for (const item of data.lines) {
                const li = make("li");
                const description = make("span");
                description.append(make("strong","",item.name),make("small","",`${item.qty} × ${item.unit}`));
                li.append(description,make("span","",funds.format(item.cents * item.qty / 100)));
                lineItems.append(li);
            }
            totals.replaceChildren(make("span","",`${liters(data.providedMl)} em embalagens`),
                make("strong","",funds.format(data.totalCents / 100)));
            const assumption = `${data.limits.first} ml por pessoa na primeira hora, mais ${data.limits.extra} ml por hora adicional e 10% de reserva. A estimativa não inclui frete.`;
            note.textContent = assumption;
            status.textContent = message || (data.shortageMl
                ? `Não dá para montar o kit completo com o estoque restante: faltam ${data.shortages.map(p => `${liters(p.ml)} de ${names[p.key]}`).join(", ")}. Tente outra mistura ou ajuste as quantidades.`
                : "");
        }

        function calculateCurrent() {
            const result = plan(getCatalog(),getCart(),input());
            render(result);
            return result;
        }

        function sameKit(a,b) {
            return a && b && !b.shortageMl && a.targetMl === b.targetMl &&
                a.lines.length === b.lines.length &&
                a.lines.every((l,i) => l.id===b.lines[i].id && l.qty===b.lines[i].qty && l.cents===b.lines[i].cents);
        }

        form.addEventListener("submit",event => {
            event.preventDefault();
            calculateCurrent();
        });
        form.addEventListener("input",calculateCurrent);
        // Never pre-open checkout or create an order. Only one explicit click alters the cart.
        add.addEventListener("click",async () => {
            if (busy || add.disabled || !selected || typeof change !== "function") return;
            busy = true;
            add.disabled = true;
            try {
                if (typeof server !== "undefined" && server && typeof refreshProducts === "function") await refreshProducts();
            } catch {
                busy = false;
                render(selected,"Não foi possível conferir o catálogo atualizado. Tente novamente.");
                return;
            }
            const fresh = plan(getCatalog(),getCart(),input());
            if (!sameKit(selected,fresh)) {
                busy = false;
                render(fresh,fresh?.shortageMl ? "" : "A sugestão mudou com os dados atuais. Confira os itens e preços antes de adicionar.");
                return;
            }
            let added = 0;
            for (const item of fresh.lines) {
                if (change(item.id,item.qty) !== false) added += item.qty;
            }
            busy = false;
            render(fresh, added === fresh.lines.reduce((sum,p) => sum + p.qty,0)
                ? `${added} embalagens adicionadas à sacola. Nenhum pedido foi enviado.`
                : `${added} embalagens adicionadas. Confira a sacola: alguns itens não puderam ser incluídos.`);
            add.disabled = true;
        });

        calculateCurrent();
        return {refresh: calculateCurrent};
    }

    if (typeof module !== "undefined" && module.exports) module.exports = {volume,plan};
    if (typeof document !== "undefined") {
        const start = () => mount(document.querySelector("#ferramentas-piaui"));
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",start,{once:true});
        else start();
    }
})();
