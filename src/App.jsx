import { useEffect, useRef, useState } from 'react'
import { souvenirs } from './data/souvenirs.js'
import SurprisesSection from './SurprisesSection.jsx'

const assetPath = (path) => typeof path === 'string' && path.startsWith('/')
  ? `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
  : path

const Icon = ({ children }) => <span aria-hidden="true">{children}</span>
const navItems = [
  ['accueil', 'Accueil'], ['histoire', 'Notre histoire'], ['poemes', 'Mes poèmes'],
  ['souvenirs', 'Nos souvenirs'], ['surprises', 'Nos petites surprises'], ['declaration', 'Ma déclaration'],
]

function FloatingHearts() {
  return <div className="floating-hearts" aria-hidden="true">
    {Array.from({ length: 14 }, (_, index) => <span key={index}>♥</span>)}
  </div>
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0)
    }
    update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
}

function Photo({ src, alt, className = '', label = 'Votre photo ici' }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  if (!src || failed) return <div className={`photo-placeholder ${className}`} role="img" aria-label={alt}><span>♡</span><small>{label}</small></div>
  return <img src={assetPath(src)} alt={alt} className={className} onError={() => setFailed(true)} />
}

function SectionTitle({ eyebrow, children }) {
  return <header className="section-title"><p>{eyebrow}</p><h2>{children}</h2><span /></header>
}

function Navigation() {
  const [open, setOpen] = useState(false)
  return <nav className="love-nav" aria-label="Navigation principale">
    <a className="nav-brand" href="#accueil" onClick={() => setOpen(false)}>Notre petit monde <span>♥</span></a>
    <button className="nav-toggle" type="button" aria-expanded={open} aria-label="Ouvrir le menu" onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
    <div className={`nav-links ${open ? 'is-open' : ''}`}>{navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</div>
  </nav>
}

function AlbumModal({ item, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown); closeRef.current?.focus()
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <div className="paper-card modal-card" role="dialog" aria-modal="true" aria-labelledby="album-modal-title">
      <button ref={closeRef} className="close-button" onClick={onClose} aria-label="Fermer">×</button>
      {item.type === 'video' && item.photo ? <video className="memory-media" controls src={assetPath(item.photo)} /> : <Photo src={item.photo} alt={item.legende} className="memory-media" />}
      <p className="memory-meta">{item.categorie}{item.date ? ` · ${item.date}` : ''}</p>
      <h3 id="album-modal-title" className="modal-title">{item.legende}</h3><p className="modal-copy">{item.anecdote}</p>
    </div>
  </div>
}

function Hero({ dayCount }) {
  const [opened, setOpened] = useState(false)
  return <section id="accueil" className="hero-section" aria-labelledby="main-title">
    <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
    <div className="hero-layout">
      <div className="hero-content">
        <p className="hero-kicker">Notre histoire · 28.12.2023</p>
        <h1 id="main-title">{souvenirs.accueil.titre} <span>♥</span></h1>
        <p className="hero-intro">{souvenirs.accueil.introduction}</p>
        <blockquote>« {souvenirs.accueil.citation} »</blockquote>
        <div className="hero-actions"><a className="primary-button" href="#histoire">Découvrir notre histoire <Icon>↓</Icon></a><button className="secondary-button" onClick={() => setOpened(!opened)}>Entrer dans mon univers</button></div>
        {opened && <div className="hero-note"><span>✦</span><p>{souvenirs.accueil.petitMot}</p></div>}
      </div>
      <div className="hero-visual" aria-label="Quelques souvenirs de nous">
        <div className="hero-photo hero-photo-main"><img src={assetPath('/photos/nous-ensemble.jpeg')} alt="Nous deux, ensemble" /><span>Toi & moi</span></div>
        <div className="hero-photo hero-photo-small"><img src={assetPath('/photos/notre-coeur.jpeg')} alt="Nos mains formant un cœur" /></div>
        <div className="love-seal"><span>A</span><b>♥</b><span>K</span></div>
        <div className="date-card"><span>Depuis le 28 décembre 2023</span><strong>{dayCount.toLocaleString('fr-FR')}</strong><small>jours d’une histoire qui continue</small></div>
      </div>
    </div>
  </section>
}

function MemoryForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { legende: '', anecdote: '', date: '', categorie: 'Nos promenades au bord du fleuve', type: 'image', photo: '' })
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const handleFile = (file) => {
    if (!file) return
    if (file.size > 4 * 1024 * 1024) return alert('Choisis un fichier de moins de 4 Mo pour le stockage local.')
    const reader = new FileReader(); reader.onload = () => update('photo', reader.result); reader.readAsDataURL(file)
  }
  return <form className="memory-form paper-card" onSubmit={(e) => { e.preventDefault(); onSave(form) }}>
    <h3>{initial ? 'Modifier ce souvenir' : 'Ajouter un souvenir'}</h3>
    <div className="form-grid">
      <label>Titre<input required value={form.legende} onChange={(e) => update('legende', e.target.value)} /></label>
      <label>Date<input type="date" value={form.date} onChange={(e) => update('date', e.target.value)} /></label>
      <label>Catégorie<input value={form.categorie} onChange={(e) => update('categorie', e.target.value)} /></label>
      <label>Type<select value={form.type} onChange={(e) => update('type', e.target.value)}><option value="image">Photo</option><option value="video">Vidéo</option></select></label>
      <label className="form-wide">Description<textarea required rows="3" value={form.anecdote} onChange={(e) => update('anecdote', e.target.value)} /></label>
      <label className="form-wide">Média (4 Mo maximum)<input type="file" accept="image/*,video/*" onChange={(e) => handleFile(e.target.files[0])} /></label>
    </div>
    <div className="form-actions"><button className="primary-button" type="submit">Enregistrer</button><button className="text-button" type="button" onClick={onCancel}>Annuler</button></div>
  </form>
}

function RomanticApp() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [openPoem, setOpenPoem] = useState(null)
  const [showFinal, setShowFinal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [notice, setNotice] = useState('')
  const [memories, setMemories] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('notre-petit-monde-souvenirs'))
      if (!Array.isArray(stored)) return souvenirs.album
      const contentVersion = 'video-labels-2026-12-08-v1'
      const versionKey = 'notre-petit-monde-content-version'
      if (localStorage.getItem(versionKey) !== contentVersion) {
        const defaultIds = new Set(souvenirs.album.map((item) => item.id))
        const personalMemories = stored.filter((item) => !defaultIds.has(item.id) && ![1, 2, 'video-1'].includes(item.id))
        localStorage.setItem(versionKey, contentVersion)
        return [...souvenirs.album, ...personalMemories]
      }
      const removedDefaultIds = new Set([1, 2, 'video-1'])
      const personalMemories = stored.filter((item) => !removedDefaultIds.has(item.id) && (item.photo || ![1, 2].includes(item.id)))
      const personalIds = new Set(personalMemories.map((item) => item.id))
      return [...souvenirs.album.filter((item) => !personalIds.has(item.id)), ...personalMemories]
    } catch { return souvenirs.album }
  })
  useEffect(() => { try { localStorage.setItem('notre-petit-monde-souvenirs', JSON.stringify(memories)) } catch { setNotice('Le média est trop volumineux pour être conservé dans ce navigateur.') } }, [memories])
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 3500); return () => clearTimeout(timer) }, [notice])
  useEffect(() => {
    const elements = document.querySelectorAll('.section-block, .timeline-item, .memory-card')
    if (!('IntersectionObserver' in window)) { elements.forEach((element) => element.classList.add('is-visible')); return }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.08, rootMargin: '0px 0px -40px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [memories])

  const importantDate = new Date(`${souvenirs.dateImportante}T00:00:00`)
  const dayCount = Math.max(0, Math.floor((Date.now() - importantDate.getTime()) / 86400000))
  const saveMemory = (value) => {
    if (editing) setMemories((items) => items.map((item) => item.id === editing.id ? { ...value, id: item.id } : item))
    else setMemories((items) => [...items, { ...value, id: Date.now() }])
    setShowForm(false); setEditing(null); setNotice(editing ? 'Souvenir modifié avec succès.' : 'Souvenir ajouté avec succès.')
  }
  const deleteMemory = (id) => {
    if (!window.confirm('Supprimer ce souvenir de ce navigateur ?')) return
    setMemories((items) => items.filter((item) => item.id !== id)); setNotice('Souvenir supprimé.')
  }

  return <>
    <Navigation />
    <ScrollProgress />
    <FloatingHearts />
    <main>
      <Hero dayCount={dayCount} />
      <div className="page-shell">
        <section id="histoire" className="section-block" aria-labelledby="story-title">
          <SectionTitle eyebrow="Du lycée jusqu’à aujourd’hui">Notre histoire</SectionTitle>
          <p className="intro-copy">Cinq chapitres vrais, du premier regard aux promenades qui ont rendu notre histoire si précieuse.</p>
          <div className="timeline">
            {souvenirs.histoire.map((step, index) => <article key={step.titre} className={`timeline-item ${step.highlight ? 'is-highlight' : ''}`}>
              <span className="timeline-dot">{index + 1}</span><div className="paper-card timeline-card">
                <Photo src={step.photo} alt={`Souvenir : ${step.titre}`} className="timeline-photo" label={`Chapitre ${index + 1}`} />
                <div><p className="memory-meta">{step.date}</p><h3>{step.titre}</h3><p>{step.texte}</p></div>
              </div>
            </article>)}
          </div>
        </section>

        <section id="poemes" className="section-block tinted-section" aria-labelledby="poems-title">
          <SectionTitle eyebrow="Des mots écrits pour toi">Mes poèmes pour toi</SectionTitle>
          <div className="poem-grid">{souvenirs.poemes.map((poeme, index) => {
            const isOpen = openPoem === index
            return <article key={poeme.titre} className={`paper-card poem-card ${isOpen ? 'is-open' : ''}`}>
              <button onClick={() => setOpenPoem(isOpen ? null : index)} aria-expanded={isOpen}><span><small>Poème {index + 1}</small>{poeme.titre}</span><b>{isOpen ? '−' : '+'}</b></button>
              {isOpen && <div className="poem-content">{poeme.lignes.map((line, i) => <p key={i}>{line}</p>)}</div>}
            </article>
          })}</div>
        </section>

        <section id="souvenirs" className="section-block" aria-labelledby="album-title">
          <SectionTitle eyebrow="Les instants que l’on garde">Nos souvenirs</SectionTitle>
          <p className="intro-copy">Ajoute ici vos vraies photos ou vidéos. Elles restent enregistrées uniquement dans ce navigateur.</p>
          <div className="album-toolbar"><button className="primary-button" onClick={() => { setEditing(null); setShowForm(true) }}>+ Ajouter un souvenir</button></div>
          {showForm && <MemoryForm initial={editing} onSave={saveMemory} onCancel={() => { setShowForm(false); setEditing(null) }} />}
          <div className="album-grid">{memories.map((item, index) => <article key={item.id} className="polaroid memory-card">
            <button className="memory-open" onClick={() => setSelectedPhoto(item)} aria-label={`Ouvrir ${item.legende}`}>
              {item.type === 'video' && item.photo ? <><video src={assetPath(item.photo)} className="album-photo" muted preload="metadata" /><span className="video-badge">▶ Vidéo</span></> : <Photo src={item.photo} alt={item.legende} className="album-photo" label={`Souvenir ${index + 1}`} />}
              <span className="memory-meta">{item.categorie}{item.date ? ` · ${item.date}` : ''}</span><strong>{item.legende}</strong>
            </button>
            <div className="memory-actions"><button onClick={() => { setEditing(item); setShowForm(true); document.querySelector('#souvenirs')?.scrollIntoView() }}>Modifier</button><button onClick={() => deleteMemory(item.id)}>Supprimer</button></div>
          </article>)}</div>
        </section>

        <SurprisesSection memories={memories} onOpenMemory={setSelectedPhoto} />

        <section id="declaration" className="section-block declaration-section" aria-labelledby="declaration-title">
          {!showFinal ? <div className="declaration-closed"><span>♥</span><p>Une dernière page t’attend…</p><button className="primary-button" onClick={() => setShowFinal(true)}>Ouvrir ma déclaration</button></div> : <article className="final-letter paper-card">
            <p className="hero-kicker">Ma déclaration</p><h2 id="declaration-title">{souvenirs.declaration.titre}</h2>{souvenirs.declaration.paragraphes.map((p, i) => <p key={i}>{p}</p>)}<div className="signature">{souvenirs.personnes.monPrenom}</div>
          </article>}
        </section>
      </div>
    </main>
    <footer>Créé avec amour, spécialement pour toi. <span>♥</span></footer>
    {notice && <div className="toast" role="status">{notice}</div>}
    {selectedPhoto && <AlbumModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
  </>
}

function PasswordGate() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('notre-petit-monde-unlocked') === 'yes')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const enter = (event) => {
    event.preventDefault()
    const normalizedPassword = password.replace(/\D/g, '')
    if (normalizedPassword === '28122023') {
      sessionStorage.setItem('notre-petit-monde-unlocked', 'yes')
      setUnlocked(true); setError('')
    } else {
      setError('Ce n’est pas encore la bonne date…')
      setPassword('')
    }
  }

  if (unlocked) return <RomanticApp />
  return <main className="password-page">
    <FloatingHearts />
    <div className="password-glow password-glow-one" /><div className="password-glow password-glow-two" />
    <section className="password-card" aria-labelledby="password-title">
      <div className="password-seal"><span>A</span><b>♥</b><span>K</span></div>
      <p className="hero-kicker">Notre espace rien qu’à nous</p>
      <h1 id="password-title">Bienvenue dans notre petit monde</h1>
      <p>Une date importante protège les pages de notre histoire.</p>
      <form onSubmit={enter}>
        <label htmlFor="love-password">Entre notre date secrète</label>
        <div className="password-field">
          <input id="love-password" type={showPassword ? 'text' : 'password'} inputMode="numeric" placeholder="JJ/MM/AAAA" value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} autoFocus autoComplete="off" aria-invalid={Boolean(error)} aria-describedby={error ? 'password-error' : undefined} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>{showPassword ? 'Masquer' : 'Voir'}</button>
        </div>
        {error && <p id="password-error" className="password-error" role="alert">{error}</p>}
        <button className="primary-button password-submit" type="submit">Entrer dans notre univers <span aria-hidden="true">♥</span></button>
      </form>
      <small>Un indice : une date qui compte pour nous.</small>
    </section>
  </main>
}

function App() {
  return <PasswordGate />
}

export default App
