// COFFEE 24/24 Service Worker - Client-side Media & Static Asset Cache
// Bảo vệ hạn mức 5GB Cached Egress trên Supabase: Ảnh đã tải 1 lần sẽ được lưu
// trực tiếp trên trình duyệt người dùng để các lần F5 / quay lại không tải lại từ Supabase.

const MEDIA_CACHE_NAME = 'coffee2424-media-v1';

const isCacheableMediaRequest = (url) => {
  try {
    const parsed = new URL(url);
    // 1. Ảnh/media từ Supabase Storage bucket công khai
    if (
      parsed.hostname.endsWith('.supabase.co') &&
      parsed.pathname.includes('/storage/v1/object/public/')
    ) {
      return true;
    }
    // 2. Ảnh tĩnh nội bộ trong thư mục /images/
    if (parsed.origin === self.location.origin && parsed.pathname.startsWith('/images/')) {
      return true;
    }
  } catch (_) {}
  return false;
};

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('coffee2424-media-') && key !== MEDIA_CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Lắng nghe lệnh On-demand Revalidation từ trang web / Admin
self.addEventListener('message', (event) => {
  if (event?.data?.type === 'CLEAR_MEDIA_CACHE') {
    event.waitUntil(caches.delete(MEDIA_CACHE_NAME));
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  // KHÔNG bao giờ cache API REST / Auth / HTML / JS bundle để đảm bảo code và dữ liệu mới luôn cập nhật
  if (!isCacheableMediaRequest(request.url)) return;

  event.respondWith(
    caches.open(MEDIA_CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) {
        return cached;
      }

      const networkResponse = await fetch(request);
      // Chỉ lưu cache nếu tải thành công (status 200 hoặc opaque response)
      if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
  );
});
