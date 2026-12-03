/* Progressive enhancement. Without JS: cluster chips are links to /cam-nang/<cum>/, search goes to /tim-kiem/. */
(function () {
  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
  }

  /* Blog home: chips become aria-pressed buttons that filter the grid in place. */
  var links = document.querySelectorAll("a[data-filter-chip]");
  var cards = document.querySelectorAll("[data-card]");
  if (links.length && cards.length) {
    var current = "all";
    var status = document.getElementById("filter-status");
    var empty = document.getElementById("filter-empty");
    var input = document.querySelector("[data-card-search]");
    var chips = [];
    var apply = function () {
      var q = input ? norm(input.value.trim()) : "";
      var n = 0;
      cards.forEach(function (c) {
        var ok = (current === "all" || c.getAttribute("data-cluster") === current) && (!q || norm(c.textContent).indexOf(q) !== -1);
        c.hidden = !ok;
        if (ok) n++;
      });
      if (empty) empty.hidden = n !== 0;
      if (status) status.textContent = n ? "Đang hiển thị " + n + " bài." : "Không có bài phù hợp.";
    };
    links.forEach(function (a) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = a.className;
      b.textContent = a.textContent;
      b.setAttribute("data-filter-chip", a.getAttribute("data-filter-chip"));
      b.setAttribute("aria-pressed", a.hasAttribute("aria-current"));
      a.parentNode.replaceChild(b, a);
      chips.push(b);
      b.onclick = function () {
        current = b.getAttribute("data-filter-chip");
        chips.forEach(function (c) { c.setAttribute("aria-pressed", c === b); });
        apply();
      };
    });
    if (input) {
      input.oninput = apply;
      input.form.onsubmit = function (e) { e.preventDefault(); apply(); };
    }
  }

  /* Law library filters. */
  var docs = document.querySelectorAll("[data-doc]");
  if (docs.length) {
    var t = document.getElementById("f-type");
    var s = document.getElementById("f-status");
    var q = document.getElementById("f-q");
    var out = document.getElementById("doc-status");
    var none = document.getElementById("doc-empty");
    var run = function () {
      var k = norm(q.value.trim());
      var n = 0;
      docs.forEach(function (d) {
        var ok = (!t.value || d.getAttribute("data-type") === t.value) && (!s.value || d.getAttribute("data-status") === s.value) && (!k || norm(d.textContent).indexOf(k) !== -1);
        d.hidden = !ok;
        if (ok) n++;
      });
      none.hidden = n !== 0;
      out.textContent = n + " văn bản";
    };
    t.onchange = s.onchange = run;
    q.oninput = run;
    q.form.onsubmit = function (e) { e.preventDefault(); run(); };
  }
})();
