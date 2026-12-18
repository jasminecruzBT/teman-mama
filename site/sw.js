// The old Teman Mama address. Ibunga lives at https://ibunga.my now; this removes the old service worker.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.registration.unregister()); });
