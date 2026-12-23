import { createClient } from '@supabase/supabase-js';
import { rewriteSupabaseMediaUrls } from '../data/localMediaMap.js';

const supabaseUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) || 'https://ilyxybkcndjcnzrtjjiq.supabase.co';
const supabaseAnonKey = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) || 'sb_publishable_llbDzmgJcXZh7tTZMXreKg_luy9yVV0';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const isLocalhost = (() => {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host.endsWith('.local');
})();

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true
  }
});

/**
 * Tự động nén và chuyển đổi hình ảnh sang định dạng WebP siêu nhẹ
 * @param {File|Blob} file - File ảnh đầu vào
 * @param {Object} options - Tùy chọn nén
 * @param {number} options.maxWidth - Chiều rộng tối đa (mặc định 1920)
 * @param {number} options.maxHeight - Chiều cao tối đa (mặc định 1920)
 * @param {number} options.quality - Chất lượng WebP từ 0 đến 1 (mặc định 0.82)
 * @returns {Promise<File|Blob>} File WebP đã nén
 */
export async function compressImageToWebP(file, { maxWidth = 1920, maxHeight = 1920, quality = 0.82 } = {}) {
  if (!file || typeof window === 'undefined') return file;

  // Giữ nguyên video, SVG hoặc GIF động
  const mimeType = file.type || '';
  if (
    mimeType.startsWith('video/') ||
    mimeType === 'image/svg+xml' ||
    mimeType === 'image/gif' ||
    mimeType === 'image/x-icon'
  ) {
    return file;
  }

  // Bỏ qua nếu không phải định dạng ảnh
  if (!mimeType.startsWith('image/') && file.name && !/\.(jpe?g|png|webp|bmp|heic|tiff?)$/i.test(file.name)) {
    return file;
  }

  try {
    let imgBitmap;
    let width = 0;
    let height = 0;

    // Ưu tiên dùng createImageBitmap vì xử lý nhanh và tự động xoay theo EXIF ảnh chụp điện thoại
    if (typeof window.createImageBitmap === 'function') {
      try {
        imgBitmap = await createImageBitmap(file);
        width = imgBitmap.width;
        height = imgBitmap.height;
      } catch (_) {
        imgBitmap = null;
      }
    }

    if (!imgBitmap) {
      // Fallback bằng HTMLImageElement
      const img = await new Promise((resolve, reject) => {
        const image = new Image();
        const url = URL.createObjectURL(file);
        image.onload = () => {
          URL.revokeObjectURL(url);
          resolve(image);
        };
        image.onerror = (e) => {
          URL.revokeObjectURL(url);
          reject(e);
        };
        image.src = url;
      });
      width = img.naturalWidth || img.width;
      height = img.naturalHeight || img.height;
      imgBitmap = img;
    }

    if (!width || !height) return file;

    // Giảm kích thước nếu vượt quá maxWidth/maxHeight (giữ nguyên tỉ lệ)
    if (width > maxWidth || height > maxHeight) {
      const ratio = Math.min(maxWidth / width, maxHeight / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(imgBitmap, 0, 0, width, height);

    if (typeof imgBitmap.close === 'function') {
      imgBitmap.close();
    }

    // Xuất sang WebP
    let blob = await new Promise((resolve) => {
      canvas.toBlob(resolve, 'image/webp', quality);
    });

    // Nếu trình duyệt không hỗ trợ WebP export trong canvas, fallback sang JPEG
    if (!blob || blob.type !== 'image/webp') {
      blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, 'image/jpeg', quality);
      });
    }

    if (!blob) return file;

    // Nếu file gốc đã là webp và file sau nén lại lớn hơn thì giữ nguyên gốc
    if (file.type === 'image/webp' && file.size && blob.size >= file.size) {
      return file;
    }

    const isWebP = blob.type === 'image/webp';
    const targetExt = isWebP ? 'webp' : 'jpg';
    const originalName = file.name || `image.${targetExt}`;
    const baseName = originalName.replace(/\.[^.]+$/, '');
    const finalFileName = `${baseName}.${targetExt}`;

    return new File([blob], finalFileName, {
      type: blob.type,
      lastModified: Date.now()
    });
  } catch (err) {
    console.warn('Lỗi nén ảnh sang WebP, giữ nguyên ảnh gốc:', err);
    return file;
  }
}

/**
 * Tải ảnh trực tiếp lên Supabase Storage bucket 'coffee2424-media'
 * Tự động nén và tối ưu sang định dạng WebP siêu nhẹ trước khi tải lên
 * @param {File|Blob} file - File hoặc Blob hình ảnh
 * @param {string} folder - Thư mục phân loại (dishes, promos, hero, banners, branches...)
 * @param {Object} options - Tùy chọn nén { maxWidth, maxHeight, quality, autoCompress }
 * @returns {Promise<string|null>} URL công khai của hình ảnh hoặc null nếu lỗi
 */
