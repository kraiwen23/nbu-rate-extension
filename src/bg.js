if (typeof importScripts === "function" && typeof nbuLoad === "undefined") importScripts("nbu.js");
var api = typeof browser !== "undefined" ? browser : chrome;

async function refresh() {
  try {
    var data = await nbuLoad();
    var st = await api.storage.local.get({ badge: "USD" });
    await api.storage.local.set({ data: data });
    var r = data.rates[st.badge];
    await api.action.setBadgeBackgroundColor({ color: "#0057b7" });
    if (api.action.setBadgeTextColor) await api.action.setBadgeTextColor({ color: "#ffffff" });
    await api.action.setBadgeText({ text: r ? badgeText(r.rate) : "" });
    await api.action.setTitle({ title: r ? "1 " + st.badge + " = " + r.rate.toFixed(4) + " грн (НБУ, " + data.date + ")" : "Курс НБУ" });
  } catch (e) {
    await api.action.setBadgeText({ text: "…" });
  }
}
api.runtime.onInstalled.addListener(function () { api.alarms.create("nbu", { periodInMinutes: 60 }); refresh(); });
api.runtime.onStartup.addListener(function () { api.alarms.create("nbu", { periodInMinutes: 60 }); refresh(); });
api.alarms.onAlarm.addListener(function (a) { if (a.name === "nbu") refresh(); });
api.runtime.onMessage.addListener(function (m) { if (m && m.refresh) return refresh(); });
