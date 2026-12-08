import { useState } from 'react'

const assetPath = (path) => typeof path === 'string' && path.startsWith('/')
  ? `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
  : path

const surpriseCards = [
  ['💌', 'Les enveloppes secrètes', 'Des mots à ouvrir au moment où tu en as besoin.'],
  ['♥', '10 raisons pour lesquelles je t’aime', 'Dix petits cœurs, dix vérités de mon cœur.'],
  ['🥺', 'Si j’étais près de toi…', 'Quelques pensées à découvrir une par une.'],
  ['🎁', 'Le cadeau caché', 'Une boîte qui garde un morceau de mon cœur.'],
  ['📸', 'Notre album secret', 'Les images et les souvenirs qui nous ressemblent.'],
  ['💍', 'Connais-tu notre histoire ?', 'Un petit quiz sur les détails de notre histoire.'],
  ['🌹', 'Un message pour notre futur', 'Une lettre à nous, dans quelques années.'],
  ['✨', 'Le jour où je suis tombée amoureuse', 'La grande révélation finale.'],
]

const secretLetters = [
  ['Ouvre-moi quand tu me manques', 'Dady, si tu lis cette lettre, c’est sûrement que je te manque ou que tu penses à moi. Même lorsque nous sommes loin l’un de l’autre, tu occupes toujours une place dans mes pensées. J’aimerais pouvoir traverser tous ces kilomètres pour te retrouver, te prendre dans mes bras et profiter simplement de ta présence. En attendant, garde une petite place pour moi dans ton cœur. Je t’aime, Hayati. ❤️'],
  ['Ouvre-moi quand tu doutes de mon amour', 'Souviens-toi que mon amour pour toi a commencé bien avant que tu connaisses mes sentiments. Il a grandi dans nos discussions, à cette table que nous partagions et dans tous ces petits moments où tu étais encore mon meilleur ami. Ce que je ressens pour toi est sincère, profond et précieux.'],
  ['Ouvre-moi quand tu es triste', 'Si ta journée est lourde, pose-toi un instant. Tu n’as pas besoin d’être fort tout le temps. J’aimerais être près de toi pour écouter ton silence, tenir ta main et te rappeler que les moments difficiles finissent par passer. Mon cœur reste un endroit où tu peux te reposer.'],
  ['Ouvre-moi quand tu as besoin de sourire', 'Repense à nos promenades, à nos discussions et à ces moments où un simple regard suffisait pour nous faire sourire. Ton sourire est l’une des choses que j’aime le plus. Alors, même juste un peu, offre-m’en un maintenant.'],
  ['Ouvre-moi quand tu veux savoir pourquoi je t’aime', 'Je t’aime parce que tu es toi. Parce que tu as d’abord été mon meilleur ami. Parce que ta présence rend les instants simples précieux et parce que mon cœur t’avait choisi dès notre première rencontre, bien avant que notre histoire ne porte le nom d’amour.'],
  ['Ouvre-moi quand tu penses à notre première rencontre', 'Je revois encore cette classe de 11ème et cette table partagée. Tu pensais rencontrer une amie, tandis que mon cœur découvrait déjà quelqu’un de spécial. Ce premier jour reste le commencement discret de mon histoire préférée.'],
]

const reasons = [
  'Parce que tu es toi.', 'Parce que tu as été mon meilleur ami avant de devenir mon amour.',
  'Parce que je suis tombée amoureuse de toi dès le premier jour où je t’ai vu.', 'Parce que j’aime ton sourire.',
  'Parce que nos promenades au bord du fleuve sont précieuses.', 'Parce que tu occupes une place unique dans mon cœur.',
  'Parce que tu es Dady.', 'Parce que tu es Hayati.', 'Parce que notre histoire est spéciale.',
  'Parce que je n’ai jamais aimé quelqu’un comme je t’aime.',
]

const nearYou = ['Je te prendrais dans mes bras sans vouloir te lâcher.', 'Je poserais ma tête contre toi.', 'Je te raconterais ma journée en te regardant sourire.', 'Je profiterais simplement de chaque seconde avec toi.', 'Et je te dirais encore une fois combien je t’aime.']

const quiz = [
  { question: 'Dans quelle classe nous sommes-nous rencontrés ?', options: ['En 10ème', 'En 11ème', 'En terminale'], answer: 1 },
  { question: 'Quelle relation avions-nous au début ?', options: ['Nous étions voisins', 'Nous étions meilleurs amis', 'Nous étions collègues'], answer: 1 },
  { question: 'Où étions-nous installés en classe ?', options: ['À la même table', 'Aux deux extrémités', 'Dans deux classes différentes'], answer: 0 },
  { question: 'Quand sommes-nous devenus officiellement amoureux ?', options: ['Le 28 décembre 2023', 'Le premier jour de lycée', 'Pendant une promenade'], answer: 0 },
  { question: 'Quel est l’un de nos plus beaux souvenirs ?', options: ['Un voyage inventé', 'Nos promenades au bord du fleuve', 'Une fête surprise'], answer: 1 },
]

const finalSecret = [
  'Tu te souviens de notre première rencontre en 11ème ?',
  'Ce que tu ne savais pas, c’est que ce jour-là, sans même le savoir, tu avais déjà fait battre mon cœur autrement.',
  'Tu pensais avoir rencontré une simple amie, mais moi, j’avais déjà rencontré quelqu’un que j’allais aimer profondément.',
  'Nous partagions la même table, les mêmes journées et de simples discussions.',
  'Tu étais mon meilleur ami, mais dans mon cœur, tu étais déjà bien plus que cela.',
  'Je t’aimais en silence, jusqu’au jour où, en terminale, tu m’as enfin avoué tes sentiments.',
  'Et puis il y a eu le 28 décembre 2023…',
  'Si je devais te raconter le début de mon histoire préférée, je commencerais toujours par ce premier jour où je t’ai vu.',
  'Parce que mon amour pour toi a commencé avant même que tu saches que je t’aimais.',
  'Je t’aime, Dady, Hayati, Mr Coulibaly. ❤️',
]

function BackButton({ onClick }) { return <button className="surprise-back" onClick={onClick}>← Retour aux surprises</button> }

function SecretEnvelopes() {
  const [opened, setOpened] = useState([])
  return <div className="secret-envelope-grid">{secretLetters.map(([title, message], index) => {
    const isOpen = opened.includes(index)
    return <article className={`secret-envelope ${isOpen ? 'is-open' : ''}`} key={title}>
      <button onClick={() => setOpened((items) => isOpen ? items.filter((item) => item !== index) : [...items, index])} aria-expanded={isOpen}>
        <span>{isOpen ? '💌' : '✉'}</span><h4>{title}</h4><small>{isOpen ? 'Refermer' : 'Ouvrir doucement'}</small>
      </button>{isOpen && <p>{message}</p>}
    </article>
  })}</div>
}

function Reasons() {
  const [opened, setOpened] = useState([])
  return <div className="reason-grid">{reasons.map((reason, index) => {
    const isOpen = opened.includes(index)
    return <button key={reason} className={isOpen ? 'is-open' : ''} onClick={() => setOpened((items) => isOpen ? items : [...items, index])}><span>{isOpen ? '♥' : index + 1}</span><p>{isOpen ? reason : 'Touche ce cœur'}</p></button>
  })}</div>
}

function NearYou() {
  const [index, setIndex] = useState(-1)
  return <div className="near-you-card">
    <img src={assetPath('/illustrations/chapitre-fleuve.png')} alt="Illustration romantique au bord du fleuve" />
    <div>{index < 0 ? <p>Ferme les yeux un instant et imagine-moi près de toi…</p> : <p key={index} className="surprise-fade">{nearYou[index]}</p>}
      <div className="surprise-actions"><button className="primary-button" onClick={() => setIndex(index < nearYou.length - 1 ? index + 1 : 0)}>{index < 0 ? 'Découvrir ma pensée ♥' : index === nearYou.length - 1 ? 'Recommencer' : 'Pensée suivante'}</button>{index >= 0 && <button className="surprise-text-button" onClick={() => setIndex(-1)}>Recommencer</button>}</div>
    </div>
  </div>
}

function HiddenGift() {
  const [open, setOpen] = useState(false)
  return <div className={`hidden-gift ${open ? 'is-open' : ''}`}><p>J’ai quelque chose pour toi, Dady…</p>
    <button className="gift-box" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ouvrir le cadeau"><span className="gift-lid" /><span className="gift-body" /><b>♥</b></button>
    {open && <div className="gift-message"><div aria-hidden="true">♥　♡　♥</div><h4>Surprise !</h4><p>Tu viens de découvrir un petit morceau de mon cœur. Si je pouvais t’offrir une seule chose, ce serait de pouvoir te retrouver chaque fois que tu me manques.</p><figure><div className="gift-photo-slot" role="img" aria-label="Emplacement pour la photo de notre dernière rencontre"><span>♡</span><small>Notre dernière rencontre</small></div><figcaption>Un emplacement prêt à accueillir la photo de votre dernière rencontre avant son voyage.</figcaption></figure></div>}
  </div>
}

function SecretAlbum({ memories, onOpen }) {
  return <div><div className="secret-album-grid">{memories.filter((item) => item.type === 'image').slice(0, 6).map((item) => <button key={item.id} onClick={() => onOpen(item)}><img src={assetPath(item.photo)} alt={item.legende} /><span>{item.legende}</span></button>)}</div>
    <article className="distance-note"><h4>Avant que les kilomètres ne nous séparent…</h4><p>Cette photo garde le souvenir de notre dernière rencontre avant ton voyage. Un moment que j’aurais aimé prolonger encore un peu.</p><p>Je savais que tu allais partir, mais je ne savais pas à quel point ta présence allait me manquer. La distance nous sépare, mais elle n’effacera jamais la beauté de ce moment.</p><p>À très bientôt, Dady. Je t’aime, Hayati. ❤️</p></article>
    <a className="primary-button" href="#souvenirs">Ajouter ou modifier les photos</a>
  </div>
}

function LoveQuiz() {
  const [step, setStep] = useState(0), [score, setScore] = useState(0), [choice, setChoice] = useState(null)
  const finished = step >= quiz.length
  const restart = () => { setStep(0); setScore(0); setChoice(null) }
  if (finished) return <div className="quiz-final"><span>♥</span><h4>{score} / {quiz.length}</h4><p>Tu connais notre histoire, mais sache que moi, je garde chaque petit détail dans mon cœur. Notre histoire a commencé au lycée, mais elle a trouvé une place particulière dans ma vie. Je t’aime, Mr Coulibaly. ❤️</p><button className="primary-button" onClick={restart}>Recommencer le quiz</button></div>
  const current = quiz[step], correct = choice === current.answer
  return <div className="love-quiz"><div className="quiz-progress"><span style={{ width: `${((step + 1) / quiz.length) * 100}%` }} /></div><small>Question {step + 1} sur {quiz.length}</small><h4>{current.question}</h4><div className="quiz-options">{current.options.map((option, index) => <button disabled={choice !== null} className={choice !== null ? index === current.answer ? 'correct' : choice === index ? 'wrong' : '' : ''} key={option} onClick={() => { setChoice(index); if (index === current.answer) setScore((value) => value + 1) }}>{option}</button>)}</div>{choice !== null && <div className="quiz-feedback"><p>{correct ? 'Oui, exactement ! ♥' : `Pas tout à fait. La bonne réponse est : ${current.options[current.answer]}.`}</p><button className="primary-button" onClick={() => { setStep(step + 1); setChoice(null) }}>{step === quiz.length - 1 ? 'Voir mon résultat' : 'Question suivante'}</button></div>}</div>
}

function FutureLetter() {
  const [open, setOpen] = useState(false)
  return <div className={`future-letter ${open ? 'is-open' : ''}`}>{!open ? <button onClick={() => setOpen(true)}><span>💌</span><h4>À nous, dans quelques années…</h4><small>Ouvrir cette lettre</small></button> : <article><h4>À nous, dans quelques années…</h4><p>Dady,</p><p>J’espère que lorsque tu reliras cette lettre, nous aurons encore beaucoup de souvenirs à raconter.</p><p>J’espère que nous regarderons cette application en souriant, en nous rappelant nos débuts au lycée, nos promenades au bord du fleuve et cette belle date du 28 décembre 2023.</p><p>J’espère que nous aurons encore de nombreuses histoires à écrire ensemble.</p><p>Je ne connais pas tous les détails de notre avenir, mais je voulais laisser ici une trace de ce que je ressens aujourd’hui.</p><p>Peu importe le temps qui passe, je souhaite que nous gardions toujours une place pour ces beaux souvenirs.</p><p className="future-signature">Avec tout mon amour. ❤️</p><button className="surprise-text-button" onClick={() => setOpen(false)}>Refermer la lettre</button></article>}</div>
}

function FinalReveal() {
  const [visible, setVisible] = useState(0)
  const started = visible > 0, done = visible === finalSecret.length
  return <div className="final-reveal"><img src={assetPath('/illustrations/chapitre-rencontre.png')} alt="Illustration de notre première rencontre" />{!started ? <div><h4>Le jour où je suis tombée amoureuse de toi</h4><button className="primary-button" onClick={() => setVisible(1)}>Découvrir un secret…</button></div> : <div className="final-secret-text">{finalSecret.slice(0, visible).map((text, index) => <p key={index} className="surprise-fade">{text}</p>)}{!done ? <button className="primary-button" onClick={() => setVisible(visible + 1)}>Continuer la révélation</button> : <><strong>FIN DE LA SURPRISE… MAIS PAS DE NOTRE HISTOIRE. ❤️</strong><button className="surprise-text-button" onClick={() => setVisible(0)}>Recommencer</button></>}</div>}</div>
}

export default function SurprisesSection({ memories, onOpenMemory }) {
  const [active, setActive] = useState(null)
  const contents = [<SecretEnvelopes />, <Reasons />, <NearYou />, <HiddenGift />, <SecretAlbum memories={memories} onOpen={onOpenMemory} />, <LoveQuiz />, <FutureLetter />, <FinalReveal />]
  return <section id="surprises" className="section-block surprises-hub" aria-labelledby="surprises-title">
    {active === null ? <><header className="surprise-hub-header"><p>Un parcours rien que pour toi</p><h2 id="surprises-title">Nos petites surprises <span>♥</span></h2><blockquote>« Chaque clic cache un petit morceau de mon cœur. »</blockquote><div>Hayati, j’ai préparé quelques petites surprises pour toi. Ne te précipite pas, prends le temps de découvrir chacune d’elles. Certaines cachent des souvenirs, d’autres des mots que je n’arrive pas toujours à te dire.</div></header><div className="surprise-menu">{surpriseCards.map(([icon, title, description], index) => <button key={title} className={index === 7 ? 'is-final' : ''} onClick={() => setActive(index)}><span>{icon}</span><small>Surprise {index + 1}</small><h3>{title}</h3><p>{description}</p><b>Découvrir →</b></button>)}</div></> : <div className="surprise-detail"><BackButton onClick={() => setActive(null)} /><header><span>{surpriseCards[active][0]}</span><small>Surprise {active + 1}</small><h3>{surpriseCards[active][1]}</h3><p>{surpriseCards[active][2]}</p></header>{contents[active]}<BackButton onClick={() => setActive(null)} /></div>}
  </section>
}
