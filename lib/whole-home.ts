const servicePath = '/услуги/интериорен-дизайн/'
const sectionId = 'paketna-otstapka'

export const WHOLE_HOME_OFFER = {
  servicePath,
  sectionId,
  href: `${servicePath}#${sectionId}`,
  service: 'Цялостно обзавеждане',
  tiers: [
    { minimumArea: 30, discount: 5 },
    { minimumArea: 60, discount: 10 },
    { minimumArea: 90, discount: 15 },
  ],
} as const
