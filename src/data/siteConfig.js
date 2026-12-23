import {
  saveCloudSiteConfig,
  fetchCloudSiteConfig,
  fetchCloudItem,
  saveCloudItem,
  fetchCloudVersionManifest,
  fetchCloudItemsByIds,
  getCloudCacheMeta,
  consumeOnDemandRevalidateFlag,
  resetOnDemandRevalidateFlag,
  clearMediaBrowserCache,
  isLocalhost
} from '../lib/supabase.js';
import { rewriteMediaUrl, rewriteSupabaseMediaUrls } from './localMediaMap.js';

export const DEFAULT_ORDER_URL = 'https://order.ipos.vn/?pos_parent=BRAND-F9PK';
export const STORAGE_KEY = 'coffee2424_site_config';

export const DEFAULT_SITE_CONFIG = {
  "logo": "/images/optimized/general_logo_cloud.webp",
  "email": "doanngocnui.2424@gmail.com",
  "slogan": "Enjoy Your Life",
  "zaloOA": {
    "url": "https://zalo.me/197464281190102692",
    "desc": "Quét mã QR bằng Zalo hoặc nhấn nút để quan tâm OA, nhận ngay ưu đãi thành viên & hỗ trợ 24/7.",
    "oaId": "197464281190102692",
    "badge": "KẾT NỐI CHÍNH THỨC",
    "title": "Zalo Official Account",
    "oaName": "COFFEE 24/24",
    "enabled": true,
    "qrImage": "/images/qr_zalo_oa.png",
    "buttonText": "Mở Zalo OA Nhận Ưu Đãi",
    "displayMode": "zalo_only"
  },
  "favicon": "/images/optimized/general_logo_cloud.webp",
  "navMenu": [
    {
      "id": "home",
      "path": "/",
      "label": "Trang Chủ",
      "visible": true
    },
    {
      "id": "order",
      "path": "/dathang",
      "label": "Thực Đơn",
      "visible": true
    },
    {
      "id": "promo",
      "path": "/khuyenmai",
      "label": "Khuyến Mãi",
      "visible": true
    },
    {
      "id": "about",
      "path": "/gioithieu",
      "label": "Giới Thiệu",
      "visible": true
    },
    {
      "id": "career",
      "path": "/tuyendung",
      "label": "Tuyển Dụng",
      "visible": true
    },
    {
      "id": "blog",
      "path": "/baiviet",
      "label": "Bài Viết",
      "visible": true
    }
  ],
  "aboutPage": {
    "missions": [
      {
        "id": "student",
        "desc": "Bàn gỗ dài rộng rãi cho nhóm 8-12 bạn, ổ cắm từng ghế, wifi gigabit kéo file nặng cực nhanh. Không lo ký túc xá đóng cửa, không gian yên tĩnh học tập xuyên đêm.",
        "title": "Sinh Viên Học Nhóm & Làm Đồ Án"
      },
      {
        "id": "freelancer",
        "desc": "Thoát khỏi 4 bức tường phòng trọ chật hẹp và văn phòng gò bó. Ghế đệm êm ái chống mỏi lưng, điều hòa mát lạnh 24/24 giúp bật tung cảm hứng sáng tạo.",
        "title": "Dân Chạy Deadline & Freelancer"
      },
      {
        "id": "business",
        "desc": "Không gian lịch sự, hiện đại, phân khu tách biệt lý tưởng cho các buổi đàm phán hợp đồng, gặp gỡ đối tác quốc tế hoặc bàn bạc dự án startup xuyên múi giờ.",
        "title": "Giao Lưu & Hợp Tác Kinh Doanh"
      },
      {
        "id": "chill",
        "desc": "Một góc sofa êm ái ngả lưng, cắm tai nghe leo vài ván game với wifi ping thấp, nhâm nhi ly nước ngon để tâm trí được xả hơi sau chuỗi ngày làm việc căng thẳng.",
        "title": "Góc Nhỏ Xả Stress 1 Mình"
      }
    ],
    "amenities": [
      {
        "id": "power",
        "desc": "Ổ cắm 3 chấu đa năng tại 100% bàn ghế, thoải mái cắm laptop gaming, sạc nhanh điện thoại.",
        "title": "Ổ Điện Từng Vị Trí Ngồi"
      },
      {
        "id": "wifi",
        "desc": "Hệ thống Mesh chuyên dụng, ping game cực thấp, tải file thiết kế nặng hay họp Zoom mượt mà.",
        "title": "Wifi Gigabit Băng Thông Khủng"
      },
      {
        "id": "ac",
        "desc": "Duy trì liên tục 22 - 24°C suốt ngày đêm kèm hệ thống lọc khí trong lành, sảng khoái.",
        "title": "Máy Lạnh 24/24 Mát Rượi"
      },
      {
        "id": "chair",
        "desc": "Thiết kế chuẩn độ cao công thái học, nệm ngồi êm ái nâng đỡ cột sống dù ngồi làm việc 8 tiếng.",
        "title": "Bàn Ghế Êm Ái Chống Mỏi Lưng"
      },
      {
        "id": "coffee",
        "desc": "100% hạt Robusta Đắk Lắk & Arabica Cầu Đất nguyên chất, không phụ gia, giữ tỉnh táo lành mạnh.",
        "title": "Nước Ngon Rang Mộc Chuẩn Vị"
      },
      {
        "id": "kitchen",
        "desc": "Mì xào trứng bò bốc khói, mì gói xúc xích ốp la, bánh mì que Hải Phòng giòn cay, bánh croissant nướng nóng.",
        "title": "Bếp Đêm Phục Vụ 24/7"
      }
    ],
    "heroBadge": "Câu Chuyện Thương Hiệu COFFEE 24/24",
    "heroTitle": "COFFEE 24/24 Sinh Ra Là Để Giải Quyết Vấn Đề Gì Cho Bạn?",
    "heroSubtitle": "Chúng tôi không chỉ phục vụ những tách cà phê thơm ngon, mà kiến tạo một trạm dừng chân tiện nghi 24/7 – nơi bạn tự do học tập, làm việc, kết nối và nạp lại năng lượng sống mà không bị bất kỳ rào cản nào bó buộc.",
    "missionsDesc": "Dù bạn là ai và đến vào khung giờ nào, COFFEE 24/24 luôn có một góc hoàn hảo đón chào bạn.",
    "amenitiesDesc": "Được đầu tư bài bản để mang đến trải nghiệm thâu đêm thoải mái và hiệu quả tối đa.",
    "missionsTitle": "Không Gian Dành Riêng Cho Bạn",
    "amenitiesTitle": "Trang Bị Tận Răng Phục Vụ 24/24",
    "missionsSubtitle": "SỨ MỆNH PHỤC VỤ",
    "amenitiesSubtitle": "TIỆN NGHI 5 SAO"
  },
  "brandName": "COFFEE 24/24",
  "hotlineD5": "0347374858",
  "hotlinePHI": "0986511897",
  "careersPage": {
    "stats": [
      {
        "label": "VỊ TRÍ MỞ TUYỂN",
        "value": "3",
        "highlight": false
      },
      {
        "label": "MÔI TRƯỜNG NĂNG ĐỘNG",
        "value": "24/7",
        "highlight": false
      },
      {
        "label": "PHẢN HỒI HỒ SƠ",
        "value": "24 Giờ",
        "highlight": true
      }
    ],
    "badges": [
      {
        "icon": "coffee",
        "text": "Cà phê miễn phí mỗi ca"
      },
      {
        "icon": "award",
        "text": "Phụ cấp ca đêm & thưởng KPI"
      },
      {
        "icon": "shield",
        "text": "BHXH đầy đủ & ESOP quản lý"
      }
    ],
    "heroBadge": "CƠ HỘI NGHỀ NGHIỆP 24/24",
    "heroTitle": "GIA NHẬP ĐỘI NGŨ",
    "showStats": true,
    "showBadges": true,
    "hotlineText": "0906 911 360 (Ms. Huyền)",
    "showHotline": true,
    "hotlineLabel": "Hotline Phòng Tuyển Dụng:",
    "hotlinePhone": "0906 911 360",
    "googleSheetId": "1dt8IW_QR7ap30BaEwPkKNa38QNt0k_i4zpomMlGiKYE",
    "googleSheetUrl": "https://docs.google.com/spreadsheets/d/1dt8IW_QR7ap30BaEwPkKNa38QNt0k_i4zpomMlGiKYE/edit?gid=0#gid=0",
    "showFormInHero": true,
    "googleScriptUrl": "https://script.google.com/macros/s/AKfycbx9o1BAwhYn6xA6voYaJACoRsFtkrSrGrAVUkxyyeTFcYHWLOrUGNACr-82kYCBXF5P/exec",
    "heroDescription": "COFFEE 24/24 chào đón các nhân tài ở mọi vị trí từ Ban Điều Hành, Văn Phòng đến Khối Cửa Hàng Vận Hành 24/7. Môi trường trẻ trung, chế độ đãi ngộ cạnh tranh và lộ trình thăng tiến rõ ràng.",
    "heroTitleHighlight": "COFFEE 24/24",
    "googleDriveFolderId": "1s2L6e8FhQ5rgeYgfIkoHZHTwV8sOOhz-",
    "googleDriveFolderUrl": "https://drive.google.com/drive/folders/1s2L6e8FhQ5rgeYgfIkoHZHTwV8sOOhz-"
  },
  "heroSection": {
    "badge": {
      "text": "COFFEE 24/24 · ENJOY YOUR LIFE",
      "bgColor": "rgba(255, 255, 255, 0.75)",
      "enabled": true,
      "showDot": true,
      "dotColor": "#10b981",
      "textColor": "#704f38"
    },
    "items": [
      {
        "id": 1,
        "desc": "Robusta & Arabica rang mộc nguyên chất, hòa quyện lớp bọt sữa thanh trùng sánh mịn vẽ hình trái tim nghệ thuật.",
        "badge": "Signature",
        "image": "/images/optimized/dishes_1792406173532_rzg1kt5.webp",
        "price": "45.000đ",
        "title": "Coffee",
        "origin": "Cầu Đất Farm",
        "rating": "4.9 ★",
        "subtitle": "The Best For You",
        "drinkName": "Cappuccino Latte Art"
      },
      {
        "id": 2,
        "desc": "Ủ lạnh 24 giờ thơm hương hoa quả nhiệt đới, hòa cùng cam vàng mọng nước mang đến vị chua ngọt thanh khiết.",
        "badge": "Món Mới",
        "image": "/images/optimized/promos_1792406330432_gtr3gbp.webp",
        "price": "49.000đ",
        "title": "Cold Brew",
        "origin": "Đắk Lắk Blend",
        "rating": "5.0 ★",
        "subtitle": "Pure & Refreshing",
        "drinkName": "Cold Brew Cam Vàng"
      },
      {
        "id": 3,
        "desc": "Hạt cà phê nguyên bản Đắk Lắk đậm đà, phối sữa đặc béo ngậy ngọt sâu, tiếp lửa làm việc và sáng tạo xuyên đêm.",
        "badge": "Bestseller",
        "image": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
        "price": "35.000đ",
        "title": "Espresso",
        "origin": "Rang Mộc 100%",
        "rating": "4.9 ★",
        "subtitle": "Wake Up Your Passion",
        "drinkName": "Cà Phê Sữa Đá 24/24"
      }
    ],
    "enabled": true,
    "headline": {
      "size": "large",
      "line1": "Coffee",
      "line2": "The Best For You",
      "effect": "none",
      "enabled": true,
      "animation": "fade_in",
      "colorLine1": "#2b170e",
      "colorLine2": "#3d2215",
      "colorScheme": "classic"
    },
    "ctaButton": {
      "link": "/dathang",
      "text": "Xem Menu",
      "enabled": true,
      "shimmer": true,
      "colorScheme": "espresso"
    },
    "drinkPill": {
      "enabled": true,
      "animation": "float_reverse",
      "drinkName": "CAPPUCCINO LATTE ART",
      "priceText": "45.000đ • Signature"
    },
    "freshBadge": {
      "text": "Pha Tươi 24/7",
      "enabled": true,
      "animation": "float_slow"
    },
    "imageStyle": {
      "blur": 0,
      "scale": 100,
      "shape": "cup_saucer",
      "opacity": 100,
      "contrast": 100,
      "animation": "float_slow",
      "showSteam": true,
      "brightness": 100,
      "saturation": 115,
      "showSaucer": true,
      "showGlowAura": true
    },
    "description": {
      "size": "normal",
      "text": "Robusta & Arabica rang mộc nguyên chất, hòa quyện lớp bọt sữa thanh trùng sánh mịn vẽ hình trái tim nghệ thuật.",
      "color": "#5a4233",
      "enabled": true
    },
    "originBadge": {
      "text": "Cầu Đất Farm",
      "enabled": true,
      "showIcon": true
    },
    "ratingBadge": {
      "rating": "4.9 ★",
      "enabled": true,
      "subtext": "(1.2k+ đánh giá)",
      "animation": "float_reverse"
    }
  },
  "homePosters": [
    {
      "id": "poster-1",
      "cta": "Thử Món Mới",
      "tag": "MÓN MỚI",
      "link": "/dathang",
      "image": "/images/optimized/promos_1792406330432_gtr3gbp.webp",
      "title": "Matcha MK4 Latte & Cold Brew Cam Vàng",
      "discount": "GIẢM 20%"
    },
    {
      "id": "poster-2",
      "cta": "Đặt Combo 69K",
      "tag": "COMBO HOT",
      "link": "/dathang",
      "image": "/images/optimized/dishes_1792406173532_rzg1kt5.webp",
      "title": "Combo Sáng & Đêm Khuya 69K",
      "discount": "CHỈ 69.000đ"
    },
    {
      "id": "poster-3",
      "cta": "Lấy Mã Giảm",
      "tag": "GIỜ VÀNG",
      "link": "/khuyenmai",
      "image": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
      "title": "Happy Hour 16:00 - 19:00 Mỗi Ngày",
      "discount": "GIẢM 40%"
    }
  ],
  "orderOnline": {
    "url": "https://order.ipos.vn/?pos_parent=BRAND-F9PK",
    "enabled": true,
    "openMode": "new_tab",
    "buttonText": "Đặt Món Ngay (iPOS)",
    "branch96D5Url": "https://order.ipos.vn/?pos_parent=BRAND-F9PK",
    "branch413PhiUrl": "https://order.ipos.vn/?pos_parent=BRAND-F9PK",
    "disableLocalMenus": true
  },
  "sideBanners": {
    "left": {
      "desc": "Ủ lạnh 24 giờ thơm mát sảng khoái",
      "link": "/dathang",
      "badge": "NEW",
      "image": "/images/optimized/promos_1792406318618_erer5hh.webp",
      "title": "MÓN MỚI",
      "showDesc": true,
      "subtitle": "Cold Brew Cam Vàng",
      "showBadge": true,
      "showTitle": true,
      "showSubtitle": true
    },
    "right": {
      "desc": "Combo sáng năng lượng chỉ 69K",
      "link": "/khuyenmai",
      "badge": "69K",
      "image": "/images/optimized/promos_1792406324015_rce3jj8.webp",
      "title": "COMBO HOT",
      "showDesc": true,
      "subtitle": "Cà Phê & Croissant",
      "showBadge": true,
      "showTitle": true,
      "showSubtitle": true
    },
    "enabled": false
  },
  "socialMedia": {
    "platforms": [
      {
        "id": "facebook",
        "url": "https://www.facebook.com/coffee2424",
        "desc": "Cập nhật tin tức, sự kiện & hoạt động chi nhánh",
        "name": "Facebook",
        "badge": "Chính thức",
        "color": "#1877F2",
        "handle": "@coffee2424",
        "visible": true,
        "embedUrl": "https://www.facebook.com/coffee2424",
        "isPlaceholder": false
      },
      {
        "id": "tiktok",
        "url": "https://www.tiktok.com/@hethongcoffee2424",
        "desc": "Video pha chế, review không gian & khoảnh khắc 24/24",
        "name": "TikTok",
        "badge": "Kênh TikTok",
        "color": "#000000",
        "handle": "@hethongcoffee2424",
        "visible": true,
        "embedUrl": "https://www.tiktok.com/@hethongcoffee2424",
        "isPlaceholder": false
      },
      {
        "id": "instagram",
        "url": "https://www.instagram.com/coffee2424",
        "desc": "Hình ảnh không gian & feedback từ khách hàng",
        "name": "Instagram",
        "badge": "Sắp ra mắt",
        "color": "#E1306C",
        "handle": "@coffee2424",
        "visible": true,
        "embedUrl": "",
        "isPlaceholder": true,
        "placeholderText": "Chờ nhúng Instagram"
      },
      {
        "id": "threads",
        "url": "https://www.threads.net/@coffee2424",
        "desc": "Chia sẻ tâm sự đêm muộn & giao lưu cộng đồng",
        "name": "Threads",
        "badge": "Sắp ra mắt",
        "color": "#111111",
        "handle": "@coffee2424",
        "visible": true,
        "embedUrl": "",
        "isPlaceholder": true,
        "placeholderText": "Chờ nhúng Threads"
      },
      {
        "id": "youtube",
        "url": "https://www.youtube.com/@coffee2424",
        "desc": "Podcast, âm nhạc lofi & câu chuyện cà phê",
        "name": "YouTube",
        "badge": "Sắp ra mắt",
        "color": "#FF0000",
        "handle": "@coffee2424",
        "visible": true,
        "embedUrl": "",
        "isPlaceholder": true,
        "placeholderText": "Chờ nhúng YouTube"
      },
      {
        "id": "zalo",
        "url": "https://zalo.me/197464281190102692",
        "desc": "Quan tâm Zalo OA để nhận voucher thành viên & giải đáp 24/7",
        "name": "Zalo OA",
        "badge": "Chính thức",
        "color": "#0068FF",
        "handle": "COFFEE 24/24",
        "visible": true,
        "embedUrl": "",
        "isPlaceholder": false
      }
    ],
    "sectionTitle": "FOLLOW OUR JOURNEY · #ENJOYYOURLIFE",
    "sectionSubtitle": "Kết nối cùng cộng đồng COFFEE 24/24"
  },
  "heroHeadline": "COFFEE 24/24",
  "homeSections": [
    {
      "id": "sec-hero",
      "type": "hero",
      "title": "Banner 16:9 Tràn Viền (Full-Bleed Studio)",
      "enabled": true
    },
    {
      "id": "sec-newDishes",
      "type": "newDishes",
      "title": "Món Mới Trình Làng (Poster 3:4)",
      "enabled": true
    },
    {
      "id": "sec-promotions",
      "type": "promotions",
      "title": "Chương Trình Ưu Đãi (Poster 3:4)",
      "enabled": true
    },
    {
      "id": "sec-spaceAmenities",
      "type": "spaceAmenities",
      "title": "Không Gian & Tiện Nghi 24/7",
      "enabled": true
    },
    {
      "id": "sec-offerings",
      "type": "offerings",
      "title": "Coffee 24/24 Bán Gì? (Sân Khấu 7 Nhóm Món)",
      "enabled": false
    },
    {
      "id": "sec-reviews",
      "type": "reviews",
      "title": "Cảm Nhận & Đánh Giá Khách Hàng",
      "enabled": true
    },
    {
      "id": "sec-social",
      "type": "social",
      "title": "Kết Nối Mạng Xã Hội & Fanpage",
      "enabled": true
    }
  ],
  "newDishesList": [
    {
      "id": "dish-1",
      "cta": "Thử Món Mới",
      "tag": "MÓN MỚI",
      "link": "/dathang",
      "image": "/images/optimized/dishes_1792406173532_rzg1kt5.webp",
      "price": "",
      "title": ""
    },
    {
      "id": "dish-2",
      "cta": "Thử Món Mới",
      "tag": "MÓN MỚI",
      "link": "/dathang",
      "image": "/images/optimized/dishes_1792406184326_kvva36f.webp",
      "price": "",
      "title": ""
    },
    {
      "id": "dish-3",
      "cta": "Thử Món Mới",
      "tag": "MÓN MỚI",
      "link": "/dathang",
      "image": "/images/optimized/dishes_1792406189009_5luykyx.webp",
      "price": "",
      "title": ""
    },
    {
      "id": "dish-1792406193028",
      "cta": "Thử Món Mới",
      "tag": "MÓN MỚI",
      "link": "/dathang",
      "image": "/images/optimized/dishes_1792406204620_9xajc2e.webp",
      "price": "",
      "title": ""
    },
    {
      "id": "dish-1792406196378",
      "cta": "Thử Món Mới",
      "tag": "MÓN MỚI",
      "link": "/dathang",
      "image": "/images/optimized/dishes_1792406210235_0s0pfau.webp",
      "price": "",
      "title": ""
    }
  ],
  "offeringsList": [
    {
      "id": "coffee",
      "icon": "Coffee",
      "badge": "100% Rang Mộc · Robusta & Arabica",
      "image": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
      "story": "Chúng tôi tuyển chọn 100% hạt Robusta Đắk Lắk đậm đà và Arabica Cầu Đất thơm nồng nàn, rang mộc nguyên chất không tẩm ướp. Từ phin truyền thống nhỏ từng giọt lắng đọng, espresso chiết xuất chuẩn áp suất, đến Cold Brew ủ lạnh suốt 24 giờ thơm hương hoa quả — tiếp lửa tỉnh táo bền bỉ suốt ngày dài và đêm thâu.",
      "title": "Cà Phê Rang Mộc & Cold Brew 24H",
      "ctaLink": "/dathang",
      "ctaText": "Xem Chi Tiết Món & Đặt Ngay",
      "category": "TỪ CÀ PHÊ RANG MỘC NGUYÊN BẢN",
      "subtitle": "Khởi đầu sự tỉnh táo & tập trung cao độ",
      "tabLabel": "Cà Phê Rang Mộc",
      "highlights": [
        "Phin Nguyên Bản Đậm Đà",
        "Espresso / Latte Pha Máy",
        "Cold Brew Cam Vàng Ủ 24h",
        "Bạc Xỉu 3 Tầng Kem Sữa"
      ]
    },
    {
      "id": "matcha",
      "icon": "Sparkles",
      "badge": "Specialty Grade · Nhập Khẩu Nhật Bản",
      "image": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
      "story": "Dòng bột trà xanh Matcha cao cấp, đặc biệt là Specialty Matcha MK4 tuyển chọn chuẩn vùng Uji (Kyoto). Màu xanh ngọc bích tự nhiên, dồi dào chất chống oxy hóa và hoạt chất L-theanine giúp giải tỏa căng thẳng thần kinh, mang lại trạng thái tập trung sâu êm dịu, sảng khoái mà không cồn cào hay tim đập nhanh.",
      "title": "Matcha Nghệ Nhân & Specialty MK4",
      "ctaLink": "/dathang",
      "ctaText": "Xem Chi Tiết Món & Đặt Ngay",
      "category": "MATCHA & MATCHA MK4 THƯỢNG HẠNG",
      "subtitle": "Tâm trí tĩnh tại, sáng tạo thông suốt",
      "tabLabel": "Matcha & MK4",
      "highlights": [
        "Matcha MK4 Latte Thượng Hạng",
        "Macchiato Kem Muối Biển",
        "Matcha Đá Xay Kem Tuyết",
        "Matcha Sữa Dừa Thanh Mát"
      ]
    },
    {
      "id": "fruit-tea",
      "icon": "Sun",
      "badge": "100% Trái Cây Tươi Trong Ngày",
      "image": "/images/optimized/promos_1792406330432_gtr3gbp.webp",
      "story": "Nấu từ cốt trà Oolong và trà đen hảo hạng ủ lạnh, kết hợp cùng các loại trái cây nhiệt đới tươi rói cắt lát mới mỗi ngày: cam vàng, đào giòn, ổi hồng ruột đỏ, dâu tây và hạt chia hữu cơ. Vị chua ngọt thanh khiết, cung cấp vitamin tự nhiên giúp giải nhiệt tức thì sau nhiều giờ nhìn màn hình laptop.",
      "title": "Trà Trái Cây & Trái Cây Tươi Tự Nhiên",
      "ctaLink": "/dathang",
      "ctaText": "Xem Chi Tiết Món & Đặt Ngay",
      "category": "TRÀ TRÁI CÂY & TRÀ TRÁI CÂY TƯƠI",
      "subtitle": "Năng lượng thanh mát, bừng tỉnh giác quan",
      "tabLabel": "Trà Trái Cây Tươi",
      "highlights": [
        "Trà Đào Cam Sả Hoàng Gia",
        "Trà Ổi Hồng Hạt Chia",
        "Trà Vải Hoa Hồng Tươi Mát",
        "Trà Táo Quế Mật Ong Ấm"
      ]
    },
    {
      "id": "milk-tea",
      "icon": "Heart",
      "badge": "Ủ Cốt Trà Thơm Nức · Chuẩn Gu",
      "image": "/images/optimized/spaces_1792821927554_6lshds3.webp",
      "story": "Chắt lọc từ những búp trà đen và Oolong nướng than hoa thơm nức mũi, kết hợp tỷ lệ vàng cùng sữa tươi béo ngậy vừa vặn mà không ngấy. Topping trân châu hoàng kim dai giòn, thạch phô mai béo ngậy được chế biến thủ công trong ngày, tạo nên ly trà sữa đậm vị ngọt thanh, chuẩn gu các bạn trẻ.",
      "title": "Trà Sữa Đậm Vị Cốt Trà Truyền Thống",
      "ctaLink": "/dathang",
      "ctaText": "Xem Chi Tiết Món & Đặt Ngay",
      "category": "TRÀ SỮA ĐẬM VỊ CỐT TRÀ",
      "subtitle": "Ngọt ngào vỗ về những giờ học nhóm",
      "tabLabel": "Trà Sữa Đậm Vị",
      "highlights": [
        "Trà Sữa Oolong Nướng 24/24",
        "Trà Sữa Thái Xanh Phô Mai",
        "Trà Sữa Lài Kem Trứng Cháy",
        "Topping Trân Châu Hoàng Kim"
      ]
    },
    {
      "id": "cacao",
      "icon": "Flame",
      "badge": "Cacao Đắk Lắk Nguyên Chất",
      "image": "/images/optimized/offerings_1792491923412_qmbuc2p.webp",
      "story": "Bột cacao nguyên chất sánh đặc, giàu magiê và dưỡng chất giúp giải tỏa mệt mỏi thể chất và vỗ về tâm trạng. Dù là một tách cacao nóng hổi bồng bềnh kẹo marshmallow tan chảy lúc 2 giờ sáng hay ly cacao sữa dừa đá xay thơm ngậy, đều đem lại cảm giác bình yên và nguồn năng lượng dồi dào.",
      "title": "Thức Uống Chế Biến Từ Cacao Thơm Béo",
      "ctaLink": "/dathang",
      "ctaText": "Xem Chi Tiết Món & Đặt Ngay",
      "category": "THỨC UỐNG CHẾ BIẾN TỪ CACAO",
      "subtitle": "Vòng tay ấm áp giữa đêm muộn se lạnh",
      "tabLabel": "Cacao Thơm Béo",
      "highlights": [
        "Cacao Nóng Marshmallow Đêm Muộn",
        "Cacao Sữa Dừa Béo Ngậy",
        "Cacao Kem Cheese Béo Mặn",
        "Dark Chocolate Sánh Đậm"
      ]
    },
    {
      "id": "ice-blended",
      "icon": "Wind",
      "badge": "Đá Xay Tuyết Mịn · Bùng Nổ Vị Giác",
      "image": "/images/optimized/spaces_1792821929701_tn5zznd.webp",
      "story": "Dòng thức uống Ice-Blended xay tuyết nhuyễn mịn như nhung, kết hợp cà phê espresso đậm đặc, bánh Oreo giòn rụm hoặc caramel béo ngậy, phủ lớp kem tươi whipping cream bồng bềnh rưới sốt ngọt ngào. Món giải nhiệt sảng khoái lý tưởng giúp bạn nạp năng lượng nhanh và đánh bay cơn buồn ngủ.",
      "title": "Các Món Đá Xay Tuyết Sảng Khoái",
      "ctaLink": "/dathang",
      "ctaText": "Xem Chi Tiết Món & Đặt Ngay",
      "category": "CÁC MÓN ĐÁ XAY SẢNG KHOÁI",
      "subtitle": "Đánh thức tinh thần tức thì",
      "tabLabel": "Món Đá Xay",
      "highlights": [
        "Mocha Frappe Kem Tươi",
        "Caramel Cookies & Cream",
        "Matcha Tuyết Đá Xay",
        "Chocolate Mint Blizzard"
      ]
    },
    {
      "id": "food-service",
      "icon": "UtensilsCrossed",
      "badge": "Bếp Nóng 24/7 · Cứu Đói Xuyên Đêm",
      "image": "/images/optimized/dishes_1792406210235_0s0pfau.webp",
      "story": "Chúng tôi hiểu rằng những giờ chạy deadline hay học nhóm thâu đêm không chỉ cần cà phê, mà cần một chiếc bụng no ấm. Bếp nóng COFFEE 24/24 luôn đỏ lửa 24/7, sẵn sàng phục vụ các món ăn nóng hổi vừa thổi vừa ăn: từ tô mì xào bò rau cải đầy đặn kèm trứng ốp la lòng đào, mì gói xúc xích nước cay ấm lòng 2h sáng, đến bánh mì que Hải Phòng giòn rụm và croissant bơ Pháp nướng nóng giòn tại chỗ.",
      "title": "Bếp Nóng Phục Vụ Các Loại Thức Ăn 24/24",
      "ctaLink": "/dathang",
      "ctaText": "Xem Chi Tiết Món & Đặt Ngay",
      "category": "PHỤC VỤ CÁC LOẠI THỨC ĂN 24/7",
      "subtitle": "Nạp đầy năng lượng ấm bụng để học tập & làm việc thâu đêm",
      "tabLabel": "Thức Ăn Bếp Đêm",
      "highlights": [
        "Mì Xào Bò Trứng Ốp La Lòng Đào",
        "Mì Gói Xúc Xích Siêu Cấp Cay Ấm",
        "Bánh Mì Que Hải Phòng Nóng Giòn",
        "Croissant Bơ Pháp Nướng Tại Chỗ"
      ]
    }
  ],
  "heroBanner16x9": {
    "alt": "COFFEE 24/24 - Không Gian Cà Phê 24/7",
    "link": "/dathang",
    "type": "image",
    "filter": {
      "blur": 0,
      "contrast": 100,
      "vignette": true,
      "brightness": 100,
      "saturation": 100,
      "overlayColor": "#000000",
      "overlayDarkness": 64
    },
    "layers": [
      {
        "x": 52.4,
        "y": 46.9,
        "id": "text-1792403140582",
        "link": "/dathang",
        "text": "COFFEE 24/24",
        "type": "text",
        "color": "#ffffff",
        "locked": false,
        "zIndex": 1,
        "bgBadge": "none",
        "shadowX": 0,
        "shadowY": 4,
        "visible": true,
        "fontSize": 70,
        "rotation": 0,
        "animation": "none",
        "fontStyle": "normal",
        "textAlign": "center",
        "fontFamily": "Oswald",
        "fontWeight": "800",
        "lineHeight": 1.2,
        "shadowBlur": 14,
        "shadowType": "deep",
        "shadowColor": "rgba(0,0,0,0.7)",
        "letterSpacing": 2,
        "textTransform": "uppercase",
        "textDecoration": "none"
      },
      {
        "x": 52,
        "y": 36.5,
        "id": "text-1792403150464",
        "link": "/dathang",
        "text": "Welcome To",
        "type": "text",
        "color": "#ffffff",
        "locked": false,
        "zIndex": 2,
        "bgBadge": "none",
        "shadowX": 0,
        "shadowY": 4,
        "visible": true,
        "fontSize": 74,
        "rotation": 0,
        "animation": "float",
        "fontStyle": "normal",
        "textAlign": "center",
        "fontFamily": "Great Vibes",
        "fontWeight": "800",
        "lineHeight": 1.2,
        "shadowBlur": 14,
        "shadowType": "deep",
        "shadowColor": "rgba(0,0,0,0.7)",
        "letterSpacing": 2,
        "textTransform": "none",
        "textDecoration": "none"
      }
    ],
    "mediaUrl": "/images/optimized/hero_hero_banner_16x9.webp",
    "fixedBackground": false,
    "mobileAspectRatio": "full"
  },
  "hotlineGeneral": "0906 916 816",
  "promotionsList": [
    {
      "id": "promo-1792768722198",
      "cta": "",
      "tag": "Hội Viên",
      "code": "",
      "link": "/khuyenmai",
      "badge": "HỘI VIÊN ⭐",
      "image": "/images/optimized/promos_1792768754241_q8nvw83.webp",
      "title": "Tích điểm hội viên",
      "category": "all",
      "discount": "GIẢM TỚI 15%",
      "subtitle": "Khung giờ vàng & ưu đãi • 24/24",
      "condition": "Áp dụng tất cả chi nhánh",
      "showCtaBtn": false,
      "validUntil": "",
      "description": " UỐNG CÀ PHÊ MỖI NGÀY – TÍCH ĐIỂM NGAY, NHẬN ƯU ĐÃI ĐẾN 15%!\nDành riêng cho những tín đồ cà phê và khách hàng thân thiết của Coffee 2424, chương trình Tích Điểm Hội Viên đã chính thức khởi động trở lại! Mỗi ly nước bạn thưởng thức đều mang về những điểm số tích lũy để đổi lấy đặc quyền giảm giá cực sốc trên toàn hệ thống.\n\n🎁 BẢNG ĐẶC QUYỀN HỘI VIÊN COFFEE 24/24\nChỉ cần tích lũy đủ điểm, bạn sẽ nhận được mức giảm giá trực tiếp trên tổng hóa đơn cho những lần ghé thăm tiếp theo:\n\nMốc 300 Điểm: Giảm ngay 5% trên tổng hóa đơn.\n\nMốc 600 Điểm: Giảm ngay 10% trên tổng hóa đơn.\n\nMốc 900 Điểm: Giảm tối đa 15% trên tổng hóa đơn.\n\n📲 CÁCH THỨC TÍCH ĐIỂM CỰC KỲ ĐƠN GIẢN\nKhông cần cài đặt ứng dụng phức tạp, không lo quên mang thẻ cứng! Bạn chỉ cần thực hiện 2 bước đơn giản sau:\n\nGọi món tại quầy thu ngân ở bất kỳ chi nhánh nào của Coffee 24/24.\n\nĐọc Số Điện Thoại cho nhân viên thu ngân trước khi thanh toán. Hệ thống sẽ tự động ghi nhận và cộng điểm vào tài khoản hội viên của bạn ngay lập tức!\n\n📌 MỘT SỐ LƯU Ý KHI SỬ DỤNG ƯU ĐÃI\nPhạm vi áp dụng:\n\nÁp dụng cho tất cả các món trong menu (Cà phê, trà, đá xay, bánh ngọt...).\n\nÁp dụng đồng bộ trên toàn bộ chi nhánh thuộc hệ thống Coffee 2424.\n\nĐiều kiện chương trình:\n\nKHÔNG áp dụng cho các món đang nằm trong danh mục giảm giá/flash sale.\n\nKHÔNG áp dụng chồng chéo (đồng thời) với các chương trình khuyến mãi hoặc voucher ưu đãi khác.\n\n👉 Ghé ngay chi nhánh Coffee 2424 gần nhất, thưởng thức hương vị cà phê đậm đà và bắt đầu tích điểm hội viên ngay hôm nay!",
      "showCopyBtn": false,
      "discountValue": "Giảm tới 15%",
      "showVoucherCode": false
    },
    {
      "id": "promo-1",
      "cta": "",
      "tag": "Giờ vàng đồng giá",
      "code": "",
      "link": "/dathang",
      "badge": "HOT DEAL 🔥",
      "image": "/images/optimized/promos_1792406318618_erer5hh.webp",
      "title": "Cà phê sữa - Cà phê đá",
      "category": "drinks",
      "discount": "CHỈ 25.000đ",
      "subtitle": "04:00 - 10:00 Thứ 2 tới Thứ 6",
      "condition": "Áp dụng trên toàn hệ thống 2 chi nhánh 413PHI & 96D5 hoặc đặt món online.",
      "showCtaBtn": false,
      "validUntil": "04:00 - 10:00 Thứ 2 tới Thứ 6",
      "description": "Nạp năng lượng chiều muộn cùng ưu đãi giảm giá 40% cho toàn bộ Cà Phê Mộc, Cold Brew Cam Vàng, Trà Đào Cam Sả và Trà Sữa Ô Long.",
      "showCopyBtn": false,
      "usedPercent": 86,
      "discountValue": "Đồng giá 25K",
      "remainingCount": 28,
      "showVoucherCode": false
    },
    {
      "id": "promo-2",
      "cta": "Xem Chi Tiết",
      "tag": "Combo cú đêm",
      "code": "COMBO69K",
      "link": "/khuyenmai",
      "badge": "CÚ ĐÊM TIẾT KIỆM 🌙",
      "image": "/images/optimized/promos_1792406324015_rce3jj8.webp",
      "title": "Combo cà phê + Mỳ ly",
      "category": "night",
      "discount": "Giá hời ",
      "subtitle": "Tiếp sức chạy deadline & học nhóm xuyên đêm",
      "condition": "Dành riêng cho khách ngồi học bài, làm việc xuyên đêm hoặc giao hàng đêm.",
      "showCtaBtn": false,
      "validUntil": "22:00 - 06:00 Sáng Hôm Sau",
      "description": "1 Ly Cà Phê Sữa Đá / Đen Phin truyền thống + 1 Bánh Croissant nướng bơ Pháp ngàn lớp nóng giòn rụm với mức giá trợ giá chỉ 69K (giá gốc 104K).",
      "showCopyBtn": false,
      "usedPercent": 92,
      "discountValue": "Tiết kiệm 35K",
      "remainingCount": 15,
      "showVoucherCode": false
    },
    {
      "id": "promo-3",
      "cta": "Xem Chi Tiết",
      "tag": "Combo sáng",
      "code": "CUUDOI79",
      "link": "/khuyenmai",
      "badge": "BEST COMBO ĐÊM 🍳",
      "image": "/images/optimized/promos_1792406330432_gtr3gbp.webp",
      "title": "Combo cà phê + ăn sáng",
      "category": "combo",
      "discount": "Giá hời",
      "subtitle": "Nóng hổi, no bụng, bừng tỉnh năng lượng 2h sáng",
      "condition": "Phục vụ nóng hổi tại chỗ 24/24 tại 413 Phan Huy Ích và 96 D5.",
      "showCtaBtn": false,
      "validUntil": "Cả ngày & đêm 24/24",
      "description": "Dĩa Mì xào thịt bò mềm ngọt, rau cải giòn mướt kèm trứng ốp la lòng đào vàng ươm bốc khói + 1 Ly Cà phê sữa phin đậm đà. Đủ năng lượng cày đồ án đến sáng.",
      "showCopyBtn": false,
      "usedPercent": 78,
      "discountValue": "Tiết kiệm 40K",
      "remainingCount": 35,
      "showVoucherCode": false
    }
  ],
  "reviewsSection": {
    "badge": "CẢM NHẬN THỰC TẾ",
    "title": "Khách Hàng Đánh Giá",
    "enabled": true,
    "subtitle": "Hơn 3000 đánh giá 5 sao từ cộng đồng học sinh, sinh viên các trường đại học lân cận, lập trình viên và giới freelancer chạy deadline thâu đêm.",
    "showBadge": true,
    "highlightTitle": "Như Thế Nào Về Chúng Tôi?",
    "googleRatingText": "4.9 / 5.0 ⭐ trên Google Maps (3000+ đánh giá)",
    "showGoogleRating": true
  },
  "spaceAmenities": {
    "chips": [
      {
        "id": "chip-1",
        "icon": "zap",
        "color": "amber",
        "title": "Ổ Điện Bố Trí Ở Tất  Cả Bàn Ghế"
      },
      {
        "id": "chip-2",
        "icon": "compass",
        "color": "emerald",
        "title": "Không Gian Rộng Rãi"
      },
      {
        "id": "chip-3",
        "icon": "sun",
        "color": "orange",
        "title": "Ánh Sáng Dịu Nhẹ"
      },
      {
        "id": "chip-4",
        "icon": "volume2",
        "color": "indigo",
        "title": "Âm Thanh Yên Tĩnh"
      },
      {
        "id": "chip-5",
        "icon": "wind",
        "color": "teal",
        "title": "Nhiệt Độ Mát Mẻ"
      }
    ],
    "quote": "Với không gian rộng rãi, ánh sáng dịu nhẹ, âm thanh yên tĩnh, nhiệt độ phòng mát mẻ, và hệ thống ổ điện được trang bị ở tất cả các vị trí có bàn ghế, đảm bảo không gian làm việc và học tập thuận tiện cho khách hàng.",
    "title": "Không Gian Lý Tưởng Cho",
    "photos": [
      {
        "id": "photo-1",
        "image": "/images/optimized/spaces_1792821927554_6lshds3.webp",
        "title": "Bàn ghế đa dạng từ ngồi đơn tới nhóm"
      },
      {
        "id": "photo-2",
        "image": "/images/optimized/spaces_1792821928269_0j9hz73.webp",
        "title": "Góc Chạy Deadline Yên Tĩnh"
      },
      {
        "id": "photo-3",
        "image": "/images/optimized/spaces_1792821928953_teoz7wd.webp",
        "title": "Ánh Sáng Dịu Nhẹ"
      },
      {
        "id": "photo-4",
        "image": "/images/optimized/spaces_1792821929701_tn5zznd.webp",
        "title": "Sofa Thư Giãn & Xả Stress"
      }
    ],
    "enabled": true,
    "highlightTitle": "Học Tập & Làm Việc"
  },
  "announcementBar": {
    "text": "⚡ Thưởng thức bộ sưu tập cà phê mộc & specialty mới nhất tại Coffee 24/24!",
    "enabled": false,
    "linkPath": "/dathang"
  },
  "glassBackground": {
    "blur": 6,
    "image": "/images/optimized/hero_hero_banner_16x9.webp",
    "preset": "caudat_farm",
    "enabled": true,
    "opacity": 0.97,
    "contrast": 105,
    "saturate": 110,
    "animation": "none",
    "glassBlur": 16,
    "brightness": 95,
    "overlayColor": "#ede6dc",
    "glassBgOpacity": 0.24,
    "overlayOpacity": 0.3,
    "showAmbientOrbs": true,
    "glassBorderOpacity": 0.65
  },
  "heroSubheadline": "Hương vị cà phê nguyên bản, đậm đà và tinh tế.",
  "whatsNewSection": {
    "badge": "Món Mới & Ưu Đãi",
    "title": "Món Mới Trình Làng &",
    "enabled": true,
    "subtitle": "Cập nhật món mới và ưu đãi nổi bật dành cho học tập & làm việc.",
    "highlightTitle": "Ưu Đãi Đặc Quyền"
  },
  "bonusPromoBanner": {
    "desc": "Khám phá thêm mã Mua 3 Tặng 1 cho nhóm học, voucher 40K bạn mới và miễn phí ship đêm khuya tại Trang Khuyến Mãi.",
    "title": "Bạn Cần Không Gian Xuyên Đêm & Ưu Đãi Nhóm?",
    "enabled": true,
    "showDesc": true,
    "badgeText": "Cộng Đồng Cày Deadline & Học Nhóm 24/24",
    "showBadge": true,
    "showTitle": true,
    "buttonLink": "/khuyenmai",
    "buttonText": "Xem Trọn Bộ Ưu Đãi",
    "showButton": true
  },
  "newDishesSection": {
    "badge": "MENU MỚI TRÌNH LÀNG",
    "title": "Món Mới Nổi Bật",
    "enabled": true,
    "subtitle": "Khám phá các thức uống sáng tạo và bánh nướng tươi ngon vừa ra mắt tại COFFEE 24/24.",
    "showBadge": true,
    "highlightTitle": "Đánh Thức Vị Giác"
  },
  "offeringsSection": {
    "quote": "Chúng tôi có bán nhiều loại thức uống từ cà phê, matcha, matcha mk4, trà trái cây, trà trái cây tươi, trà sữa, thức uống chế biến từ cacao, các món đá xay, và phục vụ các loại thức ăn.",
    "title": "COFFEE 24/24 BÁN GÌ?",
    "enabled": true
  },
  "promotionsSection": {
    "badge": "ƯU ĐÃI ĐẶC QUYỀN",
    "title": "Chương Trình Ưu Đãi",
    "enabled": true,
    "subtitle": "Tổng hợp các chương trình giảm giá, combo tiết kiệm và giờ vàng ưu đãi dành cho học sinh, sinh viên và cộng đồng chạy deadline.",
    "showBadge": true,
    "highlightTitle": "Dành Riêng Cho Bạn"
  },
  "checkinHashtagBanner": {
    "desc": "Gắn thẻ @coffee2424 trên Instagram hoặc TikTok để nhận ngay voucher giảm 20% cho lần ghé quán tiếp theo.",
    "title": "Ghé quán & Check-in cùng hashtag",
    "enabled": true,
    "hashtag1": "#Coffee2424",
    "hashtag2": "#ThucCungDamMe",
    "showDesc": true,
    "showTitle": true,
    "highlightTag": "#Coffee2424",
    "showHashtags": true
  },
  "promotionsPageConfig": {
    "hero": {
      "badge": "Đặc Quyền Của Bạn Khi  Đến 24/24",
      "stats": [
        {
          "id": "stat-1",
          "label": "Đang triển khai",
          "number": "6+ Deals"
        },
        {
          "id": "stat-2",
          "label": "Chiết khấu trực tiếp",
          "number": "Tới 33%"
        },
        {
          "id": "stat-3",
          "label": "Mở cửa ngày lẫn đêm",
          "number": "24h"
        },
        {
          "id": "stat-4",
          "label": "",
          "number": ""
        }
      ],
      "title": "ƯU ĐÃI ĐỘC QUYỀN",
      "ctaLink": "/dathang",
      "ctaText": "ĐẶT MÓN ",
      "enabled": true,
      "customImage": "",
      "description": "Tích điểm giảm giá tới 15%. Giờ Vàng giảm giá tới 33%, combo Cú Đêm 42K. Thưởng thức trọn vẹn menu cà phê rang mộc nguyên chất 24/7 không lo về giá!",
      "customCardTag": "",
      "secondaryText": "Xem Danh Sách Voucher",
      "customCardCode": "",
      "highlightTitle": "",
      "customCardTitle": "",
      "featuredPromoId": "",
      "showVoucherCode": true,
      "showFloatingCard": true,
      "customCardDiscount": "",
      "customCardSubtitle": "",
      "customCardValidUntil": ""
    },
    "hotline": {
      "desc": "Liên hệ hotline chăm sóc khách hàng 24/7: 0906 916 816 hoặc ghé trực tiếp chi nhánh gần nhất.",
      "phone": "0906 916 816",
      "title": "Bạn Có Câu Hỏi Về Mã Ưu Đãi Hoặc Cần Đặt Bàn Nhóm?",
      "ctaLink": "/cuahang",
      "ctaText": "TỚI QUÁN TRẢI NGHIỆM NGAY",
      "enabled": true,
      "phoneLink": "tel:0906916816"
    },
    "guideSteps": {
      "badge": "CÁCH THỨC ÁP DỤNG",
      "steps": [
        {
          "id": "step-1",
          "desc": "Chọn voucher phù hợp với nhu cầu và nhấn nút \"Chép mã\" hoặc \"Dùng ngay\" để hệ thống tự động lưu mã vào bộ nhớ.",
          "step": "01",
          "color": "#2b170e",
          "title": "Lưu Mã Ưu Đãi"
        },
        {
          "id": "step-2",
          "desc": "Khám phá thực đơn Cà Phê Rang Mộc, Cold Brew Cam Vàng, Bánh Nướng Giòn hoặc Mì Xào Bếp Đêm rồi thêm vào giỏ hàng.",
          "step": "02",
          "color": "#8c5932",
          "title": "Chọn Thức Uống & Món Ăn"
        },
        {
          "id": "step-3",
          "desc": "Tại bước xác nhận đơn, dán mã đã sao chép để được giảm giá trực tiếp vào hóa đơn và nhận đồ uống trong 15-25 phút!",
          "step": "03",
          "color": "#047857",
          "title": "Áp Mã & Thưởng Thức"
        }
      ],
      "title": "3 Bước Sử Dụng Voucher Cực Dễ Dàng",
      "enabled": false,
      "description": "Chỉ với vài thao tác đơn giản, bạn sẽ nhận ngay ưu đãi giảm giá tốt nhất khi đặt món trực tuyến hoặc thưởng thức tại quán."
    },
    "commitments": {
      "badge": "Chuẩn Mực Phục Vụ 24/7",
      "items": [
        {
          "id": "com-1",
          "desc": "100% hạt Robusta & Arabica chọn lọc từ nông trại Đắk Lắk & Cầu Đất, rang mộc chuẩn vị không phụ gia.",
          "title": "Rang Mộc Nguyên Chất"
        },
        {
          "id": "com-2",
          "desc": "Mì xào bò bốc khói, trứng ốp la, bánh nướng giòn rụm phục vụ cả ngày lẫn đêm không tính phụ thu giờ khuya.",
          "title": "Bếp Nóng 24/24"
        },
        {
          "id": "com-3",
          "desc": "Đường truyền internet cáp quang tốc độ cao, ổ cắm điện cắm sạc laptop và điện thoại tại từng vị trí ngồi.",
          "title": "Wifi 500Mbps & Ổ Sạc"
        },
        {
          "id": "com-4",
          "desc": "Đội ngũ giao nhận hỏa tốc chuyên nghiệp khắp khu vực Phú Nhuận, Gò Vấp và Bình Thạnh trong đêm.",
          "title": "Giao Hỏa Tốc 25 Phút"
        }
      ],
      "title": "Không Chỉ Là Cà Phê,",
      "enabled": true,
      "description": "Cho dù bạn cần một không gian yên tĩnh cày deadline lúc 2 giờ sáng, tụ họp học nhóm hay một ly cà phê mộc đậm đà khởi đầu ngày mới — COFFEE 24/24 luôn sẵn sàng chào đón bạn.",
      "highlightTitle": "Đó Là Trạm Năng Lượng 24/24",
      "primaryBtnLink": "/dathang",
      "primaryBtnText": "Đặt Món Ngay Bây Giờ",
      "secondaryBtnLink": "/gioithieu",
      "secondaryBtnText": "Xem Không Gian Quán"
    }
  }
};

