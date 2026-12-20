'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CircleHelp, Heart, Instagram, Leaf, Menu, MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag, Upload, X } from 'lucide-react';
import DemoCarousel from './DemoCarousel';

type Product = { id: number; name: string; desc: string; price: number; image: string; imagePosition?: string; tag?: string; kind: string };
const products: Product[] = [
  { id: 1, name: 'Camiseta essencial', desc: 'Personalize com frase, nome ou ilustração', price: 59.9, image: '/WhatsApp%20Image%202026-12-09%20at%2012.49.40%20(1).jpeg', imagePosition: 'center 78%', kind: 'Camiseta' },
  { id: 2, name: 'Caneca com afeto', desc: 'Uma caneca com a arte que você escolher', price: 39.9, image: '/WhatsApp%20Image%202026-12-09%20at%2012.49.39.jpeg', imagePosition: 'center 70%', kind: 'Caneca' },
  { id: 3, name: 'Kit presente especial', desc: 'Um carinho pronto para presentear', price: 89.9, image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85', kind: 'Presente' },
];
type CartItem = { lineId: string; product: Product; qty: number; note?: string; fileName?: string };
const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const CART_STORAGE_KEY = 'edilma-cart-v1';

function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false;
  return 'id' in value && typeof value.id === 'number'
    && 'name' in value && typeof value.name === 'string'
    && 'desc' in value && typeof value.desc === 'string'
    && 'price' in value && typeof value.price === 'number'
    && 'image' in value && typeof value.image === 'string'
    && 'kind' in value && typeof value.kind === 'string'
    && (!('tag' in value) || typeof value.tag === 'string');
}

