/** What an invoice or quotation is for. Three of them come with a pre-assessment once the invoice is paid. */
export type TemplateKind = 'life' | 'business' | 'hypnotherapy'

export type Service = { value: string; en: string; id: string; template?: TemplateKind }

export const SERVICES: Service[] = [
  { value: 'life_coaching', en: 'Life Coaching', id: 'Life Coaching', template: 'life' },
  { value: 'business_coaching', en: 'Business Coaching', id: 'Business Coaching', template: 'business' },
  { value: 'hypnotherapy', en: 'Hypnotherapy Session', id: 'Sesi Hipnoterapi', template: 'hypnotherapy' },
  { value: 'counseling', en: 'Counseling', id: 'Konseling' },
  { value: 'consulting', en: 'Business Consulting', id: 'Konsultasi Bisnis' },
  { value: 'advisory', en: 'Advisory (Fractional CEO)', id: 'Advisory (Fractional CEO)' },
  { value: 'training', en: 'Corporate Training', id: 'Corporate Training' },
  { value: 'speaking', en: 'Speaking', id: 'Speaking' },
  { value: 'other', en: 'Other', id: 'Lainnya' },
]

export const KIND_LABEL: Record<TemplateKind, string> = {
  life: 'Life Coaching',
  business: 'Business Coaching',
  hypnotherapy: 'Sesi Hipnoterapi',
}

/** The pre-assessment template for a service, or null when the service has none. */
export const templateFor = (service: unknown): TemplateKind | null =>
  SERVICES.find((s) => s.value === service)?.template ?? null

/** Name of the service printed on the PDF. "Other" uses the name typed on the document. */
export const serviceName = (service: unknown, other: unknown, lang: 'en' | 'id'): string | null => {
  if (!service) return null
  if (service === 'other') return String(other ?? '').trim() || null
  return SERVICES.find((s) => s.value === service)?.[lang] ?? null
}
