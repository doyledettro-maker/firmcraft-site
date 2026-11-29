'use client'

import { useMemo, useState } from 'react'
import type { ScorecardArea } from '@/lib/resources'

const CHOICES = [
  { value: 0, label: 'Not true' },
  { value: 1, label: 'Partly' },
  { value: 2, label: 'True' },
]

/** Lowest area first; ties broken by the order the areas are listed. */
function ranked(areas: ScorecardArea[], totals: Record<string, number>) {
  return areas
    .map((a, i) => ({ a, i, score: totals[a.id] ?? 0 }))
    .sort((x, y) => x.score - y.score || x.i - y.i)
}

function band(score: number, max: number) {
  const pct = score / max
  if (pct < 0.4) return 'Fix before building'
  if (pct < 0.8) return 'Workable with targeted fixes'
  return 'Ready'
}

export function Scorecard({ areas }: { areas: ScorecardArea[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const totals = useMemo(() => {
    const t: Record<string, number> = {}
    for (const a of areas) {
      t[a.id] = a.statements.reduce((sum, _s, j) => sum + (answers[`${a.id}-${j}`] ?? 0), 0)
    }
    return t
  }, [answers, areas])

  const answered = Object.keys(answers).length
  const total = areas.reduce((n, a) => n + a.statements.length, 0)
  const complete = answered === total
  const order = ranked(areas, totals)
  const first = order[0]

  return (
    <div className="scorecard">
      {areas.map((a, ai) => {
        const max = a.statements.length * 2
        return (
          <fieldset key={a.id} className="sc-area">
            <legend>
              <span className="sc-num">{ai + 1}</span> {a.name}
              <span className="sc-total">
                {totals[a.id]} / {max}
              </span>
            </legend>
            <ol>
              {a.statements.map((s, j) => {
                const key = `${a.id}-${j}`
                return (
                  <li key={key}>
                    <p>{s}</p>
                    <div className="sc-choices" role="radiogroup" aria-label={s}>
                      {CHOICES.map((c) => (
                        <label key={c.value}>
                          <input
                            type="radio"
                            name={key}
                            value={c.value}
                            checked={answers[key] === c.value}
                            onChange={() => setAnswers((prev) => ({ ...prev, [key]: c.value }))}
                          />
                          <span>{c.label}</span>
                        </label>
                      ))}
                    </div>
                  </li>
                )
              })}
            </ol>
          </fieldset>
        )
      })}

      <section className="sc-result" aria-live="polite">
        <h3>Your result</h3>
        {complete ? (
          <>
            <table className="post-table">
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Score</th>
                  <th scope="col">Reading</th>
                </tr>
              </thead>
              <tbody>
                {order.map(({ a, score }) => (
                  <tr key={a.id}>
                    <th scope="row">{a.name}</th>
                    <td>
                      {score} / {a.statements.length * 2}
                    </td>
                    <td>{band(score, a.statements.length * 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="sc-first">
              <strong>Fix first: {first.a.name}.</strong> {first.a.fixFirst}
            </p>
          </>
        ) : (
          <p>
            Answer every statement to see your scores and what to fix first. {answered} of {total}{' '}
            answered.
          </p>
        )}
      </section>
    </div>
  )
}
