import { useEffect, useMemo, useState } from 'react'

const products = [
  { id: 'nova-x', name: 'Nova X', eyebrow: 'Nouveau', category: 'Téléphones', price: 1099, colors: ['#202124', '#e8e3da', '#8b9db2'], blurb: 'Le titane. La lumière. La puissance.', art: 'phone', tone: 'ice' },
  { id: 'nova-air', name: 'Nova Air', eyebrow: 'Ultra-fin', category: 'Téléphones', price: 899, colors: ['#b7d7ee', '#f5e6d3', '#17191d'], blurb: 'Léger comme une idée.', art: 'phone', tone: 'sky' },
  { id: 'aura-book', name: 'Aura Book', eyebrow: 'Puce O2', category: 'Ordinateurs', price: 1499, colors: ['#c8ccd0', '#25272a', '#c4b8d9'], blurb: 'Tout devient fluide.', art: 'laptop', tone: 'violet' },
  { id: 'aura-studio', name: 'Aura Studio', eyebrow: 'Écran Halo 5K', category: 'Ordinateurs', price: 2199, colors: ['#d9dde1', '#b7d4c4', '#ecc4c4'], blurb: 'Votre vision, en grand.', art: 'display', tone: 'mint' },
  { id: 'pulse', name: 'Pulse', eyebrow: 'Santé 24 h/24', category: 'Montres', price: 449, colors: ['#111317', '#d7c9b8', '#c3d5ca'], blurb: 'À votre rythme.', art: 'watch', tone: 'coral' },
  { id: 'echo-buds', name: 'Echo Buds', eyebrow: 'Audio spatial', category: 'Audio', price: 249, colors: ['#f4f4f2', '#202124', '#d5e5ea'], blurb: 'Entendez chaque détail.', art: 'buds', tone: 'cloud' },
]

const Icon = ({ name, size = 20 }) => {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'bag') return <svg {...common}><path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>
  if (name === 'search') return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
  if (name === 'menu') return <svg {...common}><path d="M4 8h16M4 16h16"/></svg>
  if (name === 'close') return <svg {...common}><path d="m5 5 14 14M19 5 5 19"/></svg>
  if (name === 'arrow') return <svg {...common}><path d="m9 18 6-6-6-6"/></svg>
  if (name === 'plus') return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>
  if (name === 'minus') return <svg {...common}><path d="M5 12h14"/></svg>
  if (name === 'sparkle') return <svg {...common}><path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg>
  return null
}

function ProductArt({ type, compact = false }) {
  return <div className={`product-art ${type} ${compact ? 'compact' : ''}`} aria-hidden="true">
    {type === 'phone' && <><div className="phone-body"><div className="phone-screen"><span className="dynamic-pill"/><span className="orb orb-one"/><span className="orb orb-two"/></div><i className="lens l1"/><i className="lens l2"/><i className="lens l3"/></div></>}
    {type === 'laptop' && <><div className="laptop-lid"><div className="laptop-screen"><span className="aurora"/></div></div><div className="laptop-base"/></>}
    {type === 'display' && <><div className="display-panel"><div className="display-screen"><span className="wave"/></div></div><div className="display-neck"/><div className="display-foot"/></>}
    {type === 'watch' && <><div className="watch-strap top"/><div className="watch-case"><div className="watch-screen"><span className="watch-time">10:09</span><span className="watch-ring"/></div></div><div className="watch-strap bottom"/></>}
    {type === 'buds' && <><div className="bud left"><span/></div><div className="bud right"><span/></div><div className="bud-case"/></>}
  </div>
}

