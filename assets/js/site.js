// OneSTOP Living Lab template: tabs on the About page.
// Without JavaScript every panel stays visible, one after another.
(function () {
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var list = root.querySelector("[role=tablist]");
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[role=tab]"));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("aria-controls")); });
    if (!list || !tabs.length) return;

    root.classList.add("tabs-ready");
    list.hidden = false;

    function select(i, focus, updateHash) {
      tabs.forEach(function (tab, j) {
        var on = i === j;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
      if (updateHash && history.replaceState) history.replaceState(null, "", "#" + panels[i].id);
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false, true); });
      tab.addEventListener("keydown", function (e) {
        var n = tabs.length, k = e.key, next = null;
        if (k === "ArrowRight") next = (i + 1) % n;
        else if (k === "ArrowLeft") next = (i - 1 + n) % n;
        else if (k === "Home") next = 0;
        else if (k === "End") next = n - 1;
        if (next !== null) { e.preventDefault(); select(next, true, true); }
      });
    });

    function fromHash(scroll) {
      var id = location.hash.slice(1);
      var i = panels.findIndex(function (p) { return p.id === id; });
      select(i < 0 ? 0 : i, false, false);
      // A link to a tab (e.g. about/#technologies) shows the tab row, not the bare panel.
      if (i >= 0 && scroll) list.scrollIntoView({ block: "start" });
    }
    window.addEventListener("hashchange", function () { fromHash(true); });
    fromHash(true);
  });
})();
