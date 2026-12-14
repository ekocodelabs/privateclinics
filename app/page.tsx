"use client";

import { useState, type FormEvent } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  HeartPulse,
  MapPin,
  Menu,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Waves,
  X,
  type LucideIcon,
} from "lucide-react";

type Condition = {
  id: string;
  name: string;
  shortName: string;
  symptoms: string[];
  approach: string;
  timeline: string;
};

type AppointmentDate = { value: string; label: string; detail: string };

const appointmentDates: AppointmentDate[] = [
  { value: "Today", label: "Today", detail: "Next available" },
  { value: "Tomorrow", label: "Tomorrow", detail: "Limited slots" },
  { value: "In 2 days", label: "In 2 days", detail: "By request" },
  { value: "In 3 days", label: "In 3 days", detail: "By request" },
];

const conditions: Condition[] = [
  {
    id: "back",
    name: "Lower Back & Sciatica",
    shortName: "Back & sciatica",
    symptoms: [
      "Aching or stiffness after sitting",
      "Pain that travels into the hip or leg",
      "Difficulty bending, lifting or sleeping",
    ],
    approach:
      "We look beyond the sore spot: movement and strength screening helps us understand what is driving your symptoms. Your plan may combine hands-on care, graded exercise and practical ways to keep moving confidently.",
    timeline:
      "Many people notice a change within 2–4 visits. A more persistent issue may need 6–8 weeks of progressive care.",
  },
  {
    id: "neck",
    name: "Neck & Posture",
    shortName: "Neck & posture",
    symptoms: [
      "Tightness around the neck and shoulders",
      "Headaches linked to posture or movement",
      "Reduced turning or desk-related discomfort",
    ],
    approach:
      "A focused neck and upper-back assessment identifies the movements and habits that need attention. Treatment can include gentle mobility work, targeted strengthening and a desk setup that works for you.",
    timeline:
      "A first improvement can happen over 2–3 weeks; longer-standing stiffness often benefits from 4–6 weeks of consistent work.",
  },
  {
    id: "sports",
    name: "Sports & Knee Injuries",
    shortName: "Sports & knee",
    symptoms: [
      "Pain when running, jumping or changing direction",
      "A recent strain, sprain or ligament injury",
      "Confidence or strength not yet back after rehab",
    ],
    approach:
      "We map your current capacity against the demands of your sport, then build a measurable return-to-play plan. Sessions focus on strength, control and the specific movements you need to get back to.",
    timeline:
      "Recovery varies by injury. We set clear milestones together, with a plan commonly spanning 4–12 weeks.",
  },
  {
    id: "shoulder",
    name: "Shoulder & Joint Mobility",
    shortName: "Shoulder & joints",
    symptoms: [
      "Pain reaching overhead or behind your back",
      "Stiffness getting dressed or lifting",
      "Joint discomfort limiting everyday activities",
    ],
    approach:
      "Your clinician checks joint movement, strength and the tasks that matter to you. We combine comfortable mobility work with gradual loading so everyday movement feels easier and more reliable.",
    timeline:
      "Early progress is often seen in 3–4 visits. Complex or long-term problems may need a longer, tailored plan.",
  },
];

const services: {
  title: string;
  description: string;
  icon: LucideIcon;
  number: string;
  tags: string[];
}[] = [
  {
    title: "Hands-On Physiotherapy & Rehab",
    description:
      "Restore comfortable movement with thoughtful manual therapy, post-operative support and a plan built around your daily life.",
    icon: Stethoscope,
    number: "01",
    tags: ["Manual therapy", "Post-op recovery", "Mobility"],
  },
  {
    title: "Chiropractic & Spinal Care",
    description:
      "Gentle, considered care for spinal mobility, posture and the confidence to move with less restriction.",
    icon: Activity,
    number: "02",
    tags: ["Spinal mobility", "Posture", "Nerve care"],
  },
  {
    title: "Sports Injury & Performance",
    description:
      "From first assessment to return-to-play, rebuild strength and make your next milestone feel achievable.",
    icon: Waves,
    number: "03",
    tags: ["Running analysis", "Ligament rehab", "Return to sport"],
  },
  {
    title: "Shockwave & Dry Needling",
    description:
      "Modern, non-invasive options for persistent tendon pain, selected after a thorough assessment.",
    icon: Sparkles,
    number: "04",
    tags: ["Tendon care", "Pain relief", "Targeted therapy"],
  },
];