function Header({ page, setPage, cartCount, openCart }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = (next) => { setPage(next); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <>
    <header className="site-header">
      <nav className="nav-shell" aria-label="Navigation principale">
        <button className="brand" onClick={() => navigate('home')} aria-label="Accueil Orion"><img src={`${import.meta.env.BASE_URL}orion-mark.svg`} alt=""/><span>orion</span></button>
        <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          <button onClick={() => navigate('store')} className={page === 'store' ? 'active' : ''}>Boutique</button>
          <button onClick={() => navigate('nova')}>Nova</button>
          <button onClick={() => navigate('aura')}>Aura</button>
          <button onClick={() => navigate('pulse')}>Pulse</button>
          <button onClick={() => navigate('audio')}>Audio</button>
          <button onClick={() => navigate('support')} className={page === 'support' ? 'active' : ''}>Assistance</button>
        </div>
        <div className="nav-actions">
          <button aria-label="Rechercher" onClick={() => navigate('store')}><Icon name="search"/></button>
          <button aria-label={`Panier, ${cartCount} articles`} onClick={openCart} className="bag-button"><Icon name="bag"/>{cartCount > 0 && <span>{cartCount}</span>}</button>
          <button className="menu-button" aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)}><Icon name={mobileOpen ? 'close' : 'menu'}/></button>
        </div>
      </nav>
    </header>
    <div className="shipping-bar">Livraison offerte et retours sous 30 jours. <button onClick={() => navigate('store')}>Découvrir la boutique <Icon name="arrow" size={14}/></button></div>
  </>
}

function Hero({ onShop }) {
  return <section className="hero section-dark">
    <div className="hero-stars"/>
    <div className="hero-content reveal">
      <p className="eyebrow">Nouveau · Nova X</p>
      <h1>Plus loin.<br/><span>Plus proche.</span></h1>
      <p className="hero-copy">Un design en titane sculpté, une caméra qui saisit la nuit et une puissance conçue pour durer.</p>
      <div className="button-row"><button className="button primary" onClick={onShop}>Acheter</button><button className="text-link" onClick={onShop}>En savoir plus <Icon name="arrow" size={17}/></button></div>
    </div>
    <div className="hero-device reveal delay-1"><ProductArt type="phone"/><div className="hero-glow"/></div>
  </section>
}

function Highlights({ navigate }) {
  return <section className="highlights section-light">
    <article className="feature-card laptop-card reveal">
      <div className="feature-copy"><p className="eyebrow dark">Aura Book</p><h2>Créé pour<br/>créer.</h2><p>La nouvelle puce O2 transforme les grandes idées en gestes simples.</p><button className="text-link dark-link" onClick={() => navigate('aura')}>Découvrir <Icon name="arrow" size={17}/></button></div>
      <ProductArt type="laptop"/>
    </article>
    <article className="feature-card watch-card reveal delay-1">
      <div className="feature-copy light-copy"><p className="eyebrow">Pulse</p><h2>Votre santé.<br/>En mouvement.</h2><p>Des données utiles, une présence discrète.</p><button className="text-link" onClick={() => navigate('pulse')}>Découvrir <Icon name="arrow" size={17}/></button></div>
      <ProductArt type="watch"/>
    </article>
    <article className="feature-card audio-card reveal">
      <div className="feature-copy"><p className="eyebrow dark">Echo Buds</p><h2>Le silence<br/>vous écoute.</h2><p>Réduction de bruit adaptative et son haute définition.</p><button className="text-link dark-link" onClick={() => navigate('audio')}>Découvrir <Icon name="arrow" size={17}/></button></div>
      <ProductArt type="buds"/>
    </article>
    <article className="feature-card values-card reveal delay-1">
      <div className="feature-copy"><p className="eyebrow dark">Orion Renew</p><h2>Conçu avec<br/>la planète.</h2><p>Aluminium recyclé, emballages sans plastique et appareils réparables.</p><button className="text-link dark-link" onClick={() => navigate('support')}>Nos engagements <Icon name="arrow" size={17}/></button></div>
      <div className="planet" aria-hidden="true"><span/><i/><b/></div>
    </article>
  </section>
}