export async function uploadImageToSupabase(file, folder = 'general', options = {}) {
  if (!isSupabaseConfigured) return null;
  try {
    // 1. Tự động nén và tối ưu sang WebP
    let fileToUpload = file;
    if (options.autoCompress !== false) {
      fileToUpload = await compressImageToWebP(file, {
        maxWidth: options.maxWidth || 1400,
        maxHeight: options.maxHeight || 1400,
        quality: options.quality || 0.80
      });
    }

    // 2. Xác định phần mở rộng và Content-Type
    let ext = 'webp';
    let contentType = fileToUpload.type || 'image/webp';
    if (fileToUpload.name) {
      ext = fileToUpload.name.split('.').pop().toLowerCase();
    } else if (fileToUpload.type) {
      ext = fileToUpload.type.split('/')[1] || 'webp';
      if (ext === 'jpeg') ext = 'jpg';
    }

    const cleanName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${ext}`;

    // 3. Tải lên Supabase Storage
    const { error } = await supabase.storage
      .from('coffee2424-media')
      .upload(cleanName, fileToUpload, {
        contentType,
        cacheControl: '31536000',
        upsert: false
      });

    if (error) {
      console.warn('Supabase storage upload error:', error.message);
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from('coffee2424-media')
      .getPublicUrl(cleanName);

    return publicUrlData?.publicUrl || null;
  } catch (err) {
    console.warn('Lỗi tải ảnh lên Supabase Storage:', err);
    return null;
  }
}

// =========================================================================
// CLIENT-SIDE CACHE + KIỂM TRA PHIÊN BẢN (updated_at) MỖI F5 + REALTIME PUSH
// - Mỗi lần F5 / mở trang: Chỉ gọi SELECT id, updated_at (~300 bytes).
//   Nếu không có gì mới -> KHÔNG tải lại JSON & KHÔNG tải lại ảnh.
// - Khi Admin đăng bài / sửa dữ liệu: Bắn tín hiệu Broadcast siêu nhẹ (~80 bytes)
//   qua Supabase Realtime để mọi trình duyệt đang mở tự kéo đúng mục vừa đổi ngay tức thì.
// =========================================================================
const CLOUD_CACHE_META_KEY = 'coffee2424_cloud_versions_v1';
const CLOUD_UPDATES_CHANNEL = 'coffee2424-updates';
const CLOUD_UPDATES_EVENT = 'content_updated';
export const CLOUD_MANIFEST_DEDUPE_MS = 10 * 1000; // Chống gọi trùng lặp trong cùng 1 lần mở trang (SPA navigation)
export const MEDIA_CACHE_NAME = 'coffee2424-media-v1';

let inFlightManifestPromise = null;
let lastSessionCheckAt = 0; // Chỉ lưu trong RAM của lần tải trang này -> mỗi lần F5 luôn reset về 0 để kiểm tra mới ngay!
let sessionRevalidatePending = false;

export function getCloudCacheMeta() {
  if (typeof window === 'undefined') return { lastCheckAt: 0, versions: {} };
  try {
    const raw = localStorage.getItem(CLOUD_CACHE_META_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        lastCheckAt: Number(parsed.lastCheckAt) || 0,
        versions: (parsed.versions && typeof parsed.versions === 'object') ? parsed.versions : {}
      };
    }
  } catch (_) {}
  return { lastCheckAt: 0, versions: {} };
}

export function saveCloudCacheMeta(meta) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CLOUD_CACHE_META_KEY, JSON.stringify({
      lastCheckAt: Number(meta?.lastCheckAt) || Date.now(),
      versions: meta?.versions || {}
    }));
  } catch (_) {}
}

export function updateCachedVersion(id, updatedAt) {
  if (!id || typeof window === 'undefined') return;
  const meta = getCloudCacheMeta();
  if (updatedAt) {
    meta.versions[id] = updatedAt;
  }
  meta.lastCheckAt = Date.now();
  saveCloudCacheMeta(meta);
}

/**
 * Xóa cache ảnh trình duyệt (Service Worker CacheStorage) khi Admin cập nhật ảnh hoặc Revalidate
 */
export async function clearMediaBrowserCache() {
  if (typeof window === 'undefined') return;
  try {
    if (navigator?.serviceWorker?.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'CLEAR_MEDIA_CACHE' });
    }
    if ('caches' in window) {
      await caches.delete(MEDIA_CACHE_NAME);
    }
  } catch (_) {}
}

/**
 * Phát hiện yêu cầu On-demand Revalidation qua URL (?revalidate=1 hoặc ?refresh=1)
 * Tự động xóa tham số khỏi thanh địa chỉ sau khi nhận biết để tránh lặp lại khi F5.
 */
export function consumeOnDemandRevalidateFlag() {
  if (typeof window === 'undefined') return false;
  if (sessionRevalidatePending) return true;
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('revalidate') || url.searchParams.has('refresh')) {
      sessionRevalidatePending = true;
      url.searchParams.delete('revalidate');
      url.searchParams.delete('refresh');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      clearMediaBrowserCache();
      return true;
    }
  } catch (_) {}
  return false;
}

export function resetOnDemandRevalidateFlag() {
  sessionRevalidatePending = false;
}

/**
 * Kiểm tra danh sách phiên bản (chỉ tải cột id & updated_at ~300 bytes, KHÔNG tải cột data nặng)
 */
export async function fetchCloudVersionManifest(force = false) {
  if (!isSupabaseConfigured) return { fromCache: true, versions: {}, previousVersions: {} };

  const meta = getCloudCacheMeta();
  // Chỉ chống gọi trùng lặp trong 10 giây của cùng 1 phiên mở trang (không chặn kiểm tra khi người dùng bấm F5!)
  const isRecentlyCheckedInThisLoad = lastSessionCheckAt > 0 && (Date.now() - lastSessionCheckAt < CLOUD_MANIFEST_DEDUPE_MS);

  if (!force && isRecentlyCheckedInThisLoad && Object.keys(meta.versions).length > 0) {
    return {
      fromCache: true,
      versions: meta.versions,
      previousVersions: meta.versions
    };
  }

  if (inFlightManifestPromise) {
    return inFlightManifestPromise;
  }

  inFlightManifestPromise = (async () => {
    try {
      const { data, error } = await supabase
        .from('site_config')
        .select('id, updated_at')
        .neq('id', 'analytics');

      if (error || !Array.isArray(data)) {
        return {
          fromCache: true,
          error: error?.message,
          versions: meta.versions,
          previousVersions: meta.versions
        };
      }

      const cloudVersions = {};
      data.forEach(row => {
        if (row?.id) {
          cloudVersions[row.id] = row.updated_at || '';
        }
      });

      lastSessionCheckAt = Date.now();
      saveCloudCacheMeta({
        lastCheckAt: lastSessionCheckAt,
        versions: meta.versions
      });

      return {
        fromCache: false,
        versions: cloudVersions,
        previousVersions: meta.versions
      };
    } catch (err) {
      console.warn('Lỗi kiểm tra phiên bản Cloud:', err);
      return {
        fromCache: true,
        versions: meta.versions,
        previousVersions: meta.versions
      };
    } finally {
      inFlightManifestPromise = null;
    }
  })();

  return inFlightManifestPromise;
}

/**
 * Tải nhiều mục site_config trong 1 truy vấn duy nhất (chỉ tải những mục thực sự thay đổi)
 */
export async function fetchCloudItemsByIds(ids = []) {
  if (!isSupabaseConfigured || !Array.isArray(ids) || ids.length === 0) return {};
  try {
    const { data, error } = await supabase
      .from('site_config')
      .select('id, data, updated_at')
      .in('id', ids);

    if (error || !Array.isArray(data)) return {};

    const result = {};
    const meta = getCloudCacheMeta();
    data.forEach(row => {
      if (row?.id) {
        result[row.id] = rewriteSupabaseMediaUrls(row.data);
        if (row.updated_at) {
          meta.versions[row.id] = row.updated_at;
        }
      }
    });
    meta.lastCheckAt = Date.now();
    saveCloudCacheMeta(meta);
    return result;
  } catch (err) {
    console.warn('Lỗi tải batch mục từ Supabase:', err);
    return {};
  }
}

/**
 * LẤY DỮ LIỆU ĐỘC LẬP TỪ BẢNG site_config THEO ID RIÊNG BIỆT
 * (ví dụ: 'articles', 'promotions', 'jobs', 'branches', 'main')
 */
export async function fetchCloudItem(id) {
  if (!isSupabaseConfigured) return null;
  try {
    const { data, error } = await supabase
      .from('site_config')
      .select('data, updated_at')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) return null;
    if (data.updated_at) {
      updateCachedVersion(id, data.updated_at);
    }
    return rewriteSupabaseMediaUrls(data.data);
  } catch (err) {
    console.warn(`Lỗi khi tải mục [${id}] từ Supabase:`, err);
    return null;
  }
}

/**
 * LƯU ĐỘC LẬP TỪNG MỤC LÊN BẢNG site_config THEO ID RIÊNG BIỆT
 * TÁCH BIỆT 100%:
 * - Sửa bài viết -> chỉ lưu dòng 'articles'
 * - Sửa khuyến mãi/quảng cáo -> chỉ lưu dòng 'promotions'
 * - Sửa tuyển dụng -> chỉ lưu dòng 'jobs'
 * - Sửa chi nhánh -> chỉ lưu dòng 'branches'
 * - Sửa giao diện/banner -> chỉ lưu dòng 'main'
 * Tuyệt đối không bao giờ ghi đè lẫn nhau!
 */
export async function saveCloudItem(id, itemData) {
  if (!isSupabaseConfigured) return { success: false, error: 'Chưa cấu hình Supabase' };
  try {
    const nowIso = new Date().toISOString();
    const { error } = await supabase
      .from('site_config')
      .upsert({
        id: id,
        data: itemData,
        updated_at: nowIso
      }, { onConflict: 'id' });

    if (error) {
      console.error(`Lỗi khi lưu mục [${id}] lên Supabase:`, error.message);
      return { success: false, error: error.message };
    }

    // Cập nhật ngay timestamp phiên bản mới vào cache local để tránh tự tải lại
    updateCachedVersion(id, nowIso);
    if (id === 'logo' || id === 'heroBanner' || id === 'main') {
      clearMediaBrowserCache();
    }

    // Bắn tín hiệu siêu nhẹ (~80 bytes) qua Supabase Realtime Broadcast
    // để tất cả khách đang mở web tự động nhận & tải duy nhất mục vừa sửa ngay lập tức!
    if (id !== 'analytics') {
      broadcastContentUpdate(id, nowIso).catch(() => {});
    }

    return { success: true, updatedAt: nowIso };
  } catch (err) {
    console.error(`Lỗi ngoại lệ khi lưu mục [${id}]:`, err);
    return { success: false, error: err.message };
  }
}

/**
 * Lấy cấu hình toàn trang từ bảng site_config trên Supabase
 */
export async function fetchCloudSiteConfig() {
  return await fetchCloudItem('main');
}

/**
 * Lưu cấu hình chung toàn trang lên Supabase Cloud (chỉ dòng 'main')
 */
export async function saveCloudSiteConfig(config) {
  return await saveCloudItem('main', config);
}

/**
 * Bắn tín hiệu thông báo phiên bản mới siêu nhẹ (~80 bytes, không đính kèm JSON nặng)
 * qua Supabase Realtime Broadcast (HTTP endpoint — không cần mở kết nối gửi cố định).
 */
export async function broadcastContentUpdate(id, updatedAt = new Date().toISOString()) {
  if (!isSupabaseConfigured || !id || id === 'analytics') return;
  try {
    const channel = supabase.channel(CLOUD_UPDATES_CHANNEL);
    if (typeof channel.httpSend === 'function') {
      await channel.httpSend(CLOUD_UPDATES_EVENT, { id, updated_at: updatedAt });
      supabase.removeChannel(channel);
      return;
    }
    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        channel
          .send({
            type: 'broadcast',
            event: CLOUD_UPDATES_EVENT,
            payload: { id, updated_at: updatedAt }
          })
          .finally(() => supabase.removeChannel(channel));
      }
    });
  } catch (err) {
    console.warn('Không thể gửi tín hiệu Broadcast cập nhật:', err);
  }
}

/**
 * Lắng nghe tín hiệu Broadcast siêu nhẹ từ Supabase Realtime trên mọi trình duyệt khách.
 * Khi Admin đăng bài / sửa dữ liệu, Supabase đẩy ngay { id, updated_at } xuống client.
 */
export function subscribeToContentUpdates(onVersionPing) {
  if (!isSupabaseConfigured || typeof onVersionPing !== 'function') return () => {};
  try {
    const channel = supabase
      .channel(CLOUD_UPDATES_CHANNEL)
      .on('broadcast', { event: CLOUD_UPDATES_EVENT }, (message) => {
        const payload = message?.payload;
        if (payload?.id && payload.id !== 'analytics') {
          onVersionPing(payload.id, payload.updated_at);
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  } catch (err) {
    console.warn('Lỗi khởi tạo Realtime Broadcast:', err);
    return () => {};
  }
}

/**
 * Lắng nghe thay đổi Realtime Postgres từ Supabase (chỉ dùng cho trang Admin, bỏ qua analytics)
 */
export function subscribeToCloudSiteConfig(onUpdate) {
  if (!isSupabaseConfigured) return () => {};

  try {
    const channel = supabase
      .channel('public:site_config_isolated')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'site_config',
        filter: 'id=neq.analytics'
      }, (payload) => {
        if (payload?.new && payload.new.id !== 'analytics' && typeof onUpdate === 'function') {
          if (payload.new.updated_at) {
            updateCachedVersion(payload.new.id, payload.new.updated_at);
          }
          onUpdate(payload.new.data, payload.new.id);
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  } catch (err) {
    console.warn('Lỗi khởi tạo Realtime Supabase:', err);
    return () => {};
  }
}
