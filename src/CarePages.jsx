import React, { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Activity, CalendarCheck2, ClipboardList,
  Clock3, FileCheck2, FlaskConical, HeartPulse, MapPin, Pill,
  Search, ShieldCheck, ShoppingBag, Sparkles, Stethoscope, Truck,
  UsersRound, Wallet, CheckCircle2, ChevronRight, Info,
} from "lucide-react";
import { DoctorCards, TestCards, MedicineCards } from "./Home";
import { Button, Empty, ErrorBox, go } from "./UI";

const matches = (item, query, fields) =>
  !query.trim() || fields.some((key) => String(item[key] ?? "").toLowerCase().includes(query.trim().toLowerCase()));

function QueryInput({ value, onChange, placeholder, label = "Search clinic services", large = false }) {
  return (
    <label className={"care-query " + (large ? "care-query-large" : "")}>
      <Search size={large ? 23 : 19} aria-hidden="true" />
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder} aria-label={label} />
      {value && <button type="button" onClick={() => onChange("")} aria-label="Clear search">Clear</button>}
    </label>
  );
}

function Kicker({ children }) {
  return <span className="care-kicker"><span className="care-kicker-line" />{children}</span>;
}

function ChapterLink({ to, children }) {
  return <button className="care-inline-link" type="button" onClick={() => go(to)}>{children}<ArrowUpRight size={17} /></button>;
}

