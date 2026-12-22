import { StoreConfig } from '@/types/store';

export type StoreLocale = 'ko' | 'en';

export const STORE_LOCALE_STORAGE_KEY = 'sangango_store_locale_v1';

export function formatStorePrice(amount: number, locale: StoreLocale): string {
  const formatted = Number(amount || 0).toLocaleString(locale === 'en' ? 'en-US' : 'ko-KR');
  return locale === 'en' ? `₩${formatted}` : `${formatted}원`;
}

export interface StoreUiText {
  // Header & Auth
  login: string;
  signup: string;
  editProfile: string;
  logout: string;
  logoutToast: string;
  memberGreetingSuffix: string;
  // Hero
  philosophyLabel: string;
  restaurantMenuBtn: string;
  memberBenefitsBtn: string;
  heroCardSub: string;
  // Restaurant Menu
  hoursAndDirectionsBtn: string;
  signatureLabel: string;
  dineInOnly: string;
  dineInMenu: string;
  banchanBridgeEyebrow: string;
  banchanBridgeTitle: string;
  banchanBridgeCta: string;
  // Products & Filter Bar
  allCategory: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  onlyInStock: string;
  itemCountSuffix: string;
  sortRecommended: string;
  sortPriceAsc: string;
  sortDiscountDesc: string;
  emptyFilterTitle: string;
  emptyFilterDesc: string;
  resetFilterBtn: string;
  regularPricePrefix: string;
  addToCart: string;
  buyNow: string;
  soldOut: string;
  tempSoldOut: string;
  soldOutToast: string;
  addedToCartPrefix: string;
  addedToCartSuffix: string;
  // Trust & Visit Info
  zoomBtn: string;
  openingHoursEyebrow: string;
  daysLabel: string;
  hoursLabel: string;
  breakTimeLabel: string;
  lastOrderLabel: string;
  locationEyebrow: string;
  locationTitle: string;
  addressLabel: string;
  phoneLabel: string;
  naverMapBtn: string;
  callStoreBtn: string;
  // Photo Reviews
  writeReviewBtn: string;
  verifiedPhotoBadge: string;
  purchasedItemPrefix: string;
  helpfulBtn: string;
  emptyPhotoReviews: string;
  // Community
  tabAll: string;
  tabFree: string;
  tabNotice: string;
  tabInquiry: string;
  writeFreeBtn: string;
  writeInquiryBtn: string;
  // Footer
  companyLabel: string;
  ceoLabel: string;
  bizNoLabel: string;
  csTitle: string;
  storeAdminBtn: string;
  // Cart Drawer & Floating Bar
  cartTitle: string;
  cartEmptyTitle: string;
  cartEmptyDesc: string;
  cartTotalLabel: string;
  cartCheckoutPrefix: string;
  cartCheckoutSuffix: string;
  floatingCartTitle: string;
  floatingCartDesc: string;
  cartBundleBadge: string;
  cartBundleDesc: string;
}

