import {
  saveCloudItem,
  fetchCloudItem,
  fetchCloudVersionManifest,
  consumeOnDemandRevalidateFlag
} from '../lib/supabase.js';
import { rewriteSupabaseMediaUrls } from './localMediaMap.js';

export const DEFAULT_BRANCHES = [
  {
    "id": "cn-96d5",
    "code": "96D5",
    "name": "Coffee 24/24 96D5",
    "hours": "Mở cửa 24/7",
    "image": "/images/optimized/branches_1792829084738_zx89pop.webp",
    "mapUrl": "https://maps.google.com/?q=96+duong+D5+Binh+Thanh+Ho+Chi+Minh",
    "status": "Đang mở cửa",
    "address": "96 đường D5, Phường Thạnh Mỹ Tây - Thành phố Hồ Chí Minh",
    "hotline": "0347374858",
    "menuUrl": "https://order.ipos.vn/?pos_parent=BRAND-F9PK",
    "qrImage": "",
    "district": "Bình Thạnh / Thạnh Mỹ Tây",
    "features": [
      "Máy lạnh 16 độ mát rượi",
      "Ổ điện đầy đủ từng bàn",
      "Wifi 1000mbps",
      "Giữ xe miễn phí"
    ],
    "cardImage": "",
    "shortName": "96 Đường D5",
    "aspectRatio": "3/4",
    "description": "Không gian ấm cúng, yên tĩnh",
    "imagePosition": "center"
  },
  {
    "id": "cn-413phi",
    "code": "413PHI",
    "name": "Coffee 24/24 413PHI",
    "hours": "Mở cửa 24/7",
    "image": "/images/optimized/branches_1792826467238_mtv44l2.webp",
    "mapUrl": "https://maps.google.com/?q=413+Phan+Huy+Ich+Ho+Chi+Minh",
    "status": "Đang mở cửa",
    "address": "413 Phan huy Ích, Phường An Hội Tây - Thành phố Hồ Chí Minh",
    "hotline": "0986511897",
    "menuUrl": "https://order.ipos.vn/?pos_parent=BRAND-F9PK",
    "qrImage": "",
    "district": "Gò Vấp / An Hội Tây",
    "features": [
      "Máy lạnh 16 độ mát rượi",
      "Ổ điện đầy đủ từng bàn",
      "Wifi 1000mbps",
      "Giữ xe miễn phí"
    ],
    "cardImage": "",
    "shortName": "413 Phan Huy Ích",
    "aspectRatio": "3/4",
    "description": "Thiết kế 3 tầng lô góc thoáng đãng",
    "imagePosition": "center"
  }
];

export const BRANCHES = DEFAULT_BRANCHES;

const DELETED_BRANCHES_KEY = 'coffee2424_deleted_branches';
const SYNCED_BRANCHES_KEY = 'coffee2424_branches_synced';
const STORAGE_BRANCHES_KEY = 'coffee2424_branches';

export function getDeletedBranchIds() {
  try {
    const raw = localStorage.getItem(DELETED_BRANCHES_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr.map(String));
    }
  } catch (_) {}
  return new Set();
}

export function recordDeletedBranchId(id) {
  if (!id) return;
  try {
    const current = getDeletedBranchIds();
    current.add(String(id));
    localStorage.setItem(DELETED_BRANCHES_KEY, JSON.stringify(Array.from(current)));
  } catch (_) {}
}

