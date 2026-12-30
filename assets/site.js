// Designerkid student site. Plain JavaScript, no build step.
(function () {
  const ICON = {
    out: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13.5h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  let toastTimer;
  function toast(msg) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  /* ---------- Home: sessions ---------- */
  const weeksEl = document.getElementById("weeks");
  if (weeksEl && window.DK) {

    weeksEl.innerHTML = DK.weeks.map((w, i) => `
      <section class="week" id="week-${i + 1}">
        <h3>Week ${i + 1} · ${esc(w.title)} <small>${esc(w.goal)}</small></h3>
        <ol class="rows">
          ${w.sessions.map((s) => `
            <li class="row" data-n="${s.n}" data-text="${esc((s.title + " " + s.desc + " " + (s.kind || "") + " session " + s.n + " week " + (i + 1)).toLowerCase())}">
              <span class="num">${String(s.n).padStart(2, "0")}</span>
              <span class="what"><b>${esc(s.title)}</b>${s.kind ? `<span class="kind">${esc(s.kind)}</span>` : ""}<span class="desc">${esc(s.desc)}</span></span>
              <span class="links">
                ${s.practice ? `<a class="btn" href="${esc(s.practice.url)}" target="_blank" rel="noopener">${esc(s.practice.label)} ${ICON.out}</a>` : ""}
                <a class="btn primary" href="${esc(s.slides)}" target="_blank" rel="noopener">Slides<span class="visually-hidden"> for session ${s.n}</span> ${ICON.out}</a>
              </span>
            </li>`).join("")}
        </ol>
      </section>`).join("");

    const q = document.getElementById("q");
    const empty = document.getElementById("empty");
    function filter() {
      const term = q.value.trim().toLowerCase();
      let shown = 0;
      weeksEl.querySelectorAll(".week").forEach((week) => {
        let any = false;
        week.querySelectorAll(".row").forEach((row) => {
          const hit = !term || row.dataset.text.includes(term);
          row.hidden = !hit;
          if (hit) { any = true; shown++; }
        });
        week.hidden = !any;
      });
      empty.classList.toggle("show", shown === 0);
      if (shown === 0) document.getElementById("empty-term").textContent = q.value.trim();
    }
    q.addEventListener("input", filter);
    document.getElementById("clear-q").addEventListener("click", () => { q.value = ""; filter(); q.focus(); });
  }

  /* ---------- Home: downloads ---------- */
  const filesEl = document.getElementById("files");
  if (filesEl && window.DK) {
    const act = (item) => item.file
      ? `<a class="btn primary" href="${esc(item.file)}" download>Download ${ICON.down}</a>`
      : `<a class="btn primary" href="${esc(item.url)}" target="_blank" rel="noopener">Open ${ICON.out}</a>`;
    filesEl.innerHTML = DK.downloads.map((g) => `
      <h3 class="group-title">${esc(g.group)}</h3>
      <ul class="files">
        ${g.items.map((it) => `
          <li>
            <div><b>${esc(it.title)}</b><span class="desc">${esc(it.desc)}</span><span class="meta">${esc(it.meta)}</span></div>
            <div class="acts">${it.alt ? `<a class="btn" href="${esc(it.alt.file)}" download>${esc(it.alt.label)} ${ICON.down}</a>` : ""}${act(it)}</div>
          </li>`).join("")}
      </ul>`).join("");
  }

  /* ---------- Guides: table of contents ---------- */
  const tocList = document.querySelector(".toc ol");
  const prose = document.querySelector(".prose");
  if (tocList && prose) {
    const heads = [...prose.querySelectorAll("h2")];
    heads.forEach((h) => {
      if (!h.id) h.id = h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const li = document.createElement("li");
      li.innerHTML = `<a href="#${h.id}">${esc(h.textContent)}</a>`;
      tocList.appendChild(li);
    });
    const links = [...tocList.querySelectorAll("a")];
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.hash === "#" + en.target.id));
        });
      }, { rootMargin: "-60px 0px -70% 0px" });
      heads.forEach((h) => io.observe(h));
    }
  }

  /* ---------- Guides: copy a template, save as PDF ---------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.parentElement.querySelector("pre").textContent;
      try {
        await navigator.clipboard.writeText(text);
        toast("Copied");
      } catch (e) {
        const range = document.createRange();
        range.selectNodeContents(btn.parentElement.querySelector("pre"));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
        toast("Selected. Press Ctrl or Cmd + C to copy");
      }
    });
  });
  document.querySelectorAll("[data-print]").forEach((btn) => btn.addEventListener("click", () => window.print()));
})();
