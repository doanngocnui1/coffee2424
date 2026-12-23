// Bản đồ tự động chuyển 28 URL ảnh nặng cũ trên Supabase Storage
// và các đường dẫn ảnh AI cũ sang ảnh WebP thật lưu trong /public/images/optimized/
// -> Không bao giờ hiển thị ảnh AI hay ảnh gãy từ cache cũ / database cũ!
export const SUPABASE_LOCAL_MEDIA_MAP = {
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794241917008_2k29h8n.webp": "/images/optimized/articles_1794241917008_2k29h8n.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794271485668_4aml8wx.webp": "/images/optimized/articles_1794271485668_4aml8wx.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794271525843_fsakf8a.webp": "/images/optimized/articles_1794271525843_fsakf8a.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794271557385_5saom96.webp": "/images/optimized/articles_1794271557385_5saom96.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794271847109_iag8toa.webp": "/images/optimized/articles_1794271847109_iag8toa.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794272279625_myy5i48.webp": "/images/optimized/articles_1794272279625_myy5i48.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794272566691_d9memvn.webp": "/images/optimized/articles_1794272566691_d9memvn.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794272694898_biwp75w.webp": "/images/optimized/articles_1794272694898_biwp75w.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794272820985_cvh7clb.webp": "/images/optimized/articles_1794272820985_cvh7clb.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/articles/1794273016000_oe8nyhl.webp": "/images/optimized/articles_1794273016000_oe8nyhl.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/branches/1792826467238_mtv44l2.png": "/images/optimized/branches_1792826467238_mtv44l2.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/branches/1792829084738_zx89pop.png": "/images/optimized/branches_1792829084738_zx89pop.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/dishes/1792406173532_rzg1kt5.png": "/images/optimized/dishes_1792406173532_rzg1kt5.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/dishes/1792406184326_kvva36f.png": "/images/optimized/dishes_1792406184326_kvva36f.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/dishes/1792406189009_5luykyx.png": "/images/optimized/dishes_1792406189009_5luykyx.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/dishes/1792406204620_9xajc2e.png": "/images/optimized/dishes_1792406204620_9xajc2e.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/dishes/1792406210235_0s0pfau.png": "/images/optimized/dishes_1792406210235_0s0pfau.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/general/logo_cloud.jpg": "/images/optimized/general_logo_cloud.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/hero/hero_banner_16x9.jpg": "/images/optimized/hero_hero_banner_16x9.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/offerings/1792491923412_qmbuc2p.webp": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/promos/1792406318618_erer5hh.png": "/images/optimized/promos_1792406318618_erer5hh.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/promos/1792406324015_rce3jj8.png": "/images/optimized/promos_1792406324015_rce3jj8.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/promos/1792406330432_gtr3gbp.png": "/images/optimized/promos_1792406330432_gtr3gbp.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/promos/1792768754241_q8nvw83.png": "/images/optimized/promos_1792768754241_q8nvw83.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/spaces/1792821927554_6lshds3.jpg": "/images/optimized/spaces_1792821927554_6lshds3.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/spaces/1792821928269_0j9hz73.jpg": "/images/optimized/spaces_1792821928269_0j9hz73.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/spaces/1792821928953_teoz7wd.jpg": "/images/optimized/spaces_1792821928953_teoz7wd.webp",
  "https://ilyxybkcndjcnzrtjjiq.supabase.co/storage/v1/object/public/coffee2424-media/spaces/1792821929701_tn5zznd.jpg": "/images/optimized/spaces_1792821929701_tn5zznd.webp"
};

