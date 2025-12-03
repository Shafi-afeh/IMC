// BOLOS Service Worker for PWA functionality

const CACHE_NAME = 'bolos-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/styles.css',
  '/script.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
];

// Install Service Worker
self.addEventListener('install', (event) => {
  console.log('🔧 BOLOS Service Worker installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('💾 Caching app shell');
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('❌ Cache installation failed:', error);
      })
  );
});

// Activate Service Worker
self.addEventListener('activate', (event) => {
  console.log('🚀 BOLOS Service Worker activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Fetch Strategy: Network First, Cache Fallback
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Skip external requests (except Google Fonts)
  if (!event.request.url.startsWith(self.location.origin) && 
      !event.request.url.includes('fonts.googleapis.com')) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      // Try network first
      return fetch(event.request)
        .then((response) => {
          // Cache successful responses
          if (response.status === 200) {
            cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => {
          // Fallback to cache
          return cache.match(event.request)
            .then((cachedResponse) => {
              if (cachedResponse) {
                return cachedResponse;
              }
              
              // Return offline page for HTML requests
              if (event.request.headers.get('accept').includes('text/html')) {
                return new Response(`
                  <!DOCTYPE html>
                  <html lang="id">
                  <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>BOLOS - Offline</title>
                    <style>
                      body {
                        font-family: 'Inter', sans-serif;
                        background: linear-gradient(135deg, #0C1B2A 0%, #1E3A5F 50%, #00D09C 100%);
                        color: white;
                        height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        text-align: center;
                        margin: 0;
                        padding: 2rem;
                      }
                      .offline-container {
                        max-width: 400px;
                      }
                      .logo {
                        font-size: 3rem;
                        font-weight: 900;
                        background: linear-gradient(45deg, #FFB800, #00D09C);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        margin-bottom: 2rem;
                      }
                      h1 {
                        font-size: 1.5rem;
                        margin-bottom: 1rem;
                      }
                      p {
                        opacity: 0.8;
                        line-height: 1.6;
                        margin-bottom: 2rem;
                      }
                      .retry-btn {
                        background: linear-gradient(135deg, #00D09C, #FFB800);
                        border: none;
                        border-radius: 12px;
                        padding: 1rem 2rem;
                        color: white;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s ease;
                      }
                      .retry-btn:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 6px 20px rgba(0, 208, 156, 0.4);
                      }
                    </style>
                  </head>
                  <body>
                    <div class="offline-container">
                      <div class="logo">BOLOS</div>
                      <h1>Koneksi Terputus</h1>
                      <p>Yah, internet kamu lagi ngaduh. Coba cek koneksi dan refresh lagi ya!</p>
                      <button class="retry-btn" onclick="window.location.reload()">
                        Coba Lagi
                      </button>
                    </div>
                  </body>
                  </html>
                `, {
                  status: 200,
                  statusText: 'OK',
                  headers: new Headers({
                    'Content-Type': 'text/html'
                  })
                });
              }
            });
        });
    })
  );
});

// Background Sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    console.log('🔄 Background sync triggered');
    event.waitUntil(
      // Handle offline actions here
      Promise.resolve()
    );
  }
});

// Push Notifications
self.addEventListener('push', (event) => {
  console.log('📢 Push message received');
  
  const options = {
    body: event.data ? event.data.text() : 'Ada pesan baru dari BOLOS',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Buka Aplikasi',
        icon: '/icons/checkmark.png'
      },
      {
        action: 'close',
        title: 'Tutup',
        icon: '/icons/xmark.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('BOLOS', options)
  );
});

// Notification Click Handler
self.addEventListener('notificationclick', (event) => {
  console.log('👆 Notification clicked');
  
  event.notification.close();

  if (event.action === 'explore') {
    // Open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  } else if (event.action === 'close') {
    // Just close the notification
    return;
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Periodic Background Sync (for checking payment status, etc.)
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'payment-status-check') {
    console.log('⏰ Periodic sync for payment status');
    event.waitUntil(
      // Check for payment status updates
      Promise.resolve()
    );
  }
});

// Message handling from main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Cleanup old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

console.log('🚀 BOLOS Service Worker loaded successfully!');
