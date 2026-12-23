const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)]
const e = (t) =>
  String(t ?? '').replace(
    /[&<>"']/g,
    (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  )
const paths = {
  bell: 'M18 9a6 6 0 1 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 21h4',
  wave: 'M3 10v4m4-9v14m5-17v20m5-16v12m4-8v4',
  copy: 'M9 9H21V21H9ZM5 15H3V3h12v2',

  lock: 'M6 10V7a6 6 0 0 1 12 0v3M5 10h14q2 0 2 2v8q0 2-2 2H5q-2 0-2-2v-8q0-2 2-2ZM12 15v2',
  book: 'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2ZM2 8h4m-4 8h4m9-6a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0ZM8.5 17q4-5 8 0',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 1.3 7',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
  user: 'M16 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a7 6 0 0 1 7-6h2a7 6 0 0 1 7 6v1',
  back: 'M20 12H4m7-7-7 7 7 7',
  check: 'm5 12 4 4L19 6',
  more: 'M11 4a1 1 0 1 1 2 0 1 1 0 1 1-2 0Zm0 8a1 1 0 1 1 2 0 1 1 0 1 1-2 0Zm0 8a1 1 0 1 1 2 0 1 1 0 1 1-2 0Z',
  stars: 'M10 4c1 6 2 7 8 8-6 1-7 2-8 8-1-6-2-7-8-8 6-1 7-2 8-8Zm9-2v6m-3-3h6m-3 11v5m-2.5-2.5h5',
  pen: 'M15 5l4 4M3 21l5-1L21 7q1-1-1-3t-3-1L4 16 3 21ZM13 21h8',
  send: 'm3 3 19 9-19 9 3-9-3-9Zm3 9h15',
  x: 'm6 6 12 12M6 18 18 6',
  next: 'm9 5 7 7-7 7',
  phone: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2Zm4 16h2',
  cal: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-13 5h3',
  msg: 'M5 3h14q2 0 2 2v11q0 2-2 2H9l-6 4V5q0-2 2-2Zm3 5h8m-8 5h5',
  archive: 'M3 4h18v5H3ZM5 9v11h14V9m-9 4h4',
  down: 'm6 9 6 6 6-6',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
}
const ic = (n) =>
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`
$$('[data-ic]').forEach((t) => (t.innerHTML = ic(t.dataset.ic)))
const icoBtn = (id, key, name, style = '') =>
  `<button class="icon ${style}" id="${id}" title="${e(name)}" aria-label="${e(name)}">${ic(key)}</button>`

// Only data URLs from the authenticated thumbnail endpoint are allowed in the page.
const image = (x) => (typeof x === 'string' && /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(x) ? x : '')
function portrait(t) {
  const initials = (t.name || '•')
    .trim()
    .split(/\s+/u)
    .slice(0, 2)
    .map((v) => Array.from(v)[0] || '')
    .join('')
    .toLocaleUpperCase('fr')
  const icon = image(t.icon)
  return `<span class="av ${'vbstafp'[t.pid % 7]}" aria-hidden="true">${icon ? `<img alt="" src="${icon}">` : e(initials)}</span>`
}
const zone = 'Europe/Paris'
const fmt = (options, lang = 'fr-FR') => new Intl.DateTimeFormat(lang, { timeZone: zone, ...options })
const dayFmt = fmt({ year: 'numeric', month: '2-digit', day: '2-digit' }, 'sv-SE')
const dateFmt = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const digits = fmt({ year: 'numeric', month: '2-digit', day: '2-digit' })
const secondFmt = fmt({ hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' })
const clock = fmt({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const valid = (v) => v && Number.isFinite(Date.parse(v))
const day = (v) => (valid(v) ? dayFmt.format(new Date(v)) : '')
const age = (v) =>
  valid(v) ? Math.round((Date.parse(day(new Date().toISOString())) - Date.parse(day(v))) / 86400000) : null
const fullDate = (v) => (valid(v) ? dateFmt.format(new Date(v)) : 'Date inconnue')
const when = (v) =>
  valid(v) ? fullDate(v) + ' à ' + secondFmt.format(new Date(v)) + ' · Paris' : 'Date inconnue'
const dayLabel = (v) => (age(v) === 0 ? 'Aujourd’hui · ' : age(v) === 1 ? 'Hier · ' : '') + fullDate(v)
const stamp = (v, list = false) =>
  !valid(v)
    ? 'Date inconnue'
    : `${list && day(v).slice(0, 4) === day(new Date().toISOString()).slice(0, 4) ? digits.format(new Date(v)).slice(0, 5) : digits.format(new Date(v))} · ${clock.format(new Date(v))}`
const dateAtNoon = (d) => d + 'T12:00:00Z'
const normalized = (v) =>
  String(v || '')
    .toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
const status = (v) =>
  ({
    repondu: 'A répondu',
    contacte: 'Contacté',
    chaud: 'Chaud',
    prospect: 'Prospect',
    pas_interesse: 'Pas intéressé',
    client: 'Client',
    signe: 'Signé',
    envoye: 'Envoyé',
    a_contacter: 'À contacter',
    perdu: 'Perdu',
    rdv: 'Rendez-vous',
    maquette: 'Maquette',
  })[v] || String(v || '').replace(/_/g, ' ')
const trade = (t) =>
  ({
    beaute: 'Beauté',
    garage: 'Garage',
    restaurant: 'Restaurant',
    avocat: 'Avocat',
    dentiste: 'Dentiste',
    nettoyage: 'Nettoyage',
  })[t.trade] || status(t.trade)
const description = (t) => [trade(t), t.city].filter(Boolean).join(' · ')
const tabs = {
  all: 'Toutes',
  reply: 'À répondre',
  interested: 'Prospects intéressés',
  follow: 'À suivre',
  archived: 'Archivées',
}
// One thread may still be of interest after its last question was answered.
function inView(t, key) {
  if (key === 'reply') return t.bucket === 'reply' && !t.archived
  if (key === 'interested') return Boolean(t.interest) && !t.archived
  if (key === 'follow') return (t.toFollow ?? t.bucket === 'follow') && !t.archived
  if (key === 'archived') return Boolean(t.archived)
  return key === 'all'
}
function viewAfter(t, action) {
  if (['meeting', 'follow'].includes(action) && inView(t, 'follow')) return 'follow'
  if (action === 'archive' && t.archived) return 'archived'
  if (action === 'interest' && inView(t, 'interested')) return 'interested'
  if (inView(t, filter)) return filter
  return inView(t, 'reply') ? 'reply' : 'all'
}
function schedule(t, short = false) {
  if (!t.follow || !valid(dateAtNoon(t.follow))) return t.crmMeeting ? 'Rendez-vous · CRM' : ''
  const at = dateAtNoon(t.follow)
  const time = t.meetingTime ? ' · ' + t.meetingTime : ''
  if (short || t.meeting) {
    const kind = t.meetingState === 'review' ? 'À vérifier · RDV · ' : t.meeting ? 'RDV · ' : ''
    return kind + digits.format(new Date(at)) + time
  }
  return 'Suivi · ' + fullDate(at)
}
const signalLabel = (t) => (t.interest ? t.interest + (t.interestSource === 'ai' ? ' · IA' : '') : '')
const dlg = $('#modal')
const expired = 'Session expirée. Rouvre le lien privé.'
let locked = false
let toastTimer
function toast(s, ms = 4300) {
  if (locked) return
  const el = $('#info')
  clearTimeout(toastTimer)
  el.textContent = s
  el.hidden = false
  toastTimer = setTimeout(() => (el.hidden = true), ms)
}
let modalSeq = 0
function modal(title, body, style = '') {
  if (locked) return
  modalSeq++
  dlg.className = style
  dlg.innerHTML = `<div class="dlghead"><h2 id="dlgtitle">${e(title)}</h2>${icoBtn('fermer', 'x', 'Fermer')}</div><div class="dlgb">${body}<p id="modalError" role="alert" class="error" hidden></p></div>`
  if (!dlg.open) dlg.showModal()
  dlg.scrollTop = 0
  $('#fermer').onclick = () => dlg.close()
  $('#fermer').focus({ preventScroll: true })
  return modalSeq
}
const ownsModal = (seq) => dlg.open && seq === modalSeq
function problem(text, seq = modalSeq) {
  if (locked) return
  const live = ownsModal(seq) ? $('#modalError') : !dlg.open && seq === null ? $('#editerror') : null
  if (live) {
    live.hidden = false
    live.textContent = text
    live.scrollIntoView({ block: 'nearest' })
  } else toast(text, 7000)
}
const narrow = matchMedia('(max-width:739px)')
let rows = [],
  selected = null,
  active = null,
  filter = 'all',
  unreadOnly = false,
  oldest = false
let online = false,
  connected = false,
  cursor = '',
  texts = null,
  book = null,
  loadingText = false
let requestSeq = 0,
  loadSeq = 0,
  changing = new Set(),
  held = new Set(),
  recorded = new Set(),
  jobs = new Set(),
  suggesting = new Set(),
  autoTried = new Set()
let edit = null,
  alertEnabled = false
const requests = new Set(),
  notifications = new Set(),
  pendingDrafts = new Map(),
  typed = new Map()
const byPid = (id) => rows.find((t) => t.pid === Number(id))
const endpoint = '/api/novaly-inbox/'
function lockSession() {
  if (locked) return
  locked = true
  requestSeq++
  loadSeq++
  modalSeq++
  clearInterval(refreshTimer)
  clearTimeout(toastTimer)
  for (const ctl of requests) ctl.abort()
  for (const cache of [requests, changing, held, recorded, jobs, suggesting, autoTried, pendingDrafts, typed])
    cache.clear()
  rows = []
  selected = active = edit = texts = book = null
  cursor = lookup = ''
  connected = online = loadingText = alertEnabled = unreadOnly = oldest = false
  filter = 'all'
  for (const input of $$('#q, #modal input, #modal textarea, #reponse textarea')) {
    input.value = input.defaultValue = ''
    input.disabled = true
  }
  dlg.close()
  dlg.returnValue = ''
  for (const node of [dlg, ...$$('#priorite, #filtres, #nonlus, #info')]) node.replaceChildren()
  $('#info').hidden = true
  $('#reset').title = 'Actualiser'
  $('#reset').disabled = $('#annuaire').disabled = $('#alerts').disabled = true
  $('#alerts').classList.remove('lit')
  $('#alerts').setAttribute('aria-pressed', 'false')
  $('#app').classList.remove('open')
  $('#lignes').innerHTML = `<div class="vide"><strong>${e(expired)}</strong></div>`
  showEmpty(expired)
  connexion()
  for (const notice of notifications) {
    notice.onclick = notice.onclose = null
    notice.close()
  }
  notifications.clear()
}
async function api(query, payload) {
  if (locked) throw new Error(expired)
  const ctl = new AbortController(),
    alarm = setTimeout(() => ctl.abort(), payload ? 58000 : 16000)
  requests.add(ctl)
  try {
    const options = { cache: 'no-store', credentials: 'same-origin', redirect: 'error', signal: ctl.signal }
    if (payload)
      Object.assign(options, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Novaly-Inbox': '2' },
        body: JSON.stringify(payload),
      })
    const response = await fetch(endpoint + (payload ? 'action' : 'state?' + query), options)
    if (response.status === 401) lockSession()
    if (locked) throw new Error(expired)
    const body = await response.json()
    if (locked) throw new Error(expired)
    if (!response.ok || !body.ok) {
      const err = new Error(body.message || 'Lecture indisponible.')
      err.code = body.error
      err.status = response.status
      throw err
    }
    if (!payload && body.state?.schema !== 2)
      throw new Error('Mise à jour en cours. Actualise dans un instant.')
    return payload ? body.result : body.state
  } catch (err) {
    if (err instanceof TypeError || err.name === 'AbortError' || err instanceof SyntaxError)
      throw new Error('Connexion interrompue. Vérifie le fil.')
    throw err
  } finally {
    requests.delete(ctl)
    clearTimeout(alarm)
  }
}
async function readThread(pid) {
  const { thread } = await api('view=thread&pid=' + pid)
  if (locked || thread?.pid !== pid || !thread.version) throw new Error('Lecture indisponible.')
  return thread
}
const post = (t, action, extra = {}) => api('', { action, pid: t.pid, version: t.version, ...extra })
function connexion() {
  const n = $('#connexion')
  n.classList.toggle('healthy', online && connected)
  n.innerHTML = `${ic('lock')}<span class="lamp"></span>${!connected ? 'Hors ligne' : online ? '<span class="longue">WhatsApp connecté</span><span class="petite">Connecté</span>' : 'À vérifier'}`
  const b = $('#envoyer')
  if (b && active) b.disabled = !canSend(active)
  directControls()
}
function blocked(t) {
  return (
    locked || !t || t.uncertain || held.has(t.version) || held.has(t.directKey) || pendingDrafts.has(t.pid)
  )
}
function canDraft(t) {
  return !blocked(t) && t.canReply
}
function canSend(t) {
  return (
    connected &&
    online &&
    canDraft(t) &&
    Boolean(t.draft) &&
    !typed.has(t.pid) &&
    !$('#message-direct')?.value &&
    !changing.has(t.pid) &&
    t.version === byPid(t.pid)?.version &&
    t === active
  )
}
function item(t, dir = false) {
  const suffix = t.voice ? 'Vocal' : ''
  const amount = t.unread && !dir
  let detail = ''
  if (!dir) {
    const days = age(t.at)
    const pending = inView(t, 'reply')
    const deadline = pending && days > 0 ? `En attente depuis ${days} j` : pending ? 'À répondre' : ''
    const interest = signalLabel(t)
    const plan = schedule(t, true)
    const subline = [
      t.uncertain ? `${ic('clock')}Envoi à vérifier` : '',
      t.archived ? `<span class="mutedTag">${ic('archive')}${e(t.archiveReason || 'Archivée')}</span>` : '',
      interest ? `<span class="heat opportunity">${e(interest)}</span>` : '',
      plan
        ? `<span class="${t.meetingState === 'review' ? 'waitTag' : 'planTag'}">${ic('cal')}${e(plan)}</span>`
        : '',
      t.meetingState === 'cancelled' ? `<span class="mutedTag">${ic('cal')}RDV annulé</span>` : '',
      t.hasDraft || t.canSuggest
        ? `<span class="aide-ia" title="${t.hasDraft ? 'Réponse prête à modifier avec l’IA' : 'Proposition IA sur demande'}">${ic('stars')}IA</span>`
        : '',
      deadline ? `<span class="waitTag">${ic('clock')}${e(deadline)}</span>` : '',
    ].filter(Boolean)
    if (subline.length) detail = `<span class="delai">${subline.join('')}</span>`
  }
  return `<button type="button" class="ligne ${amount ? 'nouveau' : ''}" data-id="${t.pid}" aria-current="${t.pid === selected && !dir}">${portrait(t)}<span class="mots"><span class="nom"><strong class="cut">${e(t.name)}</strong>${dir ? ic('next') : `<time datetime="${e(t.at || '')}" title="${e(when(t.at))}">${e(stamp(t.at, true))}</time>`}</span><span class="resume"><span class="cut">${dir ? e(description(t)) : e((t.out ? 'Vous : ' : '') + t.preview)}</span>${!dir && suffix ? `<span class="suividate">${ic('wave')}${e(suffix)}</span>` : ''}${!dir && t.hot && !t.interest && !t.archived ? '<span class="heat" title="Prospect chaud">Chaud</span>' : ''}${amount ? `<span class="pastille" aria-label="${t.unread} non lu${t.unread > 1 ? 's' : ''}">${t.unread}</span>` : ''}</span>${detail}</span></button>`
}
function list() {
  if (locked) return []
  const term = normalized($('#q').value)
  const matches = rows.filter(
    (t) =>
      !term ||
      normalized([t.name, t.city, trade(t), t.preview, texts?.[t.pid] || ''].join(' ')).includes(term),
  )
  $('#filtres').innerHTML = Object.entries(tabs)
    .map(
      ([key, title]) =>
        `<button data-tab="${key}" aria-pressed="${key === filter}">${title}<span class="total">${matches.filter((t) => inView(t, key)).length}</span></button>`,
    )
    .join('')
  const inTab = matches.filter((t) => inView(t, filter))
  let shown = (term ? matches : inTab).filter((t) => !unreadOnly || t.unread)
  if (!term && filter === 'follow') {
    const slot = (t) => `${t.follow || '9999-12-31'} ${t.meetingTime || '24:00'}`
    shown.sort((a, b) => slot(a).localeCompare(slot(b)))
  } else if (!term && filter === 'reply' && oldest) shown.reverse()
  const n = (!term ? inTab : matches).reduce((a, b) => a + b.unread, 0)
  const listEl = $('#lignes')
  const top = listEl.scrollTop
  const searchInfo = term
    ? `<div class="cross">${loadingText ? 'Recherche dans les messages…' : `${shown.length} résultat${shown.length > 1 ? 's' : ''} · tous les onglets`} <button class="textual" id="clearlist">Effacer</button></div>`
    : ''
  listEl.innerHTML =
    searchInfo +
    (shown.map((t) => item(t)).join('') ||
      `<div class="vide"><strong>${term || unreadOnly ? 'Aucun résultat' : filter === 'reply' ? 'Tout est traité' : filter === 'follow' ? 'Aucun suivi prévu' : 'Aucune discussion ici'}</strong>${term || unreadOnly ? '<button class="textual" id="clearEmpty">Effacer les filtres</button>' : filter === 'follow' ? 'Choisis une date dans une fiche prospect.' : 'Retrouve tous les échanges dans « Toutes ».'}</div>`)
  listEl.scrollTop = top
  $('#nonlus').innerHTML =
    `${filter === 'reply' && !term && inTab.length > 1 ? `<button id="oldest" aria-pressed="${oldest}" title="Repérer les discussions en attente">${oldest ? 'Plus récents' : 'Plus anciens'}</button>` : ''}<button id="unread" title="Non lus dans cette Inbox, indépendamment du téléphone" aria-pressed="${unreadOnly}">${unreadOnly ? 'Tout afficher' : 'Non lus (' + n + ')'}</button>`
  return shown
}
async function search() {
  if (locked) return
  const q = normalized($('#q').value)
  if (q && !texts && !loadingText) {
    loadingText = true
    const key = cursor
    list()
    try {
      const res = await api('view=texts')
      if (locked) return
      if (key === cursor) texts = res.texts
      else if ($('#q').value) setTimeout(search, 1)
    } catch {
      toast('Recherche limitée aux noms et aux aperçus.')
    } finally {
      loadingText = false
    }
  }
  list()
}
function showEmpty(message = 'Sélectionne une discussion') {
  active = null
  $('#chat').classList.add('sansfil')
  $('#priorite').hidden = true
  $('#entete').replaceChildren()
  $('#reponse').replaceChildren()
  $('#fil').innerHTML =
    `<div class="accueil">${ic('msg')}<strong>${e(message)}</strong><p>${ic('lock')} Espace privé Novaly</p></div>`
}
function header(t) {
  $('#entete').innerHTML =
    icoBtn('retour', 'back', 'Retour aux discussions', 'retour') +
    `<button class="identite" id="idfiche" aria-label="Fiche de ${e(t.name)}">${portrait(t)}<span class="mots"><strong class="nomchat cut">${e(t.name)}</strong><span class="metier cut">${e([description(t), t.contact.phone].filter(Boolean).join(' · '))}</span></span></button><button id="fiche" class="textual fichebtn">${ic('user')}Fiche prospect</button>` +
    icoBtn('options', 'more', 'Options de discussion')
  const days = age(t.at),
    waiting = inView(t, 'reply') && days > 0
  const statusLine =
    schedule(t) ||
    t.archiveReason ||
    [signalLabel(t), waiting ? `En attente depuis ${days} j` : ''].filter(Boolean).join(' · ') ||
    t.reason
  const panel = $('#priorite')
  panel.hidden = false
  panel.innerHTML = `${t.hot && !t.interest && !t.archived ? '<span class="heat">Chaud</span>' : ''}<span class="cut ${waiting || t.meetingState === 'review' ? 'waiting' : ''}" title="${e(statusLine)}">${e(statusLine)}</span>${t.lastVisit ? `<button class="visited textual" id="visited" title="Visite non propriétaire, identité non confirmée">Maquette consultée</button>` : ''}${t.analysis?.summary ? `<button id="resume" class="textual">${ic('stars')}Résumé</button>` : jobs.has(t.pid) ? '<span class="pending">Analyse…</span>' : t.needsAnalysis && !blocked(t) ? `<button id="resume" class="textual">${ic('stars')}Analyser</button>` : ''}`
}
function demoTile(d, t) {
  const pic = image(d.image) || image(t.icon)
  return `<span class="mini">${pic ? `<img src="${pic}" alt="">` : `<span class="minimsg">${ic('msg')}</span>`}<span class="mots"><strong>${e(d.title || t.name)}</strong><small>Maquette · ${d.expired ? 'expirée' : 'Voir l’aperçu'}</small></span></span>`
}
let atBottom = true
const scroller = $('#fil')
scroller.addEventListener(
  'scroll',
  () => {
    atBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 32
  },
  { passive: true },
)
new ResizeObserver(() => {
  if (atBottom && active) scroller.scrollTop = scroller.scrollHeight
}).observe(scroller)
function fil(t, keep = false) {
  const f = $('#fil')
  const start = f.scrollTop,
    near = f.scrollHeight - f.scrollTop - f.clientHeight < 68
  let prev
  const html = t.messages
    .map((m, i) => {
      const same = prev && day(prev.at) === day(m.at),
        link = same && prev.out === m.out
      const d = t.demos.find((d) => d.slug === m.demo)
      prev = m
      const time = stamp(m.at),
        sender = m.out ? 'Novaly' : t.name
      const voice = m.voice
        ? `<span class="transcrit">${ic('wave')} ${m.transcript ? 'Transcription à vérifier' : 'Transcrire le vocal'}</span>`
        : ''
      return (
        (same
          ? ''
          : `${i ? '</div>' : ''}<div class="sectionjour"><div class="jour"><time datetime="${e(day(m.at))}">${e(dayLabel(m.at))}</time></div>`) +
        `<button type="button" class="bulle ${m.out ? 'moi' : ''} ${link ? 'liee' : ''}" data-msg="${i}" title="${e(when(m.at))}" aria-label="${e(sender + ' · ' + when(m.at) + ' · ' + (m.transcript || m.text))}">${d ? demoTile(d, t) : ''}${voice}<span class="contenu" dir="auto">${e((m.transcript || m.text).replace(/ ([!?;:])/g, '\u202f$1'))}</span><span class="horaire">${m.source === 'crm' ? '<small>CRM</small>' : m.source === 'inbox' ? '<small>Inbox</small>' : m.source === 'whatsapp' && m.out ? ic('phone') : ''}<time datetime="${e(m.at || '')}">${e(time)}</time></span></button>`
      )
    })
    .join('')
  f.innerHTML = '<div class="messages">' + html + '</div></div>'
  atBottom = !keep || near
  f.scrollTop = atBottom ? f.scrollHeight : start
}

// Session memory only. Never feed free text to a draft, a model or a different turn.
function directError(value) {
  if (value.length > 8192 || [...value].length > 4096) return '4 096 caractères maximum.'
  if (/[\x00-\x09\x0b-\x1f\x7f\u202a-\u202e\u2066-\u2069\u200b\u200e\u200f\ufeff\ud800-\udfff]/u.test(value))
    return 'Retire les caractères de contrôle du message.'
  if (value.trim() && !/[^\p{C}\p{Z}\p{M}]/u.test(value)) return 'Le message est vide.'
  return ''
}
function canSendDirect(t) {
  const field = $('#message-direct'),
    writing = typed.get(t?.pid)
  return Boolean(
    t &&
      t === active &&
      t.pid === selected &&
      !edit &&
      !dlg.open &&
      !blocked(t) &&
      !changing.has(t.pid) &&
      t.canDirect &&
      t.directKey &&
      connected &&
      online &&
      navigator.onLine &&
      t.version === byPid(t.pid)?.version &&
      writing?.turn === t.directKey &&
      field &&
      !field.composing &&
      $('#direct').dataset.turn === t.directKey &&
      $('#numero-direct').textContent === t.contact.phone &&
      $('#nom-direct').textContent === `À ${t.name}` &&
      writing.text === field.value &&
      field.value.trim() &&
      !directError(field.value),
  )
}
function offerNext(t) {
  return t.canSuggest && t.canDirect && !t.canReply && !t.draft && t.out && !t.archived && !blocked(t)
}
function emptyEditor(t, field) {
  return Boolean(
    field &&
      field === $('#message-direct') &&
      !field.value &&
      !field.composing &&
      !edit &&
      !dlg.open &&
      !typed.has(t.pid) &&
      !changing.has(t.pid) &&
      !jobs.has(t.pid) &&
      !locked &&
      active?.pid === t.pid &&
      selected === t.pid &&
      offerNext(active) &&
      active.version === t.version &&
      active.analysisKey === t.analysisKey &&
      byPid(t.pid)?.version === t.version &&
      byPid(t.pid)?.canSuggest &&
      byPid(t.pid)?.change === t.change &&
      active.directKey === t.directKey &&
      $('#direct').dataset.turn === t.directKey &&
      $('#nom-direct').textContent === `À ${t.name}` &&
      $('#numero-direct').textContent === t.contact.phone,
  )
}
function checkedProposal(result, t, action) {
  if (
    result?.pid !== t.pid ||
    result.action !== action ||
    result.version !== t.version ||
    result.turn !== t.directKey ||
    typeof result.text !== 'string' ||
    !result.text.trim() ||
    directError(result.text)
  )
    throw new Error('Invalid suggestion')
  if (!result.analysisKey || result.analysisKey !== t.analysisKey)
    throw Object.assign(new Error('Invalid context'), { code: 'stale' })
  return { turn: t.directKey, text: result.text.trim(), ai: true, context: t.analysisKey }
}
async function suggestNext(t) {
  const field = $('#message-direct')
  if (!emptyEditor(t, field) || suggesting.has(t.pid)) return
  // Once the user has started writing, even clearing the field won't revive this request.
  let edited = false
  const invalidate = () => {
    edited = true
  }
  field.addEventListener('input', invalidate, { once: true })
  field.addEventListener('compositionstart', invalidate, { once: true })
  suggesting.add(t.pid)
  directControls()
  try {
    const result = await post(t, 'suggest', { turn: t.directKey })
    if (edited || !emptyEditor(t, field)) return
    const updated = checkedProposal(result, t, 'suggest')
    field.value = updated.text
    typed.set(t.pid, updated)
    directControls()
    fitDirect()
    field.scrollTop = 0
  } catch (err) {
    if (edited || !emptyEditor(t, field)) return
    if (err.code === 'stale') {
      toast('La discussion a changé. Proposition écartée.')
      await sync({ force: true })
    } else toast('Pas de proposition IA disponible. Tu peux écrire ton message.')
  } finally {
    field.removeEventListener('input', invalidate)
    field.removeEventListener('compositionstart', invalidate)
    suggesting.delete(t.pid)
    directControls()
  }
}
function directControls() {
  const field = $('#message-direct')
  if (!field || !active) return
  const writing = field.value !== ''
  $('#proposition').hidden = writing
  $('#dest-direct').hidden = !writing
  const prior = typed.get(active.pid)
  const generated = writing && currentProposal(active, prior) && field.value === prior.text
  $('#revision-ia').hidden = !generated
  $('#modifier-suite').disabled =
    !generated || field.composing || changing.has(active.pid) || suggesting.has(active.pid)
  field.setAttribute('aria-describedby', generated ? 'source-ia erreur-direct' : 'erreur-direct')
  const suggest = $('#suggerer')
  if (suggest) {
    const busy = suggesting.has(active.pid)
    suggest.disabled = busy || !emptyEditor(active, field)
    suggest.setAttribute('aria-busy', String(busy))
    suggest.querySelector('span').textContent = busy ? 'Rédaction…' : 'Proposition IA'
  }
  const warning = $('#erreur-direct'),
    error = directError(field.value)
  field.setAttribute('aria-invalid', String(Boolean(error)))
  warning.textContent =
    error ||
    (writing && (!online || !connected || !navigator.onLine) ? 'Connexion à vérifier. Envoi désactivé.' : '')
  warning.hidden = !warning.textContent
  $('#envoyer-direct').disabled = !canSendDirect(active)
  if ($('#envoyer')) $('#envoyer').disabled = !canSend(active)
}
function fitDirect() {
  const field = $('#message-direct')
  if (!field || !field.clientWidth) return
  field.style.height = 'auto'
  field.style.height = field.scrollHeight + 2 + 'px'
  // Resetting the field height can temporarily clamp the thread scroll offset to zero.
  if (atBottom) scroller.scrollTop = scroller.scrollHeight
}
function directComposer(t) {
  const prior = typed.get(t.pid)
  if (
    prior &&
    (prior.turn !== t.directKey || (prior.ai && (prior.context !== t.analysisKey || !offerNext(t))))
  ) {
    typed.delete(t.pid)
    $('#direct')?.remove()
    toast('Discussion modifiée. Le texte en cours a été retiré sans envoi.', 6500)
  }
  if ($('#direct')?.dataset.turn !== t.directKey || !t.canDirect) $('#direct')?.remove()
  if (!t.canDirect || !/^[a-f0-9]{64}$/.test(t.directKey) || !t.contact.phone) {
    $('#proposition').hidden = false
    return
  }
  if (!$('#direct')) {
    $('#reponse').append($('#champ-direct').content.cloneNode(true))
    const field = $('#message-direct'),
      button = $('#envoyer-direct')
    $('#direct').dataset.turn = t.directKey
    $('#nom-direct').textContent = `À ${t.name}`
    $('#numero-direct').textContent = t.contact.phone
    button.innerHTML = ic('send')
    $('#modifier-suite').insertAdjacentHTML('afterbegin', ic('stars'))
    button.title = `Envoyer mon message à ${t.name} · ${t.contact.phone}`
    button.setAttribute('aria-label', button.title)
    field.value = typed.get(t.pid)?.text || ''
    field.oninput = () => {
      if (locked || !field.isConnected || active?.directKey !== t.directKey) return
      if (field.value) typed.set(t.pid, { turn: t.directKey, text: field.value })
      else typed.delete(t.pid)
      directControls()
      fitDirect()
    }
    field.addEventListener('compositionstart', () => {
      field.composing = true
      directControls()
    })
    field.addEventListener('compositionend', () => {
      field.composing = false
      field.oninput()
    })
    $('#effacer-direct').onclick = () => {
      field.value = ''
      field.oninput()
      field.focus({ preventScroll: true })
    }
    fitDirect()
  }
  directControls()
}

const refreshButton = '<button id="verifier" class="textual">Actualiser</button>'
const checkDraft = 'Brouillon à vérifier. ' + refreshButton
function composer(t) {
  if (!t || active !== t || edit) return
  if (blocked(t)) {
    const notice =
      changing.has(t.pid) && held.has(t.version) && !recorded.has(t.version)
        ? 'Envoi en cours…'
        : pendingDrafts.has(t.pid)
          ? checkDraft
          : (recorded.has(t.version)
              ? 'Envoi enregistré · fil à actualiser'
              : 'Envoi à vérifier · ne pas renvoyer') +
            ' ' +
            refreshButton
    $('#reponse').innerHTML = `<div class="composer"><div class="resultat">${notice}</div></div>`
    return
  }
  const busy = changing.has(t.pid)
  let body = ''
  const txt = t.archiveReason || (t.voice ? 'Message vocal reçu' : schedule(t) || t.reason)
  if (canDraft(t) && t.draft) {
    body = `<div class="lib">${ic(t.origin === 'manual' ? 'pen' : 'stars')}${t.origin === 'manual' ? 'Ton brouillon' : t.origin === 'ia' ? 'Proposition IA' : 'Réponse proposée'}<span class="target cut" title="Destinataire WhatsApp">${e(t.contact.phone)}</span></div>
 <p class="brouillon" id="draft" dir="auto">${e(t.draft)}</p>
 <div class="actions"><button class="btn" id="modifier" ${busy ? 'disabled' : ''}>${ic('stars')}Modifier avec l’IA</button><button class="btn vert" id="envoyer" title="Envoyer uniquement ce texte à ${e(t.name)} sur WhatsApp" ${!canSend(t) ? 'disabled' : ''}>${busy ? 'En cours…' : 'Envoyer'}${ic('send')}</button></div>
 ${!online || !connected ? '<p class="error">Connexion non confirmée. Actualise avant tout envoi.</p>' : ''}`
  } else {
    const offer = offerNext(t)
      ? `<button type="button" class="btn" id="suggerer" title="Rédiger la suite dans le champ, sans envoyer" disabled>${ic('stars')}<span>Proposition IA</span></button>`
      : ''
    body = `<div class="resultat">${offer}<strong>${ic(t.voice ? 'wave' : t.follow ? 'cal' : 'msg')}${e(txt)}</strong>
 ${
   t.voice
     ? '<button id="vocal" class="btn vert">Transcrire</button>'
     : canDraft(t) && !t.draft
       ? `<button id="generer" class="btn vert" ${busy ? 'disabled' : ''}>${ic('stars')}${busy ? 'Rédaction…' : 'Proposer avec l’IA'}</button>`
       : t.closed || t.follow
         ? '<button id="reprendre" class="textual">Reprendre</button>'
         : t.canFollow
           ? '<button class="textual" id="suivre">Choisir un suivi</button>'
           : ''
 }</div>`
  }
  if (!$('#proposition')) $('#reponse').innerHTML = '<div id="proposition" class="composer"></div>'
  $('#proposition').innerHTML = body
  directComposer(t)
}
function paint(t, keep = false) {
  active = t
  $('#chat').classList.remove('sansfil')
  header(t)
  composer(t)
  if (edit) editingValid()
  fil(t, keep)
}
function setBusy(t, on) {
  if (on) changing.add(t.pid)
  else changing.delete(t.pid)
  if (selected === t.pid) {
    const analyze = $('#resume')
    if (analyze && !active?.analysis?.summary) analyze.disabled = on || blocked(active)
    composer(active)
    if (edit) editingValid()
  }
}
// A continuation lives only in this tab. Only an intact AI result can enter a refinement.
function currentProposal(t, proposal) {
  return Boolean(
    t &&
      proposal?.ai &&
      typed.get(t.pid) === proposal &&
      offerNext(t) &&
      t.directKey === proposal.turn &&
      t.analysisKey === proposal.context,
  )
}
function reviseNext(t) {
  const proposal = typed.get(t.pid),
    field = $('#message-direct')
  if (
    !currentProposal(t, proposal) ||
    !field ||
    field.composing ||
    field.value !== proposal.text ||
    t !== active ||
    t.pid !== selected ||
    suggesting.has(t.pid) ||
    changing.has(t.pid) ||
    t.version !== byPid(t.pid)?.version ||
    $('#direct').dataset.turn !== t.directKey ||
    $('#nom-direct').textContent !== `À ${t.name}` ||
    $('#numero-direct').textContent !== t.contact.phone
  )
    return
  changeText(t, false, proposal)
}
async function refine(editor, field, instruction) {
  const { t, proposal } = editor
  const ownsEditor = () =>
    !locked &&
    !dlg.open &&
    edit === editor &&
    active &&
    active.pid === t.pid &&
    selected === t.pid &&
    active.version === t.version &&
    byPid(t.pid)?.version === t.version &&
    byPid(t.pid)?.canSuggest &&
    byPid(t.pid)?.change === active.change &&
    currentProposal(active, proposal) &&
    $('#consigne') === field &&
    field.value === value &&
    !field.composing &&
    (!narrow.matches || $('#app').classList.contains('open'))
  const value = field.value
  if (!ownsEditor() || suggesting.has(t.pid) || changing.has(t.pid)) return
  editor.saving = true
  suggesting.add(t.pid)
  editingValid()
  let nextFocus
  try {
    const result = await post(t, 'refine', {
      turn: proposal.turn,
      analysisKey: proposal.context,
      proposal: proposal.text,
      instruction,
    })
    if (!ownsEditor()) return
    const updated = checkedProposal(result, t, 'refine')
    if (updated.text === proposal.text) throw new Error('Unchanged')
    typed.set(t.pid, updated)
    edit = null
    composer(active)
    $('#message-direct').scrollTop = 0
    nextFocus = $('#modifier-suite')
  } catch (err) {
    if (!ownsEditor()) return
    if (err.code === 'stale') {
      toast('Le contexte a changé. Proposition écartée.')
      await sync({ force: true })
    } else problem('Pas de nouvelle version. Ta proposition et ta consigne sont conservées.', null)
  } finally {
    suggesting.delete(t.pid)
    editor.saving = false
    if (edit === editor) editingValid()
    directControls()
    nextFocus?.focus({ preventScroll: true })
  }
}
function editingValid() {
  if (!edit) return
  const { t, manual, proposal, saving } = edit,
    field = $('#consigne'),
    waiting = blocked(t),
    busy = changing.has(t.pid) || saving,
    allowed = proposal ? currentProposal(t, proposal) : canDraft(t)
  field.readOnly = waiting || Boolean(saving)
  $('#annuler').disabled = busy
  for (const b of $$('#mode, #reponse [data-prompt]')) b.disabled = waiting || busy
  const submit = $('#rewrite')
  submit.disabled =
    (manual && !field.value.trim()) ||
    field.composing ||
    !allowed ||
    busy ||
    t !== active ||
    t.version !== byPid(t.pid)?.version ||
    (proposal && suggesting.has(t.pid))
  submit.setAttribute('aria-busy', String(Boolean(saving)))
  submit.querySelector('span').textContent = manual
    ? saving
      ? 'Enregistrement…'
      : 'Enregistrer'
    : saving
      ? 'Rédaction…'
      : 'Régénérer'
  const error = $('#editerror')
  if (waiting) {
    error.innerHTML = checkDraft
    error.hidden = false
  } else if (error.querySelector('#verifier')) {
    error.replaceChildren()
    error.hidden = true
  }
}
function changeText(t, manual = false, proposal = null, inputs = { guide: '', message: t.draft }) {
  if (changing.has(t.pid) || (proposal ? !currentProposal(t, proposal) : !canDraft(t) || typed.has(t.pid)))
    return
  const bottom = $('#reponse')
  const editor = { t, manual, proposal, saving: false }
  edit = editor
  bottom.innerHTML = `<div class="composer reform"><div class="lib"><label for="consigne">${ic(manual ? 'pen' : 'stars')}${manual ? 'Écrire ma version' : 'Contexte ou consigne'}</label><button class="textual" id="mode">${manual ? 'Avec l’IA' : 'Éditer le texte'}</button></div>
 ${manual ? '' : `<p class="brouillon" dir="auto">${e(proposal?.text || t.draft)}</p>`}
 <textarea id="consigne" maxlength="${manual ? 4096 : 1600}" autocomplete="off" autocorrect="off" rows="${manual ? 5 : 2}" placeholder="${manual ? 'Ton texte…' : 'Ex. : On s’est déjà parlé. Mets ses réalisations en avant.'}"></textarea>
 ${manual ? '' : `<div class="choix">${['Plus court', 'Tutoie-le', 'Plus chaleureux'].map((x) => `<button data-prompt="${x}">${x}</button>`).join('')}</div>`}
 <p id="editerror" class="error" role="alert" hidden></p><div class="actions"><button class="btn vert" id="rewrite" disabled>${ic(manual ? 'check' : 'stars')}<span></span></button><button class="btn" id="annuler">Annuler</button></div></div>`
  const field = $('#consigne')
  field.value = manual ? inputs.message : inputs.guide
  field.oninput = () => {
    if (!blocked(editor.t)) $('#editerror').hidden = true
    editingValid()
  }
  field.addEventListener('compositionstart', () => {
    field.composing = true
    editingValid()
  })
  field.addEventListener('compositionend', () => {
    field.composing = false
    editingValid()
  })
  bottom.scrollTop = 0
  field.focus({ preventScroll: true })
  field.setSelectionRange(field.value.length, field.value.length)
  editingValid()
  const closeEditor = (selector) => {
    if (edit !== editor || editor.saving) return
    edit = null
    composer(active)
    $(selector)?.focus({ preventScroll: true })
  }
  $('#mode').onclick = () => {
    if (proposal) closeEditor('#message-direct')
    else {
      inputs[manual ? 'message' : 'guide'] = field.value
      changeText(editor.t, !manual, null, inputs)
    }
  }
  for (const btn of $$('#reponse [data-prompt]'))
    btn.onclick = () => {
      const next = [field.value.trim(), btn.dataset.prompt].filter(Boolean).join(', ')
      if (next.length > field.maxLength) return problem('Raccourcis la consigne pour ajouter ce choix.', null)
      field.value = next
      editingValid()
      field.focus({ preventScroll: true })
    }
  $('#annuler').onclick = () => closeEditor(proposal ? '#modifier-suite' : '#modifier')
  $('#rewrite').onclick = (event) => {
    if (edit !== editor || editor.saving || field.composing || dlg.open || event.detail > 1) return
    const value = field.value.trim()
    if (manual) {
      if (value) act(editor.t, 'edit', { text: value })
      return
    }
    const instruction = value || 'Propose une autre formulation naturelle, sans changer les faits.'
    $('#editerror').hidden = true
    if (proposal) refine(editor, field, instruction)
    else act(editor.t, 'rewrite', { instruction, analysisKey: editor.t.analysisKey })
  }
}
const messages = {
  send: 'Réponse acceptée par WhatsApp et enregistrée. Distribution non confirmée.',
  direct: 'Message accepté par WhatsApp et enregistré. Distribution non confirmée.',
  rewrite: 'Nouvelle proposition. Rien n’a été envoyé.',
  edit: 'Brouillon enregistré. Aucun envoi.',
  archive: 'Discussion classée.',
  mobile: 'Classée comme traitée sur mobile.',
  resume: 'Classement mis à jour.',
  follow: 'Suivi enregistré. Aucun envoi programmé.',
  meeting: 'Rendez-vous enregistré dans l’Inbox. Aucune invitation envoyée.',
  interest: 'Intérêt mis à jour dans l’Inbox.',
  note: 'Note privée enregistrée.',
  transcribe: 'Transcription disponible. Vérifie le texte.',
  draft: 'Réponse proposée.',
}
// Only a read started after the POST can settle it. A version change alone
// is sufficient for an acknowledged, possibly identical rewrite, not a lost response.
function pendingDraft(t, acceptVersion = false) {
  const before = { lastIn: t.lastIn, draft: t.draft, version: acceptVersion ? t.version : null }
  pendingDrafts.set(t.pid, before)
  if (selected === t.pid) {
    if (edit) editingValid()
    else composer(active)
  }
  return before
}
function reconcileDraft(t, before) {
  if (!before || pendingDrafts.get(t.pid) !== before) return
  if (
    t.lastIn !== before.lastIn ||
    t.draft !== before.draft ||
    (before.version && t.version !== before.version)
  )
    pendingDrafts.delete(t.pid)
}
async function verifyDraft(t) {
  const before = pendingDraft(t)
  if (selected === t.pid) {
    await openChat(t.pid, false, true)
  } else {
    try {
      const current = await readThread(t.pid)
      if (selected !== t.pid) reconcileDraft(current, before)
    } catch {
      // Keep this discussion locked until a fresh read when it is reopened.
    }
  }
  if (selected === t.pid)
    toast(
      pendingDrafts.has(t.pid)
        ? 'Résultat non confirmé. Actualise avant de modifier.'
        : 'Réponse non reçue. Vérifie le brouillon relu sur le serveur.',
      7000,
    )
}
async function act(t, action, extra = {}, owner = null) {
  if (owner !== null && !ownsModal(owner)) return
  if (blocked(t)) {
    if (ownsModal(owner)) problem('Version à vérifier. Actualise la discussion.', owner)
    return
  }
  if (changing.has(t.pid)) {
    if (ownsModal(owner)) problem('Enregistrement en cours. Réessaie dans un instant.', owner)
    return
  }
  const draftAction = ['draft', 'rewrite', 'edit'].includes(action)
  if (draftAction && (t !== active || !canDraft(t))) return
  const sending = action === 'send' || action === 'direct'
  if (action === 'send' && (!canSend(t) || $('#draft')?.textContent !== t.draft)) return
  if (
    action === 'direct' &&
    (!canSendDirect(t) || extra.turn !== t.directKey || extra.text !== $('#message-direct').value.trim())
  )
    return
  const editor = (action === 'edit' || action === 'rewrite') && edit?.t === t ? edit : null
  const buttons = ownsModal(owner) ? $$('#modal .dlgb button:enabled') : []
  const fields = ownsModal(owner) ? $$('#modal #note, #modal #due, #modal #meetingTime') : []
  const kind = ownsModal(owner) ? $('#modal #kind') : null
  const report = (text) =>
    owner !== null || (editor && editor === edit) ? problem(text, owner) : toast(text, 7000)
  if (editor) editor.saving = true
  for (const field of fields) field.readOnly = true
  if (kind) kind.disabled = true
  for (const b of buttons) b.disabled = true
  if (sending) {
    held.add(t.version)
    if (t.directKey) held.add(t.directKey)
  }
  setBusy(t, true)
  let success = false,
    refreshed = false
  try {
    const result = await post(t, action, extra)
    if (locked) return
    if (
      !result ||
      result.pid !== t.pid ||
      (action === 'direct' && result.turn !== extra.turn) ||
      (sending ? result.stage !== 'recorded' || result.accepted !== true : result.action !== action)
    )
      throw new Error('Résultat à vérifier.')
    success = true
    if (sending) {
      recorded.add(t.version)
      if (typed.get(t.pid)?.turn === t.directKey) typed.delete(t.pid)
    }
    if (ownsModal(owner)) dlg.close()
    if (editor && editor === edit) edit = null
    if (draftAction) pendingDraft(t, action === 'rewrite' || (action === 'edit' && extra.text === t.draft))
    refreshed = await sync({ force: true, focus: t.pid, action })
    if (locked) return
    if (!refreshed || (draftAction && pendingDrafts.has(t.pid))) {
      toast(
        sending
          ? messages[action] + ' Fil non actualisé. Ne renvoie pas.'
          : 'Relecture non confirmée. Actualise sans répéter l’action.',
        8500,
      )
      return
    }
    if (draftAction && active?.pid === t.pid && active.lastIn !== t.lastIn) return
    toast(messages[action] || 'Enregistré.')
  } catch (error) {
    if (locked) return
    if (sending) {
      if (error.code === 'stale' || error.code === 'invalid') {
        held.delete(t.version)
        held.delete(t.directKey)
      } else if (typed.get(t.pid)?.turn === t.directKey) typed.delete(t.pid)
      const read = await sync({ force: true })
      const outcome =
        error.code === 'stale'
          ? 'Version remplacée. Rien n’a été envoyé par ce clic.'
          : error.code === 'invalid'
            ? 'Message refusé. Vérifie le texte.'
            : 'Envoi non confirmé. Vérifie le fil et ne renvoie pas.'
      toast(outcome + (read ? '' : ' Fil non actualisé.'), 8500)
    } else if (action === 'rewrite' && error.status === 422 && error.code === 'no_revision') {
      report('Pas de nouvelle version. Précise ta consigne.')
    } else if (draftAction && (!error.status || error.status >= 500 || error.status === 408)) {
      await verifyDraft(t)
    } else if (error.code === 'stale') {
      await sync({ force: true })
      report('Le fil a changé. Recharge la fiche avant de modifier.')
    } else {
      report(
        action === 'transcribe'
          ? 'Audio indisponible ou non reconnu. Seuls les vocaux encore accessibles peuvent être transcrits.'
          : action === 'rewrite' || action === 'draft'
            ? 'Proposition indisponible.'
            : error.message,
      )
    }
  } finally {
    if (editor) editor.saving = false
    setBusy(t, false)
    if (action === 'transcribe' && refreshed && active?.pid === t.pid) assist(active)
    if (!success && ownsModal(owner)) {
      for (const field of fields) field.readOnly = false
      if (kind) kind.disabled = false
      for (const b of buttons) b.disabled = false
    }
  }
}
async function assist(t, forced = false) {
  if (blocked(t) || edit || t !== active || t.pid !== selected) return
  if (jobs.has(t.pid) || changing.has(t.pid) || (t.canSuggest && suggesting.has(t.pid))) return
  const k = t.pid + ':' + t.analysisKey
  if (!forced && autoTried.has(k)) return
  autoTried.add(k)
  if (canDraft(t) && !t.draft) {
    await act(t, 'draft')
    if (selected !== t.pid || blocked(active) || edit || changing.has(t.pid) || jobs.has(t.pid)) return
    t = active
  }
  if (!t?.needsAnalysis) return
  jobs.add(t.pid)
  directControls()
  header(t)
  try {
    await post(t, 'analyze')
    const refreshed = await sync({ force: true })
    if (refreshed && forced && selected === t.pid && active?.analysis?.summary && !dlg.open) summary(active)
  } catch (err) {
    if (forced) toast(err.message)
  } finally {
    jobs.delete(t.pid)
    if (active?.pid === t.pid) {
      header(active)
      directControls()
    }
  }
}
async function seen(t) {
  if (blocked(t) || !t.unread || selected !== t.pid || document.hidden) return
  try {
    const result = await post(t, 'seen')
    if (result?.pid !== t.pid || result.action !== 'seen') throw new Error('Lecture non synchronisée.')
    if (blocked(t)) return
    const row = byPid(t.pid)
    if (row && row.lastIn === t.lastIn) {
      row.unread = 0
      t.unread = 0
      list()
    }
  } catch (err) {
    if (err.code === 'stale') await sync({ force: true })
    else toast('Lecture non synchronisée.')
  }
}
async function openChat(pid, explicit = true, keep = false) {
  if (locked) return false
  const n = ++requestSeq
  const same = selected === pid
  const checking = pendingDrafts.get(pid)
  if (!same || (explicit && narrow.matches && !$('#app').classList.contains('open'))) {
    selected = pid
    edit = null
    showEmpty('Ouverture de la discussion…')
  }
  if (explicit) {
    $('#app').classList.add('open')
    if (dlg.open) dlg.close()
  }
  list()
  try {
    const t = await readThread(pid)
    if (n !== requestSeq || pid !== selected) return false
    reconcileDraft(t, checking)
    if (edit) {
      const obsolete = edit.proposal
        ? !currentProposal(t, edit.proposal)
        : !t.canReply || edit.t.lastIn !== t.lastIn || edit.t.draft !== t.draft
      if (obsolete || t.uncertain || edit.t.analysisKey !== t.analysisKey) {
        edit = null
        if (!checking) toast('Le brouillon précédent n’est plus actif.')
      } else edit.t = t
    }
    if (active && active.version !== t.version && active.lastIn !== t.lastIn)
      toast('Nouvelle réponse reçue. Proposition mise à jour.')
    const r = byPid(pid)
    if (r) {
      for (const key of Object.keys(r)) if (key in t && key !== 'summary') r[key] = t[key]
    }
    paint(t, keep && same)
    list()
    if (explicit) {
      seen(t)
      if (!checking) assist(t)
    }
    return true
  } catch (err) {
    if (n !== requestSeq) return false
    if (!explicit && same && active) {
      connected = false
      connexion()
    } else {
      edit = null
      showEmpty('Lecture indisponible')
      $('#app').classList.remove('open')
      selected = null
      list()
    }
    toast(err.message)
    return false
  }
}
function back() {
  if (narrow.matches) {
    $('#app').classList.remove('open')
    $('#lignes [aria-current="true"]')?.focus({ preventScroll: true })
  }
}
function selectTab(key) {
  if (locked || !(key in tabs)) return
  filter = key
  unreadOnly = false
  oldest = false
  $('#q').value = ''
  $('#lignes').scrollTop = 0
  const shown = list()
  if (narrow.matches) back()
  if (!shown.some((t) => t.pid === selected)) {
    requestSeq++
    selected = null
    edit = null
    if (shown.length && !narrow.matches) openChat(shown[0].pid, false)
    else
      showEmpty(
        shown.length
          ? 'Sélectionne une discussion'
          : key === 'follow'
            ? 'Pas de suivi prévu'
            : 'Aucune discussion dans cet onglet',
      )
  }
}
function alerts(before, after) {
  if (!cursor) return
  const previous = new Map(before.map((x) => [x.pid, x]))
  const fresh = after.filter(
    (t) =>
      t.notify &&
      t.unread &&
      t.bucket === 'reply' &&
      (!previous.has(t.pid) || previous.get(t.pid).lastIn !== t.lastIn),
  )
  if (!fresh.length) return
  const message =
    fresh.length === 1
      ? 'Une nouvelle discussion à traiter.'
      : `${fresh.length} nouvelles réponses à traiter.`
  toast(message)
  if (alertEnabled && 'Notification' in window && Notification.permission === 'granted') {
    try {
      const n = new Notification('Novaly · Inbox', { body: message, tag: 'novaly-inbox' })
      const pid = fresh[0].pid
      notifications.add(n)
      n.onclose = () => notifications.delete(n)
      n.onclick = () => {
        if (locked) return
        window.focus()
        selectTab('reply')
        openChat(pid)
        n.close()
      }
    } catch {
      alertEnabled = false
      toast('Les alertes restent dans l’Inbox sur ce navigateur.')
    }
  }
}
async function sync({ force = false, focus = null, action = null, manual = false } = {}) {
  if (locked) return false
  const n = ++loadSeq
  const initial = !cursor
  $('#reset').disabled = true
  try {
    const s = await api('view=index' + (force || !cursor ? '' : '&since=' + cursor))
    if (n !== loadSeq || locked) return false
    if (!Array.isArray(s.rows) && (force || initial || !s.unchanged)) throw new Error('Lecture indisponible.')
    connected = true
    online = s.online === true
    $('#reset').title = 'Actualiser · dernière lecture ' + when(s.observed)
    if (s.rows) {
      const oldCursor = cursor
      alerts(rows, s.rows)
      rows = s.rows
      cursor = s.cursor
      if (oldCursor !== cursor) {
        texts = null
        book = null
      }
      if (focus && focus === selected && byPid(focus) && !$('#q').value) {
        filter = viewAfter(byPid(focus), action)
        unreadOnly = false
        oldest = false
      }
      const shown = list()
      if ($('#q').value && !texts) search()
      if (initial) {
        showEmpty(shown.length ? 'Sélectionne une discussion' : 'Tout est traité')
        if (!narrow.matches && shown.length && !(await openChat(shown[0].pid, false))) return false
      } else if (selected) {
        const now = byPid(selected)
        if (!now) {
          typed.delete(selected)
          requestSeq++
          selected = null
          edit = null
          showEmpty()
          back()
        } else if (force || now.change !== active?.change || now.version !== active?.version) {
          const incoming = !pendingDrafts.has(now.pid) && active?.lastIn !== now.lastIn
          if (active && now.version !== active.version && $('#envoyer')) $('#envoyer').disabled = true
          directControls()
          if (!(await openChat(now.pid, false, true)) || n !== loadSeq) return false
          if (
            incoming &&
            active?.pid === now.pid &&
            !document.hidden &&
            (!narrow.matches || $('#app').classList.contains('open'))
          )
            assist(active)
        }
      }
    }
    if (n !== loadSeq || locked) return false
    if (manual) {
      if (pendingDrafts.has(selected)) toast('Résultat du brouillon non confirmé.')
      else if (active && blocked(active))
        toast(
          recorded.has(active.version)
            ? 'Envoi enregistré. Fil à actualiser.'
            : 'Fil relu. Envoi toujours à vérifier.',
        )
      else toast('Discussions actualisées.')
    }
    return true
  } catch (err) {
    if (n !== loadSeq || locked) return false
    connected = false
    if (!cursor) {
      $('#lignes').innerHTML =
        `<div class="vide"><strong>${e(err.message)}</strong><button id="retry" class="btn">Actualiser</button></div>`
      showEmpty('Boîte temporairement indisponible')
    } else toast('Actualisation impossible. Dernière lecture conservée.')
    return false
  } finally {
    if (n === loadSeq) {
      connexion()
      $('#reset').disabled = false
    }
  }
}

const prop = (k, v) =>
  !v ? '' : `<div class="prop"><small>${e(k)}</small><strong dir="auto">${e(v)}</strong></div>`
function evidence(t) {
  if (!t.interest) return ''
  const msg = t.interestEvent && t.messages?.find((x) => !x.out && x.id === t.interestEvent)
  const tag = prop('Intérêt', signalLabel(t))
  if (!msg) return tag
  const attribution = msg.transcript ? 'Transcription à vérifier' : 'Message reçu'
  const source = msg.source === 'crm' ? ' · CRM' : ''
  return `${tag}<div id="interestEvidence">${prop(`${attribution} · ${stamp(msg.at)}${source}`, msg.transcript || msg.text)}</div>`
}
function summary(t) {
  if (!t?.analysis?.summary) return assist(t, true)
  modal(
    'Résumé de la discussion',
    `<div class="lib">${ic('stars')}Analyse IA · à vérifier</div><p class="paragraph">${e(t.analysis.summary)}</p>
    ${evidence(t)}${meetingNotice(t)}${prop('Projet identifié', t.analysis.project)}${prop('Dernier échange', when(t.at))}
    <p class="nd">${t.analysis.examined ? `${e(t.analysis.examined)} message${t.analysis.examined > 1 ? 's' : ''} analysé${t.analysis.examined > 1 ? 's' : ''}. ` : ''}Ce résumé porte sur le fil disponible, pas sur les appels téléphoniques.</p>`,
  )
}
function showDemo(t, d) {
  const src = image(d.image)
  const ok = /^https:\/\/demo\.novalyagency\.com\/d\/[a-zA-Z0-9_-]+\/$/.test(d.url || '')
  modal(
    'Maquette envoyée',
    `${src ? `<img class="screen" src="${src}" alt="Aperçu de la maquette envoyée">` : `<div class="contact">${portrait(t)}<span class="facts"><h3>${e(t.name)}</h3><p>${e(description(t))}</p></span></div>`}
 ${d.title ? `<p class="heroTitle">${e(d.title)}</p>` : ''}${d.subtitle ? `<p class="detail">${e(d.subtitle)}</p>` : ''}
 ${prop('Envoyée le', when(d.at))}${prop('Consultations hors propriétaire', d.visits ? `${d.visits} · dernière le ${when(d.lastVisit)}` : d.origin === 'pilot' ? 'Suivi non disponible' : 'Aucune visite enregistrée')}
 <p class="nd">${d.visits ? 'Le suivi distingue les visites hors propriétaire, sans confirmer l’identité du visiteur. ' : ''}Cet aperçu ne compte pas de visite.</p>
 ${d.expired ? '<p class="error">Lien expiré</p>' : ok ? `<a class="btn vert full" target="_blank" rel="noopener noreferrer" href="${e(d.url)}">Ouvrir la maquette ${ic('next')}</a><p class="nd">Ouvrir le site peut enregistrer une visite.</p>` : ''}`,
    'demoPanel',
  )
}
function messageInfo(t, m) {
  const d = t.demos.find((d) => d.slug === m.demo)
  if (d) return showDemo(t, d)
  const source =
    m.source === 'whatsapp'
      ? 'Horodatage individuel WhatsApp'
      : m.source === 'inbox'
        ? 'Heure d’envoi depuis l’Inbox · distribution et lecture non confirmées'
        : m.source === 'pilot'
          ? 'Confirmation d’envoi dans le CRM'
          : 'Horodatage CRM · l’heure exacte sur le téléphone peut différer'
  const seq = modal(
    'Détail du message',
    `${prop(m.out ? 'Novaly' : t.name, when(m.at))}<p class="nd">${e(source)}</p><p class="paragraph">${e(m.text)}</p>
 ${m.transcript ? `<div class="lib">${ic('wave')}Transcription à vérifier</div><p class="paragraph">${e(m.transcript)}</p>` : ''}
 ${m.voice && !m.transcript && !blocked(t) ? `<p class="nd">Transcription locale du vocal, si l’audio est encore disponible. Aucun envoi au prospect.</p><button id="transcribe" class="btn vert full">${ic('wave')}Transcrire le vocal</button>` : ''}
 ${navigator.clipboard ? `<button id="copy" class="textual full">${ic('copy')}Copier le texte</button>` : ''}`,
  )
  const b = $('#transcribe')
  if (b)
    b.onclick = () => {
      b.textContent = 'Transcription…'
      act(t, 'transcribe', { event: m.voice }, seq)
    }
  const copy = $('#copy')
  if (copy)
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(m.transcript || m.text)
        copy.textContent = 'Copié'
      } catch {
        problem('Copie indisponible. Sélectionne le texte du message.', seq)
      }
    }
}
function meetingNotice(t) {
  if (t.meetingState === 'cancelled') return prop('Suivi privé', 'Rendez-vous annulé · ancien créneau retiré')
  if (t.meetingState !== 'review') return ''
  return `<p class="nd waiting"><strong>À vérifier</strong> · Le rendez-vous n’est plus certain. Relis les derniers échanges avant de conserver ou de modifier la date.</p>`
}
function follow(t) {
  if (blocked(t)) return problem('Actualise la discussion avant de choisir une date.')
  const seq = modal(
    'Suivi et rendez-vous',
    `<div class="contact">${portrait(t)}<span class="facts"><h3>${e(t.name)}</h3><p>${e(description(t))}</p></span></div>
    ${meetingNotice(t)}
    <label for="kind" class="datelabel">À prévoir</label><select id="kind"><option value="follow">Prochaine action</option><option value="meeting" ${t.meeting ? 'selected' : ''}>Rendez-vous</option></select>
    <label for="due" class="datelabel">Date</label><input id="due" type="date" required value="${e(t.follow || '')}">
    <div id="whenMeeting"><label for="meetingTime" class="datelabel">Heure de Paris</label><input id="meetingTime" type="time" step="60" value="${e(t.meetingTime || '')}"></div>
    <p class="nd" id="datePreview" aria-live="polite"></p>
    <p class="nd">Visible dans « À suivre ». Ni invitation, ni ajout à un agenda, ni relance automatique.</p>
    <button class="btn vert date" id="setdate">Enregistrer</button>${t.follow ? '<button class="textual full" id="unfollow">Retirer la date</button>' : ''}`,
  )
  const kind = $('#kind'),
    date = $('#due'),
    time = $('#meetingTime')
  const refresh = () => {
    const meeting = kind.value === 'meeting'
    $('#whenMeeting').hidden = !meeting
    time.required = meeting
    if (ownsModal(seq)) $('#modalError').hidden = true
    const at = dateAtNoon(date.value)
    $('#datePreview').textContent =
      date.value && valid(at)
        ? fullDate(at) + (meeting && time.value ? ' à ' + time.value + ' · Paris' : '')
        : ''
    $('#setdate').textContent = meeting ? 'Enregistrer le rendez-vous' : 'Enregistrer le suivi'
  }
  date.oninput = time.oninput = kind.onchange = refresh
  refresh()
  $('#setdate').onclick = () => {
    if (!date.value || !date.checkValidity()) return problem('Choisis une date valide.', seq)
    if (kind.value === 'meeting') {
      if (!time.value || !time.checkValidity()) return problem('Indique une heure de rendez-vous.', seq)
      act(t, 'meeting', { date: date.value, time: time.value }, seq)
    } else act(t, 'follow', { date: date.value }, seq)
  }
  if ($('#unfollow')) $('#unfollow').onclick = () => act(t, 'resume', {}, seq)
}
function profile(t, fromDir = false) {
  const c = t.contact || t
  const has = Boolean(t.messages)
  const readOnly = blocked(t)
  const project = t.analysis?.project || 'Non renseigné'
  const seq = modal(
    'Fiche prospect',
    `${fromDir ? `<button class="textual retourDir" id="dirback">${ic('back')}Tous les prospects</button>` : ''}
 <div class="contact">${portrait(t)}<span class="facts"><h3>${e(t.name)}</h3><p>${e(description(t))}</p></span></div>
  <div class="lib">${e(has ? t.archiveReason || t.reason : 'Pas de conversation WhatsApp disponible')}</div>
  ${t.interest ? prop('Intérêt', signalLabel(t)) : ''}
 ${prop('Téléphone', c.phone)}${prop('E-mail', c.email)}${prop('Adresse', c.address)}${prop('Site actuel', c.website)}
 ${prop('Projet', project)}${prop('Statut commercial', status(c.status) || 'Non renseigné')}
 ${t.at ? prop('Dernier échange', when(t.at)) : ''}${t.analysis?.summary ? `<button id="readSummary" class="textual">${ic('stars')}Résumé de la discussion</button>` : ''}
 ${has ? t.demos.map((d, i) => `<div class="prop"><small>Maquette envoyée · ${e(stamp(d.at))}</small><button data-preview="${i}" class="textual">${ic('next')}Voir l’aperçu${d.visits ? ' · ' + d.visits + ' visite' + (d.visits > 1 ? 's' : '') : ''}</button></div>`).join('') : ''}
  ${meetingNotice(t)}
  ${t.toFollow || t.follow ? prop(t.meetingState === 'review' ? 'Créneau à vérifier' : 'Prochain suivi', schedule(t)) : ''}
 ${t.canFollow && !readOnly ? `<button id="datesuivi" class="textual full">${ic('cal')}${t.follow ? 'Modifier la date de suivi' : 'Mettre à suivre'}</button>` : ''}
 ${has ? `<div class="notezone"><label for="note">Note privée</label><textarea id="note" ${readOnly ? 'readonly' : ''} maxlength="8000" autocomplete="off" placeholder="Contexte à retenir pour la suite…">${e(t.note || '')}</textarea><p class="nd">Visible uniquement dans l’Inbox. Jamais envoyée au prospect ni au modèle IA.</p><button id="enregistrernote" class="btn" ${readOnly ? 'disabled' : ''}>Enregistrer la note</button></div>` : ''}
 ${fromDir && has ? `<button id="ouvrirdiscussion" class="btn vert full">${ic('msg')}Ouvrir la discussion</button>` : ''}`,
    'drawer',
  )
  const on = (id, fn) => {
    const b = $('#' + id)
    if (b) b.onclick = fn
  }
  on('dirback', () => directory(true))
  on('readSummary', () => summary(t))
  on('datesuivi', () => follow(t))
  on('enregistrernote', () => act(t, 'note', { tag: t.noteTag, note: $('#note').value }, seq))
  on('ouvrirdiscussion', () => {
    filter = 'all'
    oldest = false
    $('#q').value = ''
    unreadOnly = false
    openChat(t.pid)
  })
  for (const b of $$('#modal [data-preview]'))
    b.onclick = () => showDemo(t, t.demos[Number(b.dataset.preview)])
}
let lookup = ''
async function directory(keep = false) {
  if (locked) return
  if (!keep) lookup = ''
  const n = modal('Prospects', '<p class="nd">Ouverture du répertoire…</p>', 'drawer')
  try {
    const key = cursor
    const people = book || (await api('view=book')).people.sort((a, b) => a.name.localeCompare(b.name, 'fr'))
    if (modalSeq !== n || !dlg.open) return
    if (key === cursor) book = people
    modal(
      'Prospects',
      `<p class="detail ann">Répertoire Novaly · ${Number(people.length).toLocaleString('fr')} fiches</p><div class="champ">${ic('search')}<input id="lookup" aria-label="Rechercher un prospect" type="search" value="${e(lookup)}" placeholder="Nom, activité ou ville" autocomplete="off"></div><div id="repertoire"></div>`,
      'drawer',
    )
    const box = $('#lookup'),
      container = $('#repertoire')
    let maximum = 70
    const draw = () => {
      if (locked) return
      lookup = box.value
      const q = normalized(lookup)
      const results = people.filter((t) => normalized([t.name, t.city, trade(t)].join(' ')).includes(q))
      container.innerHTML =
        results
          .slice(0, maximum)
          .map((t) => item(t, true))
          .join('') +
          (results.length > maximum
            ? '<button class="textual full" id="morePeople">Voir plus</button>'
            : '') || '<p class="vide">Aucun prospect trouvé.</p>'
    }
    box.oninput = () => {
      maximum = 70
      draw()
    }
    draw()
    container.onclick = async (ev) => {
      if (locked) return
      if (ev.target.closest('#morePeople')) {
        maximum += 70
        draw()
        return
      }
      const b = ev.target.closest('[data-id]')
      if (!b) return
      const t = people.find((t) => t.pid === Number(b.dataset.id))
      if (!t) return
      const id = ++modalSeq
      try {
        const contact = t.hasThread
          ? await readThread(t.pid)
          : (await api('view=profile&pid=' + t.pid)).contact
        if (contact?.pid !== t.pid) throw new Error('Fiche indisponible.')
        if (ownsModal(id)) profile(contact, true)
      } catch (err) {
        if (ownsModal(id)) problem(err.message, id)
      }
    }
  } catch (err) {
    if (ownsModal(n)) problem(err.message, n)
  }
}
function options(t) {
  const line = (id, key, l) =>
    id !== 'contact' && blocked(t) ? '' : `<button id="${id}">${ic(key)}${e(l)}</button>`
  const seq = modal(
    t.name,
    `<div class="optlist">${line('contact', 'user', 'Fiche prospect')}
    ${t.canInterest ? line('interestToggle', 'stars', t.interest ? 'Retirer des intéressés' : 'Marquer comme intéressé') : ''}
    ${t.canInterest && t.interestSource === 'manual' ? line('interestAuto', 'reset', 'Rétablir la détection de l’intérêt') : ''}
    ${t.canFollow ? line('plan', 'cal', t.follow ? 'Modifier le suivi' : 'Suivi ou rendez-vous') : ''}
    ${t.follow || t.closed ? line('resumeThread', 'reset', t.follow ? 'Retirer la date' : 'Reprendre la discussion') : ''}
    ${!t.closed && !t.out && !t.archived && !t.uncertain ? line('answered', 'phone', 'Déjà répondu sur mobile') : ''}
    ${!t.archived && !t.uncertain ? line('archive', 'archive', 'Classer sans suite') : ''}</div>
    <p class="nd">Ce classement est privé. Il ne modifie pas le statut commercial et n’envoie aucun message.</p>`,
  )
  for (const b of $$('#modal .optlist button'))
    b.onclick = () =>
      ({
        contact: () => profile(t),
        plan: () => follow(t),
        interestToggle: () => act(t, 'interest', { mode: t.interest ? 'no' : 'yes' }, seq),
        interestAuto: () => act(t, 'interest', { mode: 'auto' }, seq),
        resumeThread: () => act(t, 'resume', {}, seq),
        answered: () => act(t, 'mobile', {}, seq),
        archive: () => act(t, 'archive', {}, seq),
      })[b.id]()
}
function notificationSettings() {
  const supported = 'Notification' in window && Notification.permission !== 'denied'
  const seq = modal(
    'Notifications',
    `<p class="paragraph">L’Inbox signale uniquement les nouvelles réponses à traiter, pas les refus ni les messages automatiques.</p><p class="nd">${supported ? 'Les notifications du navigateur ne contiennent ni nom ni message. Elles fonctionnent tant que cette page reste ouverte, selon les limites de ton appareil.' : 'Les alertes du navigateur ne sont pas disponibles ici. Les alertes dans l’Inbox restent actives.'}</p>${supported ? `<button id="optIn" class="btn vert full">${alertEnabled ? 'Couper les notifications' : 'Activer sur cet onglet'}</button>` : ''}`,
  )
  if ($('#optIn'))
    $('#optIn').onclick = async () => {
      try {
        if (!alertEnabled) {
          const permission = await Notification.requestPermission()
          if (locked || !ownsModal(seq)) return
          if (permission !== 'granted') return problem('Autorisation non accordée.', seq)
          alertEnabled = true
        } else alertEnabled = false
        $('#alerts').classList.toggle('lit', alertEnabled)
        $('#alerts').setAttribute('aria-pressed', String(alertEnabled))
        dlg.close()
        toast(alertEnabled ? 'Notifications activées.' : 'Notifications désactivées.')
      } catch {
        if (ownsModal(seq)) problem('Notifications indisponibles sur cet appareil.', seq)
      }
    }
}
$('#alerts').onclick = notificationSettings
$('#annuaire').onclick = () => directory()
$('#reset').onclick = () => sync({ force: true, manual: true })
$('#q').oninput = () => {
  unreadOnly = false
  $('#lignes').scrollTop = 0
  search()
}
$('#filtres').onclick = (event) => {
  const b = event.target.closest('[data-tab]')
  if (b) selectTab(b.dataset.tab)
}
$('#nonlus').onclick = (event) => {
  if (event.target.closest('#unread')) unreadOnly = !unreadOnly
  else if (event.target.closest('#oldest')) oldest = !oldest
  else return
  $('#lignes').scrollTop = 0
  list()
}
$('#lignes').onclick = (event) => {
  const b = event.target.closest('button')
  if (!b) return
  if (b.dataset.id) {
    const id = Number(b.dataset.id)
    if ($('#q').value) {
      filter = 'all'
      oldest = false
    }
    openChat(id)
  } else if (b.id === 'retry') sync({ force: true })
  else if (b.id === 'clearlist' || b.id === 'clearEmpty') {
    unreadOnly = false
    $('#q').value = ''
    list()
  }
}
$('#chat').onclick = (event) => {
  const t = active,
    b = event.target.closest('button')
  if (!b || !t || b.disabled) return
  if (b.dataset.msg !== undefined) {
    messageInfo(t, t.messages[Number(b.dataset.msg)])
    return
  }
  const actions = {
    retour: back,
    options: () => options(t),
    idfiche: () => profile(t),
    fiche: () => profile(t),
    modifier: () => changeText(t),
    'modifier-suite': () => reviseNext(t),
    envoyer: () => act(t, 'send', { text: t.draft }),
    'envoyer-direct': () => {
      if (!event.isTrusted || event.detail > 1 || !canSendDirect(t)) return
      act(t, 'direct', { turn: t.directKey, text: $('#message-direct').value.trim() })
    },
    resume: () => summary(t),
    visited: () =>
      showDemo(
        t,
        t.demos.find((d) => d.lastVisit),
      ),
    suivre: () => follow(t),
    reprendre: () => act(t, 'resume'),
    vocal: () => messageInfo(t, t.messages.at(-1)),
    generer: () => act(t, 'draft'),
    suggerer: () => {
      if (event.isTrusted && event.detail <= 1) suggestNext(t)
    },
    verifier: () => sync({ force: true, manual: true }),
  }
  if (Object.hasOwn(actions, b.id)) actions[b.id]()
}
dlg.addEventListener('close', directControls)
dlg.addEventListener('click', (ev) => {
  if (ev.target === dlg) {
    const r = dlg.getBoundingClientRect()
    if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom)
      dlg.close()
  }
})
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && !dlg.open) {
    if (edit) $('#annuler')?.click()
    else if (ev.target !== $('#q')) back()
  }
})
// Foreground-only UI refresh: no service worker, no scheduled delivery or background campaign.
function refreshVisible() {
  if ((!document.hidden || alertEnabled) && !$('#reset').disabled && !changing.size) sync()
}
document.addEventListener('visibilitychange', refreshVisible)
window.addEventListener('pageshow', (ev) => {
  if (ev.persisted) sync({ force: true })
})
window.addEventListener('offline', () => {
  connected = false
  connexion()
})
window.addEventListener('online', refreshVisible)
// On iOS the keyboard can move and shorten the visual viewport without resizing the page.
let viewportFrame = 0
function fitViewport() {
  viewportFrame = 0
  const viewport = window.visualViewport
  if (viewport && Math.abs(viewport.scale - 1) > 0.01) return // leave pinch zoom alone
  const height = Math.round(viewport?.height || window.innerHeight)
  if (height <= 0) return
  const body = document.body
  body.style.setProperty('--usable-height', `${height}px`)
  body.style.setProperty('--visible-top', `${Math.max(0, Math.round(viewport?.offsetTop || 0))}px`)
  body.classList.toggle('overlay-keyboard', height < window.innerHeight - 2)
  body.classList.toggle('compact', height <= 540)
  body.classList.toggle('shallow', height <= 385)
  body.classList.toggle('tiny', height < 350)
  body.classList.toggle('landscape-keyboard', height <= 270)
  fitDirect()
  if (active && atBottom) scroller.scrollTop = scroller.scrollHeight
}
function scheduleViewport() {
  if (!viewportFrame) viewportFrame = requestAnimationFrame(fitViewport)
}
window.addEventListener('resize', scheduleViewport)
window.visualViewport?.addEventListener('resize', scheduleViewport)
window.visualViewport?.addEventListener('scroll', scheduleViewport)
window.addEventListener('pageshow', scheduleViewport)
fitViewport()
const refreshTimer = window.setInterval(refreshVisible, 25000)
sync()
