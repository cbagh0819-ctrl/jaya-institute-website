import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  ExternalLink,
  Gamepad2,
  Globe,
  GraduationCap,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';
import {
  BATCH_TIMINGS,
  COURSES,
  GALLERY_PHOTOS,
  INSTITUTE_INFO,
  ONLINE_COURSES,
  REVIEWS,
  SERVICES,
} from './data/instituteData';
import {
  CourseGraphicBanner,
  HeroBackdropGraphics,
  InstituteCrest,
  SkillProgressionGraphic,
} from './components/Graphics';
import { UpiPaymentModal } from './components/UpiPaymentModal';
import { ReactiveCursor } from './components/ReactiveCursor';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [courseFilter, setCourseFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [paymentTarget, setPaymentTarget] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [formData, setFormData] = useState({
    studentName: '',
    phone: '',
    course: 'Stenography (Shorthand)',
    batch: BATCH_TIMINGS[0],
    level: 'Beginner (Starting Fresh)',
    notes: '',
  });
  const [submittedInquiry, setSubmittedInquiry] = useState(null);

  const filteredCourses =
    courseFilter === 'all'
      ? COURSES
      : COURSES.filter((c) => c.category === courseFilter);

  const galleryCategories = ['All', 'Exterior', 'Typewriting Hall', 'Computer Lab', 'Classroom'];
  const filteredPhotos =
    galleryFilter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === galleryFilter);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll(
      '.section-header, .trust-stat, .course-card, .online-card, .service-card, .why-card, .skill-graphic-card, .gallery-card, .review-card, .admission-card, .location-card'
    );

    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el, idx) => {
      el.classList.add('scroll-reveal');
      el.style.setProperty('--reveal-delay', `${(idx % 3) * 75}ms`);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [courseFilter, galleryFilter]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleSelectCourseForAdmission = (courseTitle) => {
    setFormData((prev) => ({ ...prev, course: courseTitle }));
    setSubmittedInquiry(null);
    document.getElementById('admission')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const refId = `JAYA-${String(Date.now()).slice(-5)}`;
    setSubmittedInquiry({ ...formData, refId });
  };

  const buildWhatsAppLink = (inquiry) => {
    const msg = `Hello Jaya Institute! I would like to apply for admission.\n\nRef: ${inquiry.refId}\nName: ${inquiry.studentName}\nPhone: ${inquiry.phone}\nCourse: ${inquiry.course}\nPreferred Batch: ${inquiry.batch}\nLevel: ${inquiry.level}${inquiry.notes ? `\nNote: ${inquiry.notes}` : ''}`;
    return `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=Jaya+Typewriting+Stenography+%26+Computer+Institute,+Sambalpur&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <div id="top">
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <ReactiveCursor />
      {/* Top Utility Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-items">
            <span className="top-bar-pill">
              <span className="pulse-dot" />
              Admissions Open for 2026 Batches
            </span>
            <span className="top-bar-item">
              <Clock size={14} />
              {INSTITUTE_INFO.hours}
            </span>
          </div>
          <div className="top-bar-items">
            <a href={INSTITUTE_INFO.phoneHref} className="top-bar-item">
              <Phone size={14} />
              <strong>{INSTITUTE_INFO.phoneDisplay}</strong>
            </a>
            <span className="top-bar-item">
              <MapPin size={14} />
              Nayapara, Sambalpur
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Navigation */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand">
            <InstituteCrest className="brand-crest" />
            <div className="brand-text">
              <strong>Jaya Typewriting, Stenography &amp; Computer Institute</strong>
              <span>Est. 1991 • Sambalpur, Odisha • 4.9★ Rated</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#courses">Courses &amp; Fees</a>
            <a href="#online-courses">Online Courses</a>
            <a href="#services">Services</a>
            <a href="#why-us">Why Us</a>
            <a href="#gallery">Campus Photos</a>
            <a href="#reviews">Reviews</a>
            <a href="#location">Location</a>
          </nav>

          <div className="nav-actions">
            <a href={INSTITUTE_INFO.phoneHref} className="btn btn-outline btn-sm">
              <Phone size={15} />
              Call Now
            </a>
            <a href="#admission" className="btn btn-primary btn-sm">
              Apply Now
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a href="#courses" onClick={() => setMobileMenuOpen(false)}>Courses &amp; Fees</a>
            <a href="#online-courses" onClick={() => setMobileMenuOpen(false)}>Online Courses</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Development Services</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)}>Why Choose Us</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Campus Photos</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>Student Reviews</a>
            <a href="#admission" onClick={() => setMobileMenuOpen(false)}>Take Admission</a>
            <a href="#location" onClick={() => setMobileMenuOpen(false)}>Location &amp; Map</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero">
        <HeroBackdropGraphics />
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={15} />
              Trusted Since 1991 • 4.9★ on Google (162+ Reviews)
            </div>
            <h1>
              Build Job-Ready <span className="highlight">Typing, Stenography</span> &amp; Computer Skills
            </h1>
            <p className="hero-subtitle">
              Since 1991, Jaya Institute in Sambalpur has focused on <strong>quality over quantity</strong> —
              giving every student personal attention to crack Government Skill Tests (SSC, OSSC,
              OSSSC, High Court) and excel in office &amp; IT careers.
            </p>

            <div className="hero-cta-row">
              <a href="#admission" className="btn btn-primary">
                <GraduationCap size={18} />
                Apply for Admission
              </a>
              <a href={INSTITUTE_INFO.phoneHref} className="btn btn-navy">
                <Phone size={17} />
                Call {INSTITUTE_INFO.phoneDisplay}
              </a>
              <a href="#courses" className="btn btn-outline">
                View Courses &amp; Fees
              </a>
            </div>

            <div className="hero-highlights">
              <div className="hero-highlight-item">
                <CheckCircle2 size={18} color="#34d399" />
                <div>
                  <strong>₹500 – ₹750/mo</strong>
                  <span>Typing &amp; Stenography</span>
                </div>
              </div>
              <div className="hero-highlight-item">
                <Clock size={18} color="#fbbf24" />
                <div>
                  <strong>7 AM – 8 PM</strong>
                  <span>Flexible Daily Batches</span>
                </div>
              </div>
              <div className="hero-highlight-item">
                <Users size={18} color="#38bdf8" />
                <div>
                  <strong>1-on-1 Attention</strong>
                  <span>Friendly Expert Faculty</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="collage-grid">
              <div className="collage-card tall">
                <img
                  src="./images/exterior-signboard.jpg"
                  alt="Jaya Typewriting Institute entrance signboard reading Since 1991 at Hindi High School Lane, Naya Para, Sambalpur"
                />
                <div className="collage-caption">
                  Main Entrance • Naya Para, Sambalpur (Since 1991)
                </div>
              </div>
              <div className="collage-card">
                <img
                  src="./images/students-practicing.jpg"
                  alt="Students practicing at computer workstations in Jaya Institute"
                />
                <div className="collage-caption">Practical Computer Lab</div>
              </div>
              <div className="collage-card">
                <img
                  src="./images/typewriting-hall.jpg"
                  alt="Manual typewriting hall with rows of typewriters"
                />
                <div className="collage-caption">Manual Typewriting Hall</div>
              </div>
            </div>

            <div className="floating-rating-badge">
              <div className="rating-score-box">4.9★</div>
              <div>
                <strong>162+ Google Reviews</strong>
                <span>4.7★ Justdial • 5.0★ Facebook</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Ratings Strip */}
      <section className="trust-strip" aria-label="Institute Credentials">
        <div className="container trust-grid">
          <div className="trust-stat">
            <div className="trust-icon">
              <Award size={22} />
            </div>
            <div>
              <strong>Since 1991</strong>
              <span>35+ Years of Excellence in Sambalpur</span>
            </div>
          </div>
          <div className="trust-stat">
            <div className="trust-icon">
              <Star size={22} />
            </div>
            <div>
              <strong>4.9 / 5.0 ★</strong>
              <span>162+ Verified Google Reviews</span>
            </div>
          </div>
          <div className="trust-stat">
            <div className="trust-icon">
              <ShieldCheck size={22} />
            </div>
            <div>
              <strong>4.7 / 5.0 ★</strong>
              <span>169 Votes on Justdial &amp; 5/5 Facebook</span>
            </div>
          </div>
          <div className="trust-stat">
            <div className="trust-icon">
              <Monitor size={22} />
            </div>
            <div>
              <strong>AC Computer Lab</strong>
              <span>+ Dedicated Manual Typewriter Hall</span>
            </div>
          </div>
        </div>
      </section>

      {/* Courses & Fees Section */}
      <section id="courses" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Job-Oriented Training</span>
            <h2>Courses &amp; Fee Structure</h2>
            <p>
              Practical, exam-focused courses designed for Government Job aspirants, college
              students, and beginners looking to build real career skills.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter courses">
            {[
              { id: 'all', label: 'All Courses' },
              { id: 'typing-steno', label: 'Typing & Stenography' },
              { id: 'computer-office', label: 'Tally, DCA & Excel' },
              { id: 'tech-media', label: 'Coding & Video Editing' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`filter-tab ${courseFilter === tab.id ? 'active' : ''}`}
                onClick={() => setCourseFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="courses-grid">
            {filteredCourses.map((course) => (
              <article key={course.id} className="course-card">
                <CourseGraphicBanner courseId={course.id} />
                <div className="course-top">
                  <span className="course-badge">{course.badge}</span>
                  <span className="course-duration">{course.duration}</span>
                </div>
                <h3>{course.title}</h3>
                <div className="course-fee">{course.fee}</div>
                <p className="course-desc">{course.description}</p>
                <div className="course-target">Ideal for: {course.target}</div>
                <ul className="course-highlights">
                  {course.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="card-cta-row">
                  <button
                    type="button"
                    className="btn btn-navy btn-sm"
                    onClick={() => handleSelectCourseForAdmission(course.title)}
                  >
                    Apply
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      setPaymentTarget({
                        title: course.title,
                        amount: course.feeAmount || null,
                        feeLabel: course.fee,
                      })
                    }
                  >
                    <QrCode size={15} />
                    Pay UPI
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Live Online Certificate Courses */}
      <section id="online-courses" className="online-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Learn From Anywhere</span>
            <h2>Live Online Certificate Courses</h2>
            <p>
              Upgrade your career with guided online skill programs in Design, Mobile Apps,
              Generative AI, Game Development, and Cybersecurity — all with completion certificates.
            </p>
          </div>

          <div className="online-grid">
            {ONLINE_COURSES.map((course) => (
              <article key={course.id} className="online-card">
                <div className="online-cover">
                  <img src={course.image} alt={`${course.title} online course`} loading="lazy" />
                  <div className="online-cover-badges">
                    <span className="online-mode-pill">
                      <Globe size={13} />
                      Online Live
                    </span>
                    <span className="online-duration-pill">{course.duration}</span>
                  </div>
                </div>
                <div className="online-body">
                  <div className="online-meta-row">
                    <span className="online-badge-text">{course.badge}</span>
                    <span className="online-cert-pill">
                      <Award size={14} />
                      {course.certificate}
                    </span>
                  </div>
                  <h3>{course.title}</h3>
                  <div className="online-price-row">
                    <span className="online-price">{course.price}</span>
                    <span className="online-price-note">• {course.duration}</span>
                  </div>
                  <p className="online-desc">{course.description}</p>
                  <ul className="online-highlights">
                    {course.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="card-cta-row">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => handleSelectCourseForAdmission(`${course.title} (Online)`)}
                    >
                      Enroll Form
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        setPaymentTarget({
                          title: `${course.title} (Online)`,
                          amount: course.priceAmount,
                          feeLabel: course.price,
                        })
                      }
                    >
                      <QrCode size={15} />
                      Pay {course.price}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Development Services */}
      <section id="services" className="section-dark-rich">
        <HeroBackdropGraphics />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="section-eyebrow">Custom Project &amp; Tech Services</span>
            <h2>Website, App &amp; Game Build Services</h2>
            <p>
              Need a website, Android app, or custom game built for your business, school, or
              project? Get fast, affordable development directly from our tech team.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => {
              const Icon =
                service.id === 'website-build'
                  ? Code2
                  : service.id === 'app-build'
                    ? Smartphone
                    : Gamepad2;
              return (
                <article key={service.id} className="service-card">
                  <div className="service-icon-row">
                    <div className="service-icon-box">
                      <Icon size={22} />
                    </div>
                    <span className="course-badge">{service.badge}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <div className="service-price">{service.priceRange}</div>
                  <p className="course-desc">{service.description}</p>
                  <ul className="course-highlights">
                    {service.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="card-cta-row">
                    <button
                      type="button"
                      className="btn btn-navy btn-sm"
                      onClick={() => handleSelectCourseForAdmission(`Service: ${service.title}`)}
                    >
                      Request Quote
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        setPaymentTarget({
                          title: `${service.title} (Booking)`,
                          amount: service.startingAmount,
                          feeLabel: service.priceRange,
                        })
                      }
                    >
                      <QrCode size={15} />
                      Pay UPI
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Skill Roadmap */}
      <section id="why-us" className="section section-alt">
        <div className="container why-grid">
          <div>
            <span className="section-eyebrow">Our Philosophy</span>
            <h2>Quality Over Quantity — Every Student Matters</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              Unlike crowded coaching factories, we keep our training personal and practical. Our
              instructors guide every learner step-by-step from their very first keystroke to
              passing competitive skill tests.
            </p>

            <div className="why-features">
              <div className="why-card">
                <div className="why-icon">
                  <Users size={20} />
                </div>
                <h4>1-on-1 Personal Guidance</h4>
                <p>Patient, friendly faculty who clear doubts individually and track your speed daily.</p>
              </div>
              <div className="why-card">
                <div className="why-icon">
                  <BookOpen size={20} />
                </div>
                <h4>Govt Job Focused</h4>
                <p>Targeted drills for SSC, OSSC, OSSSC, Court Clerk, Junior Assistant &amp; Railway exams.</p>
              </div>
              <div className="why-card">
                <div className="why-icon">
                  <Monitor size={20} />
                </div>
                <h4>Modern AC Lab + Typewriters</h4>
                <p>Clean, comfortable practice halls with both manual typewriters and desktop PCs.</p>
              </div>
              <div className="why-card">
                <div className="why-icon">
                  <Calendar size={20} />
                </div>
                <h4>7 AM to 8 PM Batches</h4>
                <p>Convenient morning, afternoon, and evening slots for students and working learners.</p>
              </div>
            </div>
          </div>

          <SkillProgressionGraphic />
        </div>
      </section>

      {/* Real Campus Photo Gallery */}
      <section id="gallery" className="section-dark-rich">
        <HeroBackdropGraphics />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="section-eyebrow">Real Campus Photos</span>
            <h2>Inside Jaya Institute, Sambalpur</h2>
            <p>
              Explore real photos from our Google Maps listing — our Naya Para entrance, manual
              typewriting hall, air-conditioned computer lab, and live training sessions.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter campus photos">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-tab ${galleryFilter === cat ? 'active' : ''}`}
                onClick={() => setGalleryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredPhotos.map((photo, index) => (
              <article
                key={photo.id}
                className="gallery-card"
                onClick={() => setLightboxIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxIndex(index);
                }}
              >
                <div className="gallery-img-wrap">
                  <img src={photo.src} alt={photo.title} loading="lazy" />
                  <span className="gallery-cat-pill">{photo.category}</span>
                </div>
                <div className="gallery-body">
                  <h4>{photo.title}</h4>
                  <p>{photo.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews */}
      <section id="reviews" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">4.9★ Rated by 162+ Students</span>
            <h2>What Our Students Say</h2>
            <p>
              Consistent 5-star feedback across Google Maps, Justdial, and Facebook from beginners
              and successful job aspirants in Sambalpur.
            </p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((rev) => (
              <article key={rev.id} className="review-card">
                <div className="review-stars">
                  <div className="stars-row" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} size={16} fill="#f59e0b" />
                    ))}
                  </div>
                  <span className="review-tag">{rev.tag}</span>
                </div>
                <p className="review-quote">“{rev.quote}”</p>
                <div className="review-author">
                  {rev.author} • {rev.platform}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Form & Location Section */}
      <section id="admission" className="section-dark-rich">
        <HeroBackdropGraphics />
        <div className="container admission-grid" style={{ position: 'relative', zIndex: 1 }}>
          {/* Admission Form */}
          <div className="admission-card">
            <span className="section-eyebrow">Admissions Open</span>
            <h2>Book Your Seat / Free Demo</h2>
            <p style={{ color: 'var(--text-muted)', margin: '0.4rem 0 0' }}>
              Fill in your details below to reserve a batch slot or request fee &amp; syllabus details.
            </p>

            {submittedInquiry ? (
              <div className="submitted-box">
                <h4>Admission Inquiry Ready ({submittedInquiry.refId})</h4>
                <p style={{ margin: '0 0 0.75rem', fontSize: '0.92rem' }}>
                  Thank you, <strong>{submittedInquiry.studentName}</strong>! We have prepared your
                  admission request for <strong>{submittedInquiry.course}</strong> (
                  {submittedInquiry.batch}). Send it directly on WhatsApp or call us to confirm your
                  seat today.
                </p>
                <div className="submitted-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      const onlineMatch = ONLINE_COURSES.find(
                        (c) => `${c.title} (Online)` === submittedInquiry.course
                      );
                      const offlineMatch = COURSES.find(
                        (c) => c.title === submittedInquiry.course
                      );
                      const serviceMatch = SERVICES.find(
                        (s) => `Service: ${s.title}` === submittedInquiry.course
                      );
                      setPaymentTarget({
                        title: submittedInquiry.course,
                        amount:
                          onlineMatch?.priceAmount ||
                          offlineMatch?.feeAmount ||
                          serviceMatch?.startingAmount ||
                          null,
                        feeLabel:
                          onlineMatch?.price ||
                          offlineMatch?.fee ||
                          serviceMatch?.priceRange ||
                          null,
                      });
                    }}
                  >
                    <QrCode size={17} />
                    Pay Fee via UPI
                  </button>
                  <a
                    href={buildWhatsAppLink(submittedInquiry)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle size={18} />
                    Send on WhatsApp
                  </a>
                  <a href={INSTITUTE_INFO.phoneHref} className="btn btn-navy">
                    <Phone size={17} />
                    Call {INSTITUTE_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setSubmittedInquiry(null)}
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="studentName">Student Full Name *</label>
                  <input
                    id="studentName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Mobile / WhatsApp Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    pattern="[0-9+\s\-]{10,15}"
                    placeholder="e.g. 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="course">Select Course *</label>
                  <select
                    id="course"
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  >
                    <optgroup label="Classroom / Offline Courses (Sambalpur)">
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title} ({c.fee})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Live Online Certificate Courses">
                      {ONLINE_COURSES.map((c) => (
                        <option key={c.id} value={`${c.title} (Online)`}>
                          {c.title} — {c.duration} ({c.price} + Certificate)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Development Services">
                      {SERVICES.map((s) => (
                        <option key={s.id} value={`Service: ${s.title}`}>
                          {s.title} ({s.priceRange})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="batch">Preferred Batch Timing</label>
                  <select
                    id="batch"
                    value={formData.batch}
                    onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                  >
                    {BATCH_TIMINGS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="level">Current Skill Level</label>
                  <select
                    id="level"
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  >
                    <option>Beginner (Starting Fresh)</option>
                    <option>Government Exam Aspirant (SSC / OSSC / Court)</option>
                    <option>Intermediate (Looking to Increase Speed)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Questions or Target Exam (Optional)</label>
                  <textarea
                    id="notes"
                    rows={2}
                    placeholder="e.g. Preparing for OSSC Junior Assistant skill test..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Confirm Admission Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Location & Map */}
          <div id="location" className="location-card">
            <span className="section-eyebrow">Visit Our Campus</span>
            <h2>Find Us in Sambalpur</h2>

            <iframe
              title="Jaya Typewriting Stenography & Computer Institute Google Map"
              className="map-frame"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="contact-list">
              <div className="contact-row">
                <MapPin size={19} />
                <div>
                  <strong>Address:</strong> {INSTITUTE_INFO.address}
                </div>
              </div>
              <div className="contact-row">
                <Phone size={19} />
                <div>
                  <strong>Phone / Admission Desk:</strong>{' '}
                  <a href={INSTITUTE_INFO.phoneHref} style={{ color: 'var(--navy)', fontWeight: 700 }}>
                    {INSTITUTE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="contact-row">
                <Clock size={19} />
                <div>
                  <strong>Timings:</strong> {INSTITUTE_INFO.hours}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
              <a
                href={INSTITUTE_INFO.mapsPlaceUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-navy"
              >
                <ExternalLink size={16} />
                Open in Google Maps
              </a>
              <a
                href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={17} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ marginBottom: '0.85rem' }}>
                <InstituteCrest className="brand-crest" />
                <div className="brand-text">
                  <strong style={{ color: '#ffffff' }}>{INSTITUTE_INFO.name}</strong>
                  <span style={{ color: '#94a3b8' }}>Serving Sambalpur Since 1991</span>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', maxWidth: '42ch', margin: 0 }}>
                Dedicated to quality training in Stenography, Manual &amp; Computer Typing, Tally
                Prime, DCA, and Programming for government and corporate careers.
              </p>
            </div>

            <div>
              <h4>Popular Courses</h4>
              <ul className="footer-links">
                <li><a href="#courses">Stenography (₹500 – ₹750)</a></li>
                <li><a href="#courses">Manual &amp; Computer Typing</a></li>
                <li><a href="#courses">Tally Prime with GST</a></li>
                <li><a href="#courses">DCA &amp; Advanced MS Excel</a></li>
                <li><a href="#courses">C, C++, Java &amp; Video Editing</a></li>
              </ul>
            </div>

            <div>
              <h4>Quick Contact</h4>
              <ul className="footer-links">
                <li><a href={INSTITUTE_INFO.phoneHref}>Call: {INSTITUTE_INFO.phoneDisplay}</a></li>
                <li><a href="#admission">Online Admission Inquiry</a></li>
                <li><a href="#gallery">Campus Photo Gallery</a></li>
                <li>
                  <a href={INSTITUTE_INFO.mapsPlaceUrl} target="_blank" rel="noreferrer">
                    Google Maps Directions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {INSTITUTE_INFO.name}. All rights reserved.</span>
            <span>Naya Para Hindi High School Lane, Near Ashoka Hotel, Sambalpur, Odisha 768001</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="mobile-sticky-bar">
        <a href={INSTITUTE_INFO.phoneHref} className="btn btn-navy btn-sm">
          <Phone size={16} />
          Call Now
        </a>
        <a href="#admission" className="btn btn-primary btn-sm">
          <GraduationCap size={16} />
          Apply Admission
        </a>
      </div>

      {/* UPI Payment Modal */}
      <UpiPaymentModal
        paymentTarget={paymentTarget}
        onClose={() => setPaymentTarget(null)}
      />

      {/* Lightbox Modal for Real Photos */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Campus Photo Viewer"
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} />
            </button>
            <img
              className="lightbox-img"
              src={filteredPhotos[lightboxIndex].src}
              alt={filteredPhotos[lightboxIndex].title}
            />
            <div className="lightbox-footer">
              <div>
                <h4 style={{ marginBottom: '0.2rem' }}>{filteredPhotos[lightboxIndex].title}</h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  {filteredPhotos[lightboxIndex].caption}
                </p>
              </div>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                    )
                  }
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
