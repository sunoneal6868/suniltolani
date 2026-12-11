import type { Field, GlobalConfig, PayloadRequest } from 'payload'

import { admins } from '../access/roles'
import type { TemplateKind } from '../billing/services'
import { DEFAULTS, SHARED_QUESTION } from './questions'

/** The questions one client sees. Copied onto the pre-assessment when its link is made, so later edits never change it. */
export type Snapshot = {
  kind: TemplateKind
  version: string
  wheelTitle: string
  wheel: { key: string; label: string }[]
  priority: { key: string; text: string } | null
  questions: { key: string; text: string; options?: string[] }[]
  shared: { key: string; text: string } | null
  screening: { key: string; text: string }[]
}

type Rec = Record<string, unknown>
const obj = (v: unknown): Rec => (v && typeof v === 'object' ? (v as Rec) : {})
const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const rows = (v: unknown): Rec[] => (Array.isArray(v) ? (v as Rec[]) : [])

const choices = (v: unknown) =>
  clean(v)
    .split(/\r?\n/)
    .map((c) => c.trim())
    .filter(Boolean)

/** Builds the snapshot for one template from the Studio page, falling back to the defaults for any empty part. */
export const buildSnapshot = (kind: TemplateKind, saved: unknown, sharedSaved?: unknown, version = 'default'): Snapshot => {
  const s = obj(saved)
  const d = DEFAULTS[kind]
  const wheelRows = rows(s.wheel).map((r) => clean(r.label)).filter(Boolean)
  const questionRows = rows(s.questions)
    .map((r) => ({ text: clean(r.text), options: choices(r.options) }))
    .filter((q) => q.text)
  const screeningRows = rows(s.screening).map((r) => clean(r.text)).filter(Boolean)
  const wheel = wheelRows.length ? wheelRows : d.wheel
  const questions = questionRows.length ? questionRows : d.questions
  const screening = kind === 'hypnotherapy' ? (screeningRows.length ? screeningRows : d.screening) : []
  const priority = clean(s.priority) || d.priority
  const shared = clean(sharedSaved) || SHARED_QUESTION
  return {
    kind,
    version,
    wheelTitle: clean(s.wheelTitle) || d.wheelTitle,
    wheel: wheel.map((label, i) => ({ key: `w${i + 1}`, label })),
    priority: wheel.length ? { key: 'priority', text: priority } : null,
    questions: questions.map((q, i) => ({ key: `q${i + 1}`, text: q.text, ...(q.options?.length ? { options: q.options } : {}) })),
    shared: { key: 'shared', text: shared },
    screening: screening.map((text, i) => ({ key: `s${i + 1}`, text })),
  }
}

/** Reads the Studio page and returns the snapshot for one template. */
export const currentSnapshot = async (req: PayloadRequest, kind: TemplateKind): Promise<Snapshot> => {
  const saved = (await req.payload
    .findGlobal({ slug: 'pre-assessment-templates', depth: 0, overrideAccess: true, req })
    .catch(() => null)) as Rec | null
  const version = clean(saved?.updatedAt) || 'default'
  return buildSnapshot(kind, saved?.[kind], saved?.shared, version)
}

const ROW_LABEL = { RowLabel: '/components/studio/RowLabel#RowLabel' }

const wheelField = (kind: TemplateKind): Field => ({
  name: 'wheel',
  type: 'array',
  label: kind === 'hypnotherapy' ? 'Area skor 1 sampai 10' : 'Area roda (skor 1 sampai 10)',
  labels: { singular: 'Area', plural: 'Area' },
  defaultValue: DEFAULTS[kind].wheel.map((label) => ({ label })),
  admin: { initCollapsed: true, components: ROW_LABEL, description: 'Klien memberi skor 1 sampai 10 untuk tiap area. Kosongkan semua untuk memakai daftar bawaan.' },
  fields: [{ name: 'label', type: 'text', required: true, label: 'Area' }],
})

const questionsField = (kind: TemplateKind): Field => ({
  name: 'questions',
  type: 'array',
  label: 'Pertanyaan',
  labels: { singular: 'Pertanyaan', plural: 'Pertanyaan' },
  defaultValue: DEFAULTS[kind].questions.map((q) => ({ text: q.text, options: (q.options ?? []).join('\n') })),
  admin: { initCollapsed: true, components: ROW_LABEL, description: 'Urutan di sini adalah urutan di halaman klien. Kosongkan semua untuk memakai daftar bawaan.' },
  fields: [
    { name: 'text', type: 'textarea', required: true, label: 'Pertanyaan' },
    {
      name: 'options',
      type: 'textarea',
      label: 'Pilihan jawaban (opsional)',
      admin: { description: 'Satu pilihan per baris. Kosongkan kalau klien menjawab dengan kalimat sendiri.' },
    },
  ],
})

const templateTab = (kind: TemplateKind, label: string, extra: Field[] = []) => ({
  label,
  fields: [
    {
      name: kind,
      type: 'group' as const,
      label: false as const,
      fields: [
        { name: 'wheelTitle', type: 'text' as const, label: 'Judul bagian skor', defaultValue: DEFAULTS[kind].wheelTitle },
        wheelField(kind),
        { name: 'priority', type: 'textarea' as const, label: 'Pertanyaan prioritas (setelah skor)', defaultValue: DEFAULTS[kind].priority },
        questionsField(kind),
        ...extra,
      ],
    },
  ],
})

/** Studio page for the wording of the three templates. A link made later uses the wording saved here. */
export const PreAssessmentTemplates: GlobalConfig = {
  slug: 'pre-assessment-templates',
  label: 'Template pre-assessment',
  admin: {
    group: 'Klien',
    hideAPIURL: true,
    description:
      'Pertanyaan untuk tiga template: Life, Business, Hipnoterapi. Perubahan di sini hanya berlaku untuk link pre-assessment yang dibuat setelah disimpan. Link yang sudah ada tetap memakai pertanyaan lamanya.',
  },
  access: { read: admins, update: admins },
  fields: [
    {
      type: 'tabs',
      tabs: [
        templateTab('life', 'Life Coaching'),
        templateTab('business', 'Business Coaching'),
        templateTab('hypnotherapy', 'Hipnoterapi', [
          {
            name: 'screening',
            type: 'array',
            label: 'Pertanyaan keamanan (Ya atau Tidak)',
            labels: { singular: 'Pertanyaan', plural: 'Pertanyaan' },
            defaultValue: DEFAULTS.hypnotherapy.screening.map((text) => ({ text })),
            admin: {
              initCollapsed: true,
              components: ROW_LABEL,
              description:
                'Hanya untuk Hipnoterapi. Satu jawaban Ya menandai pre-assessment dengan "Bicara dulu sebelum sesi". Tidak ada klien yang ditolak otomatis.',
            },
            fields: [{ name: 'text', type: 'textarea', required: true, label: 'Pertanyaan' }],
          },
        ]),
        {
          label: 'Umum',
          fields: [
            {
              name: 'shared',
              type: 'textarea',
              label: 'Pertanyaan penutup untuk semua template',
              defaultValue: SHARED_QUESTION,
            },
          ],
        },
      ],
    },
  ],
}
