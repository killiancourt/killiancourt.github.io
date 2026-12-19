(() => {
  const page = document.getElementById("ew-resources");
  if (!page) return;
  const search = page.querySelector('input[type="search"]');
  const buttons = [...page.querySelectorAll("[data-filter]")];
  const empty = page.querySelector(".ew-empty");
  const status = page.querySelector(".ew-status");
  const normalize = (text) => text.toLowerCase().replace(/[-–—]/g, "").replace(/\s+/g, " ").trim();
  const groups = [...page.querySelectorAll(".ew-group")].map((section) => {
    const label = section.querySelector("h2").textContent;
    const entries = [...section.querySelectorAll(".ew-tile")].map((tile) => {
      const fields = [...tile.querySelectorAll("h3, .ew-domain, .ew-summary, .ew-note, .ew-details li, .ew-details > span")];
      const text = fields.map((el) => el.textContent).join(" ");
      return { tile, index: normalize([label, text, tile.dataset.keywords].join(" ")) };
    });
    return { section, entries };
  });
  let selected = "all";
  function update() {
    const words = normalize(search.value).split(" ");
    let total = 0;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
    }
    for (const { section, entries } of groups) {
      const included = selected === "all" || selected === section.dataset.group;
      let count = 0;
      for (const { tile, index } of entries) {
        tile.hidden = !(included && words.every((word) => index.includes(word)));
        if (!tile.hidden) count++;
      }
      section.hidden = count === 0;
      total += count;
    }
    empty.hidden = total > 0;
    status.textContent = total + (total === 1 ? " resource" : " resources");
  }
  search.addEventListener("input", update);
  buttons.forEach((button) => button.addEventListener("click", () => {
    selected = button.dataset.filter;
    update();
  }));
  empty.querySelector("button").addEventListener("click", () => {
    selected = "all";
    search.value = "";
    update();
    search.focus();
  });
  page.querySelector(".ew-controls").hidden = false;
  update();
})();
