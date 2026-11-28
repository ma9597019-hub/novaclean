// أضِف هذا الكود إلى نهاية /sw.js الحالي (لا تحذف أي شيء منه)
self.addEventListener("push", (e) => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || "إشعار جديد", { body: d.body || "", tag: d.tag, dir: "rtl", lang: "ar", data: { url: d.url || "/" } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((w) => {
    for (const c of w) if ("focus" in c) { c.navigate(e.notification.data.url); return c.focus(); }
    return clients.openWindow(e.notification.data.url);
  }));
});