export function updateDocumentFavicon(logoUrl) {
  if (typeof document === 'undefined') return;
  const targetUrl = rewriteMediaUrl(logoUrl || '/images/optimized/general_logo_cloud.webp');
  let link = document.querySelector("link[rel*='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.getElementsByTagName('head')[0].appendChild(link);
  }
  link.href = targetUrl;
}

export function getSiteConfig() {
  try {
    let saved = localStorage.getItem(STORAGE_KEY);
    if (!saved && isLocalhost) {
      saved = localStorage.getItem('coffee2424_site_config');
      if (saved) {
        try {
          localStorage.setItem(STORAGE_KEY, saved);
        } catch (_) {}
      }
    }
    let parsed = {};
    if (saved) {
      try {
        parsed = JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing site config:', e);
      }
    }

    const customLeftImg = localStorage.getItem('coffee2424_banner_left_img');
    const customRightImg = localStorage.getItem('coffee2424_banner_right_img');

    const leftConfig = {
      ...DEFAULT_SITE_CONFIG.sideBanners.left,
      ...(parsed.sideBanners?.left || {})
    };
    const rightConfig = {
      ...DEFAULT_SITE_CONFIG.sideBanners.right,
      ...(parsed.sideBanners?.right || {})
    };

    // Restore custom images if stored in dedicated keys
    if (customLeftImg && (leftConfig.image === '__STORED_LEFT__' || !leftConfig.image || leftConfig.image === '/images/optimized/promos_1792406318618_erer5hh.webp')) {
      leftConfig.image = customLeftImg;
    }
    if (customRightImg && (rightConfig.image === '__STORED_RIGHT__' || !rightConfig.image || rightConfig.image === '/images/optimized/promos_1792406324015_rce3jj8.webp')) {
      rightConfig.image = customRightImg;
    }

    // Auto-upgrade to vertical poster images if still pointing to old small images
    if (leftConfig.image === '/images/optimized/dishes_1792406173532_rzg1kt5.webp' || !leftConfig.image) {
      leftConfig.image = customLeftImg || '/images/optimized/promos_1792406318618_erer5hh.webp';
    }
    if (rightConfig.image === '/images/optimized/promos_1792406330432_gtr3gbp.webp' || !rightConfig.image) {
      rightConfig.image = customRightImg || '/images/optimized/promos_1792406324015_rce3jj8.webp';
    }

    const updatedSlogan = (!parsed.slogan || parsed.slogan === 'Thức Cùng Đam Mê' || parsed.slogan === 'En Joy Your Life') ? 'Enjoy Your Life' : parsed.slogan;

    // Chuẩn hóa sang 6 trang riêng biệt độc lập
    let currentNavMenu = parsed.navMenu || DEFAULT_SITE_CONFIG.navMenu;
    if (currentNavMenu.length !== 6 || currentNavMenu.some(item => item.path === '/ve-coffee-24-24')) {
      currentNavMenu = DEFAULT_SITE_CONFIG.navMenu;
      try {
        const toSave = { ...parsed, navMenu: currentNavMenu };
        localStorage.setItem('coffee2424_site_config', JSON.stringify(toSave));
      } catch (err) {
        console.warn('Could not auto-upgrade navMenu cache:', err);
      }
    }

    // Restore custom Zalo QR code if stored in dedicated key
    const customZaloQr = localStorage.getItem('coffee2424_zalo_qr_img');
    const zaloConfig = {
      ...DEFAULT_SITE_CONFIG.zaloOA,
      ...(parsed.zaloOA || {})
    };
    if (customZaloQr && (zaloConfig.qrImage === '__STORED_ZALO_QR__' || !zaloConfig.qrImage)) {
      zaloConfig.qrImage = customZaloQr;
    }

    // Merge Social Media platforms
    let socialConfig = {
      ...DEFAULT_SITE_CONFIG.socialMedia,
      ...(parsed.socialMedia || {})
    };
    if (!socialConfig.platforms || socialConfig.platforms.length === 0) {
      socialConfig.platforms = DEFAULT_SITE_CONFIG.socialMedia.platforms;
    } else {
      // Ensure all 5 platforms exist even if user loaded an older config
      const existingIds = new Set(socialConfig.platforms.map(p => p.id));
      DEFAULT_SITE_CONFIG.socialMedia.platforms.forEach(defPlatform => {
        if (!existingIds.has(defPlatform.id)) {
          socialConfig.platforms.push(defPlatform);
        }
      });
    }

    // Restore custom glass background image if stored
    const customGlassBgImg = localStorage.getItem('coffee2424_glass_bg_img');
    const glassBgConfig = {
      ...DEFAULT_SITE_CONFIG.glassBackground,
      ...(parsed.glassBackground || {})
    };
    if (customGlassBgImg && (glassBgConfig.image === '__STORED_GLASS_BG__' || !glassBgConfig.image)) {
      glassBgConfig.image = customGlassBgImg;
    } else if (glassBgConfig.image === '__STORED_GLASS_BG__') {
      glassBgConfig.image = DEFAULT_SITE_CONFIG.glassBackground.image;
    }

    const heroConfig = {
      ...DEFAULT_SITE_CONFIG.heroSection,
      ...(parsed.heroSection || {}),
      badge: {
        ...DEFAULT_SITE_CONFIG.heroSection.badge,
        ...(parsed.heroSection?.badge || {})
      },
      headline: {
        ...DEFAULT_SITE_CONFIG.heroSection.headline,
        ...(parsed.heroSection?.headline || {})
      },
      description: {
        ...DEFAULT_SITE_CONFIG.heroSection.description,
        ...(parsed.heroSection?.description || {})
      },
      ctaButton: {
        ...DEFAULT_SITE_CONFIG.heroSection.ctaButton,
        ...(parsed.heroSection?.ctaButton || {})
      },
      originBadge: {
        ...DEFAULT_SITE_CONFIG.heroSection.originBadge,
        ...(parsed.heroSection?.originBadge || {})
      },
      ratingBadge: {
        ...DEFAULT_SITE_CONFIG.heroSection.ratingBadge,
        ...(parsed.heroSection?.ratingBadge || {})
      },
      freshBadge: {
        ...DEFAULT_SITE_CONFIG.heroSection.freshBadge,
        ...(parsed.heroSection?.freshBadge || {})
      },
      drinkPill: {
        ...DEFAULT_SITE_CONFIG.heroSection.drinkPill,
        ...(parsed.heroSection?.drinkPill || {})
      },
      imageStyle: {
        ...DEFAULT_SITE_CONFIG.heroSection.imageStyle,
        ...(parsed.heroSection?.imageStyle || {})
      },
      items: (parsed.heroSection?.items && parsed.heroSection.items.length > 0)
        ? parsed.heroSection.items
        : DEFAULT_SITE_CONFIG.heroSection.items
    };

    const customHeroBannerMedia = localStorage.getItem('coffee2424_hero_banner_media');
    const heroBannerConfig = {
      ...DEFAULT_SITE_CONFIG.heroBanner16x9,
      ...(parsed.heroBanner16x9 || {})
    };
    // Luôn ưu tiên ảnh thật người dùng đã tải lên, tuyệt đối không dùng ảnh mẫu
    if (customHeroBannerMedia && customHeroBannerMedia !== '__STORED_HERO_MEDIA__') {
      heroBannerConfig.mediaUrl = rewriteMediaUrl(customHeroBannerMedia);
    }

    // Restore custom logo if stored in dedicated key
    const customLogo = localStorage.getItem('coffee2424_brand_logo_img');
    let resolvedLogo = rewriteMediaUrl(customLogo || parsed.logo || DEFAULT_SITE_CONFIG.logo || '/images/optimized/general_logo_cloud.webp');
    updateDocumentFavicon(resolvedLogo);

    const orderOnlineConfig = {
      ...DEFAULT_SITE_CONFIG.orderOnline,
      ...(parsed.orderOnline || {})
    };
    // Tự động chuyển link KiotViet cũ sang iPOS mới nếu dữ liệu cache/cloud chưa cập nhật
    if (!orderOnlineConfig.url || orderOnlineConfig.url.includes('web-store.online')) {
      orderOnlineConfig.url = DEFAULT_ORDER_URL;
      orderOnlineConfig.branch96D5Url = DEFAULT_ORDER_URL;
      orderOnlineConfig.branch413PhiUrl = DEFAULT_ORDER_URL;
      orderOnlineConfig.buttonText = 'Đặt Món Ngay (iPOS)';
    }

    // Đồng bộ trạng thái hiển thị của khối Món Mới (newDishes) theo cấu hình người dùng lưu
    const isNewDishesExplicitlyEnabled = parsed.newDishesSection?.enabled !== false;
    let resolvedHomeSections = (Array.isArray(parsed.homeSections) && parsed.homeSections.length > 0)
      ? parsed.homeSections
      : (DEFAULT_SITE_CONFIG.homeSections || []);

    resolvedHomeSections = resolvedHomeSections.map(sec => {
      if (sec.type === 'newDishes' || sec.id === 'sec-newDishes') {
        return { ...sec, enabled: isNewDishesExplicitlyEnabled };
      }
      if (sec.type === 'promotions' || sec.id === 'sec-promotions') {
        const isPromotionsExplicitlyEnabled = parsed.promotionsSection?.enabled !== false;
        return { ...sec, enabled: isPromotionsExplicitlyEnabled && sec.enabled !== false };
      }
      if (orderOnlineConfig.disableLocalMenus !== false && (sec.type === 'offerings' || sec.id === 'sec-offerings')) {
        return { ...sec, enabled: false };
      }
      return sec;
    });

    const resolvedNewDishes = (Array.isArray(parsed.newDishesList) && parsed.newDishesList.length > 0)
      ? parsed.newDishesList
      : (DEFAULT_SITE_CONFIG.newDishesList || []);

    const resolvedPromotions = (Array.isArray(parsed.promotionsList) && parsed.promotionsList.length > 0)
      ? parsed.promotionsList
          .filter(item => !['promo-4', 'promo-5', 'promo-6'].includes(item.id))
          .map(item => {
            const matchDefault = DEFAULT_SITE_CONFIG.promotionsList.find(d => d.id === item.id) || {};
            const mergedItem = {
              ...matchDefault,
              ...item
            };
            // Tự động làm sạch dữ liệu mẫu cũ "GIẢM 40%" nếu còn tồn đọng trong LocalStorage của trình duyệt
            if (mergedItem.id === 'promo-1' && (mergedItem.title === 'GIẢM 40% TẤT CẢ ĐỒ UỐNG' || mergedItem.discount === 'GIẢM 40%')) {
              mergedItem.title = matchDefault.title || 'Cà phê sữa - Cà phê đá';
              mergedItem.discount = matchDefault.discount || 'CHỈ 25.000đ';
              mergedItem.tag = matchDefault.tag || 'Giờ vàng đồng giá';
            }
            return mergedItem;
          })
      : (DEFAULT_SITE_CONFIG.promotionsList || []);

    // Restore custom space amenities photos and titles from dedicated keys if stored
    let rawSpaceConfig = parsed.spaceAmenities || DEFAULT_SITE_CONFIG.spaceAmenities;
    const spaceBackupStr = localStorage.getItem('coffee2424_space_amenities_backup');
    if (spaceBackupStr) {
      try {
        const parsedBackup = JSON.parse(spaceBackupStr);
        if (parsedBackup && typeof parsedBackup === 'object') {
          rawSpaceConfig = { ...rawSpaceConfig, ...parsedBackup };
        }
      } catch (_) {}
    }

    const defaultSpacePhotos = DEFAULT_SITE_CONFIG.spaceAmenities?.photos || [];
    const baseSpacePhotos = (Array.isArray(rawSpaceConfig.photos) && rawSpaceConfig.photos.length > 0)
      ? rawSpaceConfig.photos
      : defaultSpacePhotos;

    const resolvedSpacePhotos = baseSpacePhotos.map((photo, idx) => {
      const storedImg = localStorage.getItem(`coffee2424_space_photo_${idx}`);
      const storedTitle = localStorage.getItem(`coffee2424_space_title_${idx}`);
      let finalImg = photo.image;
      if (storedImg) {
        finalImg = storedImg;
      } else if (finalImg === `__STORED_SPACE_PHOTO_${idx}__` || !finalImg) {
        finalImg = storedImg || defaultSpacePhotos[idx]?.image || '/images/optimized/branches_1792826467238_mtv44l2.webp';
      }
      return {
        ...photo,
        id: photo.id || `photo-${idx + 1}`,
        title: storedTitle || photo.title || defaultSpacePhotos[idx]?.title || `Góc Không Gian #${idx + 1}`,
        image: finalImg
      };
    });

    const resolvedSpaceAmenities = {
      ...DEFAULT_SITE_CONFIG.spaceAmenities,
      ...(rawSpaceConfig || {}),
      chips: (Array.isArray(rawSpaceConfig.chips) && rawSpaceConfig.chips.length > 0)
        ? rawSpaceConfig.chips
        : DEFAULT_SITE_CONFIG.spaceAmenities.chips,
      photos: resolvedSpacePhotos
    };

    return rewriteSupabaseMediaUrls({
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      spaceAmenities: resolvedSpaceAmenities,
      logo: resolvedLogo,
      favicon: resolvedLogo,
      orderOnline: orderOnlineConfig,
      navMenu: currentNavMenu,
      slogan: updatedSlogan,
      socialMedia: socialConfig,
      zaloOA: zaloConfig,
      heroSection: heroConfig,
      heroBanner16x9: heroBannerConfig,
      glassBackground: glassBgConfig,
      newDishesList: resolvedNewDishes,
      promotionsList: resolvedPromotions,
      aboutPage: {
        ...DEFAULT_SITE_CONFIG.aboutPage,
        ...(parsed.aboutPage || {})
      },
      bonusPromoBanner: {
        ...DEFAULT_SITE_CONFIG.bonusPromoBanner,
        ...(parsed.bonusPromoBanner || {})
      },
      checkinHashtagBanner: {
        ...DEFAULT_SITE_CONFIG.checkinHashtagBanner,
        ...(parsed.checkinHashtagBanner || {})
      },
      sideBanners: {
        enabled: parsed.sideBanners?.enabled !== undefined ? parsed.sideBanners.enabled : DEFAULT_SITE_CONFIG.sideBanners.enabled,
        left: leftConfig,
        right: rightConfig
      },
      homeSections: resolvedHomeSections,
      careersPage: {
        ...DEFAULT_SITE_CONFIG.careersPage,
        ...(parsed.careersPage || {})
      },
      offeringsSection: {
        ...DEFAULT_SITE_CONFIG.offeringsSection,
        ...(parsed.offeringsSection || {})
      },
      offeringsList: (Array.isArray(parsed.offeringsList) && parsed.offeringsList.length > 0)
        ? parsed.offeringsList
        : DEFAULT_SITE_CONFIG.offeringsList,
      promotionsPageConfig: {
        hero: {
          ...DEFAULT_SITE_CONFIG.promotionsPageConfig.hero,
          ...(parsed.promotionsPageConfig?.hero || {})
        },
        guideSteps: {
          ...DEFAULT_SITE_CONFIG.promotionsPageConfig.guideSteps,
          ...(parsed.promotionsPageConfig?.guideSteps || {}),
          steps: (Array.isArray(parsed.promotionsPageConfig?.guideSteps?.steps) && parsed.promotionsPageConfig.guideSteps.steps.length > 0)
            ? parsed.promotionsPageConfig.guideSteps.steps
            : DEFAULT_SITE_CONFIG.promotionsPageConfig.guideSteps.steps
        },
        commitments: {
          ...DEFAULT_SITE_CONFIG.promotionsPageConfig.commitments,
          ...(parsed.promotionsPageConfig?.commitments || {}),
          items: (Array.isArray(parsed.promotionsPageConfig?.commitments?.items) && parsed.promotionsPageConfig.commitments.items.length > 0)
            ? parsed.promotionsPageConfig.commitments.items
            : DEFAULT_SITE_CONFIG.promotionsPageConfig.commitments.items
        },
        hotline: {
          ...DEFAULT_SITE_CONFIG.promotionsPageConfig.hotline,
          ...(parsed.promotionsPageConfig?.hotline || {})
        }
      }
    });
  } catch (e) {
    console.error('Error loading config:', e);
  }
  return DEFAULT_SITE_CONFIG;
}

