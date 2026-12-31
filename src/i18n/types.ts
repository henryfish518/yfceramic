// 语言定义
export type Lang = 'en' | 'zh' | 'id' | 'th' | 'vi' | 'fil';

export const LANGS: Lang[] = ['en', 'zh', 'id', 'th', 'vi', 'fil'];

export const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  zh: '中文',
  id: 'Bahasa Indonesia',
  th: 'ไทย',
  vi: 'Tiếng Việt',
  fil: 'Filipino',
};

export interface Dict {
  nav: { products: string; applications: string; quality: string; about: string; contact: string; faq: string };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaExplore: string;
    ctaRfq: string;
    productsTitle: string;
    productsSubtitle: string;
    qualityTitle: string;
    qualitySubtitle: string;
    qualityBody: string;
    faqTitle: string;
    faqBody: string;
    faqCta: string;
    marketsTitle: string;
    marketsSubtitle: string;
    footerNote: string;
  };
  products: {
    title: string;
    subtitle: string;
    categoryAll: string;
    categorySubstrate: string;
    categoryPackage: string;
    categoryCustom: string;
    specsTitle: string;
    addToRfq: string;
    backToProducts: string;
  };
  rfq: {
    title: string;
    subtitle: string;
    fields: {
      name: string;
      company: string;
      email: string;
      phone: string;
      country: string;
      product: string;
      quantity: string;
      targetPrice: string;
      delivery: string;
      message: string;
    };
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    backHome: string;
  };
  about: {
    title: string;
    subtitle: string;
    storyTitle: string;
    storyBody: string;
    statsYears: string;
    statsCountries: string;
    statsProducts: string;
  };
  faq: {
    title: string;
    subtitle: string;
    ctaRfq: string;
    ctaContact: string;
  };
  common: {
    rfq: string;
    whatsapp: string;
    freeSample: string;
  };
  contact: {
    title: string;
    subtitle: string;
    address: string;
    email: string;
    phone: string;
    hours: string;
    whatsapp: string;
  };
}