export function AboutExperience({ settings, book, ask }) {
  return (
    <div className="care-experience about-experience">
      <section className="about-hero content">
        <div className="about-hero-copy">
          <Kicker>A DIFFERENT KIND OF EVERYDAY CARE</Kicker>
          <h1>Care feels better <em>when it all comes together.</em></h1>
          <p className="care-lead">A consultation, a diagnostic test, a prescription, a next step in recovery. Each part of care should feel easier to find and easier to follow.</p>
          <div className="about-hero-actions">
            <Button onClick={() => book()}>Plan your visit <ArrowUpRight size={18} /></Button>
            <ChapterLink to="doctors">Meet our care team</ChapterLink>
          </div>
          <p className="about-brand-line">MAHAVEER POLYCLINIC <span>•</span> CONNECTED, EVERYDAY CARE</p>
        </div>
        <div className="about-hero-art" aria-hidden="true">
          <div className="about-art-ring about-art-ring-outer" />
          <div className="about-art-ring about-art-ring-inner" />
          <img src="/images/stethoscope.png" alt="" decoding="async" />
          <div className="about-floating-note"><span>01 / 04</span><strong>One connected place</strong></div>
        </div>
      </section>
      <section className="about-principle-strip content" aria-label="Our approach">
        <div><span>01</span><strong>Know your options</strong><small>Explore published services before you visit.</small></div>
        <div><span>02</span><strong>Make a plan</strong><small>Book an available visit or request help.</small></div>
        <div><span>03</span><strong>Follow your care</strong><small>View your appointments and records.</small></div>
        <div><span>04</span><strong>Stay informed</strong><small>Track reviewed reports and next steps.</small></div>
      </section>
      <section className="about-story content">
        <div className="about-story-heading">
          <Kicker>WHAT WE BELIEVE</Kicker>
          <h2>Good care is more than <em>one appointment.</em></h2>
        </div>
        <div className="about-story-body">
          <p>{settings.about_text || "Mahaveer Polyclinic brings doctor consultations, diagnostic services, pharmacy access and physiotherapy into one connected clinic experience. Our aim is to help people find available care, understand the next step and keep essential records in one place."}</p>
          <p>Whether you are booking a routine visit, following up on a laboratory test or collecting medicines, the patient website connects you with the clinic’s published services. Your treating clinician remains the right person to interpret results, select treatment and answer medical questions.</p>
          <div className="about-story-quote"><span>“</span><p>Care should be clear, coordinated and human — from the first question to the follow-up.</p></div>
        </div>
      </section>
      <section className="about-services">
        <div className="content">
          <div className="care-section-heading"><div><Kicker>THE CARE ECOSYSTEM</Kicker><h2>Four services. <em>One journey.</em></h2></div><p>Explore what the clinic currently offers and choose the next step that suits your needs.</p></div>
          <div className="about-services-grid">
            {[
              [Stethoscope, "01", "Consultations", "Find a clinician, view available appointment times and keep track of your visit.", "doctors", "Explore doctors"],
              [FlaskConical, "02", "Diagnostics", "Browse available tests, preparation details, sample collection options and reviewed results.", "lab-tests", "Browse lab tests"],
              [Pill, "03", "Pharmacy", "See published medicine availability, prescriptions and pickup or delivery options.", "pharmacy", "Open pharmacy"],
              [Activity, "04", "Physiotherapy", "Learn about assessment, rehabilitation planning and progress recorded across visits.", "physio", "Explore physiotherapy"],
            ].map(([Icon, number, title, description, to, action]) => (
              <article className="about-service-card" key={number}>
                <span className="about-service-number">{number}</span><span className="about-service-icon"><Icon size={27}/></span>
                <h3>{title}</h3><p>{description}</p><ChapterLink to={to}>{action}</ChapterLink>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="about-journey content">
        <div className="about-journey-image"><img src="/images/sample-vial.png" alt="Decorative medical sample vial illustration" loading="lazy" /><span>CARE, FROM START TO FOLLOW-UP</span></div>
        <div className="about-journey-content"><Kicker>HOW YOUR VISIT CONNECTS</Kicker><h2>Less confusion. <em>More continuity.</em></h2>
          <div className="journey-list">
            {[
              ["01", "Find the right starting point", "Browse doctors, tests and medicines that the clinic has published."],
              ["02", "Arrange your visit", "Select an available time, or contact reception if you need help choosing a service."],
              ["03", "Keep track of the details", "Check appointment status, payment information and queue tokens in your account."],
              ["04", "Return to your records", "Access eligible prescriptions, reviewed reports, orders and follow-up plans securely."],
            ].map(([n,t,d]) => <div className="journey-step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}
          </div>
        </div>
      </section>
      <section className="about-care-callout content"><div><Kicker>QUESTIONS BEFORE YOUR VISIT?</Kicker><h2>We’re here to help you <em>find a way forward.</em></h2><p>For current hours, service availability, preparation questions or assistance with your account, contact the clinic reception team.</p></div><div className="about-care-actions"><Button onClick={() => ask("callback")}>Request a callback <ArrowUpRight size={17}/></Button><ChapterLink to="contact">Contact the clinic</ChapterLink></div></section>
    </div>
  );
}

export function DoctorsExperience({ doctors, book, query, onQuery }) {
  const [specialty, setSpecialty] = useState("All specialties");
  const specialties = useMemo(() => ["All specialties", ...new Set(doctors.map((d) => d.specialization).filter(Boolean))], [doctors]);
  const visible = doctors.filter((d) => (specialty === "All specialties" || d.specialization === specialty) && matches(d, query, ["name", "specialization", "qualification", "department"]));
  return <div className="care-experience content doctors-experience">
    <header className="doctors-intro"><div><Kicker>FIND YOUR CARE</Kicker><h1>People at the heart <em>of better care.</em></h1><p>Explore current clinician profiles, qualifications and the appointment times published by Mahaveer Polyclinic.</p><div className="doctors-intro-note"><CalendarCheck2 size={18}/><span>Choose a clinician to see their available appointment times.</span></div></div><div className="doctors-intro-art" aria-hidden="true"><img src="/images/stethoscope.png" alt="" /></div></header>
    <section className="care-catalog-panel"><div className="care-catalog-tools"><div><h2>Meet the care team</h2><p>{visible.length} {visible.length === 1 ? "profile" : "profiles"} available in this view</p></div><QueryInput value={query} onChange={onQuery} placeholder="Search name or specialty" /></div><div className="care-chip-row" aria-label="Filter doctors by specialty">{specialties.map((s) => <button key={s} type="button" className={specialty===s?"active":""} onClick={() => setSpecialty(s)} aria-pressed={specialty===s}>{s}</button>)}</div><DoctorCards doctors={visible} book={book}/></section>
    <section className="care-help-row"><span><ShieldCheck size={21}/> Appointments depend on current clinic availability.</span><button onClick={() => go("contact")}>Need help arranging a visit? <ArrowRight size={18}/></button></section>
  </div>;
}

export function PhysioExperience({ doctors, book, query, onQuery }) {
  const visible = doctors.filter((d) => /physio/i.test(`${d.specialization} ${d.department}`) && matches(d, query, ["name","specialization","qualification"]));
  return <div className="care-experience physio-experience content"><header className="physio-hero"><div><Kicker>PHYSIOTHERAPY & MOVEMENT</Kicker><h1>Move with purpose. <em>Recover with care.</em></h1><p>Every recovery journey is different. Begin with an assessment, discuss your goals with a clinician and understand your options for ongoing care.</p><button className="care-text-action" onClick={() => document.getElementById("physio-team")?.scrollIntoView({behavior:"smooth"})}>Explore available clinicians <ArrowRight size={18}/></button></div><div><img src="/images/knee-joint.png" alt="Decorative illustration of a knee joint"/></div></header><section className="physio-steps"><div><span>01</span><strong>Assessment</strong><p>Discuss symptoms and mobility goals with a clinician.</p></div><div><span>02</span><strong>Your care plan</strong><p>Review an individual plan when clinically appropriate.</p></div><div><span>03</span><strong>Progress over time</strong><p>Keep visits and follow-up details together.</p></div></section><section id="physio-team" className="care-catalog-panel"><div className="care-catalog-tools"><div><Kicker>MEET THE TEAM</Kicker><h2>Physiotherapy appointments</h2></div><QueryInput value={query} onChange={onQuery} placeholder="Search physiotherapists" /></div><DoctorCards doctors={visible} book={book}/></section></div>;
}

export function SearchExperience({ doctors, tests, medicines, book, select, add, save, itemActions, query, onQuery, medicineLoading, medicineError, reload }) {
  const [scope, setScope] = useState("all");
  const foundDoctors = doctors.filter((d) => matches(d, query, ["name","qualification","specialization","department"]));
  const foundTests = tests.filter((t) => matches(t, query, ["name","category","code","sample_type"]));
  const foundMedicines = (medicines || []).filter((m) => matches(m, query, ["name","generic_name","description","sku","manufacturer","category"]));
  const total = foundDoctors.length + foundTests.length + foundMedicines.length;
  const categories = [
    ["all", "All services", total, HeartPulse],
    ["doctors", "Doctors", foundDoctors.length, Stethoscope],
    ["tests", "Lab tests", foundTests.length, FlaskConical],
    ["medicines", "Medicines", foundMedicines.length, Pill],
  ];
  const show = (key) => scope === "all" || scope === key;
  return <div className="care-experience search-experience content">
    <header className="finder-hero"><div className="finder-hero-copy"><Kicker>YOUR CARE, MADE EASIER</Kicker><h1>Where can we <em>help you begin?</em></h1><p>Search doctors, laboratory services and medicines in one place. Results reflect the clinic’s published catalog.</p><QueryInput value={query} onChange={onQuery} placeholder="Try a doctor's name, a lab test or a medicine" label="Search doctors, laboratory tests and medicines" large/><div className="finder-suggestions"><span>QUICK EXPLORE</span>{["Doctors","Blood","Pharmacy"].map((term)=><button key={term} onClick={() => { if(term==="Doctors") {onQuery("");setScope("doctors");} else if(term==="Pharmacy") {onQuery("");setScope("medicines");} else {onQuery(term);setScope("all");} }}>{term}<ArrowUpRight size={13}/></button>)}</div></div><div className="finder-hero-visual" aria-hidden="true"><div className="finder-circle"/><img src="/images/microscope.png" alt=""/><span>DISCOVER · COMPARE · PLAN</span></div></header>
    <section className="finder-results"><div className="finder-results-header"><div><Kicker>SEARCH RESULTS</Kicker><h2>Explore available care</h2><p>{total} matching catalog entries{query ? ` for “${query}”` : ""}</p></div>{query && <button className="care-inline-link" onClick={() => {onQuery("");setScope("all");}}>Clear all filters <ArrowRight size={15}/></button>}</div><div className="finder-tabs" role="group" aria-label="Choose service category">{categories.map(([key,label,count,Icon])=><button key={key} aria-pressed={scope===key} className={scope===key?"active":""} onClick={()=>setScope(key)}><Icon size={18}/><span>{label}</span><small>{count}</small></button>)}</div>
    {show("doctors") && foundDoctors.length>0 && <section className="finder-result-group"><div className="finder-section-title"><div><Stethoscope size={20}/><h3>Doctors</h3><span>{foundDoctors.length} profiles</span></div><ChapterLink to="doctors">View care team</ChapterLink></div><DoctorCards doctors={foundDoctors} book={book} limit={scope === "all" && !query ? 4 : undefined}/></section>}
    {show("tests") && foundTests.length>0 && <section className="finder-result-group"><div className="finder-section-title"><div><FlaskConical size={20}/><h3>Laboratory tests</h3><span>{foundTests.length} tests</span></div><ChapterLink to="lab-tests">All diagnostics</ChapterLink></div><TestCards tests={foundTests} select={select} limit={scope === "all" && !query ? 4 : undefined}/></section>}
    {show("medicines") && <section className="finder-result-group"><div className="finder-section-title"><div><Pill size={20}/><h3>Medicines</h3><span>{foundMedicines.length} items</span></div><ChapterLink to="pharmacy">Open pharmacy</ChapterLink></div><ErrorBox error={medicineError}/>{medicineError && <Button variant="outline small" onClick={reload}>Retry pharmacy</Button>}{medicineLoading && medicines===null ? <p>Loading medicine availability…</p> : foundMedicines.length>0 ? <MedicineCards medicines={foundMedicines} add={add} save={save} itemActions={itemActions} limit={scope === "all" && !query ? 4 : undefined}/> : null}</section>}
    {!(scope === "all" ? total : scope === "doctors" ? foundDoctors.length : scope === "tests" ? foundTests.length : foundMedicines.length) && !medicineLoading && <div className="finder-no-results"><Search size={31}/><h3>No matching services yet</h3><p>Try a shorter search, change the service category, or ask reception for help finding your next step.</p><button className="care-inline-link" onClick={() => {onQuery("");setScope("all");}}>Show all care options <ArrowRight size={17}/></button></div>}
    </section><section className="finder-help-strip"><div><Sparkles size={20}/><p><strong>Not sure where to start?</strong> Reception can help explain the services currently available.</p></div><ChapterLink to="contact">Talk to reception</ChapterLink></section>
  </div>;
}