const KO_UI: StoreUiText = {
  login: '로그인',
  signup: '회원가입',
  editProfile: '정보수정',
  logout: '로그아웃',
  logoutToast: '로그아웃되었습니다.',
  memberGreetingSuffix: '님',
  philosophyLabel: '사업 철학',
  restaurantMenuBtn: '식당 메뉴 보기',
  memberBenefitsBtn: '단골 혜택 알림받기',
  heroCardSub: '산으로간고등어 · 산으로간고등어 반찬가게',
  hoursAndDirectionsBtn: '매장 영업시간·오시는 길 보기',
  signatureLabel: 'SIGNATURE · 매장 식사 대표',
  dineInOnly: '매장 식사 전용',
  dineInMenu: '매장 식사 메뉴',
  banchanBridgeEyebrow: '식당 옆 반찬가게 · 온라인 주문',
  banchanBridgeTitle: '식당에서 드신 맛 그대로, 옆 반찬가게에서 집으로',
  banchanBridgeCta: '산으로간고등어 반찬가게 메뉴 보기',
  allCategory: '전체',
  searchPlaceholder: '상품명, 설명, 키워드 검색...',
  clearSearchLabel: '검색어 지우기',
  onlyInStock: '품절 제외',
  itemCountSuffix: '개 상품',
  sortRecommended: '추천순',
  sortPriceAsc: '낮은가격순',
  sortDiscountDesc: '할인율순',
  emptyFilterTitle: '검색 · 필터 조건에 맞는 상품이 없습니다.',
  emptyFilterDesc: '다른 검색어를 입력하시거나 필터를 초기화해 전체 상품을 둘러보세요.',
  resetFilterBtn: '전체 상품 다시 보기',
  regularPricePrefix: '정상가 ',
  addToCart: '장바구니',
  buyNow: '바로 구매하기',
  soldOut: '품절',
  tempSoldOut: '일시품절',
  soldOutToast: '현재 일시 품절된 상품입니다.',
  addedToCartPrefix: '🛒 [',
  addedToCartSuffix: '] 장바구니에 담겼습니다.',
  zoomBtn: '크게 보기',
  openingHoursEyebrow: 'OPENING HOURS',
  daysLabel: '운영 요일',
  hoursLabel: '영업시간',
  breakTimeLabel: '브레이크타임',
  lastOrderLabel: '라스트오더',
  locationEyebrow: 'LOCATION & CONTACT',
  locationTitle: '오시는 길 · 전화 문의',
  addressLabel: '매장 주소',
  phoneLabel: '대표 전화',
  naverMapBtn: '네이버 지도에서 길찾기',
  callStoreBtn: '매장 전화 연결하기',
  writeReviewBtn: '포토 후기 올리기',
  verifiedPhotoBadge: '실구매 포토후기',
  purchasedItemPrefix: '구매 상품: ',
  helpfulBtn: '도움돼요',
  emptyPhotoReviews: '아직 등록된 포토 리뷰가 없습니다. 첫 번째 포토 후기의 주인공이 되어보세요!',
  tabAll: '전체',
  tabFree: '🗣️ 단골 자유게시판',
  tabNotice: '📢 매장 공지사항',
  tabInquiry: '💬 1:1 고객 문의',
  writeFreeBtn: '단골 자유글 쓰기',
  writeInquiryBtn: '1:1 문의하기',
  companyLabel: '상호명',
  ceoLabel: '대표자',
  bizNoLabel: '사업자등록번호',
  csTitle: '고객센터 / 주문문의',
  storeAdminBtn: '스토어 관리',
  cartTitle: '장바구니',
  cartEmptyTitle: '장바구니가 비어 있습니다.',
  cartEmptyDesc: '마음에 드는 상품을 담아 한 번에 주문해 보세요!',
  cartTotalLabel: '총 결제 예정 금액',
  cartCheckoutPrefix: '총 ',
  cartCheckoutSuffix: '개 상품 한 번에 주문하기 →',
  floatingCartTitle: '장바구니에 상품이 담겨 있어요',
  floatingCartDesc: '눌러서 바로 결제 & 포인트·쿠폰 적용',
  cartBundleBadge: '장바구니 묶음',
  cartBundleDesc: '장바구니에 담은 상품 묶음 주문입니다.',
};