/**
 * Hàm tiện ích mở trực tiếp Web Đặt Hàng KiotViet khi nhấn Đặt Hàng / Đặt Món / Thực Đơn
 * @param {string} customUrl - URL tùy chỉnh (hoặc URL của từng chi nhánh)
 */
export function openOrderOnlineWeb(customUrl) {
  if (typeof window === 'undefined') return;
  const cfg = getSiteConfig();
  const targetUrl = (customUrl && !customUrl.includes('web-store.online'))
    ? customUrl
    : (cfg.orderOnline?.url || DEFAULT_ORDER_URL);
  const openMode = cfg.orderOnline?.openMode || 'new_tab';
  if (openMode === 'same_tab') {
    window.location.href = targetUrl;
  } else {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  }
}

export function saveSiteConfig(newConfig) {
  try {
    const brandLogo = newConfig.logo;
    const leftImg = newConfig.sideBanners?.left?.image;
    const rightImg = newConfig.sideBanners?.right?.image;
    const zaloQr = newConfig.zaloOA?.qrImage;
    const glassBgImg = newConfig.glassBackground?.image;

    // 1. Save data URLs into dedicated keys to ensure isolation and quota safety
    if (brandLogo && brandLogo.startsWith('data:image')) {
      try {
        localStorage.setItem('coffee2424_brand_logo_img', brandLogo);
      } catch (logoErr) {
        console.warn('Could not save logo image into dedicated key:', logoErr);
      }
    } else if (brandLogo && !brandLogo.startsWith('__STORED_LOGO__')) {
      try {
        localStorage.setItem('coffee2424_brand_logo_img', brandLogo);
      } catch (_) {}
    }

    if (leftImg && leftImg.startsWith('data:image')) {
      try {
        localStorage.setItem('coffee2424_banner_left_img', leftImg);
      } catch (imgErr) {
        console.warn('Could not save left banner image into dedicated key:', imgErr);
      }
    }
    if (rightImg && rightImg.startsWith('data:image')) {
      try {
        localStorage.setItem('coffee2424_banner_right_img', rightImg);
      } catch (imgErr) {
        console.warn('Could not save right banner image into dedicated key:', imgErr);
      }
    }
    if (zaloQr && zaloQr.startsWith('data:image')) {
      try {
        localStorage.setItem('coffee2424_zalo_qr_img', zaloQr);
      } catch (qrErr) {
        console.warn('Could not save Zalo QR image into dedicated key:', qrErr);
      }
    }
    if (glassBgImg && glassBgImg.startsWith('data:image')) {
      try {
        localStorage.setItem('coffee2424_glass_bg_img', glassBgImg);
      } catch (glassErr) {
        console.warn('Could not save glass background image into dedicated key:', glassErr);
      }
    }

    const heroMedia = newConfig.heroBanner16x9?.mediaUrl;
    if (heroMedia && (heroMedia.startsWith('data:image') || heroMedia.startsWith('data:video'))) {
      try {
        localStorage.setItem('coffee2424_hero_banner_media', heroMedia);
      } catch (heroMediaErr) {
        console.warn('Could not save hero banner media into dedicated key:', heroMediaErr);
      }
    } else {
      try {
        localStorage.removeItem('coffee2424_hero_banner_media');
      } catch (_) {}
    }

    // Save space amenities photos and titles to dedicated keys for maximum quota safety and permanence
    if (Array.isArray(newConfig.spaceAmenities?.photos)) {
      newConfig.spaceAmenities.photos.forEach((photo, idx) => {
        if (photo.image && photo.image.startsWith('data:image')) {
          try {
            localStorage.setItem(`coffee2424_space_photo_${idx}`, photo.image);
          } catch (err) {
            console.warn(`Could not save space photo ${idx} into dedicated key:`, err);
          }
        } else if (photo.image && !photo.image.startsWith('__STORED_SPACE_PHOTO_')) {
          try {
            localStorage.setItem(`coffee2424_space_photo_${idx}`, photo.image);
          } catch (_) {}
        }
        if (photo.title) {
          try {
            localStorage.setItem(`coffee2424_space_title_${idx}`, photo.title);
          } catch (_) {}
        }
      });
      try {
        localStorage.setItem('coffee2424_space_amenities_backup', JSON.stringify(newConfig.spaceAmenities));
      } catch (_) {}
    }

    // 2. Try saving full configuration into active STORAGE_KEY
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
    } catch (quotaErr) {
      console.warn('Storage quota exceeded with embedded images. Saving config with image references:', quotaErr);
      // Strip large data URLs so all toggles, text, and settings are 100% guaranteed to save
      const safeConfig = {
        ...newConfig,
        logo: brandLogo && brandLogo.startsWith('data:image') ? '__STORED_LOGO__' : brandLogo,
        favicon: brandLogo && brandLogo.startsWith('data:image') ? '__STORED_LOGO__' : brandLogo,
        sideBanners: {
          ...newConfig.sideBanners,
          left: {
            ...newConfig.sideBanners?.left,
            image: leftImg && leftImg.startsWith('data:image') ? '__STORED_LEFT__' : leftImg
          },
          right: {
            ...newConfig.sideBanners?.right,
            image: rightImg && rightImg.startsWith('data:image') ? '__STORED_RIGHT__' : rightImg
          }
        },
        zaloOA: {
          ...newConfig.zaloOA,
          qrImage: zaloQr && zaloQr.startsWith('data:image') ? '__STORED_ZALO_QR__' : zaloQr
        },
        glassBackground: {
          ...newConfig.glassBackground,
          image: glassBgImg && glassBgImg.startsWith('data:image') ? '__STORED_GLASS_BG__' : glassBgImg
        },
        heroBanner16x9: {
          ...newConfig.heroBanner16x9,
          mediaUrl: heroMedia && (heroMedia.startsWith('data:image') || heroMedia.startsWith('data:video')) ? '__STORED_HERO_MEDIA__' : heroMedia
        },
        spaceAmenities: newConfig.spaceAmenities ? {
          ...newConfig.spaceAmenities,
          photos: (newConfig.spaceAmenities?.photos || []).map((p, idx) => ({
            ...p,
            image: (p.image && p.image.startsWith('data:image')) ? `__STORED_SPACE_PHOTO_${idx}__` : p.image
          }))
        } : undefined
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeConfig));
    }

    updateDocumentFavicon(brandLogo || '/images/optimized/general_logo_cloud.webp');
    window.dispatchEvent(new Event('site-config-updated'));

    // TÁCH BIỆT 100%: Dòng 'main' chỉ lưu các cài đặt chung của trang (Page Builder, Giới thiệu, Liên hệ...)
    // Tuyệt đối không đính kèm articles, jobs, branches, promotions, heroBanner, logo để không bao giờ ghi đè chéo!
    const cloudPayload = { ...newConfig };
    delete cloudPayload.articles;
    delete cloudPayload.jobs;
    delete cloudPayload.branches;
    delete cloudPayload.promotionsList;
    delete cloudPayload.heroBanner16x9;
    delete cloudPayload.logo;

    // Tự động đồng bộ lên Supabase Cloud để dữ liệu không bị mất khi reload
    saveCloudSiteConfig(cloudPayload).catch(err => {
      console.warn('Không thể đồng bộ Supabase Cloud:', err);
    });

    return true;
  } catch (e) {
    console.error('Error saving config:', e);
    return false;
  }
}

