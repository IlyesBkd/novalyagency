'use client'

import { useEffect, useState } from 'react'

type Card = {
  rid: number
  pid: number
  revision: number
  key: string
  profile: { name: string; city: string; trade: string; suffix: string }
  subject: string
  quote: string
  text: string
  intent?: string
}
type Model = { online: boolean; observed?: string; cards: Card[]; counts?: { focus?: number; total?: number; received?: number } }

export default function NovalyInboxPage() {
  const [model, setModel] = useState<Model | null>(null)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<Record<string, string>>({})

  async function load(message = '') {
    setBusy(true); setNotice(message); setError(false)
    try {
      const response = await fetch('/api/novaly-inbox/state', { cache: 'no-store' })
      const body = await response.json()
      if (!response.ok || !body.ok) throw new Error(body.message || 'Lecture impossible')
      setModel(body.state); setNotice('')
    } catch (e) {
      setError(true); setNotice(e instanceof Error ? e.message : 'Lecture impossible')
    } finally { setBusy(false) }
  }

  async function action(payload: Record<string, unknown>, message: string) {
    if (busy) return
    setBusy(true); setNotice(message); setError(false)
    try {
      const response = await fetch('/api/novaly-inbox/action', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      })
      const body = await response.json()
      if (!response.ok || !body.ok) throw new Error(body.message || 'Action refusée')
      setModel(body.state); setEditing(null); setNotice(body.message || body.result?.message || 'Action terminée.')
    } catch (e) {
      setError(true); setNotice(e instanceof Error ? e.message : 'Action refusée')
    } finally { setBusy(false) }
  }

  useEffect(() => { void load() }, [])

  return <main className="page">
    <header className="top">
      <div><h1>Novaly · Inbox</h1><p>Réponses professionnelles intéressantes uniquement</p></div>
      <span className={model?.online ? 'status online' : 'status'}><i />{model ? (model.online ? 'WhatsApp connecté' : 'Connexion non confirmée') : 'Connexion…'}</span>
    </header>
    <div className="toolbar"><button onClick={() => void load('Actualisation…')} disabled={busy}>Actualiser</button><span>{model?.counts?.focus || 0} message(s) · {model?.counts?.total || 0} prospects{model?.observed ? ` · ${model.observed}` : ''}</span></div>
    {notice && <div className={error ? 'notice error' : 'notice'}>{notice}</div>}
    {!model?.cards?.length && <div className="empty">Aucun message intéressant à traiter.</div>}
    <section className="cards">
      {model?.cards?.map(card => {
        const value = drafts[card.key] ?? card.text
        return <article className="card" key={card.key}>
          <div className="head"><div><h2>{card.profile.name}</h2><small>{[card.profile.trade, card.profile.city, card.profile.suffix && `•••• ${card.profile.suffix}`].filter(Boolean).join(' · ')}</small></div><b>{card.subject}</b></div>
          <div className="quote">{card.quote}</div>
          <small>Réponse proposée · v{card.revision}</small>
          <div className="draft">{card.text}</div>
          {editing === card.key && <div className="editor"><textarea value={value} onChange={e => setDrafts({ ...drafts, [card.key]: e.target.value })} autoFocus /><div className="actions"><button onClick={() => void action({ action: 'modify', key: card.key, text: value }, 'Modification…')} disabled={busy}>Enregistrer le texte</button><button onClick={() => setEditing(null)} disabled={busy}>Annuler</button></div></div>}
          <div className="actions"><button onClick={() => { setDrafts({ ...drafts, [card.key]: card.text }); setEditing(card.key) }} disabled={busy}>Modifier</button><button className="primary" onClick={() => void action({ action: 'send', key: card.key, confirmation: card.intent || card.key }, 'Envoi…')} disabled={busy || !card.intent}>Envoyer</button></div>
        </article>
      })}
    </section>
    <footer>Route privée Novaly · les actions passent par le contrôleur CRM et WhatsApp existant.</footer>
    <style jsx>{`
      :global(body){margin:0;background:#f1f7f3;color:#18231e;font-family:system-ui,-apple-system,Segoe UI,sans-serif}
      .page{max-width:900px;margin:auto;padding:24px}.top{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;flex-wrap:wrap}h1{font-size:22px;margin:0 0 4px}h2{font-size:16px;margin:0 0 3px}.top p,small,footer,.toolbar span{color:#66736c;font-size:12px}.status{display:flex;gap:8px;align-items:center;font-size:12px;color:#81510d}.status i{width:9px;height:9px;background:#81510d;border-radius:50%}.status.online{color:#176a46}.status.online i{background:#176a46}.toolbar{display:flex;gap:12px;align-items:center;margin:20px 0 12px}button{border:1px solid #d9e2dc;background:#fff;border-radius:10px;padding:9px 13px;color:inherit;cursor:pointer;font:inherit}button:disabled{opacity:.55;cursor:wait}.primary{background:#176a46;color:white;border-color:#176a46;font-weight:700}.notice,.empty{padding:12px;border:1px solid #d9e2dc;border-radius:10px;background:#fff;margin:10px 0}.notice.error{background:#fff4df;color:#81510d}.cards{display:grid;gap:14px}.card{background:#fff;border:1px solid #d9e2dc;border-radius:14px;padding:16px;box-shadow:0 1px 2px #0001}.head{display:flex;justify-content:space-between;gap:12px}.head b{background:#f1f7f3;color:#176a46;padding:4px 8px;border-radius:999px;font-size:11px;height:max-content}.quote{white-space:pre-wrap;border-left:3px solid #d9e2dc;padding:10px 12px;margin:14px 0}.draft{white-space:pre-wrap;background:#f1f7f3;border-radius:10px;padding:12px;margin-top:6px}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.editor{margin-top:12px}textarea{width:100%;min-height:110px;box-sizing:border-box;border:1px solid #d9e2dc;border-radius:10px;padding:10px;font:inherit;background:#fff;color:inherit}footer{margin-top:18px}.empty{text-align:center;padding:32px}
      @media(prefers-color-scheme:dark){:global(body){background:#142019;color:#e8f2ec}.card,.notice,button,textarea{background:#142019;color:#e8f2ec}.draft,.head b{background:#1a3025}.top p,small,footer,.toolbar span{color:#a9b8af}}
    `}</style>
  </main>
}
