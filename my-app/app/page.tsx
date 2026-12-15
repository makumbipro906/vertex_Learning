const colors = {
  primary: [
    ["Primary 500", "#F97316"],
    ["Primary 400", "#FB923C"],
    ["Primary 300", "#FDBA74"],
    ["Primary 200", "#FED7AA"],
    ["Primary 100", "#FFEEE5"],
  ],
  neutral: [
    ["Neutral 900", "#0F172A"],
    ["Neutral 700", "#334155"],
    ["Neutral 500", "#64748B"],
    ["Neutral 300", "#CBD5E1"],
    ["Neutral 200", "#E2E8F0"],
    ["Neutral 100", "#F1F5F9"],
    ["Neutral 50", "#FAFAF9"],
    ["White", "#FFFFFF"],
  ],
};

const typeScale = [
  ["Display 1", "Playfair Display", "48 / 56", "Bold", "Page titles"],
  ["Display 2", "Playfair Display", "36 / 44", "Bold", "Section titles"],
  ["Heading 1", "Inter", "28 / 36", "Semi Bold", "Card titles"],
  ["Heading 2", "Inter", "22 / 30", "Semi Bold", "Sub section"],
  ["Heading 3", "Inter", "18 / 26", "Medium", "Small titles"],
  ["Body Large", "Inter", "16 / 24", "Regular", "Body copy"],
  ["Body", "Inter", "14 / 20", "Regular", "Supporting text"],
  ["Small", "Inter", "12 / 16", "Regular", "Captions, meta"],
];

