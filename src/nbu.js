// Офіційний курс НБУ (публічний API bank.gov.ua). Повертає {date, rates:{USD:{rate,txt}}}.
var NBU_API = "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json";
function nbuDate(d) {
  return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
}
async function nbuFetch(date) {
  var url = NBU_API + (date ? "&date=" + nbuDate(date) : "");
  var r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  var arr = await r.json(), out = { date: "", rates: {} };
  arr.forEach(function (x) { out.rates[x.cc] = { rate: x.rate, txt: x.txt }; out.date = x.exchangedate; });
  return out;
}
// Курс на сьогодні (останній встановлений) + попередній робочий день для зміни.
async function nbuLoad() {
  var cur = await nbuFetch(null);
  var p = cur.date.split("."), d = new Date(+p[2], +p[1] - 1, +p[0]), prev = null;
  for (var i = 1; i <= 5 && !prev; i++) {
    var dd = new Date(d); dd.setDate(d.getDate() - i);
    try { var x = await nbuFetch(dd); if (x.date && x.rates.USD && x.date !== cur.date) prev = x; } catch (e) {}
  }
  return { date: cur.date, rates: cur.rates, prev: prev ? prev.rates : {}, prevDate: prev ? prev.date : "", ts: Date.now() };
}
function badgeText(v) { return v >= 100 ? String(Math.round(v)) : v.toFixed(1); }
