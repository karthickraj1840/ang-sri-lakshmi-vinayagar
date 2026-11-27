import { useEffect, useState } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()
const phone = '099525 65783'
const phoneLink = '+919952565783'
const whatsappLink = 'https://wa.me/919952565783'
const businessAddress =
  '333, Marudhamalai Road, Mullai Nagar, Vadavalli, Coimbatore, Tamil Nadu 641041, India'
const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessAddress)}`

const categories = [
  {
    id: 'grill-gates',
    name: 'Grill Gates',
    description:
      'Customised grill gates for residential and commercial properties, designed with attention to durability, security and appearance.',
    image: '/images/illustrations/grill-gates.svg',
    imageAlt: 'Illustration of a double-leaf steel entrance grill gate',
    illustrative: true,
  },
  {
    id: 'grill-doors',
    name: 'Grill Doors',
    description:
      'Durable and customised steel grill doors designed for security and practical everyday use.',
    image: '/images/illustrations/grill-doors.svg',
    imageAlt: 'Illustration of a single steel security grill door',
    illustrative: true,
  },
  {
    id: 'window-grills',
    name: 'Window Grills',
    description:
      'Custom-fabricated window grills combining protection, strength and suitable designs.',
    image: '/images/illustrations/window-grills.svg',
    imageAlt: 'Illustration of a steel window frame with protective grill bars',
    illustrative: true,
  },
  {
    id: 'steel-sheds',
    name: 'Steel Sheds',
    description:
      'Fabrication of customised steel sheds for suitable residential and commercial requirements.',
    image: '/images/illustrations/steel-sheds.svg',
    imageAlt: 'Illustration of a steel shed frame and metal roof',
    illustrative: true,
  },
  {
    id: 'custom-grill-fabrication',
    name: 'Custom Grill Fabrication',
    description:
      'Tailor-made grill designs and fabrication based on customer requirements and measurements.',
    confirmed: true,
    image: '/images/projects/image-4.jpeg',
    imageAlt: 'Actual business photograph of fabricated metal grill panels',
    illustrative: false,
  },
  {
    id: 'other-fabrication',
    name: 'Other Fabrication Works',
    description:
      'Additional customised metal fabrication works undertaken according to customer requirements.',
    image: '/images/illustrations/other-fabrication.svg',
    imageAlt: 'Illustration of fabricated steel sections and components on a workbench',
    illustrative: true,
  },
]

const works = [
  {
    category: 'custom-grill-fabrication',
    src: '/images/projects/image-3.jpeg',
    alt: 'Metal grill panels shown inside the fabrication workshop',
  },
  {
    category: 'custom-grill-fabrication',
    src: '/images/projects/image-4.jpeg',
    alt: 'Fabricated metal grill panels displayed outside a building',
  },
]

const team = [
  { name: 'Balan', since: 'Working since 1993' },
  { name: 'Lakshmanan', since: 'Working since 2011' },
  { name: 'Ganesan', since: 'Working since 2016' },
  { name: 'Murugesh', since: 'Working since 2023' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [lightboxImage, setLightboxImage] = useState(null)
  const [formStatus, setFormStatus] = useState('')

  const visibleWorks =
    activeCategory === 'all'
      ? works
      : works.filter((work) => work.category === activeCategory)

  useEffect(() => {
    if (lightboxIndex === null && lightboxImage === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
        setLightboxImage(null)
      }
      if (lightboxIndex !== null && event.key === 'ArrowRight') {
        setLightboxIndex((index) => (index + 1) % visibleWorks.length)
      }
      if (lightboxIndex !== null && event.key === 'ArrowLeft') {
        setLightboxIndex((index) => (index - 1 + visibleWorks.length) % visibleWorks.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, lightboxImage, visibleWorks.length])

  const closeMenu = () => setMenuOpen(false)

  const submitEnquiry = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name').toString().trim()
    const contactNumber = formData.get('phone').toString().trim()
    const enquiry = formData.get('message').toString().trim()
    const phoneDigits = contactNumber.replace(/\D/g, '')
    const phoneInput = event.currentTarget.elements.namedItem('phone')
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      phoneInput.setCustomValidity('Enter a phone number containing 7 to 15 digits.')
      phoneInput.reportValidity()
      return
    }

    const message = [
      'Website enquiry - ANG Sri Lakshmi Vinayagar Industries',
      `Name: ${name}`,
      `Phone: ${contactNumber}`,
      `Requirement: ${enquiry}`,
    ].join('\n')

    setFormStatus('Opening WhatsApp with your enquiry. Please send the pre-filled message to complete your enquiry.')
    window.open(`${whatsappLink}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#top" aria-label="ANG Sri Lakshmi Vinayagar Industries home" onClick={closeMenu}>
          <span className="brand-mark">ANG</span>
          <span className="brand-name">
            Sri Lakshmi Vinayagar
            <small>Industries · Coimbatore</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#history" onClick={closeMenu}>Our History</a>
          <a href="#works" onClick={closeMenu}>Our Works</a>
          <a href="#team" onClick={closeMenu}>Our Team</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp us</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-content">
            <p className="eyebrow"><span /> Established 1991 · Coimbatore</p>
            <h1>Made with care.<br /><em>Built to last.</em></h1>
            <p className="hero-copy">
              ANG Sri Lakshmi Vinayagar Industries brings decades of experience
              to custom grill fabrication and metalwork.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#works">Explore our works <span>↗</span></a>
              <a className="button button-secondary" href={`tel:${phoneLink}`}>Call {phone}</a>
            </div>
          </div>
          <div className="hero-panel">
            <img
              src="/images/workshop/image-1.jpeg"
              alt="Interior of the Sri Lakshmi Vinayagar Industries workshop"
              fetchPriority="high"
            />
            <div className="hero-badge">
              <strong>1991</strong>
              <span>Established<br />in Coimbatore</span>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Business information">
          <div><strong>1991</strong><span>Established</span></div>
          <div><strong>Coimbatore</strong><span>Tamil Nadu, India</span></div>
          <div><strong>Custom</strong><span>Grill fabrication</span></div>
          <div><strong>Since 1993</strong><span>Team experience</span></div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow dark"><span /> About the business</p>
            <h2>Local roots.<br />Generations of experience.</h2>
          </div>
          <div className="about-copy">
            <p>
              ANG Sri Lakshmi Vinayagar Industries is a Coimbatore-based
              fabrication business established in 1991. The business undertakes
              custom grill fabrication shaped around customer requirements and
              measurements.
            </p>
            <a className="text-link" href="#leadership">Meet the leadership <span>→</span></a>
          </div>
        </section>

        <section className="history section" id="history">
          <div className="history-year" aria-hidden="true">1991</div>
          <div className="history-content">
            <p className="eyebrow"><span /> Our history</p>
            <h2>Established in Coimbatore in 1991.</h2>
            <p>
              Serving customers from Vadavalli, Coimbatore, ANG Sri Lakshmi
              Vinayagar Industries continues its work with the experience of a
              long-standing local team.
            </p>
          </div>
        </section>

        <section className="leadership section" id="leadership">
          <div className="section-heading">
            <p className="eyebrow dark"><span /> Leadership</p>
            <h2>Knowledge and experience.</h2>
          </div>
          <div className="leader-grid">
            <article>
              <div className="leader-image">
                <img src="/images/leadership/father.jpeg" alt="Portrait of owner Senthil Kumar G." loading="lazy" />
              </div>
              <div className="leader-copy">
                <p className="leader-role">Owner</p>
                <h3>Senthil Kumar G.</h3>
                <p>B.Sc. Physics</p>
              </div>
            </article>
            <article>
              <div className="leader-image">
                <img src="/images/leadership/grandfather.jpeg" alt="Portrait of co-founder Dr. N. Gopalsamy" loading="lazy" />
              </div>
              <div className="leader-copy">
                <p className="leader-role">Co-founder</p>
                <h3>Dr. N. Gopalsamy</h3>
                <p>M.Sc., Ph.D. (Agronomy)</p>
              </div>
            </article>
          </div>
        </section>

        <section className="works section" id="works">
          <div className="works-heading">
            <div className="section-heading">
              <p className="eyebrow dark"><span /> Portfolio</p>
              <h2>OUR WORKS</h2>
              <p className="section-subtitle">Precision Fabrication. Quality Craftsmanship. Customised Solutions.</p>
            </div>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.id}>
                <span className="category-index">{String(categories.indexOf(category) + 1).padStart(2, '0')}</span>
                <span className={category.confirmed ? 'category-status confirmed' : 'category-status'}>
                  {category.illustrative ? 'Illustration · not a completed project' : 'Actual business photograph'}
                </span>
                <button
                  type="button"
                  className={category.illustrative ? 'category-image-button is-illustration' : 'category-image-button is-business-photo'}
                  onClick={() => setLightboxImage({ src: category.image, alt: category.imageAlt, illustrative: category.illustrative })}
                  aria-label={`Enlarge ${category.illustrative ? 'illustration' : 'photograph'} for ${category.name}`}
                >
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span>{category.illustrative ? 'Concept illustration' : 'Business photograph'} <b>↗</b></span>
                </button>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <button
                  type="button"
                  className="text-link category-action"
                  onClick={() => {
                    setActiveCategory(category.id)
                    document.getElementById('work-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }}
                >
                  View Works <span>→</span>
                </button>
              </article>
            ))}
          </div>

          <div className="gallery" id="work-gallery">
            <div className="gallery-toolbar">
              <h3>Fabrication gallery</h3>
              <label className="filter-label">
                <span>Filter works</span>
                <select
                  value={activeCategory}
                  onChange={(event) => setActiveCategory(event.target.value)}
                  aria-label="Filter work photographs by category"
                >
                  <option value="all">All categories</option>
                  {categories.map((category) => (
                    <option value={category.id} key={category.id}>{category.name}</option>
                  ))}
                </select>
              </label>
            </div>
            {visibleWorks.length > 0 ? (
              <div className="gallery-grid">
                {visibleWorks.map((work, index) => (
                  <button
                    className="gallery-item"
                    type="button"
                    key={work.src}
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Enlarge photograph: ${work.alt}`}
                  >
                    <img src={work.src} alt={work.alt} loading="lazy" />
                    <span>Enlarge photograph ↗</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="gallery-empty">
                <span className="empty-mark">—</span>
                <h4>No photographs in this category yet</h4>
                <p>Contact us to discuss this type of work and confirm requirements.</p>
                <a className="text-link" href={`${whatsappLink}?text=${encodeURIComponent(`Hello, I would like to enquire about ${categories.find((category) => category.id === activeCategory)?.name}.`)}`} target="_blank" rel="noreferrer">
                  Enquire on WhatsApp <span>→</span>
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="workshop">
          <div className="workshop-image">
            <img src="/images/workshop/image-2.jpeg" alt="Tools and work area inside the fabrication workshop" loading="lazy" />
          </div>
          <div className="workshop-copy">
            <p className="eyebrow dark"><span /> Our workshop</p>
            <h2>A place where the work takes shape.</h2>
            <p>
              Take a look inside the Vadavalli workshop. These photographs show
              the actual workspace and fabrication activity.
            </p>
            <a
              className="text-link"
              href="/images/workshop/image-1.jpeg"
              target="_blank"
              rel="noreferrer"
            >
              View workshop photo <span>↗</span>
            </a>
          </div>
        </section>

        <section className="team section" id="team">
          <div className="section-heading">
            <p className="eyebrow dark"><span /> Our team</p>
            <h2>People who know the work.</h2>
            <p className="section-subtitle">Recognising the experience of the people behind the work.</p>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <article className="team-card" key={member.name}>
                <span className="team-rule" />
                <h3>{member.name}</h3>
                <p>{member.since}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="why section">
          <div className="section-heading light-heading">
            <p className="eyebrow"><span /> Why choose us</p>
            <h2>Experience you can talk to.</h2>
          </div>
          <div className="why-grid">
            <article><span>01</span><h3>Established in 1991</h3><p>A long-standing local business based in Coimbatore.</p></article>
            <article><span>02</span><h3>Made to your requirements</h3><p>Custom grill fabrication based on customer needs and measurements.</p></article>
            <article><span>03</span><h3>People with experience</h3><p>A team with service histories spanning multiple decades.</p></article>
          </div>
        </section>

        <section className="reviews section" id="reviews">
          <div className="section-heading">
            <p className="eyebrow dark"><span /> Customer reviews</p>
            <h2>Hear from our customers.</h2>
          </div>
          <div className="review-note">
            <span className="review-mark">“</span>
            <p>We are not currently displaying customer testimonials on this website. Please contact us directly to discuss your requirements.</p>
            <a className="text-link" href={whatsappLink} target="_blank" rel="noreferrer">Talk to our team <span>→</span></a>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-details">
            <p className="eyebrow"><span /> Contact & location</p>
            <h2>Let’s discuss your requirement.</h2>
            <p className="contact-intro">Speak with ANG Sri Lakshmi Vinayagar Industries directly.</p>
            <a className="contact-line" href={`tel:${phoneLink}`}><span>Phone</span>{phone}</a>
            <a className="contact-line" href={whatsappLink} target="_blank" rel="noreferrer"><span>WhatsApp</span>+91 99525 65783</a>
            <address>{businessAddress}</address>
            <a className="button button-secondary directions-button" href={directionsLink} target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
          </div>
          <form className="contact-form" onSubmit={submitEnquiry}>
            <h3>Send an enquiry</h3>
            <p>Your enquiry will open in WhatsApp for you to review and send. It is not stored on this website.</p>
            <label htmlFor="enquiry-name">Your name</label>
            <input id="enquiry-name" name="name" type="text" autoComplete="name" required />
            <label htmlFor="enquiry-phone">Phone number</label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              onChange={(event) => event.currentTarget.setCustomValidity('')}
              required
            />
            <label htmlFor="enquiry-message">How can we help?</label>
            <textarea id="enquiry-message" name="message" rows="4" required />
            <button className="button button-primary" type="submit">Continue to WhatsApp <span>↗</span></button>
            <p className="form-status" role="status">{formStatus}</p>
          </form>
        </section>

        <section className="whatsapp-strip">
          <div>
            <p className="eyebrow"><span /> WhatsApp enquiries</p>
            <h2>A quick message is all it takes.</h2>
          </div>
          <a className="button button-primary" href={whatsappLink} target="_blank" rel="noreferrer">
            Chat on WhatsApp <span>↗</span>
          </a>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">ANG</span>
          <span className="brand-name">Sri Lakshmi Vinayagar<small>Industries · Coimbatore</small></span>
        </a>
        <p>© {currentYear} ANG Sri Lakshmi Vinayagar Industries · Established 1991</p>
        <div>
          <a href="#about">About</a>
          <a href="#works">Our Works</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>

      {(lightboxImage || (lightboxIndex !== null && visibleWorks[lightboxIndex])) && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Fabrication photograph viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxIndex(null)
              setLightboxImage(null)
            }
          }}
        >
          <button className="lightbox-close" type="button" onClick={() => { setLightboxIndex(null); setLightboxImage(null) }} aria-label="Close image viewer">×</button>
          {!lightboxImage && visibleWorks.length > 1 && (
            <button
              className="lightbox-arrow previous"
              type="button"
              aria-label="Previous photograph"
              onClick={() => setLightboxIndex((index) => (index - 1 + visibleWorks.length) % visibleWorks.length)}
            >
              ‹
            </button>
          )}
          <figure>
            <img
              src={lightboxImage?.src ?? visibleWorks[lightboxIndex].src}
              alt={lightboxImage?.alt ?? visibleWorks[lightboxIndex].alt}
            />
            <figcaption>
              {lightboxImage?.illustrative
                ? `${lightboxImage.alt} — illustrative concept, not a completed business project`
                : lightboxImage?.alt ?? visibleWorks[lightboxIndex].alt}
            </figcaption>
          </figure>
          {!lightboxImage && visibleWorks.length > 1 && (
            <button
              className="lightbox-arrow next"
              type="button"
              aria-label="Next photograph"
              onClick={() => setLightboxIndex((index) => (index + 1) % visibleWorks.length)}
            >
              ›
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default App