const timeSlots = ["09:30 AM", "11:15 AM", "02:30 PM", "04:45 PM"];

function BrandMark() {
  return (
    <a
      aria-label="Aetheris Physio and Spine home"
      href="#home"
      className="flex shrink-0 items-center gap-3"
    >
      <span className="brand-mark">
        <Activity size={21} strokeWidth={1.7} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[19px] tracking-[.14em] text-[#173c3b]">
          AETHERIS
        </span>
        <span className="mt-1.5 text-[9px] font-semibold tracking-[.22em] text-[#6e7977]">
          PHYSIO &amp; SPINE
        </span>
      </span>
    </a>
  );
}

export default function Home() {
  const [activeCondition, setActiveCondition] = useState(conditions[0]);
  const [appointmentType, setAppointmentType] = useState(
    "Initial Assessment & Treatment (60 Mins)",
  );
  const [specialist, setSpecialist] = useState("Dr. Elena Vance");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDate, setSelectedDate] = useState(appointmentDates[0].value);
  const [confirmation, setConfirmation] = useState<{
    name: string;
    email: string;
  } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  function submitAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    if (!name || !email || !selectedDate || !selectedTime) return;
    setConfirmation({ name, email });
  }

  const navLinks = [
    ["Treatments", "#treatments"],
    ["Pain & Conditions", "#conditions"],
    ["Our Specialists", "#specialists"],
    ["Patient Reviews", "#reviews"],
  ];

  return (
    <main id="home">
      <div className="demo-bar">
        <div className="mx-auto flex max-w-360 items-center justify-between gap-3 px-5 py-2.5 sm:px-8">
          <p className="text-[10px] font-medium tracking-[.04em] sm:text-xs">
            Live Concept Demo engineered by{" "}
            <span className="font-semibold">EKO-CodeLabs</span>
          </p>
          <a
            href="https://ekocodelabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="demo-link"
          >
            Want a clinic website like this? Get a Quote{" "}
            <ArrowRight size={13} />
          </a>
        </div>
      </div>

      <header className="site-nav">
        <div className="mx-auto flex max-w-360 items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-12">
          <BrandMark />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 xl:flex"
          >
            {navLinks.map(([label, href]) => (
              <a className="nav-link" href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#booking"
            className="button button-primary hidden md:inline-flex"
          >
            Book Initial Assessment <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav aria-label="Mobile navigation" className="mobile-nav xl:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              className="button button-primary"
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Initial Assessment <ArrowRight size={15} />
            </a>
          </nav>
        )}
      </header>

      <section className="hero-section">
        <div className="hero-grid mx-auto max-w-360 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-26">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <span>4.9/5 patient rating</span>
              <span className="eyebrow-dot">·</span>
              <span>HCPC &amp; GCC registered</span>
            </div>
            <p className="hero-kicker">CARE THAT MOVES WITH YOU</p>
            <h1>
              Move Without Pain.
              <br />
              <em>Evidence-Based Physiotherapy &amp; Chiropractic Care.</em>
            </h1>
            <p className="hero-subtitle">
              Evidence-based physiotherapy and chiropractic care, shaped around
              you. Get seen this week, work one-to-one with your clinician, and
              understand what it takes to feel better for the long run.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#booking" className="button button-primary">
                Book same-week consultation <ArrowRight size={16} />
              </a>
              <a href="#treatments" className="button button-outline">
                Explore treatments <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="hero-assurance">
              <ShieldCheck size={17} />
              <span>Private care, with direct insurance billing options</span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Illustration of calm, restorative movement"
          >
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-figure">
              <div className="figure-head" />
              <div className="figure-body" />
              <div className="figure-leg figure-leg-one" />
              <div className="figure-leg figure-leg-two" />
              <div className="figure-arm" />
            </div>
            <div className="art-leaf leaf-one" />
            <div className="art-leaf leaf-two" />
            <div className="art-leaf leaf-three" />
            <div className="art-note note-top">
              <span className="note-icon">
                <HeartPulse size={17} />
              </span>
              <span>
                <b>Care, considered</b>
                <small>One-to-one from day one</small>
              </span>
            </div>
            <div className="art-note note-bottom">
              <div className="avatar-stack">
                <i>EV</i>
                <i>MT</i>
                <i>+</i>
              </div>
              <span>
                <b>Meet your care team</b>
                <small>Experienced. Here for you.</small>
              </span>
            </div>
            <span className="art-caption">
              FIND YOUR WAY BACK TO MOVEMENT <MoveUpRight size={13} />
            </span>
          </div>
        </div>
        <div className="hero-bottomline mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
          <span>CARE THAT LISTENS. PLANS THAT LAST.</span>
          <span>01 — 04</span>
        </div>
      </section>

      <section className="trust-strip" aria-label="Clinic standards">
        <div className="mx-auto grid max-w-360 grid-cols-2 gap-y-7 px-5 py-8 sm:px-8 md:grid-cols-4 lg:px-12">
          <div className="trust-item">
            <span className="trust-icon">
              <CalendarDays size={18} />
            </span>
            <span>
              <b>Same-week availability</b>
              <small>Care when you need it</small>
            </span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">
              <Clock3 size={18} />
            </span>
            <span>
              <b>45–60 min sessions</b>
              <small>Focused, one-to-one time</small>
            </span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">
              <BadgeCheck size={18} />
            </span>
            <span>
              <b>Insurance accepted</b>
              <small>Bupa · AXA · Aetna · BlueCross</small>
            </span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">
              <CheckCircle2 size={18} />
            </span>
            <span>
              <b>No GP referral needed</b>
              <small>Start with a conversation</small>
            </span>
          </div>
        </div>
      </section>

      <section id="conditions" className="section-pad bg-[#FAF9F6]">
        <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
          <div className="section-heading">
            <div>
              <p className="section-kicker">A GOOD PLACE TO START</p>
              <h2>
                Where does it <em>hurt?</em>
              </h2>
            </div>
            <p className="section-intro">
              You don’t need to have it all figured out. Tell us what’s getting
              in the way, and we’ll help you find a thoughtful next step.
            </p>
          </div>
          <div className="condition-layout">
            <div
              className="condition-tabs"
              role="tablist"
              aria-label="Choose an area of pain"
            >
              {conditions.map((condition, index) => (
                <button
                  key={condition.id}
                  role="tab"
                  type="button"
                  id={`tab-${condition.id}`}
                  aria-selected={activeCondition.id === condition.id}
                  aria-controls="condition-panel"
                  className={`condition-tab ${activeCondition.id === condition.id ? "active" : ""}`}
                  onClick={() => setActiveCondition(condition)}
                >
                  <span className="tab-index">0{index + 1}</span>
                  <span>{condition.name}</span>
                  <ArrowUpRight size={16} />
                </button>
              ))}
              <div className="tab-footnote">
                <ShieldCheck size={16} />
                <span>Every plan starts with listening, not assumptions.</span>
              </div>
            </div>
            <article
              id="condition-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeCondition.id}`}
              className="condition-panel"
            >
              <div className="condition-panel-top">
                <span className="panel-tag">
                  <Activity size={14} /> PERSONALIZED CARE
                </span>
                <span className="panel-illustration">
                  <Waves size={35} strokeWidth={1.2} />
                </span>
              </div>
              <h3>{activeCondition.name}</h3>
              <div className="condition-detail-grid">
                <div>
                  <h4>Common symptoms</h4>
                  <ul className="symptom-list">
                    {activeCondition.symptoms.map((symptom) => (
                      <li key={symptom}>
                        <Check size={14} />
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Our clinical approach</h4>
                  <p>{activeCondition.approach}</p>
                </div>
              </div>
              <div className="recovery-line">
                <span className="recovery-icon">
                  <Clock3 size={17} />
                </span>
                <p>
                  <b>A typical recovery timeline</b>
                  <span>{activeCondition.timeline}</span>
                </p>
              </div>
              <a
                href="#booking"
                className="button button-primary condition-cta"
              >
                Book assessment for {activeCondition.shortName}{" "}
                <ArrowRight size={15} />
              </a>
              <p className="panel-disclaimer">
                Recovery varies by person. Your clinician will discuss a plan
                after assessing you.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="treatments" className="section-pad services-section">
        <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
          <div className="section-heading">
            <div>
              <p className="section-kicker">HOW WE CAN HELP</p>
              <h2>
                Care for the way <em>you move.</em>
              </h2>
            </div>
            <p className="section-intro">
              The right support is personal. Your clinician will explain every
              option and build a plan that makes sense for your goals.
            </p>
          </div>
          <div className="services-grid">
            {services.map(
              ({ title, description, icon: Icon, number, tags }) => (
                <article className="service-card" key={title}>
                  <div className="service-topline">
                    <span className="service-icon">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <span className="service-number">{number}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="service-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a
                    href="#booking"
                    aria-label={`Book an appointment for ${title}`}
                    className="service-link"
                  >
                    Explore this service <ArrowUpRight size={15} />
                  </a>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section id="specialists" className="team-section section-pad">
        <div className="mx-auto grid max-w-360 gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20 lg:px-12">
          <div>
            <p className="section-kicker">GOOD PEOPLE. GOOD CARE.</p>
            <h2>
              Meet you where <em>you are.</em>
            </h2>
            <p className="team-copy">
              We believe the best care starts with a real conversation. Our
              clinicians take time to understand your story, explain what they
              find, and work with you—not around you.
            </p>
            <a href="#booking" className="text-link">
              Find your clinician <ArrowRight size={15} />
            </a>
          </div>
          <div className="team-cards">
            <article className="team-card">
              <div className="portrait portrait-elena">
                <span>EV</span>
                <div className="portrait-stem" />
              </div>
              <div className="team-info">
                <span className="team-label">LEAD PHYSIOTHERAPIST</span>
                <h3>Dr. Elena Vance</h3>
                <p>MSK Physiotherapy · Sports Rehab</p>
                <span className="credential">
                  <BadgeCheck size={14} /> HCPC Registered
                </span>
              </div>
            </article>
            <article className="team-card">
              <div className="portrait portrait-marcus">
                <span>MT</span>
                <div className="portrait-stem" />
              </div>
              <div className="team-info">
                <span className="team-label">SENIOR CHIROPRACTOR</span>
                <h3>Dr. Marcus Thorne</h3>
                <p>Chiropractic Care · Spinal Health</p>
                <span className="credential">
                  <BadgeCheck size={14} /> GCC Registered
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="reviews" className="reviews-section section-pad">
        <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
          <div className="section-heading">
            <div>
              <p className="section-kicker">KIND WORDS, REAL PROGRESS</p>
              <h2>
                Small steps. <em>Big difference.</em>
              </h2>
            </div>
            <div className="review-rating">
              <span className="stars">★★★★★</span>
              <b>4.9 / 5</b>
              <small>Patient rating</small>
            </div>
          </div>
          <div className="reviews-grid">
            <article className="review-card">
              <div className="review-stars">★★★★★</div>
              <blockquote>
                “After months of back pain, Elena took the time to understand
                what was going on. I have a plan I can actually stick to, and
                I’m back to enjoying my long walks.”
              </blockquote>
              <div className="review-person">
                <span className="review-avatar">JM</span>
                <span>
                  <b>James M.</b>
                  <small>Back pain · 6 weeks of care</small>
                </span>
                <CheckCircle2 size={17} className="review-verified" />
              </div>
            </article>
            <article className="review-card">
              <div className="review-stars">★★★★★</div>
              <blockquote>
                “I felt listened to from the first appointment. Marcus explained
                every step clearly, and my neck is moving so much more
                comfortably now.”
              </blockquote>
              <div className="review-person">
                <span className="review-avatar avatar-sand">AL</span>
                <span>
                  <b>Anna L.</b>
                  <small>Neck mobility · 4 visits</small>
                </span>
                <CheckCircle2 size={17} className="review-verified" />
              </div>
            </article>
            <article className="review-card">
              <div className="review-stars">★★★★★</div>
              <blockquote>
                “The return-to-running plan was exactly what I needed—steady,
                supportive and never rushed. I’m back on the trails with
                confidence.”
              </blockquote>
              <div className="review-person">
                <span className="review-avatar avatar-rose">SR</span>
                <span>
                  <b>Sam R.</b>
                  <small>Running injury · sports rehab</small>
                </span>
                <CheckCircle2 size={17} className="review-verified" />
              </div>
            </article>
          </div>
          <p className="demo-note">
            Patient stories shown as illustrative portfolio-demo content.
          </p>
        </div>
      </section>

      <section id="booking" className="booking-section section-pad">
        <div className="booking-shell mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
          <div className="booking-heading">
            <p className="section-kicker">YOUR NEXT STEP STARTS HERE</p>
            <h2>
              Let’s get you <em>moving.</em>
            </h2>
            <p>
              Choose a time that works. Our team will be in touch to confirm
              your request and answer any questions.
            </p>
            <div className="booking-promise">
              <ShieldCheck size={16} /> No referral needed <span>·</span> No
              obligation to continue
            </div>
          </div>
          <div className="booking-card">
            {confirmation ? (
              <div className="confirmation-state">
                <span className="confirmation-icon">
                  <CheckCircle2 size={29} />
                </span>
                <p className="section-kicker">REQUEST RECEIVED</p>
                <h3>Thank you, {confirmation.name.split(" ")[0]}.</h3>
                <p>
                  Your appointment request has been noted for{" "}
                  <b>{selectedDate}</b> at <b>{selectedTime}</b> with{" "}
                  <b>{specialist}</b>.
                </p>
                <div className="confirmation-detail">
                  <CalendarDays size={17} />
                  <span>
                    We’ll follow up at {confirmation.email} to confirm the
                    details.
                  </span>
                </div>
                <button
                  type="button"
                  className="text-link mt-6"
                  onClick={() => setConfirmation(null)}
                >
                  Make another request <ArrowRight size={15} />
                </button>
                <small className="demo-note block">
                  Demo only — no appointment has been sent to a clinic.
                </small>
              </div>
            ) : (
              <form onSubmit={submitAppointment} className="booking-form">
                <div className="form-header">
                  <div>
                    <span className="form-step">01 / 03</span>
                    <h3>Choose your appointment</h3>
                  </div>
                  <span className="secure-label">
                    <ShieldCheck size={14} /> PRIVATE &amp; SECURE
                  </span>
                </div>
                <fieldset className="form-group">
                  <legend>Appointment type</legend>
                  <div className="option-grid two-col">
                    {[
                      "Initial Assessment & Treatment (60 Mins)",
                      "Follow-Up Session (40 Mins)",
                    ].map((type, index) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setAppointmentType(type)}
                        className={`choice-card ${appointmentType === type ? "selected" : ""}`}
                      >
                        <span className="choice-radio">
                          {appointmentType === type && <i />}
                        </span>
                        <span>
                          <b>
                            {index === 0
                              ? "Initial assessment"
                              : "Follow-up session"}
                          </b>
                          <small>
                            {index === 0
                              ? "60 minutes · assessment + care"
                              : "40 minutes · continue your plan"}
                          </small>
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="form-group">
                  <legend>Preferred specialist</legend>
                  <div className="option-grid two-col">
                    {[
                      ["Dr. Elena Vance", "Lead Physiotherapist", "EV"],
                      ["Dr. Marcus Thorne", "Senior Chiropractor", "MT"],
                    ].map(([name, role, initials]) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setSpecialist(name)}
                        className={`specialist-choice ${specialist === name ? "selected" : ""}`}
                      >
                        <span
                          className={`mini-avatar ${initials === "MT" ? "mini-avatar-alt" : ""}`}
                        >
                          {initials}
                        </span>
                        <span>
                          <b>{name}</b>
                          <small>{role}</small>
                        </span>
                        {specialist === name && <CheckCircle2 size={16} />}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="form-group">
                  <legend>Choose a date</legend>
                  <div className="date-grid">
                    {appointmentDates.map((date) => (
                      <button
                        key={date.value}
                        type="button"
                        aria-pressed={selectedDate === date.value}
                        onClick={() => setSelectedDate(date.value)}
                        className={`date-pill ${selectedDate === date.value ? "selected" : ""}`}
                      >
                        <b>{date.label}</b>
                        <small>{date.detail}</small>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="form-group">
                  <legend>Available times</legend>
                  <div className="time-grid">
                    {timeSlots.map((time) => (
                      <button
                        type="button"
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`time-pill ${selectedTime === time ? "selected" : ""}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="form-divider">
                  <span>YOUR DETAILS</span>
                </div>
                <div className="patient-fields">
                  <label>
                    Full name
                    <input
                      name="fullName"
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label className="phone-field">
                    Phone number
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+44 7700 900000"
                      autoComplete="tel"
                      required
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="button button-primary confirm-button"
                >
                  Confirm appointment request <ArrowRight size={16} />
                </button>
                <p className="form-footnote">
                  <ShieldCheck size={14} /> Your details stay private. This demo
                  does not submit personal information.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="mx-auto flex max-w-360 flex-col items-start justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="section-kicker">A MORE COMFORTABLE TOMORROW</p>
            <h2>Ready to make a start?</h2>
            <p>Come as you are. We’ll take it from here, together.</p>
          </div>
          <a className="button button-light" href="#booking">
            Book your first visit <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="mx-auto max-w-360 px-5 pb-8 pt-14 sm:px-8 lg:px-12">
          <div className="footer-grid">
            <div className="footer-brand">
              <BrandMark />
              <p>
                Thoughtful physiotherapy and chiropractic care for a life in
                motion.
              </p>
              <div className="footer-address">
                <MapPin size={16} />
                <span>
                  12 Willow Lane
                  <br />
                  London, W1K 3AB · United Kingdom
                </span>
              </div>
            </div>
            <div className="footer-col">
              <h3>Explore</h3>
              <a href="#treatments">Treatments</a>
              <a href="#conditions">Pain &amp; Conditions</a>
              <a href="#specialists">Our Specialists</a>
              <a href="#reviews">Patient Reviews</a>
            </div>
            <div className="footer-col">
              <h3>Visit us</h3>
              <p>Mon – Fri&nbsp;&nbsp; 8:00 am – 7:00 pm</p>
              <p>Saturday&nbsp;&nbsp; 9:00 am – 2:00 pm</p>
              <p>Sunday&nbsp;&nbsp; Closed</p>
              <a
                className="footer-contact"
                href="mailto:hello@aetherisclinic.example"
              >
                hello@aetherisclinic.example
              </a>
            </div>
            <div className="footer-col footer-book">
              <h3>Start a conversation</h3>
              <p>
                Questions before booking? We’re happy to help you find the right
                next step.
              </p>
              <a href="#booking" className="button button-outline">
                Request an appointment <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="footer-disclaimer">
            <p>
              <b>Medical disclaimer:</b> This website is for general information
              only and is not a substitute for professional medical advice,
              diagnosis or treatment. Seek urgent medical care for emergencies.
              Clinic address and details are placeholders in this concept demo.
            </p>
          </div>
          <div className="footer-bottom">
            <span>
              © 2025 Aetheris Physio &amp; Spine Clinic · Concept demo
            </span>
            <a
              href="https://ekocodelabs.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Concept Website Designed &amp; Engineered by EKO-CodeLabs{" "}
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
