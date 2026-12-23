export const MENU_CATEGORIES = [
  'Tất cả',
  'Cà Phê Rang Mộc',
  'Matcha & Matcha MK4',
  'Trà Trái Cây Tươi',
  'Trà Sữa Đậm Vị',
  'Cacao Thơm Béo',
  'Món Đá Xay',
  'Thức Ăn Bếp Đêm'
];

export const MENU_ITEMS = [
  // CÀ PHÊ RANG MỘC
  {
    id: 1,
    name: 'Cà Phê Sữa Đá 24/24',
    category: 'Cà Phê Rang Mộc',
    price: 35000,
    priceFormatted: '35.000đ',
    badge: 'Signature',
    description: 'Cà phê Robusta Đắk Lắk đậm đà kết hợp sữa đặc béo ngậy thơm lừng, giữ tỉnh táo suốt đêm dài.',
    image: '/images/optimized/dishes_1792406173532_rzg1kt5.webp'
  },
  {
    id: 2,
    name: 'Cà Phê Đen Phin Nguyên Bản',
    category: 'Cà Phê Rang Mộc',
    price: 32000,
    priceFormatted: '32.000đ',
    badge: 'Bán chạy',
    description: 'Pha phin chậm từng giọt, hương thơm quyến rũ, hậu vị ngọt thanh tự nhiên của hạt Arabica Cầu Đất phối Robusta.',
    image: '/images/optimized/offerings_1792491923412_qmbuc2p.webp'
  },
  {
    id: 3,
    name: 'Bạc Xỉu 3 Tầng Kem Sữa',
    category: 'Cà Phê Rang Mộc',
    price: 39000,
    priceFormatted: '39.000đ',
    badge: 'Best-Seller',
    description: 'Lớp sữa ngọt ngào, cà phê thơm nồng và lớp bọt sữa bồng bềnh mịn màng như mây.',
    image: '/images/optimized/dishes_1792406173532_rzg1kt5.webp'
  },
  {
    id: 4,
    name: 'Cold Brew Cam Vàng Sảng Khoái',
    category: 'Cà Phê Rang Mộc',
    price: 49000,
    priceFormatted: '49.000đ',
    badge: 'Món Mới Hot',
    description: 'Ủ lạnh liên tục 24 tiếng với hạt Arabica hảo hạng kết hợp nước ép cam vàng tươi và đá viên trong suốt.',
    image: '/images/optimized/promos_1792406330432_gtr3gbp.webp'
  },
  {
    id: 5,
    name: 'Cappuccino Latte Art Nghệ Thuật',
    category: 'Cà Phê Rang Mộc',
    price: 45000,
    priceFormatted: '45.000đ',
    badge: 'Pha máy',
    description: 'Shot espresso kép đậm vị hòa quyện lớp bọt sữa thanh trùng sánh mịn tạo hình lá phong tinh xảo.',
    image: '/images/optimized/dishes_1792406173532_rzg1kt5.webp'
  },

  // MATCHA & MATCHA MK4
  {
    id: 11,
    name: 'Matcha MK4 Latte Thượng Hạng',
    category: 'Matcha & Matcha MK4',
    price: 48000,
    priceFormatted: '48.000đ',
    badge: 'Specialty MK4',
    description: 'Bột trà xanh Matcha MK4 nguyên chất nhập khẩu, vị chát thanh dịu nhẹ hòa cùng sữa béo ngọt thanh khiết.',
    image: '/images/optimized/offerings_1792491923412_qmbuc2p.webp'
  },
  {
    id: 12,
    name: 'Matcha MK4 Macchiato Kem Muối',
    category: 'Matcha & Matcha MK4',
    price: 52000,
    priceFormatted: '52.000đ',
    badge: 'Best-Choice',
    description: 'Trà xanh Matcha MK4 đậm đà phủ lớp kem phô mai muối biển béo ngậy sánh mịn.',
    image: '/images/optimized/dishes_1792406173532_rzg1kt5.webp'
  },
  {
    id: 13,
    name: 'Matcha MK4 Đá Xay Kem Tuyết',
    category: 'Matcha & Matcha MK4',
    price: 55000,
    priceFormatted: '55.000đ',
    badge: 'Mát lạnh',
    description: 'Matcha MK4 xay tuyết mịn cùng sữa tươi nguyên kem, xịt kem tươi bông xốp và rắc bột trà xanh thơm ngát.',
    image: '/images/optimized/promos_1792406330432_gtr3gbp.webp'
  },

  // TRÀ TRÁI CÂY TƯƠI
  {
    id: 21,
    name: 'Trà Đào Cam Sả Hoàng Gia',
    category: 'Trà Trái Cây Tươi',
    price: 45000,
    priceFormatted: '45.000đ',
    badge: 'Thanh nhiệt',
    description: 'Trà đen Ceylon thơm nức quyện cùng sả đập dập, cam tươi mọng nước và miếng đào giòn sần sật.',
    image: '/images/optimized/promos_1792406330432_gtr3gbp.webp'
  },
  {
    id: 22,
    name: 'Trà Vải Hoa Hồng Tươi Mát',
    category: 'Trà Trái Cây Tươi',
    price: 45000,
    priceFormatted: '45.000đ',
    badge: 'Thơm hoa quả',
    description: 'Trà Oolong thượng hạng ngâm nụ hoa hồng, kèm trái vải mọng nước giòn ngọt giải nhiệt tức thì.',
    image: '/images/optimized/offerings_1792491923412_qmbuc2p.webp'
  },
  {
    id: 23,
    name: 'Trà Ổi Hồng Hạt Chia Thanh Khiết',
    category: 'Trà Trái Cây Tươi',
    price: 45000,
    priceFormatted: '45.000đ',
    badge: 'Healthy',
    description: 'Nước ép ổi hồng tự nhiên, vị chua ngọt nhẹ nhàng giàu vitamin C kết hợp hạt chia bổ dưỡng.',
    image: '/images/optimized/promos_1792406330432_gtr3gbp.webp'
  },

  // TRÀ SỮA ĐẬM VỊ
  {
    id: 31,
    name: 'Trà Sữa Oolong Nướng 24/24',
    category: 'Trà Sữa Đậm Vị',
    price: 42000,
    priceFormatted: '42.000đ',
    badge: 'Bestseller',
    description: 'Lá trà Oolong nướng than hoa thơm lừng quyện sữa béo ngậy ngọt hậu, kèm trân châu đen dai dẻo.',
    image: '/images/optimized/dishes_1792406173532_rzg1kt5.webp'
  },
  {
    id: 32,
    name: 'Trà Sữa Thái Xanh Thạch Phô Mai',
    category: 'Trà Sữa Đậm Vị',
    price: 42000,
    priceFormatted: '42.000đ',
    badge: 'Giới trẻ mê',
    description: 'Trà Thái xanh đậm vị thảo mộc thanh mát quyện cùng thạch phô mai béo ngậy tan chảy trong miệng.',
    image: '/images/optimized/offerings_1792491923412_qmbuc2p.webp'
  },

  // CACAO THƠM BÉO
  {
    id: 41,
    name: 'Cacao Nóng Marshmallow Đêm Muộn',
    category: 'Cacao Thơm Béo',
    price: 45000,
    priceFormatted: '45.000đ',
    badge: 'Ấm lòng 2h sáng',
    description: 'Bột cacao nguyên chất Đắk Lắk đậm đà đun nóng cùng sữa tươi, rải kẹo dẻo marshmallow mềm mịn ngọt ngào.',
    image: '/images/optimized/offerings_1792491923412_qmbuc2p.webp'
  },
  {
    id: 42,
    name: 'Cacao Sữa Dừa Đá Xay Béo Ngậy',
    category: 'Cacao Thơm Béo',
    price: 48000,
    priceFormatted: '48.000đ',
    badge: 'Đặc sản',
    description: 'Cacao nguyên chất hòa cùng cốt dừa Bến Tre sánh đặc béo ngậy, ngọt thanh cực kỳ cuốn hút.',
    image: '/images/optimized/dishes_1792406173532_rzg1kt5.webp'
  },

  // MÓN ĐÁ XAY (ICE BLENDED)
  {
    id: 51,
    name: 'Mocha Đá Xay Kem Tươi Espresso',
    category: 'Món Đá Xay',
    price: 55000,
    priceFormatted: '55.000đ',
    badge: 'Năng lượng cao',
    description: 'Shot espresso đậm đặc xay nhuyễn cùng chocolate Bỉ và đá mịn, phủ chóp kem tươi bông xốp rưới sốt fudge.',
    image: '/images/optimized/promos_1792406330432_gtr3gbp.webp'
  },
  {
    id: 52,
    name: 'Caramel Cookies & Cream Đá Xay',
    category: 'Món Đá Xay',
    price: 55000,
    priceFormatted: '55.000đ',
    badge: 'Ngọt béo',
    description: 'Bánh Oreo nghiền vụn xay cùng sữa tươi và sốt caramel béo ngậy, món giải nhiệt số 1 của các tín đồ cú đêm.',
    image: '/images/optimized/offerings_1792491923412_qmbuc2p.webp'
  },

  // THỨC ĂN BẾP ĐÊM
  {
    id: 61,
    name: 'Mì Xào Bò Trứng Ốp La 24/24',
    category: 'Thức Ăn Bếp Đêm',
    price: 45000,
    priceFormatted: '45.000đ',
    badge: 'Cứu đói 2h sáng',
    description: 'Sợi mì dai giòn xào rau cải xanh, thịt bò mềm ngọt kèm trứng ốp la lòng đào vàng ươm rắc tiêu thơm nức.',
    image: '/images/optimized/dishes_1792406210235_0s0pfau.webp'
  },
  {
    id: 62,
    name: 'Mì Gói Xúc Xích Trứng Ốp La Siêu Cấp',
    category: 'Thức Ăn Bếp Đêm',
    price: 35000,
    priceFormatted: '35.000đ',
    badge: 'Ấm bụng thâu đêm',
    description: 'Bát mì nước chua cay nóng hổi kèm xúc xích nướng giòn và trứng ốp la lòng đào xì xụp cực đã.',
    image: '/images/optimized/dishes_1792406210235_0s0pfau.webp'
  },
  {
    id: 63,
    name: 'Bánh Mì Que Hải Phòng Nóng Giòn Cay',
    category: 'Thức Ăn Bếp Đêm',
    price: 25000,
    priceFormatted: '25.000đ',
    badge: 'Giòn rụm',
    description: 'Pate gan béo ngậy đậm đà kẹp bánh mì nướng giòn tan kèm chí chương thơm cay nồng nàn.',
    image: '/images/optimized/promos_1792406330432_gtr3gbp.webp'
  },
  {
    id: 64,
    name: 'Croissant Bơ Pháp Nướng Nóng Giòn',
    category: 'Thức Ăn Bếp Đêm',
    price: 35000,
    priceFormatted: '35.000đ',
    badge: 'Nướng tại chỗ',
    description: 'Bánh sừng bò ngàn lớp thơm lừng bơ Pháp cao cấp, vỏ ngoài giòn rụm, ruột mềm ẩm xốp thơm.',
    image: '/images/optimized/dishes_1792406173532_rzg1kt5.webp'
  }
];
