const signaturePalette = [
  { title: 'Seoul Golden Hour', label: 'Warm diffusion • pastel sunburst' },
  { title: 'Montmartre Midnight', label: 'Deep sapphire • cinematic grain' },
  { title: 'Han River Bloom', label: 'Soft coral • dewy luminosity' },
  { title: 'Riviera Glasswave', label: 'Iridescent teal • reflective sheen' },
];

const pressMentions = [
  {
    outlet: 'Vogue Seoul',
    quote: '“Lumi translates Seoul minimalism into Parisian storytelling with effortless magnetism.”',
  },
  {
    outlet: 'Elle Scandinavia',
    quote: '“A muse for the hybrid era—digital intimacy rendered as couture moodboards.”',
  },
];

const campaigns = [
  {
    name: 'Celeste Beauty',
    focus: 'Skin-glow ritual cinematic series',
    impact: 'Lifted save rate by 42% with languid, tactile close-ups.',
  },
  {
    name: 'Maison Aurelia',
    focus: 'Editorial reels across Paris rooftops',
    impact: 'Brought 3.1M organic impressions in 5 days with multi-lingual captions.',
  },
  {
    name: 'Aria Audio',
    focus: 'ASMR-infused day-in-the-life narratives',
    impact: 'Average watch-through rose to 89% through textured sound design.',
  },
];

const metrics = [
  { label: 'Community', value: '218K', detail: 'Across IG + TikTok + Douyin' },
  { label: 'Engagement', value: '7.4%', detail: '30-day rolling average' },
  { label: 'Watch Time', value: '89s', detail: 'Median on 60s reels' },
  { label: 'Save Rate', value: '2.8x', detail: 'Above beauty segment benchmark' },
];

const moodboards = [
  {
    title: 'Luxe Morning Ritual',
    descriptor: 'Silk kimono, chrome accents, latte art close-up',
  },
  {
    title: 'Urban Poise',
    descriptor: 'Glasshouse reflections, model-off-duty tailoring',
  },
  {
    title: 'Nocturne Bloom',
    descriptor: 'Bioluminescent light leaks, pearl gloss skin',
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div>
          <p className="tag">Seoul-born · Paris-raised · Digital Muse</p>
          <h1 className="hero-heading">Lumi Seo</h1>
          <p className="hero-subtitle">
            Editorial UGC creator crafting luminous narratives for beauty, luxury, and tech maisons.
            Bilingual delivery in Korean, French, and English for global-first storytelling.
          </p>
          <div className="tag-row">
            <span className="tag">Beauty Rituals</span>
            <span className="tag">Luxury Lifestyle</span>
            <span className="tag">Tech x Aesthetic</span>
            <span className="tag">Slow Cinema Reels</span>
          </div>
        </div>
        <div className="hero-image">
          <span>Lumi</span>
        </div>
        <div className="hero-glimmer">
          <p>
            “I channel the quiet power of hanok dawns and Parisian ateliers—bridging cultures through
            velvety light, delicate gestures, and immersive soundscapes.”
          </p>
          <p>
            Signature deliverables include cinematic reels, ASMR story edits, fragrance portraiture,
            and vertical editorial sets shot on RED Komodo & Fuji GFX.
          </p>
        </div>
      </section>

      <section>
        <h2 className="section-heading">Presence At A Glance</h2>
        <div className="metrics-row">
          {metrics.map((metric) => (
            <article key={metric.label} className="metric-card">
              <span className="metric-label">{metric.label}</span>
              <div className="metric-value">{metric.value}</div>
              <p className="hero-subtitle" style={{ marginTop: '0.35rem' }}>
                {metric.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading">Essence & Palette</h2>
        <div className="feature-grid">
          {signaturePalette.map((tone) => (
            <article key={tone.title} className="feature-card">
              <h3>{tone.title}</h3>
              <p>{tone.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading">Campaign Storylines</h2>
        <div className="feature-grid">
          {campaigns.map((campaign) => (
            <article key={campaign.name} className="feature-card">
              <h3>{campaign.name}</h3>
              <p>{campaign.focus}</p>
              <p style={{ marginTop: '1rem', color: 'rgba(249, 247, 255, 0.52)', fontSize: '0.85rem' }}>
                {campaign.impact}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading">Latest Lookbook Reels</h2>
        <div className="gallery">
          {moodboards.map((mood) => (
            <article key={mood.title} className="gallery-tile">
              <span>
                {mood.title}
                <br />
                <small style={{ fontSize: '0.7rem', letterSpacing: '0.08em', opacity: 0.7 }}>
                  {mood.descriptor}
                </small>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading">Press & Accolades</h2>
        <div className="press-row">
          {pressMentions.map((press) => (
            <article key={press.outlet} className="press-highlight">
              <span className="press-heading">{press.outlet}</span>
              <p style={{ margin: 0, color: 'rgba(249, 247, 255, 0.78)' }}>{press.quote}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div>
          <h2 className="section-heading" style={{ marginBottom: '0.8rem' }}>
            Let&apos;s design your next luminous moment
          </h2>
          <p className="hero-subtitle" style={{ maxWidth: '36ch' }}>
            Pitch-ready within 24 hours. Custom treatments, multilingual scripts, and on-location teams
            available across Paris, Seoul, Barcelona, and Copenhagen.
          </p>
        </div>
        <button type="button">Request Media Kit</button>
      </section>

      <footer>
        Lumi Seo © {new Date().getFullYear()} · represented by Atelier Aria
      </footer>
    </main>
  );
}