export function getBranches() {
  const deletedIds = getDeletedBranchIds();
  try {
    const saved = localStorage.getItem(STORAGE_BRANCHES_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed
          .filter(b => b && !deletedIds.has(String(b.id)))
          .map(b => {
            if (b.id === 'cn-96d5') {
              if (!b.menuUrl || b.menuUrl.includes('web-store.online')) {
                b.menuUrl = 'https://order.ipos.vn/?pos_parent=BRAND-F9PK';
              }
              if (!b.image || b.image === '/images/optimized/branches_1792829084738_zx89pop.webp') {
                b.image = '/images/optimized/branches_1792829084738_zx89pop.webp';
              }
            }
            if (b.id === 'cn-413phi') {
              if (!b.menuUrl || b.menuUrl.includes('web-store.online')) {
                b.menuUrl = 'https://order.ipos.vn/?pos_parent=BRAND-F9PK';
              }
              if (!b.image || b.image === '/images/optimized/branches_1792826467238_mtv44l2.webp') {
                b.image = '/images/optimized/branches_1792826467238_mtv44l2.webp';
              }
            }
            if (!b.aspectRatio) b.aspectRatio = '3/4';
            if (!b.imagePosition) b.imagePosition = 'center';
            return rewriteSupabaseMediaUrls(b);
          });
      }
    }
    if (localStorage.getItem(SYNCED_BRANCHES_KEY) === 'true') {
      return [];
    }
  } catch (e) {
    console.error('Error reading branches from storage:', e);
  }
  return DEFAULT_BRANCHES.filter(b => b && !deletedIds.has(String(b.id)));
}

/**
 * TÁCH BIỆT 100%: Chỉ lưu / ghi đè danh sách chi nhánh vào dòng 'branches' trên Supabase Cloud
 * Tuyệt đối không đụng đến bài viết, khuyến mãi hay giao diện!
 */
export async function saveBranches(branches) {
  try {
    const deletedIds = getDeletedBranchIds();
    const cleanList = Array.isArray(branches)
      ? branches.filter(b => b && !deletedIds.has(String(b.id)))
      : [];

    localStorage.setItem(STORAGE_BRANCHES_KEY, JSON.stringify(cleanList));
    localStorage.setItem(SYNCED_BRANCHES_KEY, 'true');
    window.dispatchEvent(new Event('branches-updated'));

    if (typeof window !== 'undefined') {
      try {
        const payload = {
          list: cleanList,
          deletedIds: Array.from(deletedIds),
          updatedAt: new Date().toISOString()
        };
        const res = await saveCloudItem('branches', payload);
        if (res?.success) {
          console.info('✓ Đã lưu độc lập chi nhánh lên Supabase Cloud (id: branches)!');
        }
      } catch (err) {
        console.warn('Lỗi lưu chi nhánh lên Cloud:', err);
      }
    }

    return true;
  } catch (e) {
    console.error('Error saving branches to storage:', e);
    return false;
  }
}

/**
 * Đồng bộ riêng chi nhánh từ dòng 'branches' với cơ chế Timestamp & Client Cache
 */
