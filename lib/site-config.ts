/**
 * Централизирана конфигурация за бизнес данни.
 * ВАЖНО: Всички факти в сайта трябва да идват от тук. Без измислени данни!
 */

import { BUSINESS_COORDINATES, GOOGLE_BUSINESS_PROFILE_URL } from './business'

export const SITE_CONFIG = {
  name: 'Дом Експерт Мебел',
  legalName: 'Дом Експерт Мебел',
  phone: '0876 081 199',
  phoneInternational: '+359876081199',
  email: 'domexpertmebel@gmail.com',

  address: {
    street: 'ул. „Стамболийски" 52',
    city: 'Благоевград',
    postalCode: '2700',
    region: 'Благоевград',
    country: 'BG',
    countryName: 'България',
    fullAddress: 'ул. „Стамболийски" 52, 2700 Благоевград',
  },

  geo: BUSINESS_COORDINATES,
  googleBusinessProfile: {
    url: GOOGLE_BUSINESS_PROFILE_URL,
  },

  // UI настройки
  ui: {
    showHeroRating: true, // включено при 20 отзива (Google, 25.12.2026)
  },

  hours: {
    weekdays: 'Понеделник–Петък',
    time: '10:00–18:00',
    weekend: 'Събота и Неделя: Почивни дни',
  },

  foundingDate: '2012', // Основана 2012 г. (точната дата не е известна)

  stats: {
    experience: 'от 2012 г.',
    experienceYears: new Date().getFullYear() - 2012,
    projects: '100+ проекта',
    projectsCount: 100,
    projectsSofia: '30+', // потвърдено от собственика, 03.11.2026
    hasProjectsPetrich: true, // реални проекти в Петрич — потвърдено от собственика, 03.11.2026
    warranty: '5 години на корпуса',
    warrantyYears: 5,
    deliveryTime: '4–6 седмици',
    deliveryWeeksMin: 4,
    deliveryWeeksMax: 6,
  },

  // Срокове за проектиране — потвърдени от собственика, 03.11.2026
  timelines: {
    design3D: '3–5 работни дни',
    interiorDesignRoom: '1–2 седмици',
    interiorDesignApartment: '3–4 седмици',
  },

  // Цени за 3D проект
  pricing: {
    inspection: {
      price: 50,
      currency: '€',
      deductible: true, // 100% приспадане при поръчка
      description: 'Оглед на адрес с точно заснемане на размерите',
    },
    visualization: {
      kitchen: {
        from: 100,
        currency: '€',
        deductible: true, // 100% приспадане при поръчка
      },
      other: {
        from: 50,
        currency: '€',
        deductible: true,
        description: 'Гардероб, спалня, дневна',
      },
      multipleRooms: 'По оферта',
    },
    interiorDesign: {
      pricePerSqm: 25,
      currency: '€',
      minimumSqm: 30,
      description: 'Цялостен интериорен дизайн — функционално разпределение, материали, цветове, осветление, 3D визуализации на всяко помещение. Точна оферта след оглед.',
    },
  },

  // Услуги и условия
  services: {
    inspection: 'Оглед на адрес — 50 €, приспадат се от цената при поръчка',
    freeConsultation: 'Консултация по телефон по снимки и размери',
    design3D: '3D проект с приспадане при поръчка',
    assemblyIncluded: 'Доставка и монтаж – уговаряме за всеки проект',
    warranty: '5 години гаранция на корпуса',
    responseTime: 'до 24 часа',
  },

  // Обслужвани градове
  cities: {
    primary: ['Благоевград', 'София', 'Дупница', 'Сандански', 'Петрич'],
    // Обслужвани, но без собствена градска страница — потвърдено от собственика, 03.11.2026
    alsoServed: ['Банско', 'Разлог'],
    region: 'Югозападна България',
    remote3D: true, // Дистанционен 3D проект за цяла България
  },

  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61591180911065',
    instagram: 'https://www.instagram.com/domexpertmebel/',
  },

  siteUrl: 'https://domexpertmebel.com',
  siteName: 'Дом Експерт Мебел',
} as const

// Помощни функции
export function formatPrice(amount: number, currency: string = 'лв') {
  return `${amount} ${currency}`
}

export function get3DVisualizationPrice(type: 'kitchen' | 'other') {
  const config = type === 'kitchen'
    ? SITE_CONFIG.pricing.visualization.kitchen
    : SITE_CONFIG.pricing.visualization.other

  return {
    text: `от ${config.from} ${config.currency}`,
    deductible: config.deductible,
  }
}

export function getInteriorDesignPrice() {
  const { pricePerSqm, currency, minimumSqm } = SITE_CONFIG.pricing.interiorDesign
  return {
    text: `от ${pricePerSqm} ${currency}/кв.м`,
    minimum: `минимум ${minimumSqm} кв.м`,
  }
}

/** Всички обслужвани градове — за areaServed в schema и за текстове. */
export const SERVED_CITIES = [...SITE_CONFIG.cities.primary, ...SITE_CONFIG.cities.alsoServed]

export type SiteConfig = typeof SITE_CONFIG
