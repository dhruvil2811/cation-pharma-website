import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Beaker,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  Globe2,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  addresses,
  companyLinks,
  productCategories,
  productLists,
} from "./data.js";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Brand({ inverse = false }) {
  return (
    <Link to="/" className={`brand ${inverse ? "brand-inverse" : ""}`}>
      <span className="brand-symbol">C</span>
      <span className="brand-copy">
        <strong>CATION</strong>
        <small>PHARMA</small>
      </span>
    </Link>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("");
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
    setOpenDropdown("");
  }, [location.pathname]);

  const closeMenu = () => {
    setOpen(false);
    setOpenDropdown("");
  };
  const updateDesktopDropdown = (dropdown) => {
    if (window.matchMedia("(min-width: 981px)").matches) {
      setOpenDropdown(dropdown);
    }
  };
  const toggleDropdown = (dropdown) => {
    if (window.matchMedia("(min-width: 981px)").matches) {
      setOpenDropdown(dropdown);
      return;
    }
    setOpenDropdown((value) => value === dropdown ? "" : dropdown);
  };
  const closeDropdownOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      updateDesktopDropdown("");
    }
  };

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline-inner">
          <span>Pharmaceutical APIs &amp; intermediates</span>
          <a href="mailto:info@cationpharma.com"><Mail size={13} /> info@cationpharma.com</a>
        </div>
      </div>
      <div className="container nav-wrap">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`primary-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <NavLink to="/" onClick={closeMenu} end>Home</NavLink>
          <div
            className={`nav-dropdown ${location.pathname.startsWith("/products") ? "is-current" : ""}`}
            onMouseEnter={() => updateDesktopDropdown("products")}
            onMouseLeave={() => updateDesktopDropdown("")}
            onFocusCapture={() => updateDesktopDropdown("products")}
            onBlurCapture={closeDropdownOnBlur}
          >
            <button type="button" onClick={() => toggleDropdown("products")} aria-expanded={openDropdown === "products"}>
              Products <ChevronDown size={14} />
            </button>
            <div className={`dropdown-panel ${openDropdown === "products" ? "dropdown-open" : ""}`}>
              <Link to="/products" onClick={closeMenu}>Product portfolio</Link>
              {productCategories.map((category) => (
                <Link key={category.slug} to={`/products/${category.slug}`} onClick={closeMenu}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <div
            className="nav-dropdown"
            onMouseEnter={() => updateDesktopDropdown("company")}
            onMouseLeave={() => updateDesktopDropdown("")}
            onFocusCapture={() => updateDesktopDropdown("company")}
            onBlurCapture={closeDropdownOnBlur}
          >
            <button type="button" onClick={() => toggleDropdown("company")} aria-expanded={openDropdown === "company"}>
              Company <ChevronDown size={14} />
            </button>
            <div className={`dropdown-panel ${openDropdown === "company" ? "dropdown-open" : ""}`}>
              {companyLinks.map((item) => <Link key={item.to} to={item.to} onClick={closeMenu}>{item.label}</Link>)}
              <Link to="/team" onClick={closeMenu}>Our team</Link>
            </div>
          </div>
          <NavLink to="/careers" onClick={closeMenu}>Careers</NavLink>
          <Link className="nav-contact" to="/contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand inverse />
          <p>Pharmaceutical APIs, intermediates and research services, with a focus on quality and customer partnership.</p>
          <a className="footer-email" href="mailto:info@cationpharma.com"><Mail size={16} /> info@cationpharma.com</a>
        </div>
        <div className="footer-col">
          <h3>Explore</h3>
          <Link to="/about">About Cation</Link>
          <Link to="/manufacturing">Manufacturing</Link>
          <Link to="/research">Research &amp; development</Link>
          <Link to="/careers">Careers</Link>
        </div>
        <div className="footer-col">
          <h3>Products</h3>
          <Link to="/products">All products</Link>
          {productCategories.map((category) => (
            <Link key={category.slug} to={`/products/${category.slug}`}>{category.shortName}</Link>
          ))}
        </div>
        <div className="footer-col footer-contact">
          <h3>Contact</h3>
          <p><MapPin size={15} /> Palsana, Surat, Gujarat, India</p>
          <a href="tel:+919898219813"><Phone size={15} /> +91 9898219813</a>
          <a href="tel:+919998710013"><Phone size={15} /> +91 9998710013</a>
          <a href="mailto:exports@cationpharma.com"><Mail size={15} /> exports@cationpharma.com</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Cation Pharma. All rights reserved.</span>
          <span>Built around quality, reliability and partnership.</span>
        </div>
      </div>
    </footer>
  );
}

function Layout({ children }) {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span />{children}</div>;
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function HomePage() {
  const capabilityItems = [
    {
      icon: Building2,
      number: "01",
      title: "Manufacturing",
      copy: "Synthesis and powder-processing areas support the production of APIs.",
      to: "/manufacturing",
    },
    {
      icon: Microscope,
      number: "02",
      title: "Research & development",
      copy: "Analytical development, chemical synthesis and pilot plant capabilities.",
      to: "/research",
    },
    {
      icon: ClipboardCheck,
      number: "03",
      title: "Quality control",
      copy: "A separate Quality Control Lab with HPLC, GC and microbiological facilities.",
      to: "/manufacturing",
    },
  ];
  const categoryIcons = {
    apis: Atom,
    corticosteroids: FlaskConical,
    oncology: ShieldCheck,
    hormones: Sparkles,
    intermediates: Beaker,
  };
  const categoryDescriptions = {
    apis: "Active pharmaceutical ingredients and bulk drugs.",
    corticosteroids: "Corticosteroids and related products.",
    oncology: "Oncology products from the published portfolio.",
    hormones: "Hormone products from the published portfolio.",
    intermediates: "Pharmaceutical intermediates.",
  };
  const selectedProducts = [
    ["Albendazole", "APIs", "/products/apis"],
    ["Clobetasol Propionate", "Corticosteroids", "/products/corticosteroids"],
    ["Betamethasone Sodium Phosphate", "Corticosteroids", "/products/corticosteroids"],
    ["Gemcitabine", "Oncology APIs", "/products/oncology"],
  ];

  return (
    <>
      <section className="home-hero">
        <div className="hero-image" role="img" aria-label="Researcher working with laboratory equipment" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <Reveal>
            <Eyebrow light>PHARMACEUTICALS · RESEARCH · MANUFACTURING</Eyebrow>
            <h1>Pharmaceutical expertise, <em>grounded in science.</em></h1>
            <p>Cation Pharma manufactures and distributes pharmaceutical APIs, intermediates, corticosteroids, hormones, oncology products and bulk drugs.</p>
            <div className="hero-actions">
              <Link className="button button-light" to="/manufacturing">Our capabilities <ArrowRight size={16} /></Link>
              <Link className="button button-ghost" to="/products/apis">Explore products <ArrowUpRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-index"><span>01</span><i /> APIs · Intermediates · Research</div>
        <div className="hero-scroll"><ArrowDownRight size={15} /> SCROLL TO EXPLORE</div>
      </section>

      <section className="intro-section section-pad">
        <div className="container home-intro-grid">
          <Reveal className="home-intro-visual">
            <img src="/images/research-lab.jpg" alt="Scientists working in a laboratory" />
            <div className="home-intro-caption"><span>COMPANY PROFILE</span><strong>Science-led.<br />Partnership-focused.</strong></div>
          </Reveal>
          <Reveal className="home-intro-copy">
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2>Focused expertise.<br /><span>Thoughtful partnership.</span></h2>
            <p>Cation Pharma is engaged in the manufacturing and distribution of corticosteroids, hormones, oncology and bulk drugs, with a strong emphasis on active pharmaceutical ingredients and pharmaceutical intermediates.</p>
            <p>Its work spans manufacturing units in Gujarat and Maharashtra and research and development in Palsana, Gujarat.</p>
            <div className="intro-highlights">
              <div><strong>01</strong><span>APIs &amp; intermediates</span></div>
              <div><strong>02</strong><span>Manufacturing in Gujarat &amp; Maharashtra</span></div>
              <div><strong>03</strong><span>Research facility in Palsana, Gujarat</span></div>
            </div>
            <Link className="text-link" to="/about">More about Cation <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="home-capabilities section-pad">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="CORE CAPABILITIES"
              title={<>Expertise across the<br />development journey.</>}
              copy="Manufacturing, research and quality control capabilities described in Cation Pharma’s company information."
            />
          </Reveal>
          <div className="capability-grid">
            {capabilityItems.map(({ icon: Icon, title, copy, to, number }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <Link to={to} className="capability-card">
                  <div className="capability-card-icon"><Icon size={21} strokeWidth={1.5} /></div>
                  <span className="capability-card-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <span className="capability-card-link">Discover capability <ArrowUpRight size={16} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-categories section-pad">
        <div className="container">
          <Reveal className="categories-heading">
            <SectionHeading
              eyebrow="PRODUCT CATEGORIES"
              title={<>A portfolio built around<br />pharmaceutical ingredients.</>}
              copy="Explore the product categories published by Cation Pharma."
            />
            <Link className="text-link" to="/products/apis">View the product portfolio <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="home-category-grid">
            {productCategories.map((category, index) => {
              const Icon = categoryIcons[category.slug];
              return (
                <Reveal key={category.slug} delay={index * 0.05}>
                  <Link
                    className={`home-category-card home-category-${category.slug}`}
                    to={`/products/${category.slug}`}
                    style={{ "--category-image": `url("${category.image}")` }}
                  >
                    <span className="home-category-number">0{index + 1}</span>
                    <Icon size={20} strokeWidth={1.5} />
                    <div><h3>{category.shortName}</h3><p>{categoryDescriptions[category.slug]}</p></div>
                    <ArrowUpRight className="home-category-arrow" size={17} />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="manufacturing-story section-pad">
        <div className="container manufacturing-grid">
          <Reveal className="manufacturing-visual">
            <img src="/images/research-team.jpg" alt="Scientists carrying out laboratory work" />
            <div className="manufacturing-image-label"><span>CAPABILITIES</span><strong>Synthesis &amp; processing</strong></div>
          </Reveal>
          <Reveal className="manufacturing-copy">
            <Eyebrow>MANUFACTURING EXCELLENCE</Eyebrow>
            <h2>Designed around the needs of pharmaceutical production.</h2>
            <p>Cation Pharma’s published facility information describes synthesis and powder-processing areas, dedicated warehouse spaces and a separate Quality Control Lab.</p>
            <div className="manufacturing-points">
              <div><span>01</span><p><strong>Synthesis &amp; processing</strong>Reaction capabilities include condensation and substitution.</p></div>
              <div><span>02</span><p><strong>Warehouse</strong>Dedicated storage for raw materials, packaging materials and finished products.</p></div>
              <div><span>03</span><p><strong>Quality control</strong>HPLC, GC and microbiological laboratory facilities are listed.</p></div>
            </div>
            <Link className="text-link" to="/manufacturing">Explore manufacturing <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="research-feature">
        <div className="container research-feature-grid">
          <Reveal className="research-feature-copy">
            <Eyebrow light>RESEARCH &amp; DEVELOPMENT</Eyebrow>
            <h2>Research that supports the next step in development.</h2>
            <p>The research facility in Palsana, Gujarat includes an Analytical Development Lab, Chemical Synthesis Lab and Pilot Plant.</p>
            <div className="research-lab-list">
              <span><Microscope size={16} /> Analytical development</span>
              <span><FlaskConical size={16} /> Chemical synthesis</span>
              <span><Beaker size={16} /> Pilot plant</span>
            </div>
            <Link className="button button-light" to="/research-services">Explore research services <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal className="research-feature-visual">
            <img src="/images/research-glassware.jpg" alt="Laboratory glassware used for research and analysis" />
            <div className="research-visual-caption"><span>RESEARCH &amp; DEVELOPMENT</span><strong>Laboratory capabilities</strong></div>
          </Reveal>
        </div>
      </section>

      <section className="quality-section section-pad">
        <div className="container quality-grid">
          <Reveal className="quality-copy">
            <Eyebrow>QUALITY &amp; COMPLIANCE</Eyebrow>
            <h2>Quality is the best business plan.</h2>
            <p>Cation Pharma’s existing company information references WHO-GMP guidelines, ISO and GMP standards, and Gujarat FDCA approval.</p>
            <p className="quality-note">For current certificates, applicable sites and product scope, please request documentation from Cation Pharma.</p>
            <Link className="text-link" to="/certifications">Quality information <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal className="quality-panel">
            <div className="quality-mark"><ShieldCheck size={24} /></div>
            <span className="quality-panel-label">PUBLISHED QUALITY REFERENCES</span>
            <div className="quality-reference"><strong>WHO-GMP</strong><span>Guidelines referenced for the manufacturing facility.</span></div>
            <div className="quality-reference"><strong>ISO &amp; GMP</strong><span>Standards referenced in the company’s facility information.</span></div>
            <div className="quality-reference"><strong>Gujarat FDCA</strong><span>Approval referenced in the existing manufacturing page.</span></div>
          </Reveal>
        </div>
      </section>

      <section className="global-reach">
        <div className="global-map" aria-hidden="true" />
        <div className="container global-reach-content">
          <Reveal>
            <Eyebrow light>GLOBAL PRESENCE</Eyebrow>
            <h2>Connecting with the global pharmaceutical industry.</h2>
            <p>The existing company website describes a presence in almost 70 countries and an intention to extend into new markets. Contact Cation Pharma for current country-specific availability.</p>
            <Link className="global-link" to="/contact">Connect with our team <ArrowUpRight size={16} /></Link>
          </Reveal>
          <div className="global-reach-note"><Globe2 size={18} /><span>Customer relationships<br />across markets</span></div>
        </div>
      </section>

      <section className="selected-products section-pad">
        <div className="container selected-products-grid">
          <Reveal>
            <Eyebrow>SELECTED PRODUCTS</Eyebrow>
            <h2>Names from our published portfolio.</h2>
            <p>Product listings are provided for reference. Contact us to confirm current availability, specifications and documentation.</p>
            <Link className="text-link" to="/products/apis">Explore all product categories <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="selected-product-list">
            {selectedProducts.map(([name, category, to], index) => (
              <Reveal key={name} delay={index * 0.06}>
                <Link to={to} className="selected-product-row">
                  <span className="selected-product-number">0{index + 1}</span>
                  <strong>{name}</strong>
                  <span className="selected-product-category">{category}</span>
                  <ArrowUpRight size={16} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-banner">
        <div className="container contact-banner-inner">
          <Reveal>
            <Eyebrow light>START A CONVERSATION</Eyebrow>
            <h2>Let’s explore how<br />we can work together.</h2>
            <p>Connect with Cation Pharma for product, manufacturing and research enquiries.</p>
          </Reveal>
          <Link className="button button-light" to="/contact">Contact Cation Pharma <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

function PageHero({ eyebrow, title, description, image = "/images/research-lab.jpg", compact = false }) {
  return (
    <section className={`page-hero ${compact ? "page-hero-compact" : ""}`}>
      <div className="page-hero-image" style={{ backgroundImage: `url("${image}")` }} />
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{title}</span></div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="ABOUT CATION PHARMA" title="A partner in pharmaceutical progress" description="Manufacturing, research and product expertise, brought together for the pharmaceutical industry." image="/images/company-lab.jpg" />
      <section className="section-pad about-editorial">
        <div className="container">
          <div className="about-editorial-grid">
            <Reveal><Eyebrow>OUR STORY</Eyebrow><h2>Focused expertise.<br /><span>Thoughtful partnership.</span></h2></Reveal>
            <Reveal className="about-editorial-copy">
              <p>Cation Pharma is engaged in the manufacturing and distribution of corticosteroids, hormones, oncology and bulk drugs, with a strong emphasis on Active Pharmaceutical Ingredients (APIs) and pharmaceutical intermediates.</p>
              <p>Its work spans manufacturing units in Gujarat and Maharashtra and research and development in Palsana, Gujarat.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="about-journey section-pad">
        <div className="container about-journey-grid">
          <Reveal className="about-journey-visual">
            <img src="/images/research-team.jpg" alt="Laboratory research work" />
            <div><span>COMPANY JOURNEY</span><strong>From manufacturing roots to expanded capabilities</strong></div>
          </Reveal>
          <div className="about-timeline">
            <Reveal><Eyebrow>GROWTH &amp; DEVELOPMENT</Eyebrow><h2>Progress through focused expansion.</h2></Reveal>
            <ol>
              <li><span>01</span><div><h3>Unit 1</h3><p>The company’s journey began with a facility designed for corticosteroid and hormonal APIs.</p></div></li>
              <li><span>2024</span><div><h3>Unit 2</h3><p>Cation Pharma acquired and integrated a manufacturing facility focused on APIs and intermediates.</p></div></li>
              <li><span>03</span><div><h3>Process development</h3><p>The expansion supported the development of new molecules and process development methods.</p></div></li>
            </ol>
          </div>
        </div>
      </section>
      <section className="section-pad about-principles">
        <div className="container">
          <Reveal><SectionHeading eyebrow="VISION & MISSION" title="Quality is a continual commitment." copy="The company’s published vision and mission set out its focus on quality, customer partnership and continual improvement." /></Reveal>
          <div className="principle-grid">
            <Reveal><article className="principle-card"><span>01 / VISION</span><h3>Quality is the Best Business Plan.</h3><p>To be a partner to the global pharmaceutical industry, supplying high-quality APIs at competitive prices and building trust, faith and respect.</p></article></Reveal>
            <Reveal delay={0.08}><article className="principle-card principle-card-dark"><span>02 / MISSION</span><h3>Total quality management is a journey, not a destination.</h3><p>To provide quality products and improve supply chain, product quality and service through continual innovation.</p></article></Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function ManufacturingPage() {
  return (
    <>
      <PageHero eyebrow="MANUFACTURING" title="Built for pharmaceutical production" description="A closer look at the manufacturing areas, processes and quality-control facilities described by Cation Pharma." image="/images/manufacturing.jpg" />
      <section className="section-pad manufacturing-overview">
        <div className="container">
          <div className="manufacturing-overview-grid">
            <Reveal className="manufacturing-overview-visual">
              <img src="/images/research-lab.jpg" alt="Researchers carrying out laboratory work" />
              <div><span>MANUFACTURING CAPABILITIES</span><strong>Synthesis · Processing · Quality control</strong></div>
            </Reveal>
            <Reveal className="manufacturing-overview-copy">
              <Eyebrow>FACILITY OVERVIEW</Eyebrow>
              <h2>Capabilities across production and quality control.</h2>
              <p>The manufacturing facility information published by Cation Pharma describes synthesis and powder-processing areas for the production of active pharmaceutical ingredients.</p>
              <p>The company’s published material also references WHO-GMP guidelines. Contact Cation Pharma for current capabilities and site-specific documentation.</p>
              <Link className="text-link" to="/contact">Discuss a manufacturing enquiry <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="manufacturing-process section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="PRODUCTION &amp; SUPPORT" title="A connected set of capabilities." copy="These production and support areas are described in Cation Pharma’s published facility information." /></Reveal>
          <div className="manufacturing-capability-grid">
            {[
              [Building2, "Synthesis", "Reaction capabilities include condensation, substitution and other reactions required for API manufacturing."],
              [FlaskConical, "Powder processing", "Dedicated powder-processing areas form part of the described manufacturing block."],
              [ClipboardCheck, "Quality control", "A separate Quality Control Lab lists HPLC, GC, pharmacopeial analysis and microbiological facilities."],
              [ShieldCheck, "Warehousing", "Dedicated storage areas are listed for raw materials, packaging materials and finished products."],
            ].map(([Icon, title, copy], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="manufacturing-capability"><div className="manufacturing-capability-icon"><Icon size={21} strokeWidth={1.5} /></div><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="manufacturing-sites section-pad">
        <div className="container manufacturing-sites-layout">
          <Reveal>
            <Eyebrow light>MANUFACTURING LOCATIONS</Eyebrow>
            <h2>Two units. Distinct locations.</h2>
            <p>Published address information for Cation Pharma’s manufacturing units.</p>
            <Link className="text-link" to="/contact">Contact the team <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="manufacturing-site-list">
            {addresses.map((location, index) => (
              <Reveal key={location.title} delay={index * 0.08}>
                <article><span>0{index + 1}</span><MapPin size={18} /><div><h3>{location.title}</h3><p>{location.address}</p></div></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const serviceGroups = [
  {
    icon: Microscope,
    title: "Analytical development laboratory",
    intro: "Analytical services supporting pharmaceutical development and product evaluation.",
    items: ["Product analysis as per pharmacopeias", "Impurity profiling & identification", "Analytical method development & validation", "Residual solvent analysis", "Stability studies"],
    equipment: "HPLC · TLC chamber · Gas chromatography · Karl Fischer titrator · UV · Digital pH meter",
  },
  {
    icon: FlaskConical,
    title: "Synthesis laboratory",
    intro: "Process development, method improvement and impurity characterization.",
    items: ["Process development & method improvements", "Isolation, manufacturing & characterization of impurities", "Statistical designs for process development", "Improvement in efficiency and yield", "Environmentally friendly process alternatives"],
    equipment: "All-glass flasks · Rotavapors · Water baths · Heating mantles · Vacuum and hot ovens · High-pressure autoclaves",
  },
  {
    icon: Beaker,
    title: "Pilot plant",
    intro: "Scale-up of processes developed in the Chemical Synthesis Lab.",
    items: ["Scale-up of developed processes", "Manufacturing of APIs for clinical trials and validations"],
    equipment: "Jacketed glass reactors · Rotary vacuum dryer · Multimill · Centrifuges · Sparkler filters · Tray dryers",
  },
];

function ResearchPage({ servicesOnly = false }) {
  return (
    <>
      <PageHero
        eyebrow={servicesOnly ? "RESEARCH SERVICES" : "RESEARCH & DEVELOPMENT"}
        title={servicesOnly ? "Research services" : "Research, from insight to scale-up"}
        description={servicesOnly ? "Analytical, synthesis and pilot plant services listed by Cation Pharma." : "Research and development capabilities supporting analytical work, process development and scale-up."}
        image="/images/research-glassware.jpg"
      />
      {!servicesOnly && (
        <section className="research-overview section-pad">
          <div className="container research-overview-grid">
            <Reveal className="research-overview-copy">
              <Eyebrow>RESEARCH FACILITY</Eyebrow>
              <h2>Expertise empowered by research.</h2>
              <p>Located in Palsana, Gujarat, the research laboratory includes an Analytical Development Lab, Chemical Synthesis Lab and Pilot Plant.</p>
              <p>The company’s published facility description also notes uninterrupted power supply, wastewater treatment, CCTV monitoring, fire alarms and firefighting systems.</p>
              <Link className="text-link" to="/research-services">Explore research services <ArrowRight size={16} /></Link>
            </Reveal>
            <Reveal className="research-overview-visual">
              <img src="/images/company-lab.jpg" alt="Laboratory equipment used for scientific analysis" />
              <div><span>RESEARCH &amp; DEVELOPMENT</span><strong>Analytical · Synthesis · Pilot plant</strong></div>
            </Reveal>
          </div>
        </section>
      )}
      <section className="research-capabilities section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="RESEARCH CAPABILITIES" title="Technical capabilities across the development journey." copy="Services, facilities and equipment presented in Cation Pharma’s published research information." /></Reveal>
          <div className="research-laboratory-grid">
            {serviceGroups.map(({ icon: Icon, title, intro, items, equipment }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="research-lab-card">
                  <div className="research-lab-card-head"><span>0{index + 1}</span><Icon size={22} strokeWidth={1.5} /></div>
                  <h3>{title}</h3><p className="research-lab-intro">{intro}</p>
                  <h4>Capabilities</h4>
                  <ul>{items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
                  <div className="equipment-block"><h4>Equipment &amp; facilities</h4><p>{equipment}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="research-contact">
        <div className="container research-contact-inner">
          <Reveal><Eyebrow light>RESEARCH ENQUIRIES</Eyebrow><h2>Discuss a research or development requirement.</h2></Reveal>
          <Link className="button button-light" to="/contact">Contact Cation Pharma <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

function CertificationsPage() {
  return (
    <>
      <PageHero eyebrow="QUALITY & COMPLIANCE" title="Quality, built into every step" description="Published quality references and product records, with current documentation available directly from Cation Pharma." image="/images/company-lab.jpg" />
      <section className="quality-intro section-pad">
        <div className="container quality-intro-grid">
          <Reveal>
            <Eyebrow>QUALITY INFORMATION</Eyebrow>
            <h2>Understand the references.<br /><span>Confirm current scope.</span></h2>
          </Reveal>
          <Reveal className="quality-intro-copy">
            <p>Cation Pharma’s existing company material references WHO-GMP guidelines, ISO and GMP standards, and Gujarat FDCA approval.</p>
            <p>These are presented here as published references, not as confirmation of current certificate status. Request current documents to verify the applicable site, products and scope.</p>
            <Link className="button button-dark" to="/contact">Request current documentation <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
      <section className="quality-references section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="PUBLISHED REFERENCES" title="A clear record of what is referenced." copy="The following quality and compliance references appear in Cation Pharma’s existing company information." /></Reveal>
          <div className="quality-reference-grid">
            {[
              ["01", "WHO-GMP", "WHO-GMP guidelines are referenced in the manufacturing facility information."],
              ["02", "ISO & GMP", "ISO and GMP standards are referenced in company materials."],
              ["03", "Gujarat FDCA", "Gujarat FDCA approval is referenced on the existing manufacturing page."],
            ].map(([number, title, copy]) => (
              <Reveal key={title}>
                <article className="quality-reference-card"><span>{number}</span><div className="quality-reference-icon"><ShieldCheck size={21} /></div><h3>{title}</h3><p>{copy}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="quality-records section-pad">
        <div className="container quality-records-grid">
          <Reveal>
            <Eyebrow>PRODUCT RECORDS</Eyebrow>
            <h2>Names listed on the former certifications page.</h2>
            <p>This legacy product list is shown for reference and should not be read as a current certificate or approval.</p>
          </Reveal>
          <Reveal className="quality-record-list">
            {["Erythromycin Ph. Eur.", "Erythromycin Ethyl", "Ambroxol Hydrochloride"].map((product, index) => (
              <div key={product}><span>0{index + 1}</span><strong>{product}</strong><ArrowUpRight size={16} /></div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ProductPage() {
  const { pathname } = useLocation();
  const slug = pathname.split("/").filter(Boolean).pop();
  const category = productCategories.find((item) => item.slug === slug);
  const [query, setQuery] = useState("");
  useEffect(() => setQuery(""), [slug]);
  if (!category) return <NotFoundPage />;
  const products = productLists[category.slug] ?? [];
  const filteredProducts = products.filter(([name, cas]) => `${name} ${cas}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <PageHero eyebrow={category.eyebrow} title={category.name} description={category.description} image={category.image} compact />
      <section className="section-pad product-category-section">
        <div className="container">
          <div className="product-category-heading">
            <Reveal><Eyebrow>PRODUCT DIRECTORY</Eyebrow><h2>Published product listings</h2></Reveal>
            <p>Product information is shown as listed in Cation Pharma’s reference website. Contact the team to confirm current availability, specifications and documentation.</p>
          </div>
          <div className="product-category-nav" aria-label="Product categories">
            <Link to="/products">All products</Link>
            {productCategories.map((item) => <Link className={item.slug === category.slug ? "is-active" : ""} key={item.slug} to={`/products/${item.slug}`}>{item.shortName}</Link>)}
          </div>
          <div className="product-search-bar">
            <Search size={18} />
            <input aria-label={`Search ${category.shortName}`} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search product name or CAS number" />
            <span>{filteredProducts.length} listed</span>
          </div>
          <div className="product-card-grid" aria-live="polite">
            {filteredProducts.map(([name, cas, application, grade], index) => (
              <article className="product-listing-card" key={name}>
                <div className="product-listing-top"><span>{String(index + 1).padStart(2, "0")}</span><Atom size={17} /></div>
                <h3>{name}</h3>
                <dl>
                  <div><dt>CAS</dt><dd>{cas || "—"}</dd></div>
                  {application && <div><dt>Application</dt><dd>{application}</dd></div>}
                  {grade && <div><dt>Listed grade</dt><dd>{grade}</dd></div>}
                </dl>
              </article>
            ))}
            {filteredProducts.length === 0 && <p className="product-empty-state">No listings match that search. Try another product name or CAS number.</p>}
          </div>
          <div className="product-catalog-note"><ClipboardCheck size={18} /><p>Specifications and product status may change. Contact Cation Pharma for the latest product information.</p><Link className="text-link" to="/contact">Make an enquiry <ArrowRight size={15} /></Link></div>
        </div>
      </section>
    </>
  );
}

function ProductsPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const products = productCategories.flatMap((category) =>
    (productLists[category.slug] ?? []).map(([name, cas, application, grade]) => ({
      name, cas, application, grade, category,
    }))
  );
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesCategory = !activeCategory || product.category.slug === activeCategory;
    const matchesQuery = !normalizedQuery || `${product.name} ${product.cas} ${product.application ?? ""} ${product.category.name}`.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
  const showResults = Boolean(normalizedQuery || activeCategory);

  return (
    <>
      <PageHero eyebrow="PRODUCT PORTFOLIO" title="Explore the published portfolio" description="Browse Cation Pharma’s listed APIs, corticosteroids, oncology products, hormones and intermediates." image="/images/lab-hero.jpg" />
      <section className="section-pad product-overview-section">
        <div className="container">
          <Reveal><SectionHeading eyebrow="PRODUCT CATEGORIES" title="Browse by area of expertise." copy="Select a category to view its published product listings, or search across product names and CAS numbers." /></Reveal>
          <div className="product-category-grid">
            {productCategories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.05}>
                <Link className="product-category-card" to={`/products/${category.slug}`} style={{ "--category-image": `url("${category.image}")` }}>
                  <span>0{index + 1}</span><h3>{category.shortName}</h3><p>{category.description}</p><ArrowUpRight size={17} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="product-search-section section-pad">
        <div className="container">
          <div className="product-search-header">
            <div><Eyebrow>SEARCH PRODUCT LISTINGS</Eyebrow><h2>Find a published listing.</h2></div>
            <p>Listings are for reference. Contact Cation Pharma to confirm current availability, specifications and documentation.</p>
          </div>
          <div className="product-search-bar">
            <Search size={18} />
            <input aria-label="Search product name or CAS number" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product name or CAS number" />
            <span>{showResults ? `${filteredProducts.length} results` : "Name or CAS"}</span>
          </div>
          <div className="product-filter-row" aria-label="Filter products by category">
            <button type="button" className={!activeCategory ? "is-active" : ""} onClick={() => setActiveCategory("")}>All categories</button>
            {productCategories.map((category) => <button type="button" key={category.slug} className={activeCategory === category.slug ? "is-active" : ""} onClick={() => setActiveCategory(category.slug)}>{category.shortName}</button>)}
          </div>
          {showResults ? (
            <div className="product-card-grid product-search-results" aria-live="polite">
              {filteredProducts.slice(0, 60).map((product, index) => (
                <Link className="product-listing-card" key={`${product.category.slug}-${product.name}`} to={`/products/${product.category.slug}`}>
                  <div className="product-listing-top"><span>{String(index + 1).padStart(2, "0")}</span><ArrowUpRight size={16} /></div>
                  <span className="product-result-category">{product.category.shortName}</span>
                  <h3>{product.name}</h3>
                  <dl><div><dt>CAS</dt><dd>{product.cas || "—"}</dd></div>{product.grade && <div><dt>Listed grade</dt><dd>{product.grade}</dd></div>}</dl>
                </Link>
              ))}
              {filteredProducts.length === 0 && <p className="product-empty-state">No listings match these filters. Try another search or category.</p>}
              {filteredProducts.length > 60 && <p className="product-results-note">Showing the first 60 matches. Refine your search to narrow the results.</p>}
            </div>
          ) : (
            <div className="product-search-prompt"><Search size={20} /><p>Enter a product name or CAS number, or choose a category to browse matching listings.</p></div>
          )}
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const handleEnquirySubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Website enquiry: ${formData.get("subject")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Company: ${formData.get("company") || "Not provided"}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message"),
    ].join("\n");
    window.location.href = `mailto:info@cationpharma.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero eyebrow="CONTACT CATION PHARMA" title="Let’s start a conversation" description="Connect with the team for product, research, manufacturing and general enquiries." image="/images/research-lab.jpg" />
      <section className="contact-enquiry section-pad">
        <div className="container contact-enquiry-grid">
          <Reveal className="contact-form-panel">
            <Eyebrow>MAKE AN ENQUIRY</Eyebrow>
            <h2>Tell us what you’re looking for.</h2>
            <p>Complete the details below to draft an enquiry in your email application. Your information is not stored on this website.</p>
            <form onSubmit={handleEnquirySubmit}>
              <div className="contact-form-row">
                <label>Name<input name="name" autoComplete="name" required /></label>
                <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
              </div>
              <label>Company <span className="form-optional">(optional)</span><input name="company" autoComplete="organization" /></label>
              <label>Enquiry type
                <select name="subject" defaultValue="Product enquiry">
                  <option>Product enquiry</option><option>Manufacturing enquiry</option><option>Research services</option><option>General enquiry</option>
                </select>
              </label>
              <label>Message<textarea name="message" rows="4" required /></label>
              <button className="button button-dark" type="submit">Continue to email <ArrowUpRight size={16} /></button>
            </form>
          </Reveal>
          <div className="contact-information">
            <Reveal><Eyebrow>CONTACT DETAILS</Eyebrow><h2>Reach the right team.</h2></Reveal>
            <Reveal className="contact-detail-list">
              <a href="mailto:info@cationpharma.com"><Mail size={18} /><span><small>GENERAL ENQUIRIES</small>info@cationpharma.com</span><ArrowUpRight size={16} /></a>
              <a href="mailto:exports@cationpharma.com"><Mail size={18} /><span><small>EXPORTS</small>exports@cationpharma.com</span><ArrowUpRight size={16} /></a>
              <a href="tel:+919898219813"><Phone size={18} /><span><small>PHONE</small>+91 9898219813</span><ArrowUpRight size={16} /></a>
              <a href="tel:+919998710013"><Phone size={18} /><span><small>PHONE</small>+91 9998710013</span><ArrowUpRight size={16} /></a>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="contact-locations section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="LOCATIONS" title="Find our manufacturing units." copy="Published postal addresses for location-specific or facility-related enquiries." /></Reveal>
          <div className="contact-location-grid">
            {addresses.map((location, index) => (
              <Reveal key={location.title} delay={index * 0.08}>
                <article className="contact-location-card">
                  <div className="contact-location-map"><MapPin size={26} /><span>INDIA · {String(index + 1).padStart(2, "0")}</span></div>
                  <div className="contact-location-copy">
                    <span>MANUFACTURING UNIT 0{index + 1}</span><h3>{location.title}</h3><p>{location.address}</p>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`} target="_blank" rel="noreferrer">Open address in Maps <ArrowUpRight size={15} /></a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CareersPage() {
  return (
    <>
      <PageHero eyebrow="CAREERS" title="Bring your expertise to Cation Pharma" description="Explore a career connected to pharmaceutical manufacturing, research and quality." image="/images/research-team.jpg" />
      <section className="career-intro section-pad">
        <div className="container career-intro-grid">
          <Reveal className="career-visual">
            <img src="/images/company-lab.jpg" alt="Laboratory equipment in a scientific work setting" />
            <div><span>CAREERS AT CATION PHARMA</span><strong>Expertise · Collaboration · Dedication</strong></div>
          </Reveal>
          <Reveal className="career-copy">
            <Eyebrow>CAREER ENQUIRIES</Eyebrow>
            <h2>Make your next move in a science-led industry.</h2>
            <p>Cation Pharma’s career information invites candidates to share their resume with the team. Current vacancies are not listed here; please contact HR to enquire about opportunities.</p>
            <a className="button button-dark" href="mailto:hr@cationpharma.com?subject=Career%20enquiry%20-%20Cation%20Pharma">Email your resume <ArrowUpRight size={16} /></a>
            <p className="career-note">Attach your resume and include the area of work you are interested in, if applicable.</p>
          </Reveal>
        </div>
      </section>
      <section className="career-areas section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="AREAS OF WORK" title="A company spanning complementary disciplines." copy="These areas reflect the manufacturing, research and quality-control work described in Cation Pharma’s company information." /></Reveal>
          <div className="career-area-grid">
            {[
              [Building2, "Manufacturing", "Synthesis, powder processing and pharmaceutical API production."],
              [Microscope, "Research & development", "Analytical development, chemical synthesis and pilot plant capabilities."],
              [ShieldCheck, "Quality control", "HPLC, GC and microbiological laboratory facilities are listed."],
            ].map(([Icon, title, copy], index) => (
              <Reveal key={title} delay={index * 0.07}><article><Icon size={22} /><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function TeamPage() {
  return (
    <>
      <PageHero eyebrow="OUR TEAM" title="Expertise, collaboration and dedication" description="The people behind Cation Pharma’s work." image="/images/research-team.jpg" />
      <section className="section-pad">
        <div className="container team-note">
          <Reveal><Eyebrow>OUR PEOPLE</Eyebrow><h2>Respect. Collaboration. Excellence. Leadership. Dedication.</h2><p>The legacy website includes team member names and roles that may no longer be current. For this redesign, we have not republished unverified individual details.</p><Link className="text-link" to="/contact">Connect with Cation Pharma <ArrowRight size={16} /></Link></Reveal>
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  return <section className="not-found"><Eyebrow>PAGE NOT FOUND</Eyebrow><h1>We couldn’t find that page.</h1><Link className="button button-dark" to="/">Return home <ArrowRight size={16} /></Link></section>;
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/manufacturing" element={<ManufacturingPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/research-services" element={<ResearchPage servicesOnly />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