export async function syncBranchesWithCloud(force = false) {
  try {
    const isRevalidating = Boolean(force) || consumeOnDemandRevalidateFlag();
    const hasLocal = typeof window !== 'undefined' && localStorage.getItem(STORAGE_BRANCHES_KEY) !== null;

    if (!isRevalidating && hasLocal) {
      const manifest = await fetchCloudVersionManifest(false);
      if (manifest.fromCache) {
        return getBranches();
      }
      const cloudVer = manifest.versions?.branches;
      const prevVer = manifest.previousVersions?.branches;
      if (cloudVer && cloudVer === prevVer) {
        return getBranches();
      }
    }

    const cloudData = await fetchCloudItem('branches');
    const localDeleted = getDeletedBranchIds();

    if (cloudData) {
      let incomingList = [];
      if (Array.isArray(cloudData)) {
        incomingList = cloudData;
      } else if (cloudData && typeof cloudData === 'object' && Array.isArray(cloudData.list)) {
        incomingList = cloudData.list;
        if (Array.isArray(cloudData.deletedIds)) {
          cloudData.deletedIds.forEach(id => localDeleted.add(String(id)));
          localStorage.setItem(DELETED_BRANCHES_KEY, JSON.stringify(Array.from(localDeleted)));
        }
      }

      const filteredList = incomingList.filter(b => b && !localDeleted.has(String(b.id)));
      const localBranches = getBranches();
      const mergedMap = new Map();
      let hasLocalNewer = false;

      filteredList.forEach(cloudBranch => {
        if (cloudBranch && cloudBranch.id) {
          mergedMap.set(String(cloudBranch.id), cloudBranch);
        }
      });

      localBranches.forEach(localBranch => {
        if (!localBranch || !localBranch.id) return;
        const idStr = String(localBranch.id);
        if (localDeleted.has(idStr)) return;

        const cloudBranch = mergedMap.get(idStr);
        if (!cloudBranch) {
          mergedMap.set(idStr, localBranch);
          hasLocalNewer = true;
        } else {
          const localTime = Number(localBranch.updatedAt) || 0;
          const cloudTime = Number(cloudBranch.updatedAt) || 0;
          if (localTime > cloudTime) {
            mergedMap.set(idStr, localBranch);
            hasLocalNewer = true;
          }
        }
      });

      const mergedList = Array.from(mergedMap.values());
      localStorage.setItem(STORAGE_BRANCHES_KEY, JSON.stringify(mergedList));
      localStorage.setItem(SYNCED_BRANCHES_KEY, 'true');
      window.dispatchEvent(new Event('branches-updated'));

      if (hasLocalNewer) {
        saveBranches(mergedList).catch(() => {});
      }

      return mergedList;
    }
  } catch (err) {
    console.warn('Lỗi đồng bộ chi nhánh từ Supabase:', err);
  }
  return null;
}

export function createBranch(newBranchData) {
  try {
    const list = getBranches();
    const id = newBranchData.id || ('cn-' + Date.now().toString(36));
    const newBranch = {
      id,
      code: newBranchData.code || ('CN' + (list.length + 1)),
      name: newBranchData.name || 'Chi Nhánh Mới',
      shortName: newBranchData.shortName || newBranchData.name || 'Chi Nhánh Mới',
      address: newBranchData.address || '',
      district: newBranchData.district || 'Hồ Chí Minh',
      hotline: newBranchData.hotline || '0906916816',
      hours: newBranchData.hours || 'Mở cửa 24/7',
      status: 'Đang mở cửa',
      image: newBranchData.image || '/images/optimized/branches_1792826467238_mtv44l2.webp',
      aspectRatio: newBranchData.aspectRatio || '4/3',
      imagePosition: newBranchData.imagePosition || 'center',
      menuUrl: newBranchData.menuUrl || 'https://order.ipos.vn/?pos_parent=BRAND-F9PK',
      mapUrl: newBranchData.mapUrl || '',
      features: newBranchData.features || ['Phục vụ 24/7', 'Wifi tốc độ cao', 'Ổ cắm điện'],
      description: newBranchData.description || 'Không gian cà phê mở cửa 24/7 chào đón bạn.'
    };
    list.push(newBranch);
    saveBranches(list);
    return { success: true, branch: newBranch };
  } catch (e) {
    console.error('Error creating branch:', e);
    return { success: false, error: e.message };
  }
}

export function updateBranch(id, updatedFields) {
  try {
    const list = getBranches();
    const idx = list.findIndex(b => b.id === id);
    if (idx === -1) return { success: false, error: 'Không tìm thấy chi nhánh' };
    list[idx] = { ...list[idx], ...updatedFields };
    saveBranches(list);
    return { success: true, branch: list[idx] };
  } catch (e) {
    console.error('Error updating branch:', e);
    return { success: false, error: e.message };
  }
}

export function deleteBranch(id) {
  try {
    const list = getBranches();
    const filtered = list.filter(b => b.id !== id);
    saveBranches(filtered);
    return { success: true };
  } catch (e) {
    console.error('Error deleting branch:', e);
    return { success: false, error: e.message };
  }
}

export function resetDefaultBranches() {
  saveBranches(DEFAULT_BRANCHES);
  return DEFAULT_BRANCHES;
}
