import type { CaseDiscipline, DemoSector } from '@/content/types'
import type { L10n } from '@/lib/i18n'

export const disciplineLabel: Record<CaseDiscipline, L10n> = {
  ecommerce: { uk: 'E-commerce', en: 'E-commerce' },
  saas: { uk: 'SaaS', en: 'SaaS' },
  corporate: { uk: 'Корпоративні', en: 'Corporate' },
  hospitality: { uk: 'Гостинність', en: 'Hospitality' },
}

export const sectorLabel: Record<DemoSector, L10n> = {
  hospitality: { uk: 'Гостинність', en: 'Hospitality' },
  travel: { uk: 'Подорожі', en: 'Travel' },
  health: { uk: 'Медицина', en: 'Health' },
  commerce: { uk: 'Торгівля', en: 'Commerce' },
  corporate: { uk: 'Корпоративні', en: 'Corporate' },
}
