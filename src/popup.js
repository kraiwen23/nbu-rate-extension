var api = typeof browser !== "undefined" ? browser : chrome;
var SHOW = ["USD", "EUR", "PLN", "GBP", "CHF", "CZK"];
var state = { data: null, badge: "USD", toUah: true };
var $ = function (id) { return document.getElementById(id); };
function fmt(v, d) { return v.toLocaleString("uk-UA", { minimumFractionDigits: d, maximumFractionDigits: d }); }

function render() {
  var d = state.data; if (!d) return;
  $("date").textContent = "на " + d.date + (d.prevDate ? " · зміна до " + d.prevDate : "");
  var tbl = $("tbl"); while (tbl.firstChild) tbl.removeChild(tbl.firstChild);
  function td(text, cls) { var c = document.createElement("td"); c.textContent = text; if (cls) c.className = cls; return c; }
  SHOW.forEach(function (cc) {
    var r = d.rates[cc]; if (!r) return;
    var p = d.prev[cc], ch = p ? r.rate - p.rate : 0;
    var cls = ch > 0 ? "up" : ch < 0 ? "dn" : "";
    var chs = p ? (ch > 0 ? "▲ " : ch < 0 ? "▼ " : "") + fmt(Math.abs(ch), 4) : "";
    var tr = document.createElement("tr"); if (cc === state.badge) tr.className = "sel";
    var name = document.createElement("td"), b = document.createElement("b"), m = document.createElement("span");
    b.textContent = cc; m.className = "muted"; m.textContent = " " + r.txt; name.appendChild(b); name.appendChild(m);
    tr.appendChild(name); tr.appendChild(td(fmt(r.rate, 4), "r")); tr.appendChild(td(chs, "r " + cls));
    tr.onclick = function () {
      state.badge = cc;
      api.storage.local.set({ badge: cc }).then(function () { api.runtime.sendMessage({ refresh: true }); });
      render();
    };
    tbl.appendChild(tr);
  });
  if (!$("cc").options.length) {
    Object.keys(d.rates).sort(function (a, b) { return (SHOW.indexOf(a) + 1 || 99) - (SHOW.indexOf(b) + 1 || 99) || a.localeCompare(b); })
      .forEach(function (cc) { var o = document.createElement("option"); o.value = o.textContent = cc; $("cc").appendChild(o); });
  }
  conv();
}
function conv() {
  var d = state.data; if (!d) return;
  var a = parseFloat($("amt").value) || 0, r = d.rates[$("cc").value];
  if (!r) { $("res").textContent = ""; return; }
  $("res").textContent = state.toUah ? fmt(a, 2) + " " + $("cc").value + " = " + fmt(a * r.rate, 2) + " грн"
                                      : fmt(a, 2) + " грн = " + fmt(a / r.rate, 2) + " " + $("cc").value;
}
$("amt").oninput = conv; $("cc").onchange = conv;
$("sw").onclick = function () { state.toUah = !state.toUah; conv(); };

api.storage.local.get({ data: null, badge: "USD" }).then(async function (st) {
  state.badge = st.badge; state.data = st.data; render();
  if (!st.data || Date.now() - st.data.ts > 3600e3) {
    try { state.data = await nbuLoad(); await api.storage.local.set({ data: state.data }); render(); }
    catch (e) { if (!state.data) $("date").textContent = "Не вдалося завантажити курс. Перевірте з'єднання."; }
  }
});
