const projects = [
  {
    id: "helmet",
    kicker: "Graduation project · defending January 2027",
    title: "Smart Helmet & Smart Vest",
    image: "/shots/helmet.png",
    tag: "Live dashboard",
    body: "A worker-safety system for hazardous sites. The helmet and vest carry ten sensors (temperature, humidity, gas, heart rate, SpO2, light, noise, distance, fall and helmet-worn), and the dashboard reads all ten from Firebase Realtime Database. It scores the worker's safety from those channels, and one button sends a WhatsApp SOS pre-filled with the reason and a map link.",
    points: [
      "One rules engine scores the dashboard, the alert banner, the 3D view and the analysis route, so a sensor in danger reads red everywhere at once.",
      "3D worker model: click a sensor on the body to see its reading.",
      "A simulator page feeds the same engine, so the system demos without hardware.",
    ],
    chips: ["ESP32", "Firebase Realtime DB", "Next.js", "TypeScript", "Vercel"],
    live: "https://smart-helmet-enterprise-dash.vercel.app",
    source: "https://github.com/zicola2019-netizen/Smart-Helmet-Enterprise-Dash",
  },
  {
    id: "station",
    kicker: "Environmental monitoring · 2026",
    title: "Human & Environmental Safety Station",
    image: "/shots/station.png",
    tag: "Dashboard",
    body: "An ESP32 node publishes temperature, humidity, gas concentration and pulse to ThingSpeak. The dashboard polls that channel every five seconds, plots the last twenty samples, shows the station on a map, and sends the current values to a language model on Groq for a plain-language verdict.",
    points: [
      "Five-second refresh, with the device's own alarm flag driving the banner and the gas and pulse tiles turning red out of band.",
      "Diagnostics written from the current sensor values, not a fixed script.",
    ],
    chips: ["ESP32", "ThingSpeak API", "Groq (gpt-oss-120b)", "Next.js", "TypeScript"],
    live: null as string | null,
    source: "https://github.com/zicola2019-netizen/Humanity-Environmental-Station",
  },
  {
    id: "wearable",
    kicker: "Interface design · 2026",
    title: "Smart Wearable Health UI",
    image: "/shots/wearable.png",
    tag: "Interactive demo",
    body: "A watch-and-phone interface for a health wearable: heart rate and SpO2 on the wrist, the same numbers plus a rolling trend on the phone, and advice that changes with the wearer's state: rest, sleep, stress or a detected fall. The fall state opens a WhatsApp SOS pre-filled with the vitals.",
    points: [
      "Four device states drive every surface at once: watch face, phone cards, charts and alert.",
      "Charts drawn from a rolling window; the emergency path opens a real SOS link.",
    ],
    chips: ["Next.js", "TypeScript", "SVG charts", "CSS"],
    live: null as string | null,
    source: "https://github.com/zicola2019-netizen/Health-Wearable",
  },
];

const stack = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript"] },
  { group: "Web", items: ["Next.js (App Router)", "React", "HTML & CSS", "Tailwind CSS"] },
  {
    group: "Hardware & data",
    items: ["ESP32", "Sensor integration", "Firebase Realtime DB", "ThingSpeak", "REST APIs"],
  },
  { group: "AI", items: ["Groq (gpt-oss-120b)", "Prompt design for structured readings"] },
  { group: "Tools", items: ["Git & GitHub", "Vercel", "npm"] },
];

const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const GitHubIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2.9-.3 1.9-.4 2.9-.4s2 .1 2.9.4C17.9 4.6 18.9 4.9 18.9 4.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
  </svg>
);

const LinkedInIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.5 4.7 5.8V21h-4v-5.7c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21h-4z" />
  </svg>
);

const MailIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="Mina Youssef, back to top">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 19V5l7 8 7-8v14" fill="none" stroke="#5ef2b0" strokeWidth="2.2" strokeLinecap="square" />
            </svg>
            <span className="wordmark">mina youssef<span className="dot">.</span></span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#stack" className="hide-sm">Stack</a>
            <a href="#about">About</a>
            <a href="#contact" className="ext">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <div className="wrap">
          <section className="hero">
            <p className="eyebrow">Computer &amp; electronics engineering · Egypt</p>
            <h1 className="name">Mina Youssef</h1>
            <p className="lede">
              I build IoT systems end to end: the firmware on the device, the pipeline that carries
              its data, and the interface that turns ten sensor readings into{" "}
              <strong>a decision someone can act on</strong>.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#work">
                See the work <ArrowIcon />
              </a>
              <a className="btn" href="https://github.com/zicola2019-netizen" target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com/in/mina-youssef-zicola"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
            <div className="facts">
              <span>
                Currently <b>smart helmet &amp; vest, defending Jan 2027</b>
              </span>
              <span>
                Working in <b>Next.js, TypeScript, Python</b>
              </span>
              <span>
                Reachable at <b>Zicola2019@gmail.com</b>
              </span>
            </div>
          </section>
        </div>

        <div className="wrap">
          <section id="work">
            <div className="section-head">
              <h2>Selected work</h2>
              <p>three systems, designed, built and shipped</p>
            </div>

            {projects.map((p) => (
              <article className="project" key={p.id}>
                <div className="shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={`${p.title} interface`} loading="lazy" />
                  <span className="tag">{p.tag}</span>
                </div>
                <div className="project-body">
                  <p className="project-kicker">
                    <em>●</em> {p.kicker}
                  </p>
                  <h3>{p.title}</h3>
                  <p className="body">{p.body}</p>
                  <ul>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <ul className="chips">
                    {p.chips.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <div className="links">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        Live <ArrowIcon />
                      </a>
                    )}
                    <a className={p.live ? "muted" : ""} href={p.source} target="_blank" rel="noreferrer">
                      Source <ArrowIcon />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>

        <div className="wrap">
          <section id="stack">
            <div className="section-head">
              <h2>What I work with</h2>
              <p>chosen per project, not by habit</p>
            </div>
            <div className="stack-grid">
              {stack.map((s) => (
                <div className="stack-cell" key={s.group}>
                  <h4>{s.group}</h4>
                  <ul>
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="wrap">
          <section id="about">
            <div className="section-head">
              <h2>About</h2>
              <p>how I got here</p>
            </div>
            <div className="about-grid">
              <div>
                <p>
                  I&apos;m a computer and electronics engineering student at the International Academy
                  for Engineering and Media Sciences in Egypt. My graduation project defends in
                  January 2027.
                </p>
                <p>
                  I came to software through hardware. The first things I built read sensors and moved
                  data somewhere useful, and the web side grew out of needing a place to actually see
                  it: a dashboard that holds up under live data, a rule that fires an alert at the
                  right threshold, a 3D view that shows which sensor is in trouble.
                </p>
                <p>
                  The work I take on is end-to-end: the device, the data path and the interface. That
                  is why <strong>I care about the seams between them</strong>, the part where a stale
                  reading or a dropped connection turns a good dashboard into a wrong one.
                </p>
              </div>
              <dl className="dl">
                <div>
                  <dt>Education</dt>
                  <dd>Computer &amp; Electronics Engineering</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>IoT, embedded systems, real-time web</dd>
                </div>
                <div>
                  <dt>Graduation project</dt>
                  <dd>Smart helmet &amp; smart vest</dd>
                </div>
                <div>
                  <dt>Defence</dt>
                  <dd>January 2027</dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>Egypt</dd>
                </div>
              </dl>
            </div>
          </section>
        </div>

        <div className="wrap">
          <section id="contact" className="contact">
            <p className="eyebrow">Contact</p>
            <h2>If you&apos;re building something with sensors, hardware or a dashboard, I&apos;d like to hear about it.</h2>
            <a className="mail" href="mailto:Zicola2019@gmail.com">
              Zicola2019@gmail.com
            </a>
            <div className="contact-row">
              <a className="btn" href="mailto:Zicola2019@gmail.com">
                <MailIcon /> Email me
              </a>
              <a className="btn" href="https://github.com/zicola2019-netizen" target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com/in/mina-youssef-zicola"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </section>

          <footer>
            <span>Mina Youssef · built with Next.js, deployed on Vercel</span>
            <span>2026</span>
          </footer>
        </div>
      </main>
    </>
  );
}