const EN_UI: StoreUiText = {
  login: 'Log in',
  signup: 'Sign up',
  editProfile: 'Account',
  logout: 'Log out',
  logoutToast: 'You have been logged out.',
  memberGreetingSuffix: '',
  philosophyLabel: 'Philosophy',
  restaurantMenuBtn: 'Restaurant Menu',
  memberBenefitsBtn: 'Member Perks',
  heroCardSub: 'SANGANGO · SANGANGO Banchan Shop',
  hoursAndDirectionsBtn: 'Hours & Directions',
  signatureLabel: 'SIGNATURE · DINE-IN SPECIAL',
  dineInOnly: 'Dine-In Only',
  dineInMenu: 'Dine-In Menu',
  banchanBridgeEyebrow: 'NEXT-DOOR BANCHAN SHOP · ONLINE ORDER',
  banchanBridgeTitle: 'Bring the same restaurant flavors home from our Banchan Shop',
  banchanBridgeCta: 'View Banchan Shop Menu',
  allCategory: 'All',
  searchPlaceholder: 'Search menu items...',
  clearSearchLabel: 'Clear search',
  onlyInStock: 'In stock only',
  itemCountSuffix: ' items',
  sortRecommended: 'Featured',
  sortPriceAsc: 'Price: Low to High',
  sortDiscountDesc: 'Biggest Savings',
  emptyFilterTitle: 'No items match your search or filter.',
  emptyFilterDesc: 'Try a different keyword or reset the filters to view all items.',
  resetFilterBtn: 'Show all items',
  regularPricePrefix: 'Reg. ',
  addToCart: 'Add to Cart',
  buyNow: 'Buy Now',
  soldOut: 'Sold Out',
  tempSoldOut: 'Out of Stock',
  soldOutToast: 'This item is currently out of stock.',
  addedToCartPrefix: '🛒 Added [',
  addedToCartSuffix: '] to your cart.',
  zoomBtn: 'Zoom',
  openingHoursEyebrow: 'OPENING HOURS',
  daysLabel: 'Open Days',
  hoursLabel: 'Hours',
  breakTimeLabel: 'Break Time',
  lastOrderLabel: 'Last Order',
  locationEyebrow: 'LOCATION & CONTACT',
  locationTitle: 'Location & Phone',
  addressLabel: 'Address',
  phoneLabel: 'Phone',
  naverMapBtn: 'Open in Naver Map',
  callStoreBtn: 'Call Restaurant',
  writeReviewBtn: 'Write Photo Review',
  verifiedPhotoBadge: 'Verified Photo Review',
  purchasedItemPrefix: 'Item: ',
  helpfulBtn: 'Helpful',
  emptyPhotoReviews: 'No photo reviews yet. Be the first to share your table!',
  tabAll: 'All',
  tabFree: '🗣️ Community',
  tabNotice: '📢 Notices',
  tabInquiry: '💬 1:1 Q&A',
  writeFreeBtn: 'Write Post',
  writeInquiryBtn: '1:1 Inquiry',
  companyLabel: 'Company',
  ceoLabel: 'CEO',
  bizNoLabel: 'Business No.',
  csTitle: 'Customer Support / Orders',
  storeAdminBtn: 'Store Admin',
  cartTitle: 'Cart',
  cartEmptyTitle: 'Your cart is empty.',
  cartEmptyDesc: 'Add your favorite dishes and order them together!',
  cartTotalLabel: 'Estimated Total',
  cartCheckoutPrefix: 'Checkout ',
  cartCheckoutSuffix: ' item(s) →',
  floatingCartTitle: 'Items in your cart',
  floatingCartDesc: 'Tap to checkout & apply points or coupons',
  cartBundleBadge: 'Cart Bundle',
  cartBundleDesc: 'Combined order for items in your cart.',
};

export function getStoreUiText(locale: StoreLocale): StoreUiText {
  return locale === 'en' ? EN_UI : KO_UI;
}

const EN_RESTAURANT_MENU: Record<
  string,
  { badge?: string; name: string; description: string }
> = {
  'rest-mackerel': {
    badge: 'Signature',
    name: 'Hearth-Grilled Norwegian Mackerel',
    description:
      'Premium mackerel personally selected in Norway by owner-chef Lee Do-woo through an exclusive annual contract, roasted in our patented hearth oven until crisp outside and tender inside.',
  },
  'rest-atka': {
    badge: 'Patented Hearth',
    name: 'Grilled Atka Mackerel (Imyeonsu)',
    description:
      'Crispy on the outside and remarkably juicy inside, expertly roasted in Sangango’s patented hearth oven by seasoned chefs.',
  },
  'rest-samchi': {
    badge: 'Family Favorite',
    name: 'Grilled King Spanish Mackerel (Samchi)',
    description:
      'Mild, moist large-cut Spanish mackerel loved by both children and seniors for its soft texture and clean flavor.',
  },
  'rest-galchi': {
    badge: 'From Yeosu',
    name: 'Grilled Yeosu Hairtail (Meokgalchi)',
    description:
      'Rich, nutty Yeosu hairtail carefully cleaned of its silver skin and roasted in the hearth for an exceptionally clean, savory taste.',
  },
  'rest-jeyuk': {
    badge: 'Charcoal-Grilled',
    name: 'Charcoal-Grilled Spicy Pork (Jikwha Jeyuk)',
    description:
      'Gochujang-marinated pork grilled directly over charcoal for bold smoky depth — a popular companion to our hearth-grilled fish.',
  },
};

const EN_PRODUCTS: Record<
  string,
  { badge: string; categoryTag: string; name: string; summary: string; description: string }
