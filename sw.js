// Service Worker pour PWA - Devise Voyageur
const CACHE_NAME = 'devise-voyageur-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/manifest.json',
    '/icon-192.png',
    '/icon-512.png',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap'
];

// Installation du Service Worker
self.addEventListener('install', (event) => {
    console.log('[SW] Installation...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[SW] Mise en cache des fichiers');
                return cache.addAll(urlsToCache);
            })
            .catch((error) => {
                console.log('[SW] Erreur lors de la mise en cache:', error);
            })
    );
    self.skipWaiting();
});

// Activation du Service Worker
self.addEventListener('activate', (event) => {
    console.log('[SW] Activation...');
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('[SW] Suppression ancien cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    return self.clients.claim();
});

// Stratégie de cache : Network First pour l'API, Cache First pour les assets
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Pour les requêtes API (taux de change), toujours essayer le réseau d'abord
    if (url.hostname === 'api.exchangerate-api.com') {
        event.respondWith(
            fetch(event.request)
                .then((response) => {
                    // Clone la réponse pour la mettre en cache
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });
                    return response;
                })
                .catch(() => {
                    // Si pas de réseau, utiliser le cache
                    return caches.match(event.request);
                })
        );
    }
    // Pour les autres ressources, utiliser le cache d'abord
    else {
        event.respondWith(
            caches.match(event.request)
                .then((response) => {
                    if (response) {
                        return response;
                    }
                    return fetch(event.request)
                        .then((response) => {
                            // Ne pas mettre en cache les réponses non-OK
                            if (!response || response.status !== 200 || response.type === 'error') {
                                return response;
                            }
                            const responseClone = response.clone();
                            caches.open(CACHE_NAME).then((cache) => {
                                cache.put(event.request, responseClone);
                            });
                            return response;
                        });
                })
        );
    }
});

// Gestion des messages
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