function hasLocalModuleCache(id) {
  if (typeof window === 'undefined') return false;
  try {
    if (id === 'main' || id === 'promotions') return Boolean(localStorage.getItem(STORAGE_KEY));
    if (id === 'articles') return localStorage.getItem('coffee2424_articles') !== null;
    if (id === 'jobs') return localStorage.getItem('coffee2424_jobs') !== null;
    if (id === 'branches') return localStorage.getItem('coffee2424_branches') !== null;
    if (id === 'logo') return Boolean(localStorage.getItem('coffee2424_logo_config') || localStorage.getItem(STORAGE_KEY));
    if (id === 'heroBanner') return Boolean(localStorage.getItem('coffee2424_hero_banner') || localStorage.getItem(STORAGE_KEY));
  } catch (_) {}
  return false;
}

/**
 * Đồng bộ cấu hình từ Supabase Cloud về máy client theo cơ chế:
 * - Mỗi lần F5 / mở trang: Kiểm tra phiên bản siêu nhẹ (id, updated_at ~300 bytes)
 * - Không có gì mới -> KHÔNG tải lại JSON, KHÔNG tải lại ảnh (báo log gọn gàng)
 * - Có mục mới -> CHỈ tải đúng những mục vừa đổi!
 * @param {boolean} force - Ép buộc kéo toàn bộ dữ liệu mới nhất (On-demand Revalidation)
 */