> = {
  'prod-sgg-1': {
    badge: 'Signature',
    categoryTag: 'Hearth-Grilled',
    name: 'Hearth-Grilled Mackerel (1 Pack)',
    summary:
      'Norwegian mackerel hand-selected at the source and roasted in our patented hearth oven',
    description:
      'We traveled to Norway ourselves to select the finest mackerel. Enjoy Sangango’s signature crispy-outside, juicy-inside hearth-grilled fish effortlessly at home.',
  },
  'prod-sgg-2': {
    badge: 'Shop Best Seller',
    categoryTag: 'Kimchi',
    name: 'Hongtari Ponytail Radish Kimchi (1kg)',
    summary:
      'Crisp, refreshing radish kimchi naturally sweetened with ripe persimmon (hongsi)',
    description:
      'Instead of artificial sweeteners, we blend ripe persimmon (hongsi) into our seasoning for a deep, clean, subtly sweet umami finish. A crunchy, refreshing banchan shop signature that pairs perfectly with grilled mackerel.',
  },
  'prod-sgg-3': {
    badge: 'Rice Thief Pick',
    categoryTag: 'Side Dishes',
    name: 'Seasoned Pickled Chili Peppers (1 Pack)',
    summary:
      'Crisp pickled chili peppers tossed in a savory, zesty seasoning for everyday meals',
    description:
      'A classic country-table side dish whose bright, mild heat balances the richness of hearth-grilled mackerel. Prepared fresh daily at our banchan shop right next to the restaurant.',
  },
};

const EN_USP_ITEMS = [
  {
    icon: 'Compass',
    title: 'Hand-Selected in Norway',
    desc: 'We traveled directly to Norway to source the finest mackerel.',
  },
  {
    icon: 'Flame',
    title: 'Patented Hearth-Grilled Fish',
    desc: 'Roasted crisp on the outside and tender on the inside. (Patent No. 10-1319222)',
  },
  {
    icon: 'Utensils',
    title: 'Mountain-Herb Country Table',
    desc: 'A wholesome mackerel spread just like the home-cooked meals mom used to make.',
  },
  {
    icon: 'Store',
    title: 'Banchan Shop Next Door',
    desc: 'Take home the exact side dishes you loved at our restaurant.',
  },
];

const EN_REVIEWS: Record<string, { author: string; tag: string; content: string }> = {
  'rev-sgg-1': {
    author: 'Kim *tae (VIP)',
    tag: 'Hearth-Grilled Mackerel',
    content:
      'Grilling fish at home always leaves smoke and dries it out, but this hearth-grilled mackerel stays crisp outside and juicy inside—just like dining at the restaurant.',
  },
  'rev-sgg-2': {
    author: 'Park *young',
    tag: 'Hongtari Radish Kimchi (1kg)',
    content:
      'The ripe persimmon gives it a clean, gentle sweetness without being overpowering. Super crisp and refreshing alongside grilled mackerel.',
  },
  'rev-sgg-3': {
    author: 'Lee *joon',
    tag: 'Seasoned Pickled Chili Peppers',
    content:
      'Not too salty, with a savory kick that tastes amazing over warm steamed rice. I ordered a pack for my parents too.',
  },
};

const EN_PHOTO_REVIEWS: Record<string, { author: string; productName: string; content: string }> = {
  'prsgg-1': {
    author: 'Kim *tae (VIP)',
    productName: 'Hearth-Grilled Mackerel (1 Pack)',
    content:
      'Thick, meaty Norwegian mackerel with zero fishy smell. Vacuum-packed for easy storage and effortless reheating.',
  },
  'prsgg-2': {
    author: 'Choi *jung',
    productName: 'Hongtari Ponytail Radish Kimchi (1kg)',
    content:
      'I was curious about the persimmon seasoning and loved how clean and deep the finish is! Crisp and refreshing for the whole family.',
  },
  'prsgg-3': {
    author: 'Oh *min',
    productName: 'Seasoned Pickled Chili Peppers (1 Pack)',
    content:
      'One bite of grilled mackerel followed by these chili peppers cuts the richness completely—a true rice thief!',
  },
  'prsgg-4': {
    author: 'Jung *hee',
    productName: 'Hearth-Grilled Mackerel (1 Pack)',
    content:
      'Seeing it roasted directly in the patented hearth gives me total confidence. It truly feels like enjoying something precious every day.',
  },
};

const EN_FAQS: Record<string, { question: string; answer: string }> = {
  'faq-sgg-1': {
    question: 'How do I reheat the Hearth-Grilled Mackerel at home?',
    answer:
      'Open the vacuum pouch and warm it in an air fryer (180°C for 5–7 minutes) or briefly in the microwave to enjoy the same crispy-outside, juicy-inside texture as in the restaurant.',
  },
  'faq-sgg-2': {
    question: 'Can I buy the side dishes served at the restaurant separately?',
    answer:
      'Yes! You can pick up favorites like Hongtari Ponytail Radish Kimchi and Seasoned Pickled Chili Peppers at our SANGANGO Banchan Shop next door or order them right here online.',
  },
  'faq-sgg-3': {
    question: 'Where do you source your mackerel?',
    answer:
      'We only use mackerel that we personally traveled to Norway to inspect and select at the source.',
  },
  'faq-sgg-4': {
    question: 'Where is the restaurant located and what are your hours?',
    answer:
      'We are located at 126 Gogi-ro, Suji-gu, Yongin-si, Gyeonggi-do (Dongcheon-dong), open daily (Mon–Sun) from 10:50 to 21:00. Break time is 15:50–17:00, and last order is 20:15 (may close early during high wait times). Phone: 0507-1306-6823.',
  },
};