function Services() {
  return <section className="services"><div className="section-heading"><p className="eyebrow dark">Pensé pour vous</p><h2>Plus simple, à chaque étape.</h2></div><div className="service-grid">
    <article><div className="service-icon">↗</div><h3>Livraison rapide</h3><p>Choisissez votre créneau et suivez votre commande en temps réel.</p></article>
    <article><div className="service-icon">◎</div><h3>Conseils personnels</h3><p>Nos spécialistes vous accompagnent par message ou en boutique.</p></article>
    <article><div className="service-icon">♻</div><h3>Reprise Orion</h3><p>Échangez votre ancien appareil contre un crédit immédiat.</p></article>
    <article><div className="service-icon">◇</div><h3>Orion Care</h3><p>Une assistance prioritaire et une protection contre les accidents.</p></article>
  </div></section>
}

function Home({ navigate }) {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: .12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return <><Hero onShop={() => navigate('store')}/><section className="intro"><p>Une technologie qui s’efface<br/>pour laisser place à <em>l’essentiel.</em></p></section><Highlights navigate={navigate}/><Services/><section className="world-banner"><div><p className="eyebrow">Orion One</p><h2>Tout votre univers.<br/>Un seul abonnement.</h2><button className="button light" onClick={() => navigate('store')}>Essayer gratuitement</button></div><div className="world-orbit" aria-hidden="true"><span>♫</span><span>✦</span><span>▰</span><span>☁</span><i/></div></section></>
}

function Store({ addToCart }) {
  const [category, setCategory] = useState('Tous')
  const categories = ['Tous', 'Téléphones', 'Ordinateurs', 'Montres', 'Audio']
  const visible = category === 'Tous' ? products : products.filter(p => p.category === category)
  return <main className="store-page">
    <section className="store-intro"><p className="eyebrow dark">Boutique Orion</p><h1>Le meilleur d’Orion.<br/><span>Choisi pour vous.</span></h1><p>Comparez nos appareils et trouvez celui qui suit votre façon de vivre.</p></section>
    <div className="category-tabs" role="tablist">{categories.map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c}</button>)}</div>
    <section className="product-grid">{visible.map((product, index) => <ProductCard key={product.id} product={product} addToCart={addToCart} index={index}/>)}</section>
    <section className="compare-banner"><div><p className="eyebrow dark">Vous hésitez ?</p><h2>Comparez les modèles.</h2><p>Dimensions, performances, autonomie. Tout est là pour choisir simplement.</p></div><div className="compare-phones"><ProductArt type="phone" compact/><ProductArt type="phone" compact/><ProductArt type="phone" compact/></div></section>
  </main>
}

function ProductCard({ product, addToCart, index }) {
  const [selectedColor, setSelectedColor] = useState(0)
  return <article className={`product-card tone-${product.tone}`} style={{ '--delay': `${index * 60}ms` }}>
    <div className="product-card-art"><ProductArt type={product.art} compact/></div>
    <div className="product-card-copy"><p className="product-eyebrow">{product.eyebrow}</p><h2>{product.name}</h2><p>{product.blurb}</p><div className="swatches" aria-label="Couleurs disponibles">{product.colors.map((color, i) => <button key={color} className={selectedColor === i ? 'selected' : ''} style={{ background: color }} onClick={() => setSelectedColor(i)} aria-label={`Couleur ${i + 1}`}/>)}</div><div className="product-bottom"><span>À partir de <strong>{product.price.toLocaleString('fr-FR')} €</strong></span><button className="button small" onClick={() => addToCart(product)}>Ajouter</button></div></div>
  </article>
}