function isCartItemList(value: unknown): value is CartItem[] {
  return Array.isArray(value) && value.every((entry: unknown) => {
    if (typeof entry !== 'object' || entry === null) return false;
    return 'lineId' in entry && typeof entry.lineId === 'string'
      && 'product' in entry && isProduct(entry.product)
      && 'qty' in entry && typeof entry.qty === 'number' && Number.isInteger(entry.qty) && entry.qty > 0
      && (!('note' in entry) || typeof entry.note === 'string')
      && (!('fileName' in entry) || typeof entry.fileName === 'string');
  });
}

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [modal, setModal] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [customText, setCustomText] = useState('');
  const [uploadName, setUploadName] = useState('');
  const [added, setAdded] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [cartStorageError, setCartStorageError] = useState(false);
  const count = useMemo(() => cart.reduce((n, item) => n + item.qty, 0), [cart]);
  const total = useMemo(() => cart.reduce((n, item) => n + item.product.price * item.qty, 0), [cart]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsedCart: unknown = JSON.parse(savedCart);
        if (!isCartItemList(parsedCart)) {
          throw new Error('Saved cart has an invalid format');
        }
        setCart(parsedCart);
      }
    } catch (error) {
      console.error('Unable to restore the saved cart.', error);
      setCartStorageError(true);
    } finally {
      setCartLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!cartLoaded) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Unable to save the cart on this device.', error);
      setCartStorageError(true);
    }
  }, [cart, cartLoaded]);

  useEffect(() => {
    if (!modal && !cartOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModal(null);
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, cartOpen]);

  const add = (product: Product, note = '', fileName = '') => {
    const lineId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setCart(prev => [...prev, { lineId, product, qty: 1, note, fileName }]);
    setAdded(true); window.setTimeout(() => setAdded(false), 1900);
  };
  const changeQty = (lineId: string, delta: number) => setCart(prev => prev.map(i => i.lineId === lineId ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0));
  const openCustom = (p: Product) => { setCustomText(''); setUploadName(''); setModal(p); };
  const sendQuote = () => {
    const lines = cart.map(i => `${i.qty}x ${i.product.name} — ${money(i.product.price * i.qty)}${i.note ? `\n   Personalização: ${i.note}` : ''}${i.fileName ? `\n   Arte/referência: ${i.fileName}` : ''}`).join('\n');
    const message = `Olá! Gostaria de fazer um pedido na Edilma & Design:\n${lines}\nTotal estimado: ${money(total)}\n\nPodem me ajudar com os detalhes?`;
    window.open(`https://wa.me/5583981417995?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };
  return <main>
    <header className="header"><a className="brand" href="#inicio" aria-label="Edilma e Design, início"><span className="brand-mark"><Leaf size={31} strokeWidth={1.2}/><i/></span><span className="brand-name">Edilma <span>& Design</span></span></a>
      <nav className={mobileOpen ? 'nav nav-open' : 'nav'}><a href="#inicio" onClick={()=>setMobileOpen(false)}>Início</a><a href="#produtos" onClick={()=>setMobileOpen(false)}>Camisetas</a><a href="#produtos" onClick={()=>setMobileOpen(false)}>Canecas</a><a href="#como-funciona" onClick={()=>setMobileOpen(false)}>Como funciona</a><a href="#contato" onClick={()=>setMobileOpen(false)}>Contato</a></nav>
      <div className="header-actions"><button className="bag-button" aria-label={`Abrir sacola, ${count} itens`} onClick={()=>setCartOpen(true)}><ShoppingBag size={19}/>{count > 0 && <span className="bag-count">{count}</span>}</button><a className="button button-coral header-cta" href="#produtos">Personalize o seu <ArrowRight size={16}/></a><button className="menu-button" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Abrir menu">{mobileOpen ? <X/> : <Menu/>}</button></div>
    </header>
    <section className="hero" id="inicio"><div className="hero-copy"><span className="eyebrow"><i/> Presentes com a sua história</span><h1>Peças únicas.<br/><em>Feitas por você.</em></h1><p className="hero-text">Sua ideia merece sair do papel. Personalize camisetas, canecas e presentes feitos com cuidado, do jeitinho que imaginou.</p><div className="hero-buttons"><a className="button button-dark" href="#produtos">Encontre seu presente <ArrowRight size={17}/></a><a className="text-link" href="#como-funciona">Como funciona <ArrowUpRight size={15}/></a></div><div className="hero-notes"><span><span className="note-icon"><Check size={13}/></span>Feito sob encomenda</span><span><span className="note-icon"><Heart size={13}/></span>Feito com carinho</span></div><div className="hero-stamp"><span>DESDE</span><strong>2024</strong><span>COM AFETO</span></div></div>
      <div className="hero-image-wrap"><img className="hero-image" src="/WhatsApp%20Image%202026-12-09%20at%2012.49.41%20(1).jpeg" alt="Canecas personalizadas com estampas florais feitas pela Edilma & Design"/><div className="image-label"><span className="label-spark">✳</span><div><strong>Um presente só seu</strong><small>Do seu jeito, em cada detalhe</small><button className="demo-button" type="button" onClick={()=>setGalleryOpen(true)}>Ver Demonstração <ArrowRight size={14}/></button></div></div><div className="hero-image-caption">PEÇAS FEITAS PARA FICAR NA MEMÓRIA</div></div></section>
    <div className="promise-strip"><span>Pequenos detalhes, grandes histórias</span><i>✳</i><span>Personalizado por você</span><i>✳</i><span>Feito à mão com afeto</span><i>✳</i><span>Presenteie com significado</span></div>
    <section className="products-section" id="produtos"><div className="section-heading"><div><span className="eyebrow"><i/> Escolha o que vai ganhar vida</span><h2>Um presente <em>com a sua cara.</em></h2></div><a href="#como-funciona" className="text-link see-all">Conheça o processo <ArrowRight size={16}/></a></div><div className="product-grid">{products.map(p=><article className="product-card" key={p.id}><button className="product-image-button" onClick={()=>openCustom(p)} aria-label={`Personalizar ${p.name}`}><img src={p.image} alt={p.name} style={{ objectPosition: p.imagePosition }}/>{p.tag && <span className="product-tag">{p.tag}</span>}<span className="quick-add">Personalizar <ArrowUpRight size={15}/></span></button><div className="product-meta"><span>{p.kind}</span><span className="made-to-order">Feito sob encomenda</span></div><div className="product-title-row"><h3>{p.name}</h3><span className="product-price"><small>A partir de</small><strong>{money(p.price)}</strong></span></div><p className="product-desc">{p.desc}</p><button className="customize-link" onClick={()=>openCustom(p)}>Personalizar esta peça <ArrowRight size={14}/></button></article>)}</div><div className="shop-note"><span className="note-icon"><CircleHelp size={16}/></span><span>Tem uma ideia diferente? <a href="https://wa.me/5583981417995?text=Oi!%20Quero%20conversar%20sobre%20uma%20ideia%20de%20presente." target="_blank" rel="noreferrer">Vamos criar juntos pelo WhatsApp <ArrowUpRight size={13}/></a></span></div></section>
    <section className="how-section" id="como-funciona"><div className="how-intro"><span className="eyebrow"><i/> Simples assim</span><h2>Da sua ideia<br/>para o <em>mundo.</em></h2><p>Um processo leve e cuidadoso para transformar o que você imaginou em algo que dá gosto de entregar.</p><a href="#produtos" className="button button-light">Quero começar <ArrowRight size={16}/></a><div className="how-ornament">✳</div></div><div className="steps">{[{n:'01',title:'Escolha sua peça',text:'Camiseta, caneca ou aquele presente especial.'},{n:'02',title:'Conte sua ideia',text:'Envie sua arte, uma frase ou só uma inspiração.'},{n:'03',title:'A gente cria pra você',text:'Preparamos tudo com cuidado e atenção aos detalhes.'},{n:'04',title:'Receba com carinho',text:'Embalamos com afeto e enviamos até a sua casa.'}].map(s=><div className="step" key={s.n}><span className="step-number">{s.n}</span><div><h3>{s.title}</h3><p>{s.text}</p></div><ArrowUpRight className="step-arrow" size={17}/></div>)}</div></section>
    <section className="contact-section" id="contato">
      <div className="contact-heading">
        <span className="eyebrow"><i /> Atendimento direto</span>
        <h2>Entre em <em>contato.</em></h2>
        <p>Estamos por aqui para conversar sobre seu próximo presente.</p>
      </div>
      <div className="contact-options">
        <a className="contact-card contact-card-whatsapp" href="https://wa.me/5583981417995" target="_blank" rel="noreferrer">
          <MessageCircle size={23} />
          <span><strong>WhatsApp</strong><small>Fale diretamente com a gente</small></span>
          <ArrowUpRight size={17} />
        </a>
        <a className="contact-card contact-card-instagram" href="https://www.instagram.com/edilmasat.design/" target="_blank" rel="noreferrer">
          <Instagram size={23} />
          <span><strong>Instagram</strong><small>@edilmasat.design</small></span>
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
    <section className="bottom-band"><div className="bottom-message"><div className="round-icon"><Check size={21}/></div><div><span>Atendimento personalizado</span><strong>Confirme os detalhes com a gente antes de fechar.</strong></div></div><div className="bottom-payment"><span>Converse sobre seu pedido</span><strong>Personalização <i/> Preço <i/> Frete</strong></div><a className="button button-coral" href="https://wa.me/5583981417995" target="_blank" rel="noreferrer">Fale com a gente <ArrowUpRight size={16}/></a></section>
    <footer className="footer"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Leaf size={27} strokeWidth={1.2}/><i/></span><span className="brand-name">Edilma <span>& Design</span></span></a></footer>
    <DemoCarousel open={galleryOpen} onClose={() => setGalleryOpen(false)} />
    {added && <div className="toast"><span><Check size={15}/></span>Adicionado à sacola <button onClick={()=>{setAdded(false);setCartOpen(true)}}>Ver sacola</button></div>}
    {modal && (
      <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget) setModal(null); }}>
        <div className="custom-modal" role="dialog" aria-modal="true" aria-labelledby="customization-title">
          <button className="close-button" onClick={() => setModal(null)} aria-label="Fechar"><X /></button>
          <div className="modal-image"><img src={modal.image} alt={modal.name} style={{ objectPosition: modal.imagePosition }} /><span>FEITO PRA VOCÊ</span></div>
          <div className="modal-content">
            <span className="eyebrow"><i /> Vamos personalizar</span>
            <h2 id="customization-title">{modal.name}</h2>
            <p className="modal-price">A partir de <strong>{money(modal.price)}</strong></p>
            <label className="field-label" htmlFor="customText">Conte sua ideia <span>(opcional)</span></label>
            <textarea id="customText" placeholder="Uma frase, nome, cor ou qualquer detalhe que imaginou..." value={customText} onChange={event => setCustomText(event.target.value)} rows={3} />
            <label className="upload-box">
              <Upload size={18} />
              <span>{uploadName || 'Selecionar arte ou referência'}</span>
              <small>O nome será incluído no pedido; envie o arquivo pelo WhatsApp.</small>
              <input type="file" accept="image/png,image/jpeg,application/pdf" onChange={event => setUploadName(event.target.files?.[0]?.name || '')} />
            </label>
            <button className="button button-dark modal-add" onClick={() => { add(modal, customText, uploadName); setModal(null); }}>Adicionar à sacola <ArrowRight size={16} /></button>
            <p className="modal-footnote"><ShieldCheck size={14} /> O preço final é confirmado pelo WhatsApp antes de fechar o pedido.</p>
          </div>
        </div>
      </div>
    )}
    {cartOpen && (
      <div className="overlay cart-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <div className="cart-header">
            <div><span className="eyebrow"><i /> Sua seleção</span><h2 id="cart-title">Sua sacola <span>({count})</span></h2></div>
            <button className="close-button" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X /></button>
          </div>
          {cartStorageError && <p className="cart-storage-warning" role="status">Não foi possível salvar a sacola neste navegador. Envie seu pedido antes de sair da página.</p>}
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-bag"><ShoppingBag size={25} /></div>
              <h3>Ainda está vazia por aqui</h3>
              <p>Encontre algo especial e personalize do seu jeito.</p>
              <a className="button button-dark" href="#produtos" onClick={() => setCartOpen(false)}>Explorar presentes <ArrowRight size={16} /></a>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div className="cart-item" key={item.lineId}>
                    <img src={item.product.image} alt={item.product.name} style={{ objectPosition: item.product.imagePosition }} />
                    <div className="cart-item-info">
                      <h3>{item.product.name}</h3>
                      <span>{money(item.product.price)} / unidade</span>
                      {(item.note || item.fileName) && (
                        <div className="cart-customization">
                          {item.note && <p>Personalização: {item.note}</p>}
                          {item.fileName && <p>Referência: {item.fileName}</p>}
                        </div>
                      )}
                      <div className="quantity">
                        <button onClick={() => changeQty(item.lineId, -1)} aria-label={item.qty === 1 ? 'Remover item' : 'Diminuir quantidade'}><Minus size={13} /></button>
                        <span>{item.qty}</span>
                        <button onClick={() => changeQty(item.lineId, 1)} aria-label="Aumentar quantidade"><Plus size={13} /></button>
                      </div>
                    </div>
                    <strong>{money(item.product.price * item.qty)}</strong>
                  </div>
                ))}
              </div>
              <div className="cart-bottom">
                <div className="subtotal"><span>Subtotal estimado</span><strong>{money(total)}</strong></div>
                <p>Preço final, prazo e frete são confirmados com você pelo WhatsApp.</p>
                <button className="button button-coral checkout-button" onClick={sendQuote}>Solicitar pelo WhatsApp <ArrowRight size={17} /></button>
                <button className="continue-shopping" onClick={() => setCartOpen(false)}>Continuar escolhendo <ChevronDown size={14} /></button>
              </div>
            </>
          )}
        </aside>
      </div>
    )}
  </main>;
}