export async function syncSiteConfigWithCloud(force = false) {
  try {
    const isRevalidating = Boolean(force) || consumeOnDemandRevalidateFlag();
    const manifest = await fetchCloudVersionManifest(isRevalidating);
    const cloudVersions = manifest.versions || {};
    const prevVersions = manifest.previousVersions || {};

    // Nếu đã vừa kiểm tra trong cùng 1 lần tải trang (chuyển route SPA < 10s) -> không gọi lại
    if (!isRevalidating && manifest.fromCache && hasLocalModuleCache('main')) {
      return getSiteConfig();
    }

    const trackedIds = ['main', 'articles', 'promotions', 'jobs', 'branches', 'logo', 'heroBanner'];
    // Chỉ lấy những mục thực sự tồn tại trên Supabase và có phiên bản mới hơn (hoặc chưa có cache local)
    const idsToFetch = trackedIds.filter(id => {
      if (!(id in cloudVersions)) return false;
      if (force) return true;
      if (!hasLocalModuleCache(id)) return true;
      return cloudVersions[id] !== prevVersions[id];
    });

    if (isRevalidating) {
      resetOnDemandRevalidateFlag();
    }

    if (idsToFetch.length === 0) {
      console.info('✓ [Cache] Dữ liệu đã là mới nhất (không có thay đổi mới trên Supabase — không tải lại).');
      return getSiteConfig();
    }

    const fetchedMap = await fetchCloudItemsByIds(idsToFetch);
    return applyFetchedCloudModules(fetchedMap, isRevalidating);
  } catch (err) {
    console.warn('Lỗi khi tải cấu hình từ Supabase:', err);
  }
  return null;
}