export const LEGACY_AI_MEDIA_MAP = {
  "/images/blog_brewing.jpg": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
  "/images/blog_gaming_chill.jpg": "/images/optimized/spaces_1792821929701_tn5zznd.webp",
  "/images/blog_late_night_food.jpg": "/images/optimized/dishes_1792406210235_0s0pfau.webp",
  "/images/blog_origin.jpg": "/images/optimized/hero_hero_banner_16x9.webp",
  "/images/blog_student_study.jpg": "/images/optimized/spaces_1792821927554_6lshds3.webp",
  "/images/blog_workspace.jpg": "/images/optimized/spaces_1792821928269_0j9hz73.webp",
  "/images/branch_413phi.jpg": "/images/optimized/branches_1792826467238_mtv44l2.webp",
  "/images/branch_413phi.webp": "/images/optimized/branches_1792826467238_mtv44l2.webp",
  "/images/branch_96d5.jpg": "/images/optimized/branches_1792829084738_zx89pop.webp",
  "/images/branch_96d5.webp": "/images/optimized/branches_1792829084738_zx89pop.webp",
  "/images/branch_downtown.jpg": "/images/optimized/branches_1792826467238_mtv44l2.webp",
  "/images/branch_rooftop.jpg": "/images/optimized/branches_1792829084738_zx89pop.webp",
  "/images/branches/branch_413phi.webp": "/images/optimized/branches_1792826467238_mtv44l2.webp",
  "/images/branches/branch_96d5.webp": "/images/optimized/branches_1792829084738_zx89pop.webp",
  "/images/career_team.jpg": "/images/optimized/articles_1794272279625_myy5i48.webp",
  "/images/dishes/dish_coldbrew.webp": "/images/optimized/dishes_1792406184326_kvva36f.webp",
  "/images/dishes/dish_croissant.webp": "/images/optimized/dishes_1792406204620_9xajc2e.webp",
  "/images/dishes/dish_latte.webp": "/images/optimized/dishes_1792406173532_rzg1kt5.webp",
  "/images/dishes/dish_matcha.webp": "/images/optimized/dishes_1792406189009_5luykyx.webp",
  "/images/dishes/dish_noodle.webp": "/images/optimized/dishes_1792406210235_0s0pfau.webp",
  "/images/hero_banner.jpg": "/images/optimized/hero_hero_banner_16x9.webp",
  "/images/journey_cherries.jpg": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
  "/images/journey_drying.jpg": "/images/optimized/spaces_1792821927554_6lshds3.webp",
  "/images/journey_espresso.jpg": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
  "/images/journey_farm.jpg": "/images/optimized/hero_hero_banner_16x9.webp",
  "/images/journey_grind.jpg": "/images/optimized/spaces_1792821928953_teoz7wd.webp",
  "/images/journey_roast.jpg": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
  "/images/logo.jpg": "/images/optimized/general_logo_cloud.webp",
  "/images/poster_vertical_left.jpg": "/images/optimized/promos_1792406318618_erer5hh.webp",
  "/images/poster_vertical_right.jpg": "/images/optimized/promos_1792406324015_rce3jj8.webp",
  "/images/promo_banner.jpg": "/images/optimized/promos_1792406330432_gtr3gbp.webp",
  "/images/promos/promo_loyalty.webp": "/images/optimized/promos_1792768754241_q8nvw83.webp",
  "/images/promos/promo_member.webp": "/images/optimized/promos_1792406318618_erer5hh.webp",
  "/images/promos/promo_night_combo.webp": "/images/optimized/promos_1792406324015_rce3jj8.webp",
  "/images/promos/promo_summer.webp": "/images/optimized/promos_1792406330432_gtr3gbp.webp",
  "/images/signature_drinks.jpg": "/images/optimized/dishes_1792406173532_rzg1kt5.webp"
};

export function rewriteMediaUrl(url) {
  if (typeof url !== 'string' || !url) return url;
  return SUPABASE_LOCAL_MEDIA_MAP[url] || LEGACY_AI_MEDIA_MAP[url] || url;
}

/**
 * Thay thế đệ quy toàn bộ URL ảnh Supabase cũ & đường dẫn ảnh AI cũ sang bản WebP thật.
 */
export function rewriteSupabaseMediaUrls(value) {
  if (typeof value === 'string') {
    if (value in SUPABASE_LOCAL_MEDIA_MAP) return SUPABASE_LOCAL_MEDIA_MAP[value];
    if (value in LEGACY_AI_MEDIA_MAP) return LEGACY_AI_MEDIA_MAP[value];
    if (value.includes('supabase.co/storage/')) {
      let out = value;
      for (const [oldUrl, localUrl] of Object.entries(SUPABASE_LOCAL_MEDIA_MAP)) {
        if (out.includes(oldUrl)) {
          out = out.split(oldUrl).join(localUrl);
        }
      }
      return out;
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(rewriteSupabaseMediaUrls);
  }
  if (value && typeof value === 'object') {
    const result = {};
    for (const [k, v] of Object.entries(value)) {
      result[k] = rewriteSupabaseMediaUrls(v);
    }
    return result;
  }
  return value;
}
