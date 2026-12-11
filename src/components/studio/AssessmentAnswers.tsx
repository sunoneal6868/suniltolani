'use client'

import { useFormFields } from '@payloadcms/ui'
import React from 'react'

import { TESTIMONIAL_QUESTIONS } from '../../assessment/questions'
import type { Snapshot } from '../../assessment/templates'

type Dict = Record<string, unknown>
const asDict = (v: unknown): Dict => (v && typeof v === 'object' ? (v as Dict) : {})
const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

const panel: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 12, padding: '18px 20px', marginBottom: 20 }
const heading: React.CSSProperties = { fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', opacity: 0.65, margin: '18px 0 8px' }
const item: React.CSSProperties = { padding: '10px 0', borderBottom: '1px solid var(--theme-elevation-100)' }

const Answer: React.FC<{ question: string; value: string; strong?: boolean }> = ({ question, value, strong }) => (
  <div style={item}>
    <div style={{ fontWeight: 600, marginBottom: 4 }}>{question}</div>
    <div style={{ whiteSpace: 'pre-wrap', opacity: value ? 1 : 0.5, color: strong ? '#E5484D' : undefined, fontWeight: strong ? 700 : undefined }}>{value || 'Belum dijawab'}</div>
  </div>
)

const Score: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const n = Math.max(0, Math.min(10, Number(value) || 0))
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 1fr) 2fr 44px', gap: 12, alignItems: 'center', padding: '7px 0' }}>
      <span>{label}</span>
      <span style={{ height: 8, borderRadius: 99, background: 'var(--theme-elevation-100)', overflow: 'hidden' }}>
        <span style={{ display: 'block', height: '100%', width: `${n * 10}%`, background: '#BDA784', borderRadius: 99 }} />
      </span>
      <strong style={{ textAlign: 'right' }}>{value ? `${n}/10` : '–'}</strong>
    </div>
  )
}

/** The client's answers next to the questions they were given, in place of the raw data. */
export const AssessmentAnswers: React.FC = () => {
  const t = asDict(useFormFields(([f]) => f.template?.value)) as unknown as Partial<Snapshot>
  const answers = asDict(useFormFields(([f]) => f.answers?.value))
  const screening = asDict(useFormFields(([f]) => f.screening?.value))
  const refl = asDict(useFormFields(([f]) => f['testimonial.reflections']?.value))
  const hasAnything = Object.keys(answers).length > 0 || Object.keys(screening).length > 0 || Object.keys(refl).length > 0

  if (!hasAnything) return <div style={panel}><p style={{ margin: 0, opacity: 0.7 }}>Klien belum mengisi jawaban.</p></div>

  return (
    <div style={panel}>
      <strong style={{ fontSize: 16 }}>Jawaban klien</strong>

      {t.screening?.length ? (
        <>
          <div style={heading}>Pertanyaan keamanan</div>
          {t.screening.map((q) => (
            <Answer key={q.key} question={q.text} value={screening[q.key] === 'ya' ? 'Ya' : screening[q.key] === 'tidak' ? 'Tidak' : ''} strong={screening[q.key] === 'ya'} />
          ))}
        </>
      ) : null}

      {t.wheel?.length ? (
        <>
          <div style={heading}>{t.wheelTitle}</div>
          {t.wheel.map((a) => <Score key={a.key} label={a.label} value={text(answers[a.key])} />)}
          {t.priority ? <Answer question={t.priority.text} value={text(answers[t.priority.key])} /> : null}
        </>
      ) : null}

      <div style={heading}>Pertanyaan</div>
      {(t.questions ?? []).map((q) => <Answer key={q.key} question={q.text} value={text(answers[q.key])} />)}
      {t.shared ? <Answer question={t.shared.text} value={text(answers[t.shared.key])} /> : null}

      {Object.keys(refl).length > 0 ? (
        <>
          <div style={heading}>Refleksi setelah program</div>
          {TESTIMONIAL_QUESTIONS.map((q) => <Answer key={q.key} question={q.text} value={text(refl[q.key])} />)}
        </>
      ) : null}
    </div>
  )
}

export default AssessmentAnswers
