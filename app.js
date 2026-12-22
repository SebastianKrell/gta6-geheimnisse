(() => {
    const data    = window.GTA_DATA;
    const STORE   = "gta6-progress";
    const done    = new Set(JSON.parse(localStorage.getItem(STORE) || "[]"));

    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[c]);
    const unsureBadge = (flag) => flag ? " <span class=\"badge unsure\">unsicher</span>" : "";
    const sourceLinks = (list) => list.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join("");
    const checkbox    = (id) => `<input type="checkbox" data-id="${esc(id)}"${done.has(id) ? " checked" : ""}>`;

    /*  Geheimnisse, gruppiert nach Kategorie  */
    const ORDER      = [ "Mysterien", "Fremde & Freaks", "Aktivitäten", "Radio & Musik", "Easter Eggs" ];
    const categories = [ ...new Set(data.secrets.map((s) => s.category)) ]
        .sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99));
    const renderCard = (s) => `
        <details class="card${done.has(s.id) ? " done" : ""}" data-id="${esc(s.id)}">
            <summary>
                ${checkbox(s.id)}
                <div>
                    <h2>${esc(s.title)}</h2>
                    <div class="meta">${esc(s.region)}</div>
                    <p class="summary">${esc(s.summary)}</p>
                </div>
            </summary>
            <div class="card-body">
                <h3>Schritte</h3>
                <ol class="steps">${s.steps.map((st) => `
                    <li>${esc(st.text)}${st.code ? `<code class="code" title="Klicken zum Kopieren">${esc(st.code)}</code>` : ""}${unsureBadge(st.unsure)}</li>`).join("")}
                </ol>
                ${s.rewards?.length ? `<h3>Belohnungen</h3><ul>${s.rewards.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
                ${s.lore ? `<h3>Hintergrund</h3><p class="lore">${esc(s.lore)}</p>` : ""}
                ${s.notes?.length ? `<h3>Hinweise</h3><ul>${s.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
                <h3>Quellen</h3><div class="sources">${sourceLinks(s.sources)}</div>
            </div>
        </details>`;
    document.getElementById("secrets").innerHTML = categories.map((c) => `
        <div class="category">
            <h2 class="group">${esc(c)}</h2>
            ${data.categoryInfo?.[c] ? `<ul class="info">${data.categoryInfo[c].map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
            ${data.secrets.filter((s) => s.category === c).map(renderCard).join("")}
        </div>`).join("");

    /*  100%-Checkliste  */
    document.getElementById("checklist").innerHTML = `
        <div class="progress"><span id="pct">0</span> % erledigt (Gewichtung laut GTABase)<div class="bar"><div id="bar"></div></div></div>
        ${data.checklist.map((g) => `
            <h2 class="group">${esc(g.group)}</h2>
            <table>
                <tr><th></th><th>Aufgabe</th><th>Benötigt</th><th>Anteil</th></tr>
                ${g.items.map((i) => `
                <tr data-id="${esc(i.id)}"${done.has(i.id) ? " class=\"done\"" : ""}>
                    <td>${checkbox(i.id)}</td>
                    <td class="name">${esc(i.name)}${i.note ? `<span class="note">${esc(i.note)}</span>` : ""}</td>
                    <td class="num">${esc(i.need)}</td>
                    <td class="num">${i.weight} %</td>
                </tr>`).join("")}
            </table>`).join("")}
        <div class="sources">Quellen: ${sourceLinks(data.checklistSources)}</div>`;

    /*  Sammelobjekte  */
    document.getElementById("collectibles").innerHTML = `
        <table>
            <tr><th></th><th>Sammelobjekt</th><th>Gesamt</th><th>Für 100%</th></tr>
            ${data.collectibles.map((c) => `
            <tr data-id="${esc(c.id)}"${done.has(c.id) ? " class=\"done\"" : ""}>
                <td>${checkbox(c.id)}</td>
                <td class="name">${esc(c.name)}${unsureBadge(c.unsure)}${c.note ? `<span class="note">${esc(c.note)}</span>` : ""}${c.reward ? `<span class="note">Belohnung: ${esc(c.reward)}</span>` : ""}</td>
                <td class="num">${esc(c.total)}</td>
                <td class="num">${esc(c.need)}</td>
            </tr>`).join("")}
        </table>
        <div class="sources">Quellen: ${sourceLinks(data.checklistSources)}</div>`;

    document.getElementById("updated").textContent = `Stand: ${data.updated}`;

    /*  Fortschritt (gewichtete Checkliste)  */
    const updateProgress = () => {
        const pct = data.checklist.flatMap((g) => g.items).reduce((sum, i) => sum + (done.has(i.id) ? i.weight : 0), 0);
        document.getElementById("pct").textContent = pct;
        document.getElementById("bar").style.width = `${pct}%`;
    };
    updateProgress();

    document.addEventListener("change", (ev) => {
        const id = ev.target.dataset?.id;
        if (!id)
            return;
        if (ev.target.checked)
            done.add(id);
        else
            done.delete(id);
        localStorage.setItem(STORE, JSON.stringify([ ...done ]));
        ev.target.closest("[data-id].card, tr[data-id]")?.classList.toggle("done", ev.target.checked);
        updateProgress();
    });

    /*  Codes per Klick kopieren  */
    document.addEventListener("click", (ev) => {
        if (!ev.target.matches("code.code"))
            return;
        navigator.clipboard?.writeText(ev.target.textContent);
        ev.target.classList.add("copied");
        setTimeout(() => ev.target.classList.remove("copied"), 1200);
    });

    document.getElementById("reset").addEventListener("click", () => {
        if (!confirm("Gesamten Fortschritt löschen?"))
            return;
        localStorage.removeItem(STORE);
        location.reload();
    });

    /*  Tabs  */
    const tabs = document.querySelectorAll("nav button");
    const showTab = (name) => {
        tabs.forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
        document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.id === name));
    };
    tabs.forEach((b) => b.addEventListener("click", () => {
        showTab(b.dataset.tab);
        history.replaceState(null, "", `#${b.dataset.tab}`);
    }));
    if (location.hash && document.getElementById(location.hash.slice(1))?.classList.contains("tab"))
        showTab(location.hash.slice(1));

    /*  Suche über alle Tabs  */
    document.getElementById("search").addEventListener("input", (ev) => {
        const q = ev.target.value.trim().toLowerCase();
        document.querySelectorAll("details.card, tr[data-id]").forEach((el) => {
            el.classList.toggle("hidden", q !== "" && !el.textContent.toLowerCase().includes(q));
        });
        document.querySelectorAll(".category").forEach((el) => {
            el.classList.toggle("hidden", el.querySelector("details.card:not(.hidden)") === null);
        });
    });
})();
