/* eslint-disable no-restricted-globals */
/* eslint-env serviceworker */
// Service Worker for Mobile Notifications.
// The two directives above are required: this file runs in a ServiceWorker
// context, where `self` and `clients` are legitimate globals. The default
// react-app ESLint config assumes a browser window and flags both.
self.addEventListener('push', function (event) {
  console.log('Push event received:', event);

  const options = {
    body: event.data ? event.data.text() : 'New order available!',
    icon: '/mangaloo-logo.jpg',
    badge: '/mangaloo-logo.jpg',
    vibrate: [200, 100, 200],
    tag: 'new-order',
    requireInteraction: true,
    actions: [
      {
        action: 'accept',
        title: 'Accept Order',
        icon: '/mangaloo-logo.jpg',
      },
      {
        action: 'dismiss',
        title: 'Dismiss',
        icon: '/mangaloo-logo.jpg',
      },
    ],
  };

  event.waitUntil(self.registration.showNotification('New Order Available', options));
});

self.addEventListener('notificationclick', function (event) {
  console.log('Notification clicked:', event);

  event.notification.close();

  if (event.action === 'accept') {
    // Open the app and focus on orders
    event.waitUntil(clients.openWindow('/dashboard'));
  } else if (event.action === 'dismiss') {
    // Just close the notification
    return;
  } else {
    // Default click - open the app
    event.waitUntil(clients.openWindow('/dashboard'));
  }
});

self.addEventListener('notificationclose', function (event) {
  console.log('Notification closed:', event);
});