const EN_CREDENTIALS: Record<string, { badge: string; title: string; subtitle?: string; description: string }> = {
  'cred-blueribbon': {
    badge: 'BLUE RIBBON · 2024 · 2025 · 2026',
    title: 'Blue Ribbon Survey — 3 Years Running',
    subtitle: 'Featured in Korea’s Premier Dining Guide',
    description:
      'Selected for three consecutive years (2024, 2025, and 2026) in the Blue Ribbon Survey in recognition of our Norwegian hearth-grilled fish and traditional country-table spread.',
  },
  'cred-patent': {
    badge: 'PATENT NO. 10-1319222',
    title: 'Patented Uniform Fish Roasting Hearth',
    subtitle: 'Patent Holder: Sangango Co., Ltd. · Registered Oct 10, 2013',
    description:
      'Officially registered with the Korean Intellectual Property Office, our proprietary hearth-roasting system cooks fish evenly through for a crisp exterior and remarkably moist center.',
  },
};

export function localizeStoreConfig(raw: StoreConfig, locale: StoreLocale): StoreConfig {
  if (locale === 'ko') return raw;

  return {
    ...raw,
    brand: {
      ...raw.brand,
      name: 'SANGANGO',
      slogan: 'Precious food, for everyone, every day',
      philosophy: 'Democratizing the Finest & Most Precious',
      category: 'Wood-Fired Grilled Fish · Banchan Shop',
      heroBadge: 'SANGANGO · SANGANGO Banchan Shop',
      heroTitle: 'Precious Food, For Everyone, Every Day\nPatented Hearth-Grilled Mackerel',
      heroSubtitle:
        'Hand-selected mackerel from Norway, roasted in our patented hearth until crisp outside and tender inside.\nEnjoy our mountain-herb table and next-door banchan shop flavors at home every day.',
      ctaText: 'Banchan Shop Menu',
      productSectionBadge: 'BANCHAN STORE · ONLINE SHOP',
      productSectionTitle: 'SANGANGO Banchan Shop Menu',
      productSectionSubtitle:
        'Order our signature side dishes and ready-to-enjoy hearth-grilled mackerel straight from the banchan shop next door.',
      navLabels: {
        restaurantMenu: 'Restaurant',
        products: 'Banchan Shop',
        usp: 'Our Craft',
        about: 'Philosophy',
        photoReviews: 'Reviews',
        community: 'Community',
      },
    },
    products: raw.products.map((prod) => {
      const tr = EN_PRODUCTS[prod.id];
      if (!tr) return prod;
      return {
        ...prod,
        badge: tr.badge,
        categoryTag: tr.categoryTag,
        name: tr.name,
        summary: tr.summary,
        description: tr.description,
      };
    }),
    sections: {
      ...raw.sections,
      restaurantMenu: raw.sections.restaurantMenu
        ? {
            ...raw.sections.restaurantMenu,
            badge: 'RESTAURANT MENU · DINE-IN',
            title: 'SANGANGO Restaurant Menu',
            subtitle:
              'Served with mountain-herb side dishes in a comforting country-style table, featuring our patented hearth-grilled fish and charcoal-grilled pork.',
            notice:
              'These 5 dishes are served dine-in at our restaurant. Packaged mackerel and side dishes for home can be ordered below in the Banchan Shop section.',
            items: raw.sections.restaurantMenu.items.map((item) => {
              const tr = EN_RESTAURANT_MENU[item.id];
              if (!tr) return item;
              return {
                ...item,
                badge: tr.badge ?? item.badge,
                name: tr.name,
                description: tr.description,
              };
            }),
          }
        : undefined,
      about: {
        ...raw.sections.about,
        badge: 'BRAND STORY & PHILOSOPHY',
        title: 'Democratizing the Finest Food,\nSo Everyone Can Enjoy It Daily',
        description:
          'We traveled all the way to Norway to hand-select the finest mackerel. In our patented hearth oven, each fish is roasted crisp outside and tender inside, served alongside mountain herbs just like a comforting home-cooked meal.\n\nRight next to our restaurant, we also operate the SANGANGO Banchan Shop so you can bring your favorite side dishes home. We believe exceptional ingredients and care belong on everyday tables—not only special occasions.',
        philosophy: 'Democratizing the finest — Precious food, for everyone, every day',
        stats: [
          { label: 'Blue Ribbon Survey', value: '3 Years Running' },
          { label: 'Official Patent', value: 'No. 10-1319222' },
          { label: 'Also Operated', value: 'Banchan Shop' },
        ],
      },
      credentialsAndVisit: raw.sections.credentialsAndVisit
        ? {
            ...raw.sections.credentialsAndVisit,
            badge: 'CERTIFIED & VISIT INFO',
            title: 'Proven Quality & Restaurant Guide',
            subtitle:
              'Three consecutive years in the Blue Ribbon Survey, our patented hearth-roasting technology, and everything you need for your visit.',
            credentials: raw.sections.credentialsAndVisit.credentials.map((cred) => {
              const tr = EN_CREDENTIALS[cred.id];
              if (!tr) return cred;
              return {
                ...cred,
                badge: tr.badge,
                title: tr.title,
                subtitle: tr.subtitle ?? cred.subtitle,
                description: tr.description,
              };
            }),
            visitInfo: raw.sections.credentialsAndVisit.visitInfo
              ? {
                  ...raw.sections.credentialsAndVisit.visitInfo,
                  title: 'Opening Hours & Directions',
                  address: '126 Gogi-ro, Suji-gu, Yongin-si, Gyeonggi-do (Dongcheon-dong)',
                  openDays: 'Mon – Sun (Open Daily)',
                  openHours: '10:50 - 21:00',
                  breakTime: '15:50 - 17:00',
                  lastOrder: '20:15',
                  notice: 'We may close early if waiting volume is high.',
                }
              : undefined,
          }
        : undefined,
      usp: {
        ...raw.sections.usp,
        title: 'Four Promises of SANGANGO',
        subtitle:
          'From our patented hearth to our next-door banchan shop, crafted for your everyday table.',
        items: EN_USP_ITEMS,
      },
      reviews: {
        ...raw.sections.reviews,
        title: 'Real Reviews from Regulars',
        subtitle: 'Honest feedback from guests who dine in and order from our Banchan Shop.',
        items: raw.sections.reviews.items.map((rev) => {
          const tr = EN_REVIEWS[rev.id];
          if (!tr) return rev;
          return {
            ...rev,
            author: tr.author,
            tag: tr.tag,
            content: tr.content,
          };
        }),
      },
      photoReviews: raw.sections.photoReviews
        ? {
            ...raw.sections.photoReviews,
            badge: 'SANGANGO PHOTO REVIEW',
            title: 'Photo Reviews',
            subtitle: 'Snapshots shared by our regulars enjoying SANGANGO at home.',
            items: raw.sections.photoReviews.items.map((item) => {
              const tr = EN_PHOTO_REVIEWS[item.id];
              if (!tr) return item;
              return {
                ...item,
                author: tr.author,
                productName: tr.productName,
                content: tr.content,
              };
            }),
          }
        : undefined,
      community: raw.sections.community
        ? {
            ...raw.sections.community,
            badge: 'SANGANGO COMMUNITY',
            title: 'Community Table & Inquiries',
            subtitle:
              'Explore banchan shop updates, reheating tips, or leave a group-order inquiry.',
          }
        : undefined,
      faq: {
        ...raw.sections.faq,
        title: 'Orders, Banchan Shop & Visit FAQ',
        items: raw.sections.faq.items.map((faq) => {
          const tr = EN_FAQS[faq.id];
          if (!tr) return faq;
          return {
            ...faq,
            question: tr.question,
            answer: tr.answer,
          };
        }),
      },
    },
    company: {
      ...raw.company,
      companyName: 'Sangango Co., Ltd. · SANGANGO (Banchan Shop)',
      ceoName: 'To be provided',
      businessNumber: 'To be provided',
      address: '126 Gogi-ro, Suji-gu, Yongin-si, Gyeonggi-do (Dongcheon-dong)',
      hours:
        'Open Daily (Mon–Sun) 10:50 - 21:00 · Break 15:50 - 17:00 · Last Order 20:15 (May close early during high wait times)',
    },
  };
}