function CategoryPage({ kind, navigate }) {
  const content = {
    nova: { eyebrow: 'Nova X', title: <>Le futur tient<br/><span>dans votre main.</span></>, text: 'Un système photo avancé, une autonomie de deux jours et la puce mobile la plus rapide jamais conçue par Orion.', art: 'phone', theme: 'nova-theme', stats: [['48 Mpx', 'Capteur principal'], ['2 jours', 'd’autonomie'], ['O2 Mobile', 'Puce nouvelle génération']] },
    aura: { eyebrow: 'Aura Book', title: <>La puissance,<br/><span>sans le poids.</span></>, text: 'Des performances de studio dans un design silencieux et léger, avec un écran qui donne vie à chaque nuance.', art: 'laptop', theme: 'aura-theme', stats: [['22 h', 'd’autonomie'], ['1,2 kg', 'Seulement'], ['3×', 'Plus rapide']] },
    pulse: { eyebrow: 'Pulse', title: <>Plus proche de vous.<br/><span>Chaque jour.</span></>, text: 'Sommeil, activité et récupération réunis dans un compagnon discret, précis et conçu pour votre équilibre.', art: 'watch', theme: 'pulse-theme', stats: [['7 jours', 'd’autonomie'], ['50 m', 'Résistance à l’eau'], ['24/7', 'Suivi santé']] },
    audio: { eyebrow: 'Echo Buds', title: <>Un son immense.<br/><span>Rien autour.</span></>, text: 'Un espace sonore précis, ajusté à votre environnement en temps réel. Votre musique n’a jamais semblé si proche.', art: 'buds', theme: 'audio-theme', stats: [['36 h', 'Avec le boîtier'], ['2×', 'Plus de silence'], ['Hi‑Res', 'Audio sans perte']] },
  }[kind]
  return <main className={`category-page ${content.theme}`}><section className="category-hero"><div className="category-copy"><p className="eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p>{content.text}</p><button className="button primary" onClick={() => navigate('store')}>Acheter</button></div><div className="category-art"><ProductArt type={content.art}/></div></section><section className="stat-strip">{content.stats.map(([big, small]) => <div key={big}><strong>{big}</strong><span>{small}</span></div>)}</section><section className="detail-panel"><p className="eyebrow dark">Dans les moindres détails</p><h2>La simplicité demande<br/>beaucoup d’attention.</h2><p>Chaque matériau, chaque interaction et chaque détail ont été travaillés ensemble pour créer une expérience naturelle dès le premier geste.</p></section></main>
}

function Support() {
  const [open, setOpen] = useState(0)
  const faqs = [
    ['Comment suivre ma commande ?', 'Une fois votre commande expédiée, vous recevez un lien de suivi par e-mail. Vous pouvez aussi consulter son statut depuis votre espace Orion.'],
    ['Puis-je retourner un appareil ?', 'Oui. Vous disposez de 30 jours après réception pour nous retourner gratuitement un produit complet et en bon état.'],
    ['Comment fonctionne la reprise ?', 'Nous estimons votre ancien appareil en ligne. Après vérification, sa valeur est déduite de votre achat ou versée sous forme de crédit.'],
    ['Quelle garantie est incluse ?', 'Tous les appareils Orion incluent une garantie matérielle de deux ans et une assistance technique pendant toute cette période.'],
  ]
  return <main className="support-page"><section className="support-hero"><div className="support-mark"><Icon name="sparkle" size={42}/></div><p className="eyebrow dark">Assistance Orion</p><h1>Comment pouvons-nous<br/>vous aider ?</h1><label className="support-search"><Icon name="search"/><input placeholder="Rechercher une question" aria-label="Rechercher dans l’assistance"/></label></section><section className="support-options"><article><span>⌁</span><h2>Parler à un spécialiste</h2><p>Obtenez une réponse personnalisée par message.</p><button className="text-link dark-link">Commencer <Icon name="arrow" size={17}/></button></article><article><span>◉</span><h2>Organiser une réparation</h2><p>Choisissez le créneau qui vous convient.</p><button className="text-link dark-link">Planifier <Icon name="arrow" size={17}/></button></article><article><span>♢</span><h2>Guides et modes d’emploi</h2><p>Apprenez à profiter de chaque fonctionnalité.</p><button className="text-link dark-link">Explorer <Icon name="arrow" size={17}/></button></article></section><section className="faq"><div className="section-heading"><p className="eyebrow dark">Questions fréquentes</p><h2>Les réponses essentielles.</h2></div>{faqs.map(([q, a], i) => <article key={q} className={open === i ? 'open' : ''}><button onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><Icon name={open === i ? 'minus' : 'plus'}/></button><div><p>{a}</p></div></article>)}</section></main>
}

