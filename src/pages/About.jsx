import { html } from '../lib/html.js';
import heroVideo from '../assets/vid1.mp4';
import { Arw, Sun, CompassIcon, ShieldIcon, ScrollIcon, SparkleIcon, DiamondGlyph } from '../components/Icons.jsx';
import { Button, Badge, Divider } from '../components/UI.jsx';

export function About() {
  return html`
    <main id="main-content">
      <!-- Atmospheric Hero Header -->
      <section class="hero sm about-hero" style=${{ minHeight: '48vh', display: 'flex', alignItems: 'center' }}>
        <video
          class="hero-bg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src=${heroVideo} type="video/mp4" />
        </video>

        <div class="wrap">
          <div class="codex-eyebrow">
            <span class="eyebrow-pip">◇</span> About LIKHA / Our Purpose <span class="eyebrow-pip">◇</span>
          </div>

          <h1 class="hero-title" style=${{ margin: '14px 0 20px', fontSize: 'clamp(2.6rem, 6.5vw, 4.2rem)' }}>
            Our stories deserve<br/>to live on.
          </h1>

          <p class="lead" style=${{ color: 'var(--text-secondary)', maxWidth: 660, lineHeight: 1.65 }}>
            An invitation to rediscover Philippine mythology.
            Explore the beings, sacred beliefs, and oral traditions that connect the islands of our archipelago.
          </p>

          <div style=${{ display: 'flex', gap: 16, marginTop: 32, flexWrap: 'wrap' }}>
            <${Button} variant="primary" size="lg" href="#atlas" icon=${html`<${CompassIcon}/>`}>
              Explore the Archive
            <//>

            <${Button} variant="ghost" size="lg" href="#trial" icon=${html`<${ShieldIcon}/>`}>
              Trial of the Ancestors
            <//>
          </div>
        </div>
      </section>

      <section class="sec" style=${{ paddingTop: 56 }}>
        <div class="wrap">

          <!-- Section 1: The Archive, Reimagined -->
          <div class="about-editorial-grid">
            <div>
              <div class="codex-eyebrow">
                <span class="eyebrow-pip">◈</span> The Archive Reimagined
              </div>

              <h2 style=${{ fontSize: 'clamp(2rem, 4.5vw, 2.9rem)', margin: '10px 0 16px', lineHeight: 1.25 }}>
                Not just creatures.<br/>Living connections.
              </h2>
            </div>

            <div>
              <p style=${{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: 20 }}>
                <strong>LIKHA</strong> brings Philippine mythical creatures, deities, spirits, and folklore figures into an illustrated interactive codex designed for curious minds, students, and cultural seekers.
              </p>

              <p style=${{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                Discover a name. Follow an island region. Read an ancestral narrative. Each entry is an authentic gateway into understanding the diverse communities, landscapes, and linguistic heritages behind our folklore.
              </p>
            </div>
          </div>

          <${Divider} className="my-10"/>

          <!-- Section 2: Why Philippine Mythology Matters -->
          <div style=${{ margin: '56px 0' }}>
            <div style=${{ textAlign: 'center', maxWidth: 760, margin: '0 auto 40px' }}>
              <div class="codex-eyebrow">
                <span class="eyebrow-pip">◇</span> Cultural Memory <span class="eyebrow-pip">◇</span>
              </div>

              <h2 style=${{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', margin: '10px 0 14px' }}>
                Why Our Folklore Matters
              </h2>

              <p style=${{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
                Before parchment and print, our ancestors explained the tides, storms, eclipses, and dense forests through profound oral narratives.
                Mythology is not superstition—it is our earliest literature, philosophy, and ecological ethics.
              </p>
            </div>

            <div class="about-pillars-grid">
              <div class="about-pillar-card">
                <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)' }}>
                  01 / Ecological Harmony
                </div>

                <h3 style=${{ fontSize: '1.45rem', margin: '10px 0 10px', color: 'var(--gold-pale)' }}>
                  Respect for the Land
                </h3>

                <p style=${{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  From sayings like <em>“tabi-tabi po”</em> to the guardianship of Maria Makiling, our myths reflect a deep pre-colonial reverence for balancing human life with nature.
                </p>
              </div>

              <div class="about-pillar-card">
                <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)' }}>
                  02 / Regional Diversity
                </div>

                <h3 style=${{ fontSize: '1.45rem', margin: '10px 0 10px', color: 'var(--gold-pale)' }}>
                  A Tapestry Across Seas
                </h3>

                <p style=${{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  The 7,641 islands of the Philippines gave rise to distinct regional tellings—from the Ilocano Batibat in the north to the Visayan Bakunawa and Mandaya cosmologies of the south.
                </p>
              </div>

              <div class="about-pillar-card">
                <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)' }}>
                  03 / Living Heritage
                </div>

                <h3 style=${{ fontSize: '1.45rem', margin: '10px 0 10px', color: 'var(--gold-pale)' }}>
                  Beyond Monster Stereotypes
                </h3>

                <p style=${{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  Modern cinema often flattens our spirits into generic horror creatures. LIKHA restores the rich oral context, spiritual roles, and moral dimensions of each legend.
                </p>
              </div>
            </div>
          </div>

          <${Divider} className="my-10"/>

          <!-- Section 3: How We Tell the Stories -->
          <div style=${{ margin: '56px 0' }}>
            <div class="codex-eyebrow">
              <span class="eyebrow-pip">◈</span> Archival Methodology
            </div>

            <h2 style=${{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', margin: '10px 0 32px' }}>
              Curiosity, with care.
            </h2>

            <div class="about-feature-grid">
              <div class="about-feature-card">
                <div class="about-feature-icon" aria-hidden="true">
                  <${CompassIcon} size=${20}/>
                </div>

                <div>
                  <h3 style=${{ fontSize: '1.25rem', color: 'var(--gold-pale)', marginBottom: 6 }}>
                    01 / Discover: Across the Islands
                  </h3>

                  <p style=${{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    Browse the Mythology Atlas by archetype, realm, and island group. Meet familiar figures and discover tales far beyond the ones you grew up with.
                  </p>
                </div>
              </div>

              <div class="about-feature-card">
                <div class="about-feature-icon" aria-hidden="true">
                  <${ScrollIcon} size=${20}/>
                </div>

                <div>
                  <h3 style=${{ fontSize: '1.25rem', color: 'var(--gold-pale)', marginBottom: 6 }}>
                    02 / Understand: Context Before Certainty
                  </h3>

                  <p style=${{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    Folklore varies by place, tongue, and storyteller. An ancient legend is not a monolithic account—it breathes through the regional communities that preserve it.
                  </p>
                </div>
              </div>

              <div class="about-feature-card">
                <div class="about-feature-icon" aria-hidden="true">
                  <${ShieldIcon} size=${20}/>
                </div>

                <div>
                  <h3 style=${{ fontSize: '1.25rem', color: 'var(--gold-pale)', marginBottom: 6 }}>
                    03 / Remember: Learn Through Interactive Play
                  </h3>

                  <p style=${{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    Test your remembrance in the Trial of the Ancestors and investigate folklore claims in Myth or Misinformation, preserving discovered folios in your personal Field Journal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <${Divider} className="my-10"/>

          <!-- Section 4: The People Behind LIKHA -->
          <div class="about-editorial-grid" style=${{ alignItems: 'center' }}>
            <div>
              <div class="codex-eyebrow">
                <span class="eyebrow-pip">◇</span> The Scribe's Studio <span class="eyebrow-pip">◇</span>
              </div>

              <h2 style=${{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', margin: '10px 0 16px' }}>
                Created for the<br/>next curious mind.
              </h2>

              <div class="codex-badge badge-gold" style=${{ marginTop: 8 }}>
                The LIKHA Project Initiative
              </div>
            </div>

            <div>
              <div class="codex-panel panel-ornate" style=${{ padding: '32px 28px' }}>
                <h3 style=${{ fontSize: '1.4rem', color: 'var(--gold-pale)', marginBottom: 12 }}>
                  The LIKHA Development & Research Team
                </h3>

                <p style=${{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: 20 }}>
                  A collaborative creative effort unifying folkloric research, evocative illustration, modern interactive interface engineering, and cultural reverence.
                </p>

                <div class="codex-eyebrow" style=${{ color: 'var(--gold-bright)', fontSize: '0.75rem' }}>
                  Our Guiding Commitment
                </div>

                <p style=${{ color: 'var(--text-primary)', fontStyle: 'italic', fontSize: '0.95rem', lineHeight: 1.6, marginTop: 6 }}>
                  “Respect the stories. Recognize their indigenous roots. Keep learning from the communities and storytellers who carry them forward.”
                </p>
              </div>
            </div>
          </div>

          <!-- Bottom Call to Action -->
          <div style=${{ textAlign: 'center', margin: '72px 0 32px' }}>
            <h2 style=${{ fontSize: 'clamp(2rem, 4.5vw, 2.6rem)', margin: '0 0 14px' }}>
              Begin your archival voyage.
            </h2>

            <p style=${{ color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto 28px' }}>
              Open the Mythology Atlas to unearth all twenty-two legendary beings of the Philippine archipelago.
            </p>

            <div style=${{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <${Button} variant="primary" size="lg" href="#atlas" icon=${html`<${CompassIcon}/>`}>
                Enter the Mythology Atlas
              <//>

              <${Button} variant="ghost" size="lg" href="#my-discoveries" icon=${html`<${ScrollIcon}/>`}>
                Open Field Journal
              <//>
            </div>
          </div>

        </div>
      </section>
    </main>
  `;
}