/* Apoteke za "Kupi odmah" na stranici proizvoda.
   `products`: ID proizvoda u našoj bazi → stranica tog proizvoda u webshopu apoteke.
   Proizvod iz mape vidi samo apoteke koje ga stvarno prodaju; proizvod kojeg nema
   ni u jednoj mapi (npr. novi iz admina) dobija fallbackUrl svih apoteka. */

export interface Shop {
  name: string;
  logo: string;
  products: Record<string, string>;
  fallbackUrl: (productName: string) => string;
}

export const SHOPS: Shop[] = [
  {
    name: 'Expera Pharmacy',
    logo: '/apoteke/expera.svg',
    products: {
      'citrax-forte-30':        'https://expera.ba/online-apoteka/proizvod/811-citrax-forte-30-kapsula',
      'citrax-forte-60':        'https://expera.ba/online-apoteka/proizvod/812-citrax-forte-60-kapsula',
      'kurkuma-forte-30':       'https://expera.ba/online-apoteka/proizvod/1633-kurkuma-forte-30-kapsula',
      'kurkuma-forte-60':       'https://expera.ba/online-apoteka/proizvod/1632-kurkuma-forte-60-kapsula',
      'urasan-forte-30':        'https://expera.ba/online-apoteka/proizvod/2812-urasan-forte-30-kapsula',
      'urasan-forte-60':        'https://expera.ba/online-apoteka/proizvod/2813-urasan-forte-60-kapsula',
      'kurkuma-cream-hot-225':  'https://expera.ba/online-apoteka/proizvod/3346-kukruma-hot-krema-225-ml',
      'kurkuma-cream-cold-225': 'https://expera.ba/online-apoteka/proizvod/3397-kurkuma-cream-cold-225-ml',
    },
    fallbackUrl: name => `https://expera.ba/pretraga?filter_Pretragasvihartikala_1=${encodeURIComponent(name)}`,
  },
  {
    name: 'Crvena apoteka',
    logo: '/apoteke/crvena-apoteka.png',
    products: {
      'citrax-forte-30':        'https://crvena.shop/ponuda/citrax-forte-kapsule-a30/',
      'citrax-forte-60':        'https://crvena.shop/ponuda/citrax-forte-kapsule-a60/',
      'kurkuma-forte-30':       'https://crvena.shop/ponuda/kurkuma-forte-30-kapsula/',
      'kurkuma-forte-60':       'https://crvena.shop/ponuda/kurkuma-forte-60-kapsula/',
      'urasan-forte-30':        'https://crvena.shop/ponuda/urasan-forte-30-kapsula/',
      'urasan-forte-60':        'https://crvena.shop/ponuda/urasan-forte-60-kapsula/',
      'kurkuma-cream-hot-225':  'https://crvena.shop/ponuda/kurkuma-hot-krema-za-masazu-sa-termo-efektom-225-ml/',
      'kurkuma-cream-cold-225': 'https://crvena.shop/ponuda/kurkuma-cold-krema-sa-snaznim-efektom-hladjenja-225-ml/',
    },
    fallbackUrl: name => `https://crvena.shop/?s=${encodeURIComponent(name)}&post_type=product`,
  },
  {
    name: 'B Pharm',
    logo: '/apoteke/b-pharm.png',
    // B Pharm trenutno ima samo Urasan Forte
    products: {
      'urasan-forte-30': 'https://shop.bpharm.ba/shop/urasan-forte-cps-a30/',
      'urasan-forte-60': 'https://shop.bpharm.ba/shop/urasan-forte-cps-a60/',
    },
    // pretraga im je samo na klijentu — brend stranica je najbliži stabilan link
    fallbackUrl: () => 'https://shop.bpharm.ba/proizvodjac/bioclinica/',
  },
];

export function shopLinksFor(productId: string, productName: string): (Shop & { url: string })[] {
  const mapped = SHOPS.some(s => productId in s.products);
  return SHOPS.flatMap(s => {
    const url = s.products[productId] ?? (mapped ? null : s.fallbackUrl(productName));
    return url ? [{ ...s, url }] : [];
  });
}