/**
 * Tải ngay duy nhất 1 module vừa được Supabase Realtime Broadcast thông báo có cập nhật mới.
 * Tránh tải lại toàn bộ site_config và đảm bảo bài đăng mới hiện ngay không cần F5!
 */
export async function syncSingleCloudModule(id, incomingUpdatedAt) {
  if (!id || id === 'analytics') return null;
  try {
    const meta = getCloudCacheMeta();
    if (incomingUpdatedAt && meta.versions?.[id] === incomingUpdatedAt && hasLocalModuleCache(id)) {
      return null;
    }

    const data = await fetchCloudItem(id);
    if (!data) return null;

    const shouldClearMedia = id === 'logo' || id === 'heroBanner' || id === 'main';
    return applyFetchedCloudModules({ [id]: data }, shouldClearMedia);
  } catch (err) {
    console.warn(`Lỗi đồng bộ tức thì module [${id}]:`, err);
    return null;
  }
}

function applyFetchedCloudModules(fetchedMap, shouldClearMedia = false) {
  const cloudConfig = fetchedMap.main || null;
  const cloudArticles = fetchedMap.articles || null;
  const cloudPromos = fetchedMap.promotions || null;
  const cloudJobs = fetchedMap.jobs || null;
  const cloudBranches = fetchedMap.branches || null;
  const cloudLogo = fetchedMap.logo || null;
  const cloudHeroBanner = fetchedMap.heroBanner || null;

  if (shouldClearMedia) {
    clearMediaBrowserCache();
  }

    // 0. Đồng bộ độc lập ẢNH BÌA HERO (Tách biệt 100%, ưu tiên row 'heroBanner')
    const finalHeroMedia = cloudHeroBanner?.mediaUrl || cloudConfig?.heroBanner16x9?.mediaUrl;
    if (finalHeroMedia && finalHeroMedia !== '/images/optimized/hero_hero_banner_16x9.webp') {
      try {
        localStorage.setItem('coffee2424_hero_banner_media', finalHeroMedia);
        if (cloudHeroBanner) {
          localStorage.setItem('coffee2424_hero_banner', JSON.stringify(cloudHeroBanner));
        }
        window.dispatchEvent(new Event('hero-banner-updated'));
        if (!cloudConfig) {
          window.dispatchEvent(new Event('site-config-updated'));
        }
      } catch (_) {}
    }

    // 0.1. Đồng bộ độc lập LOGO & THƯƠNG HIỆU (Tách biệt 100%, ưu tiên row 'logo')
    const finalLogo = cloudLogo?.logo || cloudConfig?.logo;
    if (finalLogo || cloudLogo) {
      try {
        if (finalLogo) {
          localStorage.setItem('coffee2424_brand_logo_img', finalLogo);
          updateDocumentFavicon(finalLogo);
        }
        if (cloudLogo) {
          localStorage.setItem('coffee2424_logo_config', JSON.stringify(cloudLogo));
        }
        window.dispatchEvent(new Event('logo-updated'));
        if (!cloudConfig) {
          window.dispatchEvent(new Event('site-config-updated'));
        }
      } catch (_) {}
    }

    // 1. Đồng bộ độc lập BÀI VIẾT (Tách biệt 100%, CHỈ lấy từ row 'articles' độc lập)
    if (cloudArticles) {
      try {
        let incomingList = [];
        const localDeleted = new Set(JSON.parse(localStorage.getItem('coffee2424_deleted_articles') || '[]'));
        if (Array.isArray(cloudArticles)) {
          incomingList = cloudArticles;
        } else if (Array.isArray(cloudArticles.list)) {
          incomingList = cloudArticles.list;
          if (Array.isArray(cloudArticles.deletedIds)) {
            cloudArticles.deletedIds.forEach(id => localDeleted.add(String(id)));
            localStorage.setItem('coffee2424_deleted_articles', JSON.stringify(Array.from(localDeleted)));
          }
        }
        const filtered = incomingList.filter(a => a && !localDeleted.has(String(a.id)));
        localStorage.setItem('coffee2424_articles', JSON.stringify(filtered));
        localStorage.setItem('coffee2424_articles_synced', 'true');
        window.dispatchEvent(new Event('articles-updated'));
      } catch (_) {}
    }

    // 2. Đồng bộ độc lập TUYỂN DỤNG (Tách biệt 100%, CHỈ lấy từ row 'jobs' độc lập)
    if (cloudJobs) {
      try {
        let incomingList = [];
        const localDeleted = new Set(JSON.parse(localStorage.getItem('coffee2424_deleted_jobs') || '[]'));
        if (Array.isArray(cloudJobs)) {
          incomingList = cloudJobs;
        } else if (Array.isArray(cloudJobs.list)) {
          incomingList = cloudJobs.list;
          if (Array.isArray(cloudJobs.deletedIds)) {
            cloudJobs.deletedIds.forEach(id => localDeleted.add(String(id)));
            localStorage.setItem('coffee2424_deleted_jobs', JSON.stringify(Array.from(localDeleted)));
          }
        }
        const filtered = incomingList.filter(j => j && !localDeleted.has(String(j.id)));
        localStorage.setItem('coffee2424_jobs', JSON.stringify(filtered));
        localStorage.setItem('coffee2424_jobs_synced', 'true');
        window.dispatchEvent(new Event('jobs-updated'));
      } catch (_) {}
    }

    // 3. Đồng bộ độc lập CHI NHÁNH (Tách biệt 100%, hỗ trợ cả Array & { list, deletedIds })
    if (cloudBranches) {
      try {
        const list = Array.isArray(cloudBranches)
          ? cloudBranches
          : (Array.isArray(cloudBranches.list) ? cloudBranches.list : null);
        if (list && list.length > 0) {
          localStorage.setItem('coffee2424_branches', JSON.stringify(list));
          window.dispatchEvent(new Event('branches-updated'));
        }
      } catch (_) {}
    }

    // 4. Nếu chỉ có riêng row 'promotions' cập nhật (không kèm row 'main')
    if (cloudPromos && !cloudConfig) {
      try {
        const stored = getSiteConfig();
        const promoList = Array.isArray(cloudPromos.promotionsList)
          ? cloudPromos.promotionsList
          : (Array.isArray(cloudPromos) ? cloudPromos : null);
        const updatedLocal = {
          ...stored,
          ...(promoList ? { promotionsList: promoList } : {}),
          ...(cloudPromos.promotionsSection ? { promotionsSection: cloudPromos.promotionsSection } : {}),
          ...(cloudPromos.promotionsPageConfig ? { promotionsPageConfig: cloudPromos.promotionsPageConfig } : {})
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLocal));
        window.dispatchEvent(new Event('site-config-updated'));
      } catch (_) {}
    }

    if (cloudConfig && typeof cloudConfig === 'object') {
      const currentConfig = getSiteConfig();
      const mergedConfig = { 
        ...currentConfig, 
        ...cloudConfig,
        logo: finalLogo || cloudConfig.logo || currentConfig.logo,
        favicon: finalLogo || cloudConfig.favicon || currentConfig.favicon,
        heroBanner16x9: cloudHeroBanner || {
          ...currentConfig.heroBanner16x9,
          ...(cloudConfig.heroBanner16x9 || {}),
          mediaUrl: finalHeroMedia || currentConfig.heroBanner16x9?.mediaUrl || ''
        },
        promotionsList: (cloudPromos && Array.isArray(cloudPromos.promotionsList) && cloudPromos.promotionsList.length > 0)
          ? cloudPromos.promotionsList
          : (Array.isArray(cloudConfig.promotionsList) && cloudConfig.promotionsList.length > 0 ? cloudConfig.promotionsList : (currentConfig.promotionsList || DEFAULT_SITE_CONFIG.promotionsList)),
        promotionsSection: cloudPromos?.promotionsSection || cloudConfig.promotionsSection || currentConfig.promotionsSection,
        promotionsPageConfig: cloudPromos?.promotionsPageConfig || cloudConfig.promotionsPageConfig || currentConfig.promotionsPageConfig,
        homeSections: (() => {
          const rawSections = (Array.isArray(cloudConfig.homeSections) && cloudConfig.homeSections.length > 0)
            ? cloudConfig.homeSections
            : (currentConfig.homeSections || DEFAULT_SITE_CONFIG.homeSections);
          const isNewDishesOn = (cloudConfig.newDishesSection?.enabled !== false);
          return rawSections.map(sec => {
            if (sec.id === 'sec-newDishes' || sec.type === 'newDishes') {
              return { ...sec, enabled: isNewDishesOn };
            }
            return sec;
          });
        })(),
        offeringsList: (Array.isArray(cloudConfig.offeringsList) && cloudConfig.offeringsList.length > 0)
          ? cloudConfig.offeringsList
          : currentConfig.offeringsList,
        offeringsSection: {
          ...currentConfig.offeringsSection,
          ...(cloudConfig.offeringsSection || {})
        },
        glassBackground: {
          ...DEFAULT_SITE_CONFIG.glassBackground,
          ...(currentConfig.glassBackground || {}),
          ...(cloudConfig.glassBackground || {})
        },
        newDishesSection: {
          ...DEFAULT_SITE_CONFIG.newDishesSection,
          ...(currentConfig.newDishesSection || {}),
          ...(cloudConfig.newDishesSection || {})
        },
        newDishesList: (Array.isArray(cloudConfig.newDishesList) && cloudConfig.newDishesList.length > 0)
          ? cloudConfig.newDishesList
          : (currentConfig.newDishesList || DEFAULT_SITE_CONFIG.newDishesList),
        promotionsSection: {
          ...DEFAULT_SITE_CONFIG.promotionsSection,
          ...(currentConfig.promotionsSection || {}),
          ...(cloudConfig.promotionsSection || {})
        },
        promotionsList: (() => {
          const cloudList = Array.isArray(cloudConfig.promotionsList) && cloudConfig.promotionsList.length > 0
            ? cloudConfig.promotionsList
            : null;
          const currentList = Array.isArray(currentConfig.promotionsList) && currentConfig.promotionsList.length > 0
            ? currentConfig.promotionsList
            : [];

          if (!cloudList) {
            return currentList.length > 0 ? currentList : DEFAULT_SITE_CONFIG.promotionsList;
          }

          // Lấy đúng danh sách theo Cloud làm chuẩn (khi Admin xóa hoặc thêm thì phản ánh chính xác)
          return cloudList.map(cloudItem => {
            const localMatch = currentList.find(c => c.id === cloudItem.id) || {};
            return {
              ...localMatch,
              ...cloudItem,
              showVoucherCode: cloudItem.showVoucherCode !== undefined ? cloudItem.showVoucherCode : (localMatch.showVoucherCode !== undefined ? localMatch.showVoucherCode : true),
              showCopyBtn: cloudItem.showCopyBtn !== undefined ? cloudItem.showCopyBtn : (localMatch.showCopyBtn !== undefined ? localMatch.showCopyBtn : true),
              showCtaBtn: cloudItem.showCtaBtn !== undefined ? cloudItem.showCtaBtn : (localMatch.showCtaBtn !== undefined ? localMatch.showCtaBtn : true)
            };
          });
        })(),
        careersPage: {
          ...DEFAULT_SITE_CONFIG.careersPage,
          ...(currentConfig.careersPage || {}),
          ...(cloudConfig.careersPage || {})
        },
        promotionsPageConfig: {
          hero: {
            ...DEFAULT_SITE_CONFIG.promotionsPageConfig.hero,
            ...(currentConfig.promotionsPageConfig?.hero || {}),
            ...(cloudConfig.promotionsPageConfig?.hero || {})
          },
          guideSteps: {
            ...DEFAULT_SITE_CONFIG.promotionsPageConfig.guideSteps,
            ...(currentConfig.promotionsPageConfig?.guideSteps || {}),
            ...(cloudConfig.promotionsPageConfig?.guideSteps || {}),
            steps: (Array.isArray(cloudConfig.promotionsPageConfig?.guideSteps?.steps) && cloudConfig.promotionsPageConfig.guideSteps.steps.length > 0)
              ? cloudConfig.promotionsPageConfig.guideSteps.steps
              : ((currentConfig.promotionsPageConfig?.guideSteps?.steps) || DEFAULT_SITE_CONFIG.promotionsPageConfig.guideSteps.steps)
          },
          commitments: {
            ...DEFAULT_SITE_CONFIG.promotionsPageConfig.commitments,
            ...(currentConfig.promotionsPageConfig?.commitments || {}),
            ...(cloudConfig.promotionsPageConfig?.commitments || {}),
            items: (Array.isArray(cloudConfig.promotionsPageConfig?.commitments?.items) && cloudConfig.promotionsPageConfig.commitments.items.length > 0)
              ? cloudConfig.promotionsPageConfig.commitments.items
              : ((currentConfig.promotionsPageConfig?.commitments?.items) || DEFAULT_SITE_CONFIG.promotionsPageConfig.commitments.items)
          },
          hotline: {
            ...DEFAULT_SITE_CONFIG.promotionsPageConfig.hotline,
            ...(currentConfig.promotionsPageConfig?.hotline || {}),
            ...(cloudConfig.promotionsPageConfig?.hotline || {})
          }
        },
        spaceAmenities: (() => {
          const currentSpace = currentConfig.spaceAmenities || DEFAULT_SITE_CONFIG.spaceAmenities;
          const cloudSpace = cloudConfig.spaceAmenities;
          if (!cloudSpace) return currentSpace;

          // Hợp nhất 4 bức ảnh: Nếu ảnh ở local đã được đổi hoặc lưu trong bộ nhớ chuyên biệt thì luôn giữ nguyên
          const mergedPhotos = (currentSpace.photos || []).map((currPhoto, idx) => {
            const dedicatedImg = localStorage.getItem(`coffee2424_space_photo_${idx}`);
            const dedicatedTitle = localStorage.getItem(`coffee2424_space_title_${idx}`);
            if (dedicatedImg) {
              return {
                ...currPhoto,
                image: dedicatedImg,
                title: dedicatedTitle || currPhoto.title
              };
            }
            const defaultPhoto = DEFAULT_SITE_CONFIG.spaceAmenities?.photos?.[idx];
            if (currPhoto.image && currPhoto.image !== defaultPhoto?.image) {
              return currPhoto;
            }
            const cloudPhoto = cloudSpace.photos?.[idx];
            return cloudPhoto || currPhoto;
          });

          return {
            ...cloudSpace,
            ...currentSpace,
            chips: (currentSpace.chips && currentSpace.chips.length > 0) ? currentSpace.chips : (cloudSpace.chips || DEFAULT_SITE_CONFIG.spaceAmenities.chips),
            photos: mergedPhotos
          };
        })()
      };

      // Bảo vệ hạn mức localStorage khi ảnh nền là chuỗi base64 lớn
      const heroMedia = mergedConfig.heroBanner16x9?.mediaUrl;
      if (heroMedia && (heroMedia.startsWith('data:image') || heroMedia.startsWith('data:video'))) {
        try {
          localStorage.setItem('coffee2424_hero_banner_media', heroMedia);
        } catch (_) {}
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedConfig));
      } catch (quotaErr) {
        console.warn('LocalStorage quota exceeded on cloud sync, saving safe reference config:', quotaErr);
        const safeConfig = {
          ...mergedConfig,
          heroBanner16x9: {
            ...mergedConfig.heroBanner16x9,
            mediaUrl: heroMedia && (heroMedia.startsWith('data:image') || heroMedia.startsWith('data:video')) ? '__STORED_HERO_MEDIA__' : heroMedia
          },
          spaceAmenities: mergedConfig.spaceAmenities ? {
            ...mergedConfig.spaceAmenities,
            photos: (mergedConfig.spaceAmenities?.photos || []).map((p, idx) => ({
              ...p,
              image: (p.image && p.image.startsWith('data:image')) ? `__STORED_SPACE_PHOTO_${idx}__` : p.image
            }))
          } : undefined
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(safeConfig));
        } catch (_) {}
      }

      // Tự động đồng bộ danh sách chi nhánh (ảnh, mô tả, khung hình 3:4 / 4:3) từ Cloud
      const branchesToSync = (Array.isArray(cloudConfig.branches) && cloudConfig.branches.length > 0)
        ? cloudConfig.branches
        : (Array.isArray(mergedConfig.branches) && mergedConfig.branches.length > 0 ? mergedConfig.branches : null);

      if (branchesToSync) {
        try {
          localStorage.setItem('coffee2424_branches', JSON.stringify(branchesToSync));
          window.dispatchEvent(new Event('branches-updated'));
        } catch (_) {}
      }

      // Tự động đồng bộ danh sách tin tuyển dụng (trạng thái ẩn/hiện, bài viết) từ Supabase Cloud
      const jobsToSync = (Array.isArray(cloudConfig.jobs) && cloudConfig.jobs.length > 0)
        ? cloudConfig.jobs
        : (Array.isArray(mergedConfig.jobs) && mergedConfig.jobs.length > 0 ? mergedConfig.jobs : null);

      if (jobsToSync) {
        try {
          localStorage.setItem('coffee2424_jobs', JSON.stringify(jobsToSync));
          window.dispatchEvent(new Event('jobs-updated'));
        } catch (_) {}
      }

      // Tự động đồng bộ danh sách bài viết / Blog từ Supabase Cloud
      const articlesToSync = (Array.isArray(cloudConfig.articles) && cloudConfig.articles.length > 0)
        ? cloudConfig.articles
        : (Array.isArray(mergedConfig.articles) && mergedConfig.articles.length > 0 ? mergedConfig.articles : null);

      if (articlesToSync) {
        try {
          localStorage.setItem('coffee2424_articles', JSON.stringify(articlesToSync));
          window.dispatchEvent(new Event('articles-updated'));
        } catch (_) {}
      }

      window.dispatchEvent(new Event('site-config-updated'));
      console.info('✓ Đã đồng bộ cấu hình mới từ Supabase Cloud!');
      return mergedConfig;
    }
    return getSiteConfig();
}

/**
 * Đẩy toàn bộ cấu hình Local hiện tại lên Supabase Cloud (Thủ công theo lệnh Admin)
 */
export async function pushLocalConfigToCloud() {
  const currentConfig = getSiteConfig();
  try {
    const rawBranches = localStorage.getItem('coffee2424_branches');
    if (rawBranches) {
      currentConfig.branches = JSON.parse(rawBranches);
    }
  } catch (_) {}
  try {
    const rawJobs = localStorage.getItem('coffee2424_jobs');
    if (rawJobs) {
      currentConfig.jobs = JSON.parse(rawJobs);
    }
  } catch (_) {}
  try {
    const rawArticles = localStorage.getItem('coffee2424_articles');
    if (rawArticles) {
      currentConfig.articles = JSON.parse(rawArticles);
    }
  } catch (_) {}
  return await saveCloudSiteConfig(currentConfig);
}

/**
 * Kéo toàn bộ cấu hình từ Supabase Cloud về ghi đè Local (Thủ công theo lệnh Admin)
 */
export async function pullCloudConfigToLocal() {
  return await syncSiteConfigWithCloud(true);
}