function Cart({ cart, setCart, close }) {
  const grouped = useMemo(() => cart.reduce((acc, item) => { acc[item.id] = acc[item.id] || { ...item, quantity: 0 }; acc[item.id].quantity++; return acc }, {}), [cart])
  const items = Object.values(grouped)
  const total = cart.reduce((sum, item) => sum + item.price, 0)
  const removeOne = (id) => { const index = cart.findIndex(p => p.id === id); if (index >= 0) setCart(cart.filter((_, i) => i !== index)) }
  return <div className="cart-overlay" onMouseDown={e => e.target === e.currentTarget && close()}><aside className="cart-drawer" aria-label="Votre panier"><div className="cart-head"><div><p className="eyebrow dark">Votre panier</p><h2>{cart.length ? `${cart.length} article${cart.length > 1 ? 's' : ''}` : 'Encore vide'}</h2></div><button onClick={close} aria-label="Fermer"><Icon name="close"/></button></div>{!cart.length ? <div className="empty-cart"><Icon name="bag" size={42}/><p>Vos futurs appareils vous attendent.</p></div> : <><div className="cart-items">{items.map(item => <article key={item.id}><div className="cart-thumb"><ProductArt type={item.art} compact/></div><div><h3>{item.name}</h3><p>{item.price.toLocaleString('fr-FR')} €</p><div className="quantity"><button onClick={() => removeOne(item.id)}><Icon name="minus" size={14}/></button><span>{item.quantity}</span><button onClick={() => setCart([...cart, item])}><Icon name="plus" size={14}/></button></div></div></article>)}</div><div className="cart-total"><div><span>Total</span><strong>{total.toLocaleString('fr-FR')} €</strong></div><button className="button checkout" onClick={() => alert('Ceci est une boutique de démonstration : aucun paiement ne sera effectué.')}>Continuer</button><small>Démonstration uniquement. Aucun paiement réel.</small></div></>}</aside></div>
}

function Footer({ navigate }) {
  return <footer><div className="footer-top"><div className="footer-brand"><img src={`${import.meta.env.BASE_URL}orion-mark.svg`} alt=""/><span>orion</span><p>Une technologie plus humaine.</p></div><div><h3>Découvrir</h3><button onClick={() => navigate('store')}>Boutique</button><button onClick={() => navigate('nova')}>Nova</button><button onClick={() => navigate('aura')}>Aura</button><button onClick={() => navigate('pulse')}>Pulse</button></div><div><h3>Services</h3><button onClick={() => navigate('support')}>Assistance</button><button>Orion Care</button><button>Reprise</button><button>Livraison</button></div><div><h3>À propos</h3><button>Nos valeurs</button><button>Environnement</button><button>Confidentialité</button><button>Carrières</button></div></div><div className="footer-bottom"><span>© 2026 Orion Labs. Concept de démonstration.</span><div><button>Confidentialité</button><button>Conditions</button><span>France</span></div></div></footer>
}

export default function App() {
  const [page, setPage] = useState('home')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const navigate = (next) => { setPage(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const addToCart = product => { setCart([...cart, product]); setCartOpen(true) }
  useEffect(() => { document.body.style.overflow = cartOpen ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [cartOpen])
  return <div className="app"><Header page={page} setPage={navigate} cartCount={cart.length} openCart={() => setCartOpen(true)}/>{page === 'home' && <Home navigate={navigate}/>} {page === 'store' && <Store addToCart={addToCart}/>} {['nova', 'aura', 'pulse', 'audio'].includes(page) && <CategoryPage kind={page} navigate={navigate}/>} {page === 'support' && <Support/>}<Footer navigate={navigate}/>{cartOpen && <Cart cart={cart} setCart={setCart} close={() => setCartOpen(false)}/>}</div>
}
