import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, RotateCcw, Play, Menu, X } from 'lucide-react';
import CarScene from './CarScene.jsx';

const models = [
  { name: 'Aero GT', type: 'Electric grand tourer', power: '680 hp', range: '520 km', speed: '3.2 s', price: '$98,500' },
  { name: 'Aero S', type: 'Performance coupe', power: '540 hp', range: '460 km', speed: '3.8 s', price: '$82,900' },
  { name: 'Aero Touring', type: 'Luxury sport sedan', power: '610 hp', range: '500 km', speed: '3.5 s', price: '$91,200' }
];
const colors = [
  { name: 'Glacier Silver', value: '#d9dde2' },
  { name: 'Midnight Blue', value: '#253b58' },
  { name: 'Pearl White', value: '#f0eee8' },
  { name: 'Crimson Red', value: '#9d2732' }
];

export default function App() {
  const [active, setActive] = useState(0);
  const [color, setColor] = useState(colors[0].value);
  const [sceneApi, setSceneApi] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const model = models[active];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav, .hero-copy > *, .spec-card, .color-panel', {
        y: 24, opacity: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out', delay: 0.15
      });
      gsap.from('.scene-wrap', { opacity: 0, scale: 0.94, duration: 1.3, ease: 'power3.out', delay: 0.25 });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const changeModel = (index) => {
    if (index === active) return;
    gsap.to('.scene-wrap', {
      opacity: 0, y: 12, duration: 0.22, onComplete: () => {
        setActive(index);
        gsap.to('.scene-wrap', { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' });
      }
    });
  };

  return (
    <main className="page" ref={heroRef}>
      <header className="nav">
        <a className="brand" href="#" aria-label="Velocity home"><span className="brand-mark">V</span> VELOCITY</a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#models" onClick={() => setMenuOpen(false)}>Models</a>
          <a href="#design" onClick={() => setMenuOpen(false)}>Design</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
        </nav>
        <a className="nav-cta" href="mailto:hello@velocity.example">Enquire <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </header>

      <section className="hero" id="design">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> THE FUTURE, IN MOTION</div>
          <h1>Move beyond<br/><em>the expected.</em></h1>
          <p className="intro">Pure electric performance. Sculpted with purpose. Created for those who see every journey as an opportunity.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#models">Explore the range <ArrowUpRight size={16}/></a>
            <button className="text-btn" onClick={() => sceneApi?.spin()}><span className="play-icon"><Play size={12} fill="currentColor"/></span> Take a closer look</button>
          </div>
          <div className="hero-note"><span className="note-dot"/> A new perspective on electric driving</div>
        </div>

        <div className="scene-wrap">
          <div className="scene-label"><span>01 / 03</span><span>INTERACTIVE 3D VIEW</span></div>
          <CarScene color={color} onReady={setSceneApi}/>
          <div className="scene-controls">
            <span>Move your cursor to explore</span>
            <button onClick={() => sceneApi?.reset()} aria-label="Reset car view"><RotateCcw size={15}/></button>
          </div>
          <div className="model-stamp">AERO <b>GT</b></div>
        </div>

        <div className="vertical-caption">ENGINEERED FOR THE FEELING <span/></div>
      </section>

      <section className="details" id="models">
        <div className="section-heading">
          <div><div className="eyebrow">THE VELOCITY COLLECTION</div><h2>Find your <em>momentum.</em></h2></div>
          <p>Three expressions of electric performance.<br/>One unmistakable point of view.</p>
        </div>
        <div className="model-tabs">
          {models.map((item, i) => (
            <button key={item.name} className={active === i ? 'model-tab active' : 'model-tab'} onClick={() => changeModel(i)}>
              <span>0{i + 1}</span>{item.name}<ArrowUpRight size={14}/>
            </button>
          ))}
        </div>
        <div className="spec-card">
          <div className="spec-title"><span>{model.type}</span><strong>{model.price}</strong></div>
          <div className="spec-grid">
            <div><strong>{model.power}</strong><span>MAX POWER</span></div>
            <div><strong>{model.range}</strong><span>EST. RANGE</span></div>
            <div><strong>{model.speed}</strong><span>0–100 KM/H</span></div>
          </div>
        </div>
      </section>

      <section className="color-section" id="experience">
        <div className="color-copy">
          <div className="eyebrow">MAKE IT YOURS</div>
          <h2>Every detail.<br/><em>Your signature.</em></h2>
          <p>Choose a finish and watch your vehicle transform in real time.</p>
        </div>
        <div className="color-panel">
          <div className="color-heading"><span>EXTERIOR FINISH</span><span>{colors.find(c => c.value === color)?.name.toUpperCase()}</span></div>
          <div className="swatches">
            {colors.map(c => <button key={c.value} className={color === c.value ? 'swatch selected' : 'swatch'} style={{ '--swatch': c.value }} onClick={() => setColor(c.value)} aria-label={c.name} title={c.name}/>)}
          </div>
          <div className="color-foot"><span>01 — 04</span><span>PAINT & FINISH</span></div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#"><span className="brand-mark">V</span> VELOCITY</a>
        <span>DESIGNED TO MOVE. BUILT TO INSPIRE.</span>
        <span>© 2026 VELOCITY MOTORS</span>
      </footer>
    </main>
  );
}