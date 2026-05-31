"use client";

import { useState, useEffect, useRef, FormEvent } from "react";

/* ─── DATA ─── */
const PHONE = "01111136040";
const PHONE_INTL = "+201111136040";
const WA_NUMBER = "201111136040";
const WA_MSG = "مرحباً، أرغب في الاستفسار عن هاسيندا رأس الحكمة - بالم هيلز";
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`;

const NAV_LINKS = [
  { label: "عن المشروع", href: "#overview" },
  { label: "الوحدات", href: "#units" },
  { label: "خطة السداد", href: "#payment" },
  { label: "معرض الصور", href: "#gallery" },
  { label: "المرافق", href: "#facilities" },
  { label: "الموقع", href: "#location" },
  { label: "احجز وحدتك", href: "#contact" },
];

type UnitType = "all" | "beach" | "chalet" | "twin" | "villa";
interface Unit {
  name: string;
  en: string;
  price: string;
  type: UnitType;
}

const UNITS: Unit[] = [
  { name: "بيتش هوم - غرفة نوم واحدة", en: "1 Bedroom Beach Home", price: "11.7 مليون جنيه", type: "beach" },
  { name: "بيتش هوم - غرفتي نوم", en: "2 Bedroom Beach Home", price: "15 مليون جنيه", type: "beach" },
  { name: "بيتش هوم - ثلاث غرف نوم", en: "3 Bedroom Beach Home", price: "18 مليون جنيه", type: "beach" },
  { name: "شاليه جونيور", en: "Junior Chalet", price: "23 مليون جنيه", type: "chalet" },
  { name: "شاليه سينيور", en: "Senior Chalet", price: "28 مليون جنيه", type: "chalet" },
  { name: "توين هاوس", en: "Twin House", price: "44 مليون جنيه", type: "twin" },
  { name: "فيلا - الصف الرابع", en: "Villa - Fourth Row", price: "125 مليون جنيه", type: "villa" },
  { name: "فيلا - الصف الثالث", en: "Villa - Third Row", price: "165 مليون جنيه", type: "villa" },
  { name: "فيلا - الصف الثاني", en: "Villa - Second Row", price: "195 مليون جنيه", type: "villa" },
  { name: "فيلا - الصف الأول", en: "Villa - First Row", price: "450 مليون جنيه", type: "villa" },
];

const FAQS = [
  {
    q: "أين يقع مشروع هاسيندا رأس الحكمة؟",
    a: "يقع المشروع عند الكيلو 238 على الطريق الساحلي الدولي في منطقة رأس الحكمة بالساحل الشمالي، وهي واحدة من أجمل مناطق البحر المتوسط.",
  },
  {
    q: "ما أنواع الوحدات المتاحة في المشروع؟",
    a: "يتوفر بيتش هومز (1-3 غرف نوم)، شاليهات جونيور وسينيور، توين هاوس، وفيلات بإطلالات بحرية مباشرة من الصف الأول إلى الرابع.",
  },
  {
    q: "ما هو السعر الذي تبدأ منه الوحدات؟",
    a: "تبدأ الأسعار من 11.7 مليون جنيه مصري لبيتش هوم غرفة واحدة، وحتى 450 مليون جنيه لفيلات الصف الأول على البحر مباشرة.",
  },
  {
    q: "ما هي خطة السداد المتاحة؟",
    a: "5% مقدم و5% بعد فترة مع تقسيط حتى 10 سنوات. أول 4 صفوف من الفيلات على 8 سنوات. الأجانب يدفعون مثل المصريين.",
  },
  {
    q: "ما هي مساحة المشروع وأبرز مميزاته؟",
    a: "المشروع على مساحة 1,400 فدان مع 4.8 كم بيتش فرونت و84% مساحات مائية وخضراء. تشطيبات كاملة + تكييفات + مطابخ.",
  },
  {
    q: "ما قيمة جدية الحجز (EOI)؟",
    a: "بيتش هوم: 250,000 جنيه — شاليهات: 500,000 جنيه — فيلات وتوين هاوس: 1,000,000 جنيه. جميع المبالغ مستردة بالكامل.",
  },
];

/* ─── ICONS (inline SVG) ─── */
const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12h18M3 6h18M3 18h18" />
  </svg>
);
const ChevronDown = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/* ─── PAGE ─── */
export default function Home() {
  const [filter, setFilter] = useState<UnitType>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [showPopup, setShowPopup] = useState(false);
  const [popupStatus, setPopupStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const popupFormRef = useRef<HTMLFormElement>(null);
  const popupShownRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  /* Scroll animation */
  useEffect(() => {
    const els = document.querySelectorAll(".animate-in");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* Popup trigger: scroll 60% OR 15 seconds */
  useEffect(() => {
    if (popupShownRef.current) return;

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const scrollH = doc.scrollHeight - window.innerHeight;
      if (scrollH > 0 && scrollTop / scrollH >= 0.6) {
        openPopup();
      }
    };

    const timer = setTimeout(() => openPopup(), 15000);
    window.addEventListener("scroll", onScroll, { passive: true });

    function openPopup() {
      if (popupShownRef.current) return;
      popupShownRef.current = true;
      setShowPopup(true);
      document.body.classList.add("popup-open");
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  const filtered = filter === "all" ? UNITS : UNITS.filter((u) => u.type === filter);

  function closePopup() {
    setShowPopup(false);
    document.body.classList.remove("popup-open");
  }

  async function handlePopupSubmit(e: FormEvent) {
    e.preventDefault();
    if (!popupFormRef.current) return;
    setPopupStatus("sending");
    const fd = new FormData(popupFormRef.current);
    const payload: Record<string, string> = {};
    fd.forEach((v, k) => (payload[k] = v.toString()));
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setPopupStatus("sent");
        popupFormRef.current.reset();
        setTimeout(() => closePopup(), 2500);
      } else throw new Error();
    } catch {
      setPopupStatus("error");
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;
    setFormStatus("sending");
    const fd = new FormData(formRef.current);
    const payload: Record<string, string> = {};
    fd.forEach((v, k) => (payload[k] = v.toString()));

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setFormStatus("sent");
        formRef.current.reset();
      } else throw new Error();
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="header-inner">
          <nav className="header-nav">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="btn-call-header" href={`tel:${PHONE_INTL}`}>
              <PhoneIcon />
              <span style={{ direction: "ltr" }}>0111 113 6040</span>
            </a>
            <a className="btn-register-header" href="#contact">سجل اهتمامك</a>
            <button className="mobile-menu-btn" onClick={() => setMobileNav(!mobileNav)} aria-label="القائمة">
              <MenuIcon />
            </button>
          </div>
        </div>
        {mobileNav && (
          <div style={{ background: "var(--color-navy)", padding: "16px 24px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMobileNav(false)}
                style={{ display: "block", padding: "12px 0", color: "rgba(255,255,255,0.8)", textDecoration: "none", fontSize: "15px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <img src="/images/hacienda-hero.webp" alt="Hacienda Ras El Hekma - Palm Hills Developments" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <span className="hero-badge">Palm Hills Developments</span>
          <h1 className="hero-title">هاسيندا رأس الحكمة</h1>
          <p className="hero-subtitle">تحفة معمارية في قلب الساحل الشمالي</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-val">1,400 فدان</div>
              <div className="hero-stat-lbl">مساحة المشروع</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">4.8 كم بيتش فرونت</div>
              <div className="hero-stat-lbl">شاطئ مباشر</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">تقسيط حتى 10 سنوات</div>
              <div className="hero-stat-lbl">أنظمة سداد مرنة</div>
            </div>
          </div>
          <div className="hero-ctas">
            <a className="btn-outline" href="#units">استكشف الوحدات</a>
            <a className="btn-primary" href="#contact">احجز الآن</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="overview">
        <div className="section-inner">
          <div className="animate-in" style={{ textAlign: "center" }}>
            <span className="section-badge">A Masterpiece of Coastal Living</span>
            <h2 className="section-title" style={{ textAlign: "center" }}>عن المشروع</h2>
            <p className="section-desc center">
              هاسيندا رأس الحكمة وجهة ساحلية فريدة في قلب رأس الحكمة عند الكيلو 238. مجتمع مسوّر متكامل على البحر مباشرةً
              يجمع بين البحيرات الكريستالية والمساحات الخضراء الواسعة والتشطيبات الفاخرة وأحد أجمل شواطئ الساحل الشمالي.
              صُمّمت الصفوف الأولى من الفيلات بطابق واحد للحفاظ على إطلالات البحر والخصوصية، بينما يضم الصف الثالث والرابع
              فيلات بطابقين بإطلالات بحرية كاملة.
            </p>
          </div>

          <div className="about-grid animate-in">
            <div className="about-features">
              {[
                { icon: "🏖", title: "1,400 فدان", desc: "من المجتمع الساحلي المسوّر بإطلالات بحرية مباشرة" },
                { icon: "🌊", title: "4.8 كيلومتر بيتش فرونت", desc: "على أحد أجمل شواطئ رأس الحكمة" },
                { icon: "🌿", title: "84% مياه وبحيرات وخضرة", desc: "لتجربة سكنية ساحلية فريدة" },
                { icon: "🏡", title: "صفوف فيلات بطابق واحد", desc: "للحفاظ على إطلالات البحر والخصوصية" },
              ].map((f, i) => (
                <div key={i} className="about-feature">
                  <div className="about-feature-icon">{f.icon}</div>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="about-img">
              <img src="/images/hacienda-launching.webp" alt="هاسيندا رأس الحكمة - منظر جوي للمشروع" />
            </div>
          </div>

          <div className="stats-bar animate-in">
            {[
              { val: "1,400", unit: "فدان", label: "مساحة الأرض" },
              { val: "4.8", unit: "كم", label: "بيتش فرونت مباشر" },
              { val: "84", unit: "%", label: "مياه وخضرة" },
              { val: "كيلو 238", unit: "", label: "رأس الحكمة - الساحل الشمالي" },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div className="stat-val">
                  {s.val}
                  {s.unit && <span>{s.unit}</span>}
                </div>
                <div className="stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNITS */}
      <section className="section units" id="units">
        <div className="section-inner animate-in" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ textAlign: "center" }}>الوحدات المتاحة</h2>
          <p className="section-desc center">
            بيتش هومز وشاليهات وتوين هاوس وفيلات بإطلالات بحرية مباشرة وتشطيبات فاخرة بالكامل
          </p>

          <div className="units-filters">
            {([
              ["all", "الكل"],
              ["beach", "بيتش هوم"],
              ["chalet", "شاليهات"],
              ["twin", "توين هاوس"],
              ["villa", "فيلات"],
            ] as [UnitType, string][]).map(([key, label]) => (
              <button key={key} className={`filter-btn ${filter === key ? "active" : ""}`} onClick={() => setFilter(key)}>
                {label}
              </button>
            ))}
          </div>

          <div className="units-grid">
            {filtered.map((u, i) => (
              <div key={i} className="unit-card">
                <div className="unit-card-body">
                  <h3>{u.name}</h3>
                  <span className="unit-en">{u.en}</span>
                  <span className="unit-price-label">يبدأ من</span>
                  <div className="unit-price">{u.price}</div>
                  <span className="unit-finish">تشطيب كامل + تكييفات + مطبخ</span>
                  <a href={WA_URL} target="_blank" rel="noopener" className="btn-unit" style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
                    استفسر الآن
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="units-note">
            الأسعار والإتاحة قابلة للتغيير حسب تحديثات الإطلاق - يُرجى طلب آخر قائمة وحدات قبل الحجز
          </p>

          <div style={{ marginTop: 32, textAlign: "center" }}>
            <a className="btn-primary" href={WA_URL} target="_blank" rel="noopener">تحدث مع مستشارينا</a>
          </div>
        </div>
      </section>

      {/* PAYMENT */}
      <section className="section payment" id="payment">
        <div className="section-inner animate-in" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ textAlign: "center" }}>خطة السداد</h2>
          <p className="section-desc center">
            أنظمة سداد مرنة وميسّرة تناسب احتياجاتك مع مقدّم بسيط وتقسيط طويل الأمد
          </p>

          <div className="payment-grid" style={{ textAlign: "right" }}>
            <div className="payment-card">
              <h3>نظام التقسيط</h3>
              <ul className="payment-list">
                <li>5% مقدم</li>
                <li>5% بعد فترة</li>
                <li>تقسيط حتى 10 سنوات</li>
                <li>أول 4 صفوف على 8 سنوات</li>
                <li>الأجانب يدفعون مثل المصريين</li>
              </ul>
              <div style={{ marginTop: 24 }}>
                <a className="btn-primary" href={WA_URL} target="_blank" rel="noopener" style={{ width: "100%", justifyContent: "center" }}>
                  اطلب تفاصيل السداد
                </a>
              </div>
            </div>

            <div className="payment-card">
              <h3>قيمة جدية الحجز (EOI)</h3>
              <div className="eoi-table">
                {[
                  ["البيتش هوم", "250K EGP"],
                  ["الشاليهات", "500K EGP"],
                  ["الفيلات والتوين هاوس", "1M EGP"],
                ].map(([type, val], i) => (
                  <div key={i} className="eoi-row">
                    <span className="eoi-type">{type}</span>
                    <span className="eoi-val">{val}</span>
                  </div>
                ))}
              </div>
              <p className="payment-note">
                مبالغ EOI مستردة بالكامل - تواصل معنا للحصول على آخر قائمة الوحدات والأسعار قبل سداد جدية الحجز.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section gallery" id="gallery">
        <div className="section-inner animate-in" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ textAlign: "center" }}>معرض الصور والماستر بلان</h2>
          <p className="section-desc center">
            استكشف تجربة الحياة الساحلية في هاسيندا رأس الحكمة
          </p>
          <div className="gallery-grid">
            {[
              { src: "/images/hacienda-hero.webp", cap: "هاسيندا رأس الحكمة - الإطلالة الرئيسية" },
              { src: "/images/hacienda-launching.webp", cap: "هاسيندا رأس الحكمة - منظر جوي للمشروع" },
              { src: "/images/hacienda-master-plan.webp", cap: "هاسيندا رأس الحكمة - الماستر بلان" },
              { src: "/images/hacienda-beach.webp", cap: "هاسيندا رأس الحكمة - شاطئ رأس الحكمة" },
            ].map((g, i) => (
              <div key={i} className="gallery-item">
                <img src={g.src} alt={g.cap} />
                <div className="gallery-item-caption">{g.cap}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="facilities" id="facilities">
        <div className="facilities-bg">
          <img src="/images/hacienda-beach.webp" alt="Hacienda Ras El Hekma facilities" />
        </div>
        <div className="facilities-content animate-in">
          <div style={{ textAlign: "center" }}>
            <h3 className="section-title" style={{ color: "#fff", textAlign: "center" }}>المرافق والخدمات</h3>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 17, maxWidth: 600, margin: "0 auto" }}>
              تجربة معيشية ساحلية فاخرة بمرافق عالمية
            </p>
          </div>
          <div className="facilities-grid">
            {[
              { icon: "🏋️", name: "نادي رياضي" },
              { icon: "💎", name: "بحيرات كريستالية" },
              { icon: "🏠", name: "كلوب هاوس" },
              { icon: "🔒", name: "كمبوند مسوّر" },
              { icon: "🏖", name: "بيتش فرونت مباشر" },
              { icon: "💧", name: "مسطحات مائية" },
              { icon: "🌳", name: "مساحات خضراء واسعة" },
              { icon: "✨", name: "تشطيبات فاخرة" },
            ].map((f, i) => (
              <div key={i} className="facility-card">
                <div className="facility-icon">{f.icon}</div>
                <div className="facility-name">{f.name}</div>
              </div>
            ))}
          </div>

          <div className="future-section" style={{ textAlign: "center" }}>
            <h3 className="section-title" style={{ color: "#fff", textAlign: "center", fontSize: "clamp(22px, 3vw, 34px)" }}>مستقبل رأس الحكمة</h3>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, maxWidth: 600, margin: "0 auto" }}>
              رأس الحكمة وجهة المتوسط المستقبلية بمرافق ضخمة وبنية تحتية متكاملة طويلة الأمد
            </p>
            <div className="future-grid">
              {[
                { icon: "✈️", name: "مطار دولي" },
                { icon: "⛵", name: "مارينا دولية" },
                { icon: "🏢", name: "منطقة حرة" },
                { icon: "📡", name: "مدينة ذكية" },
                { icon: "🏗", name: "حي أعمال مركزي" },
                { icon: "🌐", name: "منظومة متكاملة" },
              ].map((f, i) => (
                <div key={i} className="future-card">
                  <div className="future-card-icon">{f.icon}</div>
                  <div className="future-card-name">{f.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section location" id="location">
        <div className="section-inner animate-in" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ textAlign: "center" }}>الموقع</h2>
          <p className="section-desc center">رأس الحكمة، الساحل الشمالي - الكيلو 238</p>
          <div className="location-grid" style={{ textAlign: "right" }}>
            <div className="location-img">
              <img src="/images/hacienda-master-plan.webp" alt="Hacienda Ras El Hekma Location Map" />
            </div>
            <div className="location-facts">
              {[
                { title: "الكيلو 238", desc: "على الطريق الساحلي الدولي" },
                { title: "رأس الحكمة", desc: "أحد أجمل شواطئ الساحل الشمالي" },
                { title: "قريب من", desc: "المطار الدولي والمارينا المخططة" },
              ].map((f, i) => (
                <div key={i} className="location-fact">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq" id="faq">
        <div className="section-inner animate-in" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ textAlign: "center" }}>الأسئلة الشائعة</h2>
          <p className="section-desc center">
            إجابات على أكثر الأسئلة شيوعاً حول هاسيندا رأس الحكمة
          </p>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div key={i} className="faq-item">
                <button className={`faq-q ${openFaq === i ? "open" : ""}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="arrow"><ChevronDown /></span>
                </button>
                <div className={`faq-a ${openFaq === i ? "open" : ""}`}>
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="section-inner animate-in" style={{ textAlign: "center" }}>
          <h2 className="section-title">سجل اهتمامك</h2>
          <p className="section-desc" style={{ color: "rgba(255,255,255,0.7)", margin: "0 auto" }}>
            املأ النموذج وسيتواصل معك مستشار المبيعات للحصول على آخر الأسعار وقائمة الوحدات
          </p>

          <form className="contact-form" ref={formRef} onSubmit={handleSubmit} style={{ textAlign: "right" }}>
            <input type="hidden" name="access_key" value="f07760dd-aaaa-4cdf-99b7-90606313a5ba" />
            <input type="hidden" name="subject" value="Lead — هاسيندا رأس الحكمة بالم هيلز" />
            <input type="hidden" name="from_name" value="Hacienda Landing" />
            <input type="checkbox" name="botcheck" style={{ display: "none" }} />

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="f-name">الاسم الكامل *</label>
                <input id="f-name" name="name" type="text" placeholder="أدخل اسمك" required />
              </div>
              <div className="form-field">
                <label htmlFor="f-phone">رقم الهاتف *</label>
                <input id="f-phone" name="phone" type="tel" dir="ltr" placeholder="01012345678" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="f-email">البريد الإلكتروني</label>
                <input id="f-email" name="email" type="email" dir="ltr" placeholder="email@example.com" />
              </div>
              <div className="form-field">
                <label htmlFor="f-unit">نوع الوحدة المطلوبة</label>
                <select id="f-unit" name="unit_type">
                  <option value="غير محدد">اختر نوع الوحدة</option>
                  <option value="بيتش هوم">بيتش هوم</option>
                  <option value="شاليه">شاليه</option>
                  <option value="توين هاوس">توين هاوس</option>
                  <option value="فيلا">فيلا</option>
                </select>
              </div>
            </div>

            {formStatus === "sent" ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✓</div>
                <p style={{ color: "var(--color-gold)", fontSize: 18, fontWeight: 700 }}>تم استلام بياناتك بنجاح</p>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, marginTop: 8 }}>سيتواصل معك مستشار المبيعات قريباً</p>
              </div>
            ) : (
              <button type="submit" className="btn-submit" disabled={formStatus === "sending"}>
                {formStatus === "sending" ? "جاري الإرسال..." : "إرسال"}
              </button>
            )}
            {formStatus === "error" && (
              <p style={{ color: "#ef4444", fontSize: 14, textAlign: "center", marginTop: 12 }}>
                حدث خطأ — يمكنك التواصل مباشرة على{" "}
                <a href={WA_URL} target="_blank" rel="noopener" style={{ color: "var(--color-gold)" }}>واتساب</a>
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <img src="/images/palm-hills-logo-white.png" alt="Palm Hills Developments" className="footer-logo" />
          <p className="footer-text">
            بالم هيلز للتطوير العقاري - هاسيندا رأس الحكمة، وجهة ساحلية فاخرة عند الكيلو 238 على الساحل الشمالي
          </p>
          <div className="footer-links">
            <a className="footer-link" href={`tel:${PHONE_INTL}`}>
              <PhoneIcon />
              <span>اتصل بنا {PHONE}</span>
            </a>
            <a className="footer-link" href={WA_URL} target="_blank" rel="noopener">
              <span>واتساب {PHONE}</span>
            </a>
          </div>
          <p className="footer-credit">© 2026 بالم هيلز للتطوير العقاري</p>
        </div>
      </footer>

      {/* LEAD POPUP */}
      <div className={`popup-backdrop ${showPopup ? "open" : ""}`} onClick={closePopup} />
      <div className={`popup-dialog ${showPopup ? "open" : ""}`} role="dialog" aria-modal="true">
        <button className="popup-close" onClick={closePopup} aria-label="إغلاق">✕</button>
        <span className="popup-badge">فرصة محدودة · هاسيندا رأس الحكمة</span>
        <h2 className="popup-title">احجز مكانك في هاسيندا رأس الحكمة</h2>
        <p className="popup-desc">
          سجّل دلوقتي واحصل على ضمان تخصيص موقع مميز على ماستر بلان هاسيندا رأس الحكمة من بالم هيلز
        </p>
        <ul className="popup-perks">
          <li>أولوية اختيار الموقع — فيو بحر أو لاندسكيب</li>
          <li>5% مقدم فقط — تبدأ من 585 ألف جنيه</li>
          <li>فريق المبيعات يرد عليك في دقايق</li>
        </ul>

        {popupStatus === "sent" ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✓</div>
            <p style={{ color: "var(--color-gold)", fontSize: 18, fontWeight: 700 }}>تم استلام بياناتك</p>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, marginTop: 8 }}>هنتواصل معاك قريب</p>
          </div>
        ) : (
          <form className="popup-form" ref={popupFormRef} onSubmit={handlePopupSubmit}>
            <input type="hidden" name="access_key" value="f07760dd-aaaa-4cdf-99b7-90606313a5ba" />
            <input type="hidden" name="subject" value="Popup Lead — هاسيندا رأس الحكمة بالم هيلز" />
            <input type="hidden" name="from_name" value="Hacienda Popup" />
            <input type="checkbox" name="botcheck" style={{ display: "none" }} />
            <div className="form-field">
              <label>الاسم *</label>
              <input name="name" type="text" placeholder="الاسم الكامل" required />
            </div>
            <div className="form-field">
              <label>رقم الموبايل *</label>
              <input name="phone" type="tel" dir="ltr" placeholder="01012345678" required />
            </div>
            <div className="form-field">
              <label>نوع الوحدة</label>
              <select name="unit_type">
                <option value="غير محدد">اختر نوع الوحدة</option>
                <option value="بيتش هوم">بيتش هوم</option>
                <option value="شاليه">شاليه</option>
                <option value="توين هاوس">توين هاوس</option>
                <option value="فيلا">فيلا</option>
              </select>
            </div>
            <button type="submit" className="popup-submit" disabled={popupStatus === "sending"}>
              {popupStatus === "sending" ? "جاري الإرسال..." : "احجز موقعي الآن"}
            </button>
            {popupStatus === "error" && (
              <p style={{ color: "#ef4444", fontSize: 13, textAlign: "center", marginTop: 8 }}>
                حدث خطأ — جرب تاني أو كلمنا واتساب
              </p>
            )}
            <a className="popup-wa-link" href={WA_URL} target="_blank" rel="noopener">
              💬 تواصل واتساب
            </a>
          </form>
        )}
      </div>

      {/* MOBILE BOTTOM BAR */}
      <nav className="mobile-bar">
        <div className="mobile-bar-inner">
          <a className="bar-call" href={`tel:${PHONE_INTL}`}>
            <PhoneIcon />
            <span>0111 113 6040</span>
          </a>
          <a className="bar-register" href="#contact">سجل اهتمامك</a>
        </div>
      </nav>
    </>
  );
}