function SectionTitle({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <h2 className="section-title">
      <span>{number}</span>
      {children}
    </h2>
  );
}

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-5-5" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
    bookmark: <path d="M6 3h12v18l-6-4-6 4z" />,
    chart: <><path d="M5 20v-5M10 20v-8M15 20V9M20 20V6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21c0-4 3-7 7-7s7 3 7 7" /></>,
    chevron: <path d="m9 5 7 7-7 7" />,
    play: <><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4z" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  };
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="design-system">
      <section className="hero">
        <div className="hero-brand">
          <svg className="brand-mark" viewBox="0 0 40 44" aria-label="Vertex">
            <path d="M4 4h32l-16 34L4 4Z" fill="#F97316" />
            <path d="M13 8h14l-7 15-7-15Z" fill="#fff" />
          </svg>
          <strong>Vertex</strong>
        </div>
        <div className="hero-copy">
          <h1>Design System</h1>
          <p>A unified design language for Vertex<br />learning platform. Clean, modern and<br />focused on clarity, consistency and<br />intuitive learning experiences.</p>
          <div className="version">VERSION 1.0 <span>•</span> MAY 2025</div>
        </div>
      </section>

      <div className="showcase">
        <section className="panel colors-panel">
          <SectionTitle number="01">COLORS</SectionTitle>
          <div className="color-group">
            <h3>Primary</h3>
            <div className="swatches primary-swatches">
              {colors.primary.map(([name, hex]) => (
                <div className="swatch" key={name}>
                  <div style={{ background: hex }} />
                  <b>{name}</b><small>{hex}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="color-group neutral-group">
            <h3>Neutral</h3>
            <div className="swatches neutral-swatches">
              {colors.neutral.map(([name, hex]) => (
                <div className="swatch" key={name}>
                  <div style={{ background: hex }} />
                  <b>{name}</b><small>{hex}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="panel typography-panel">
          <SectionTitle number="02">TYPOGRAPHY</SectionTitle>
          <div className="type-sample">
            <div className="sample-display display-48">Ag</div>
            <div><h3>Playfair Display</h3><p>Elegant <span>•</span> Readable <span>•</span> Timeless</p></div>
          </div>
          <div className="type-sample second">
            <div className="sample-display display-40">Ag</div>
            <div><h3>Inter</h3><p>Clean <span>•</span> Modern <span>•</span> Highly legible</p></div>
          </div>
        </section>

        <section className="panel type-scale-panel">
          <SectionTitle number="03">TYPE SCALE</SectionTitle>
          <div className="type-table">
            <div className="table-head"><span>Style</span><span>Font</span><span>Size / Line Height</span><span>Weight</span><span>Use</span></div>
            {typeScale.map(([style, font, size, weight, use]) => (
              <div className="table-row" key={style}>
                <b className={`scale-${style.toLowerCase().replace(" ", "-")}`}>{style}</b>
                <span>{font}</span><span>{size}</span><span>{weight}</span><span>{use}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel spacing-panel">
          <SectionTitle number="04">SPACING SYSTEM</SectionTitle>
          <p className="panel-caption">Base unit: 4px</p>
          <div className="spacing-row">
            {[
              ["4", "0.25rem"], ["8", "0.5rem"], ["12", "0.75rem"], ["16", "1rem"], ["24", "1.5rem"],
              ["32", "2rem"], ["40", "2.5rem"], ["48", "3rem"], ["64", "4rem"],
            ].map(([value, rem], i) => (
              <div className="spacing-item" key={value}>
                <div className="spacing-block" style={{ height: 16 + i * 5, width: 16 + i * 5 }} />
                <b>{value}</b><small>({rem})</small>
              </div>
            ))}
          </div>
        </section>

        <section className="panel radius-panel">
          <SectionTitle number="05">RADIUS &amp; SHADOWS</SectionTitle>
          <h3>Radius</h3>
          <div className="radius-row">
            {[
              ["4px", "4px", "4px"], ["8px", "8px", "8px"], ["12px", "12px", "12px"],
              ["16px", "16px", "16px"], ["24px", "24px", "24px"], ["Full", "50%", "Full"],
            ].map(([label, radius, sub]) => (
              <div className="radius-item" key={label}>
                <div style={{ borderRadius: radius }} />
                <b>{label}</b><small>{sub === "Full" ? "(circle)" : `(${sub})`}</small>
              </div>
            ))}
          </div>
          <h3 className="shadow-heading">Shadows</h3>
          <div className="shadow-grid">
            {[
              ["Sm", "0 1px 2px 0 rgba(15,23,42,.05)"],
              ["Md", "0 4px 12px -2px rgba(15,23,42,.12), 0 2px 4px -2px rgba(15,23,42,.08)"],
              ["Lg", "0 12px 24px -4px rgba(15,23,42,.18), 0 4px 8px -4px rgba(15,23,42,.10)"],
              ["Xl", "0 20px 40px -8px rgba(15,23,42,.22), 0 8px 16px -8px rgba(15,23,42,.12)"],
            ].map(([name, shadow]) => (
              <div className="shadow-card" style={{ boxShadow: shadow }} key={name}>
                <b>{name}</b><code>{shadow}</code>
              </div>
            ))}
          </div>
        </section>

        <section className="panel icons-panel">
          <SectionTitle number="06">ICONS</SectionTitle>
          <h3>Outline Style</h3>
          <div className="icon-row">
            {["bell","search","compass","file","bookmark","chart","clock","user","chevron"].map(name => <span key={name}><Icon name={name} /></span>)}
          </div>
          <h3>Filled Style</h3>
          <div className="icon-row filled">
            {["bell","search","play","file","bookmark","chart","clock","user","chevron"].map(name => <span key={name}><Icon name={name} /></span>)}
          </div>
          <h3 className="icon-spec-heading">Icon Specs</h3>
          <ul className="spec-list">
            <li>24x24px grid</li><li>2px stroke width (outline)</li><li>Rounded line caps</li><li>Consistent optical balance</li>
          </ul>
        </section>

        <section className="panel buttons-panel">
          <SectionTitle number="07">BUTTONS</SectionTitle>
          <div className="button-grid">
            <span>Primary</span><span>Secondary</span><span>Tertiary</span><span>Text</span>
            <b>Default</b><button className="btn btn-primary">Get Started</button><button className="btn btn-secondary">Explore Courses</button><button className="btn btn-tertiary">View Lesson</button><button className="btn btn-text"><Icon name="lock" size={13} />Watch Video</button>
            <b>Hover</b><button className="btn btn-primary hover-demo">Get Started</button><button className="btn btn-secondary hover-demo">Explore Courses</button><button className="btn btn-tertiary hover-demo">View Lesson</button><button className="btn btn-text orange hover-demo">Watch Video <Icon name="play" size={13} /></button>
            <b>Disabled</b><button className="btn btn-primary" disabled>Get Started</button><button className="btn btn-secondary" disabled>Explore Courses</button><button className="btn btn-tertiary" disabled>View Lesson</button><button className="btn btn-text" disabled><Icon name="lock" size={13} />Watch Video</button>
          </div>
          <h3 className="button-spec-heading">Button Specs</h3>
          <ul className="spec-list">
            <li>Height: 44px (default)</li><li>Padding: 0 16px (md), 0 12px (sm)</li><li>Radius: 12px</li><li>Font: Inter Medium (14-16px)</li>
          </ul>
        </section>

        <section className="panel inputs-panel">
          <SectionTitle number="08">INPUTS</SectionTitle>
          <h3>Search / Text Input</h3>
          <label className="input-wrap"><Icon name="search" size={17} /><input aria-label="Search" placeholder="Search anything..." /><kbd>⌘ K</kbd></label>
          <h3>Select</h3>
          <label className="select-wrap"><span className="sr-only">Sort</span><select aria-label="Sort"><option>Most Relevant</option><option>Newest</option><option>Popular</option></select></label>
          <h3>Field Specs</h3>
          <ul className="spec-list">
            <li>Height: 44px</li><li>Radius: 12px</li><li>Border: 1px solid #E2E8F0</li><li>Focus: Border color #FB923C</li>
          </ul>
        </section>

        <section className="panel badges-panel">
          <SectionTitle number="09">BADGES / TAGS</SectionTitle>
          <div className="badge-grid">
            <div><h3>Video</h3><span className="tag tag-video">VIDEO</span></div>
            <div><h3>Lesson</h3><span className="tag tag-lesson">LESSON</span></div>
            <div><h3>Popular</h3><span className="tag tag-popular">POPULAR</span></div>
          </div>
        </section>

        <section className="panel status-panel">
          <SectionTitle number="10">STATUS / INDICATORS</SectionTitle>
          <div className="status-row">
            <span className="status in-progress"><i />In Progress</span>
            <span className="status completed"><i><Icon name="chevron" size={10} /></i>Completed</span>
            <span className="status playing"><i><Icon name="play" size={9} /></i>Now Playing</span>
            <span className="status locked"><Icon name="lock" size={14} />Locked</span>
          </div>
        </section>

        <section className="panel progress-panel">
          <SectionTitle number="11">PROGRESS BAR</SectionTitle>
          <div className="progress-row"><div className="progress-track"><div /></div><strong>35% complete</strong></div>
        </section>

        <section className="panel cards-panel">
          <SectionTitle number="12">CARDS</SectionTitle>
          <div className="cards-grid">
            <article className="course-card">
              <h3>Course Card</h3>
              <div className="card-body">
                <div className="course-top"><div className="course-icon">N</div><div><strong>Next.js for Production</strong><p>Build scalable, high-performance</p><small>web applications with Next.js</small></div></div>
                <div className="course-meta"><span>📶 Intermediate</span><span><Icon name="clock" size={12} /> 12h 24m</span><span>▤ 12 modules</span></div>
              </div>
            </article>
            <article className="lesson-card">
              <h3>Lesson Card (Video)</h3>
              <div className="card-body"><span className="tag tag-video">VIDEO</span><strong>Data Fetching in Server Components</strong><p>Learn how to fetch data in the modern way using async/await and Next.js.</p><div className="lesson-footer"><span>Lesson 5.1 <i>•</i> 12:45</span><span className="watch"><Icon name="play" size={13} /> Watch from 12:45</span></div></div>
            </article>
            <article className="lesson-card lesson-card-white">
              <h3>Lesson Card (Lesson)</h3>
              <div className="card-body"><span className="tag tag-lesson">LESSON</span><strong>Data Fetching &amp; Caching</strong><p>Explore different data fetching methods in Next.js and how to cache data for optimal performance.</p><div className="lesson-footer"><span>Module 5</span><span className="view">View lesson <Icon name="chevron" size={12} /></span></div></div>
            </article>
            <article className="resource-card">
              <h3>Resource Card</h3>
              <div className="card-body"><span className="file-icon"><Icon name="file" size={21} /></span><strong>Caching and Revalidation Guide</strong><p>Deep dive into Next.js caching strategies.</p><div className="resource-footer"><span>PDF <i>•</i> 1.2 MB</span><span><Icon name="chevron" size={13} /></span></div></div>
            </article>
          </div>
        </section>

        <section className="panel navigation-panel">
          <SectionTitle number="13">NAVIGATION</SectionTitle>
          <div className="nav-grid">
            <nav className="top-nav"><div className="nav-brand"><svg viewBox="0 0 40 44"><path d="M4 4h32l-16 34L4 4Z" fill="#F97316"/><path d="M13 8h14l-7 15-7-15Z" fill="#fff"/></svg><strong>Vertex</strong></div><div className="nav-links"><b>Courses</b><span>My Learning</span></div></nav>
            <div className="breadcrumbs"><h3>Breadcrumbs</h3><p>All Courses <i>›</i> <b>Next.js for Production</b> <i>›</i> <span>Data Fetching &amp; Caching</span></p></div>
            <div className="pagination"><h3>Pagination</h3><div><button>‹</button><button className="active">1</button><button>2</button><button>3</button><span>...</span><button>8</button><button>›</button></div></div>
          </div>
        </section>

        <section className="panel principles-panel">
          <SectionTitle number="14">PRINCIPLES</SectionTitle>
          <div className="principles-grid">
            <div><Icon name="clock" size={28} /><span><strong>Clarity First</strong><p>Every element should communicate clearly.</p></span></div>
            <div><span className="grid-icon">▦</span><span><strong>Consistency</strong><p>Components and patterns consistently across the platform.</p></span></div>
            <div><span className="target-icon">◎</span><span><strong>Focus &amp; Calm</strong><p>Remove noise and help learners focus on what matters.</p></span></div>
            <div><span className="accessible-icon">♿</span><span><strong>Accessible</strong><p>Remove noise and help learners focus on what matters.</p></span></div>
          </div>
        </section>
      </div>
    </main>
  );
}
