const fs = require('fs');
const path = require('path');

const outDir = __dirname;

const navItems = [
  ['index.html', 'Home'],
  ['services.html', 'Services'],
  ['doctors.html', 'Doctors'],
  ['appointment.html', 'Appointment'],
  ['about.html', 'About'],
  ['resources.html', 'Resources'],
  ['contact.html', 'Contact']
];

const site = {
  name: 'CarePoint Medical Center',
  phone: '+260 96 123 4567',
  phoneHref: 'tel:+260961234567',
  emergency: '+260 96 000 9999',
  emergencyHref: 'tel:+260960009999',
  email: 'info@carepointzm.com',
  address: 'Plot 1247, Brentwood Lane, Roma, Lusaka',
  whatsapp: 'https://wa.me/260961234567?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20CarePoint.'
};

const services = [
  ['consultation', 'stethoscope', 'General Consultation', 'From K250', 'First-line care for new symptoms, follow-ups, and everyday health concerns.', ['Same-week appointments', 'Clear care plan', 'Referral support when needed'], 'A 20-30 minute consultation, basic observations, and practical treatment guidance.'],
  ['specialist', 'child', 'Pediatrics', 'From K300', 'Child-friendly care for newborns, children, and adolescents.', ['Growth monitoring', 'Vaccination guidance', 'Parent-friendly explanations'], 'Gentle assessment in a calm room with age-appropriate clinical review.'],
  ['specialist', 'heart', "Women's Health", 'From K320', 'Confidential obstetric and gynecological support.', ['Private consultations', 'Antenatal planning', 'Screening referrals'], 'Respectful review, clear options, and follow-up planning.'],
  ['specialist', 'shield', "Men's Health", 'From K300', "Preventive and confidential care for men's health concerns.", ['Confidential review', 'Screening packages', 'Practical treatment plans'], 'Focused consultation with labs recommended where clinically useful.'],
  ['specialist', 'pulse', 'Internal Medicine', 'From K350', 'Specialist support for complex and chronic conditions.', ['Chronic disease care', 'Medication review', 'Integrated diagnostics'], 'Longer assessment, review of previous results, and a coordinated plan.'],
  ['wellness', 'movement', 'Physiotherapy', 'From K280', 'Recovery plans for injury, pain, strength, and mobility.', ['Pain reduction', 'Mobility support', 'Return-to-work plans'], 'Movement assessment and a practical program matched to your goals.'],
  ['diagnostics', 'lab', 'Laboratory Services', 'From K150', 'Fast, integrated lab testing with clear reporting.', ['Blood tests', 'Urine tests', 'Rapid reporting'], 'Sample collection by trained staff and results via your preferred channel.'],
  ['wellness', 'vaccine', 'Vaccination Services', 'From K180', 'Routine and travel vaccination support.', ['Child schedules', 'Adult boosters', 'Travel advice'], 'Eligibility check, vaccine administration, and record update.'],
  ['diagnostics', 'screen', 'Health Screening Package', 'From K850', 'Preventive checks for individuals, executives, and employers.', ['Corporate options', 'Personal risk report', 'Follow-up advice'], 'Structured tests followed by doctor interpretation and recommendations.']
];

const doctors = [
  ['general', 'Dr. Mwamba Chanda', 'General & Internal Medicine', 'MBChB (UNZA), MMed (Nairobi)', '17 years &middot; English, Bemba, Nyanja', 'assets/img/dr-chanda.jpg', ['yes', 'yes', 'no', 'yes', 'yes', 'yes']],
  ['womens', 'Dr. Thandiwe Phiri', "Women's Health & Obstetrics", 'MBChB, FCOG (SA)', '12 years &middot; English, Nyanja, Tonga', 'assets/img/dr-phiri.jpg', ['yes', 'no', 'yes', 'yes', 'yes', 'no']],
  ['pediatrics', 'Dr. Joseph Mutale', 'Pediatrics', 'MBChB (UNZA), DCH (Pretoria)', '9 years &middot; English, Bemba', 'assets/img/dr-mutale.jpg', ['yes', 'yes', 'yes', 'no', 'yes', 'yes']],
  ['physiotherapy', 'Dr. Sarah Moonga', 'Physiotherapy', 'BSc Physio (UNZA), MSc (UCT)', '8 years &middot; English, Nyanja', 'assets/img/dr-moonga.jpg', ['no', 'yes', 'yes', 'yes', 'yes', 'yes']],
  ['internal', 'Dr. Patrick Banda', 'Internal Medicine', 'MBChB, MRCP (UK)', '14 years &middot; English, Bemba, Nyanja', 'assets/img/dr-banda.jpg', ['yes', 'yes', 'no', 'yes', 'yes', 'no']]
];

const articles = [
  ['preventive', 'Understanding Malaria Prevention in Zambia', 'How mosquito control, testing, and early care reduce risk during peak seasons.', '4 min read'],
  ['nutrition', 'The Truth About Cholesterol', 'What cholesterol numbers mean and how diet, movement, and medication fit together.', '5 min read'],
  ['preventive', 'When to See a Doctor vs. Stay Home', 'Warning signs that need medical review and symptoms you can monitor briefly.', '3 min read'],
  ['vaccination', 'Vaccination Schedule for Children Under 5', 'A simple guide to early childhood immunisation conversations with your clinician.', '6 min read'],
  ['nutrition', 'Managing Diabetes Through Diet', 'Balanced Zambian meals, portions, and follow-up habits that support glucose control.', '7 min read'],
  ['mental', 'Mental Health in the Workplace - Zambia', 'How managers and staff can spot strain and create practical support systems.', '5 min read'],
  ['preventive', 'Hypertension: The Silent Killer', 'Why routine blood pressure checks matter even when you feel well.', '4 min read'],
  ['wellness', 'Antenatal Care: What to Expect', 'Visit timing, common tests, and questions to ask during pregnancy care.', '6 min read'],
  ['wellness', "Safe Sun Exposure in Lusaka's Climate", 'How to protect skin while maintaining healthy outdoor routines.', '3 min read'],
  ['preventive', 'Understanding HIV/AIDS - Facts and Myths', 'Testing, treatment, prevention, and common misconceptions explained plainly.', '8 min read'],
  ['wellness', 'Exercise and Heart Health', 'Safe ways to build activity into busy Lusaka schedules.', '4 min read'],
  ['nutrition', "Children's Nutrition: A Zambian Guide", 'Affordable food patterns that support growth, learning, and immunity.', '5 min read']
];

function icon(name) {
  const icons = {
    stethoscope: '<path d="M7 4v5a5 5 0 0 0 10 0V4"/><path d="M5 4h4M15 4h4M12 14v2a4 4 0 0 0 8 0v-1"/><circle cx="20" cy="13" r="2"/>',
    child: '<circle cx="12" cy="7" r="3"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/><path d="M8 13l-3 3M16 13l3 3"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    movement: '<circle cx="13" cy="5" r="2"/><path d="M8 22l2-7-3-2 3-5 4 3 3 1M14 11l-2 4 4 7"/>',
    lab: '<path d="M9 3h6M10 3v6l-5 9a3 3 0 0 0 3 4h8a3 3 0 0 0 3-4l-5-9V3"/><path d="M7 16h10"/>',
    vaccine: '<path d="M18 2l4 4M17 7l-9 9M15 5l4 4M6 18l-4 4M8 16l-2 2"/><path d="M11 8l5 5"/>',
    screen: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6.3 6.3l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z"/>',
    message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>'
  };
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.shield}</svg>`;
}

function logo() {
  return `<a class="logo" href="index.html" aria-label="${site.name}"><svg width="160" height="38" viewBox="0 0 160 38" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="10" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M11 14v10M6 19h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><text x="28" y="16" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="currentColor" letter-spacing="0.5">CarePoint</text><text x="28" y="29" font-family="Inter, sans-serif" font-size="7.5" fill="currentColor" opacity="0.55" letter-spacing="2">MEDICAL CENTER</text></svg></a>`;
}

function schema() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: site.name,
    image: 'assets/img/hero-clinic.jpg',
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot 1247, Brentwood Lane, Roma',
      addressLocality: 'Lusaka',
      addressCountry: 'ZM'
    },
    openingHours: ['Mo-Fr 07:00-18:00', 'Sa 08:00-14:00'],
    medicalSpecialty: ['PrimaryCare', 'Pediatrics', 'Obstetrics', 'InternalMedicine', 'Physiotherapy']
  });
}

function header(active) {
  const links = navItems.map(([href, label]) => `<a${href === active ? ' class="active"' : ''} href="${href}">${label}</a>`).join('');
  return `<div class="emergency-bar" role="alert"><strong>Emergency?</strong> Call <a href="${site.emergencyHref}">${site.emergency}</a> - 24/7 <button data-dismiss-emergency aria-label="Dismiss">x</button></div>
  <header class="site-header"><nav class="nav container">${logo()}<div class="nav-links" id="primary-nav">${links}</div><div class="nav-actions"><button class="icon-btn" data-a11y-toggle aria-label="Accessibility controls">A</button><button class="icon-btn" data-theme-toggle aria-label="Switch theme">Moon</button><a class="btn btn-primary" href="appointment.html">Book Now</a><button class="hamburger" data-nav-toggle aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">Menu</button></div></nav></header>
  <div class="a11y-bar"><span>Accessibility:</span><button data-font-increase aria-label="Increase font size">A+</button><button data-font-decrease aria-label="Decrease font size">A-</button><button data-high-contrast aria-label="Toggle high contrast">High Contrast</button></div>`;
}

function footer() {
  return `<a class="mobile-call-btn" href="${site.phoneHref}" aria-label="Call CarePoint now">${icon('phone')}<span>Call</span></a><a class="whatsapp-float" href="${site.whatsapp}" aria-label="Book via WhatsApp" target="_blank" rel="noopener">${icon('message')}<span>Book via WhatsApp</span></a>
  <footer class="site-footer"><div class="footer-grid container"><div class="footer-brand">${logo()}<p>Lusaka's modern multi-specialty medical center. HPCZ Registered.</p><p class="reg">Reg No: CP-2009-LK-0047 | Ministry of Health Licensed</p></div><div class="footer-links"><h4>Services</h4><a href="services.html">General Consultation</a><a href="services.html">Pediatrics</a><a href="services.html">Laboratory</a><a href="services.html">Health Screening</a></div><div class="footer-links"><h4>Quick Links</h4><a href="doctors.html">Doctors</a><a href="appointment.html">Appointment</a><a href="resources.html">Resources</a><a href="portal.html">Patient Portal</a><a href="faq.html">FAQ</a></div><div class="footer-contact"><h4>Contact</h4><p>${site.address}</p><p>${site.phone}</p><p>${site.email}</p></div></div><div class="footer-bottom"><p>(c) 2026 CarePoint Medical Center. All rights reserved.</p><div><a href="privacy.html">Privacy Policy</a> &middot; <a href="faq.html">FAQ</a></div></div></footer>`;
}

function pageHero(title, text, crumb, extraClass = '') {
  return `<section class="page-hero ${extraClass}"><div class="container fade-in"><div class="breadcrumb">Home / ${crumb}</div><h1>${title}</h1><p>${text}</p></div></section>`;
}

function doctorCard(d, compact = false) {
  const [specialty, name, role, certs, meta, img, availability] = d;
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => `<span>${day}</span>`).join('');
  const slots = availability.map((value) => `<span class="${value}">${value === 'yes' ? 'Open' : '-'}</span>`).join('');
  return `<article class="card doctor-card fade-in" data-specialty="${specialty}" data-name="${name}"><img src="${img}" alt="${name}" width="720" height="540" loading="${compact ? 'lazy' : 'eager'}"><h3 class="doctor-name">${name}</h3><p>${role}</p>${compact ? '' : `<p><strong>${certs}</strong><br>${meta}</p><div class="availability" aria-label="${name} availability">${days}${slots}</div>`}<a class="btn btn-primary" href="appointment.html">Book with ${name.split(' ').slice(-1)[0]}</a></article>`;
}

function serviceCard(s) {
  const [category, iconName, name, price, intro, bullets, expect] = s;
  return `<article class="card service-card fade-in" data-category="${category}"><button class="service-toggle" type="button" aria-expanded="false">${icon(iconName)}<span>View details</span></button><h3>${name}</h3><p class="price">${price}</p><p>${intro}</p><div class="service-detail"><ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul><p><strong>What to expect:</strong> ${expect}</p><a class="btn btn-primary" href="appointment.html">Book This Service</a></div></article>`;
}

function layout({ file, title, description, active = file, body, preloadHero = false, demoNotice = false }) {
  return `<!doctype html>
<html lang="en">
<head>
  <script>(function(){var t=localStorage.getItem('cp-theme')||'light';document.documentElement.setAttribute('data-theme',t);})();</script>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/img/hero-clinic.jpg">
  <meta name="theme-color" content="#1B5E8C">
  ${preloadHero ? '<link rel="preload" as="image" href="assets/img/hero-clinic.jpg">' : ''}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lora:ital,wght@0,600;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
  <script type="application/ld+json">${schema()}</script>
</head>
<body>
  ${demoNotice ? '<div class="demo-notice">This is a design mockup. No real patient data is stored or transmitted. <button data-dismiss-demo aria-label="Dismiss">x</button></div>' : ''}
  ${header(active)}
  ${body}
  ${footer()}
  <script src="js/main.js" defer></script>
</body>
</html>
`;
}

const pages = [
  {
    file: 'index.html',
    title: 'CarePoint Medical Center | Expert Care. Close to Home.',
    description: "Lusaka's modern multi-specialty medical center for specialist care, diagnostics, appointments, and emergency support in Roma.",
    preloadHero: true,
    body: `<main>
    <section class="hero"><img class="hero-img" src="assets/img/hero-clinic.jpg" alt="CarePoint medical team" width="1600" height="1067" fetchpriority="high"><div class="hero-overlay"></div><div class="hero-content fade-in"><span class="eyebrow">HPCZ Registered &middot; Roma, Lusaka</span><h1>Expert Care.<br>Close to Home.</h1><p>Lusaka's modern multi-specialty medical center, bringing specialist healthcare, diagnostics, and warm clinical service to Roma.</p><div class="hero-actions"><a class="btn btn-primary" href="appointment.html">Book in 60 Seconds</a><a class="btn btn-outline-white" href="services.html">View Services</a></div><div class="hero-panel" aria-label="Today at CarePoint"><div><span class="slot-dot"></span><strong>Next clinic slot</strong><p>Tomorrow, 08:00 with General Medicine</p></div><div><strong>Emergency line</strong><p><a href="${site.emergencyHref}">${site.emergency}</a></p></div><div><strong>Open today</strong><p>07:00-18:00</p></div></div></div></section>
    <section class="trust-strip"><div class="container trust-grid"><div class="trust-item fade-in"><span class="trust-num" data-counter="15" data-suffix="+">15+</span><span>Years Experience</span></div><div class="trust-item fade-in"><span class="trust-num" data-counter="20" data-suffix="+">20+</span><span>Medical Specialists</span></div><div class="trust-item fade-in"><span class="trust-num" data-counter="10000" data-suffix="+">10,000+</span><span>Patients Served</span></div><div class="trust-item fade-in"><span class="trust-num">24/7</span><span>Emergency Support</span></div><div class="trust-item fade-in"><span class="trust-num">HPCZ</span><span>Registered</span></div></div></section>
    <section class="section journey-section"><div class="container"><div class="section-header center fade-in"><p class="eyebrow">How it works</p><h2>From booking to better health</h2></div><div class="journey-steps"><div class="journey-step card fade-in"><div class="step-number">01</div><h3>Book Your Appointment</h3><p>Online, via WhatsApp, or by phone. Takes under 60 seconds.</p></div><div class="journey-arrow" aria-hidden="true">-></div><div class="journey-step card fade-in"><div class="step-number">02</div><h3>Consult Your Specialist</h3><p>Meet your doctor in a calm, private consultation room. No rushed appointments.</p></div><div class="journey-arrow" aria-hidden="true">-></div><div class="journey-step card fade-in"><div class="step-number">03</div><h3>Leave With A Plan</h3><p>Clear diagnosis, practical next steps, and follow-up support.</p></div></div></div></section>
    <section class="section alt"><div class="container"><div class="section-header center fade-in"><p class="eyebrow">Featured services</p><h2>Care under one roof</h2></div><div class="cards-grid">${services.slice(0, 6).map(serviceCard).join('')}</div></div></section>
    <section class="section"><div class="container"><div class="section-header center fade-in"><p class="eyebrow">Our doctors</p><h2>Specialists who listen</h2></div><div class="grid-3">${doctors.slice(0, 3).map((d) => doctorCard(d, true)).join('')}</div></div></section>
    <section class="section founder-section alt"><div class="container founder-feature fade-in"><div class="founder-image"><img src="assets/img/dr-chanda.jpg" alt="Dr. Mwamba Chanda" width="720" height="540" loading="lazy"></div><div class="founder-copy"><p class="eyebrow">A message from our founder</p><h2>Healthcare that sees you as a person, not a patient number</h2><blockquote>"I built CarePoint because Zambians deserve dignified, specialist care close to home. Every doctor we hire and every diagnostic tool we invest in is driven by that belief."</blockquote><p class="sig">- Dr. Mwamba Chanda, Founder & Medical Director</p><a class="btn btn-primary" href="about.html">Our Story</a></div></div></section>
    <section class="section insurance-section"><div class="container"><p class="press-label">Accepted insurance partners</p><div class="ticker-wrap"><div class="ticker"><span>Madison Health</span><span>ZSIC Medical</span><span>Mayfair Insurance</span><span>Professional Insurance</span><span>Hollard Zambia</span><span>ZESCO Medical Aid</span><span>Madison Health</span><span>ZSIC Medical</span><span>Mayfair Insurance</span><span>Professional Insurance</span><span>Hollard Zambia</span><span>ZESCO Medical Aid</span></div></div></div></section>
    <section class="section alt"><div class="container"><div class="section-header center fade-in"><p class="eyebrow">Patient voices</p><h2>Trusted by Lusaka families</h2></div><div class="grid-3"><article class="card testimonial fade-in"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>"CarePoint saved my father's life. The team on call that night were exceptional."</p><div class="avatar">GN</div><strong>Grace N., Lusaka</strong></article><article class="card testimonial fade-in"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>"We have been CarePoint patients since 2015. Every specialist here is world-class."</p><div class="avatar">MD</div><strong>Mr. Daka, Zambeef</strong></article><article class="card testimonial fade-in"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>"Dr. Phiri explained everything clearly. I left understanding my condition for the first time in years."</p><div class="avatar">MK</div><strong>Mary K., Kafue</strong></article></div></div></section>
    <section class="emergency-section"><div class="container"><h2>Medical Emergency?</h2><p>Our emergency line is staffed 24 hours a day, 7 days a week.</p><a class="btn btn-emergency" href="${site.emergencyHref}">Call ${site.emergency}</a> <a class="btn btn-outline-white" href="emergency.html">Emergency procedures</a></div></section>
  </main>`
  },
  {
    file: 'services.html',
    title: 'Services | CarePoint Medical Center',
    description: 'Explore CarePoint consultations, specialist care, diagnostics, physiotherapy, vaccinations, and preventive health screening packages.',
    body: `<main>${pageHero('Medical services under one roof', 'Consultations, specialist care, diagnostics, and preventive health programs for Lusaka families and employers.', 'Services')}<section class="section"><div class="container"><div class="tabs" role="list"><button class="active" data-service-filter data-filter="all">All</button><button data-service-filter data-filter="consultation">Consultation</button><button data-service-filter data-filter="specialist">Specialist</button><button data-service-filter data-filter="diagnostics">Diagnostics</button><button data-service-filter data-filter="wellness">Wellness</button></div><div class="cards-grid">${services.map(serviceCard).join('')}</div></div></section></main>`
  },
  {
    file: 'doctors.html',
    title: 'Doctors | CarePoint Medical Center',
    description: 'Meet CarePoint doctors and specialists serving patients in English, Bemba, Nyanja, and Tonga.',
    body: `<main>${pageHero('Specialists who listen', "Meet CarePoint's multidisciplinary team serving patients in English, Bemba, Nyanja, and Tonga.", 'Doctors')}<section class="section"><div class="container"><label class="sr-only" for="doctorSearch">Search doctors by name</label><input class="search-input" id="doctorSearch" type="search" placeholder="Search doctors by name"><div class="tabs"><button class="active" data-doctor-filter data-filter="all">All</button><button data-doctor-filter data-filter="general">General</button><button data-doctor-filter data-filter="pediatrics">Pediatrics</button><button data-doctor-filter data-filter="womens">Women's Health</button><button data-doctor-filter data-filter="internal">Internal Medicine</button><button data-doctor-filter data-filter="physiotherapy">Physiotherapy</button></div><div class="grid-3">${doctors.map((d) => doctorCard(d)).join('')}</div></div></section></main>`
  },
  {
    file: 'appointment.html',
    title: 'Appointment | CarePoint Medical Center',
    description: 'Book a CarePoint appointment online or through WhatsApp. Choose your doctor, service, date, and preferred time.',
    body: `<main>${pageHero('Book your appointment', 'Submit your request online or message our bookings team directly on WhatsApp.', 'Appointment')}<section class="section"><div class="container grid-2"><form class="card booking-card fade-in" id="appointmentForm"><p class="eyebrow">Secure request</p><h2>Online booking</h2><div class="form-grid"><label>Full Name<input name="fullName" autocomplete="name" required></label><label>Phone Number<input name="phone" autocomplete="tel" placeholder="+260 96 123 4567" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Preferred Doctor<select name="doctor" required><option value="">Select doctor</option>${doctors.map((d) => `<option>${d[1]}</option>`).join('')}</select></label><label>Service Needed<select name="service" required><option value="">Select service</option>${services.map((s) => `<option>${s[2]}</option>`).join('')}</select></label><label>Date<input name="date" type="date" required></label><label>Preferred Time<select name="time" required><option value="">Select time</option><option>Morning 07-12</option><option>Afternoon 12-17</option><option>Late 17-18</option></select></label><label class="field-full">Notes<textarea name="notes" placeholder="Optional notes"></textarea></label></div><button class="btn btn-primary" type="submit">Submit Appointment Request</button><div class="booking-confirmation" id="bookingConfirmation" role="status" aria-live="polite" hidden></div></form><aside class="wa-booking-card card fade-in"><h3>Prefer WhatsApp?</h3><p>Message us directly and our team will book your appointment in minutes.</p><a class="btn btn-whatsapp" href="https://wa.me/260961234567?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">Open WhatsApp</a><p class="wa-note">Typically replies within 30 minutes during working hours.</p><div class="hours-box"><h4>Opening hours</h4><p>Monday-Friday: 07:00-18:00<br>Saturday: 08:00-14:00<br>Sunday: Emergency only</p></div></aside></div></section></main>`
  },
  {
    file: 'about.html',
    title: 'About | CarePoint Medical Center',
    description: 'Learn about CarePoint Medical Center, its founding story, accreditation, leadership, and mission for dignified healthcare in Zambia.',
    body: `<main>${pageHero('Built for dignified care in Zambia', 'CarePoint combines specialist expertise, integrated diagnostics, and hospitality-minded service in Roma, Lusaka.', 'About')}<section class="section"><div class="container grid-2"><div class="fade-in"><p class="eyebrow">Our story</p><h2>Care that belongs close to home</h2><p>CarePoint Medical Center was founded in 2009 by Dr. Mwamba Chanda, a physician who trained at the University of Zambia School of Medicine and completed specialist training in Nairobi and Pretoria.</p><p>After years of watching Lusaka families travel to South Africa for care they deserved at home, Dr. Chanda opened CarePoint in Roma with a single conviction: quality, dignified healthcare should be available in Zambia.</p><p>Today, CarePoint is home to 20+ specialists across 9 disciplines, serves over 10,000 patients annually, and operates one of Lusaka's only fully integrated diagnostic and specialist centers under one roof.</p></div><img class="rounded-img fade-in" src="assets/img/consultation-room.jpg" alt="CarePoint consultation room" width="900" height="600" loading="lazy"></div></section><section class="section alt"><div class="container"><div class="grid-3"><article class="card fade-in"><h3>Mission</h3><p>To deliver compassionate, expert, and accessible healthcare to every patient who walks through our doors.</p></article><article class="card fade-in"><h3>Vision</h3><p>To be Zambia's most trusted multi-specialty medical center by 2030.</p></article><article class="card fade-in"><h3>Values</h3><p>Compassion &middot; Integrity &middot; Excellence &middot; Professionalism &middot; Patient-Centered Care</p></article></div></div></section><section class="section"><div class="container grid-2"><div class="fade-in"><p class="eyebrow">Milestones</p><h2>Our growth</h2><div class="timeline"><div class="timeline-item"><strong>2009</strong><p>Founded in Roma by Dr. Mwamba Chanda.</p></div><div class="timeline-item"><strong>2012</strong><p>First expansion added specialist consulting rooms.</p></div><div class="timeline-item"><strong>2016</strong><p>Integrated laboratory opened onsite.</p></div><div class="timeline-item"><strong>2020</strong><p>COVID response unit supported Lusaka families and employers.</p></div><div class="timeline-item"><strong>2024</strong><p>New specialist wing launched.</p></div></div></div><div class="card fade-in"><h3>Accreditation</h3><div class="badge-list"><span>HPCZ Registered</span><span>Ministry of Health Licensed</span><span>ISO 9001</span><span>Madison Health Partner</span></div></div></div></section><section class="section alt"><div class="container"><div class="section-header center fade-in"><p class="eyebrow">Team</p><h2>Clinical and operations leadership</h2></div><div class="cards-grid">${doctors.map((d) => `<article class="card team-card fade-in"><img src="${d[5]}" alt="${d[1]}" width="720" height="540" loading="lazy"><h3>${d[1]}</h3><p>${d[2]}</p></article>`).join('')}<article class="card team-card fade-in"><div class="avatar large">CN</div><h3>Chipo Ngoma</h3><p>Patient Services Manager</p></article><article class="card team-card fade-in"><div class="avatar large">LM</div><h3>Luyando Mwape</h3><p>Clinic Operations Lead</p></article></div></div></section></main>`
  },
  {
    file: 'resources.html',
    title: 'Resources | CarePoint Medical Center',
    description: 'Locally relevant health education for patients, families, and employers in Zambia.',
    body: `<main>${pageHero('Health resources', 'Practical, locally relevant health education for patients, families, and employers.', 'Resources')}<section class="section"><div class="container"><label class="sr-only" for="resourceSearch">Search articles by title</label><input class="search-input" id="resourceSearch" type="search" placeholder="Search articles by title"><div class="tabs"><button class="active" data-resource-filter data-filter="all">All</button><button data-resource-filter data-filter="nutrition">Nutrition</button><button data-resource-filter data-filter="mental">Mental Health</button><button data-resource-filter data-filter="preventive">Preventive Care</button><button data-resource-filter data-filter="vaccination">Vaccination</button><button data-resource-filter data-filter="wellness">Wellness</button></div><div class="cards-grid">${articles.map(([cat, title, text, read]) => `<article class="card article-card fade-in" data-category="${cat}" data-title="${title}"><span class="tag">${cat.replace(/^\w/, (c) => c.toUpperCase())}</span><h3>${title}</h3><p>${text}</p><small>${read}</small><a class="link-more" href="appointment.html">Ask a clinician</a></article>`).join('')}</div></div></section></main>`
  },
  {
    file: 'contact.html',
    title: 'Contact | CarePoint Medical Center',
    description: 'Contact CarePoint Medical Center in Roma, Lusaka for appointments, directions, emergency care, and general enquiries.',
    body: `<main>${pageHero('Contact CarePoint', 'Reach our bookings desk, emergency line, or patient services team.', 'Contact')}<section class="section"><div class="container grid-2"><form class="card fade-in" id="contactForm"><h2>Send a message</h2><div class="form-grid"><label>Full Name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label class="field-full">Message<textarea name="message" required></textarea></label></div><button class="btn btn-primary" type="submit">Send Message</button></form><aside class="card fade-in"><h2>Clinic details</h2><p><strong>Address</strong><br>${site.address}<br>Near Roma Golf Club, off Great East Road</p><p><strong>Phone</strong><br>${site.phone}</p><p><strong>Emergency</strong><br>${site.emergency}</p><p><strong>Email</strong><br>${site.email}</p><div class="map-placeholder"><strong>Roma, Lusaka</strong><span>Map integration placeholder</span></div></aside></div></section></main>`
  },
  {
    file: 'faq.html',
    title: 'FAQ | CarePoint Medical Center',
    description: 'Answers to common questions about CarePoint appointments, insurance, emergencies, records, and services.',
    body: `<main>${pageHero('Frequently asked questions', 'Quick answers about appointments, insurance, services, and emergency support.', 'FAQ')}<section class="section"><div class="container narrow"><label class="sr-only" for="faqSearch">Search FAQs</label><input class="search-input" id="faqSearch" type="search" placeholder="Search FAQs"><div class="faq-list">${[['Do I need an appointment?', 'Appointments are recommended for specialist care, but urgent walk-ins are triaged by the clinical team.'], ['Do you accept insurance?', 'Yes. CarePoint works with Madison Health, ZSIC Medical, Mayfair Insurance, Hollard Zambia, and selected employer schemes.'], ['Can I book through WhatsApp?', 'Yes. Use the WhatsApp booking button and our team will confirm the available doctor and time.'], ['Do you offer emergency care?', 'Yes. Call +260 96 000 9999 for emergency instructions before arrival.'], ['How do I get lab results?', 'Results can be shared by secure email, WhatsApp confirmation, or reviewed during follow-up.']].map(([q, a], i) => `<article class="card faq-item fade-in"><button class="faq-question" type="button" aria-expanded="false" aria-controls="faq-${i}">${q}</button><div class="faq-answer" id="faq-${i}"><p>${a}</p></div></article>`).join('')}</div></div></section></main>`
  },
  {
    file: 'emergency.html',
    title: 'Emergency | CarePoint Medical Center',
    description: 'Emergency procedures and directions for urgent medical support at CarePoint Medical Center in Lusaka.',
    body: `<main>${pageHero('In a Medical Emergency - Act Fast', 'Call our emergency line immediately and follow triage instructions.', 'Emergency', 'red-hero')}<section class="section"><div class="container grid-2"><div class="card fade-in"><h2>Emergency protocol</h2><ol><li>Call our emergency line immediately: ${site.emergency}.</li><li>State your name, location, and the nature of the emergency.</li><li>Follow the instructions given by our triage nurse.</li><li>If driving to us, enter via the Emergency entrance on Brentwood Lane, south gate.</li><li>Our emergency team will meet you at the vehicle.</li></ol></div><div class="card fade-in"><h2>What not to do</h2><ul><li>Do not delay calling for urgent symptoms.</li><li>Do not self-medicate in a serious emergency.</li><li>Do not drive a patient who is unconscious or unsafe to move.</li></ul><h3>Secondary contacts</h3><p>Lusaka University Teaching Hospital: +260 211 252 282<br>Zambia Police: 999</p></div></div></section><section class="section alt"><div class="container"><h2 class="center">Directions</h2><div class="grid-3"><article class="card fade-in"><h3>From Cairo Road</h3><p>Take Great East Road toward Arcades, continue past Manda Hill, then turn toward Roma near Roma Golf Club.</p></article><article class="card fade-in"><h3>From Kabulonga</h3><p>Use Addis Ababa Drive toward Great East Road, then proceed to Roma and follow Brentwood Lane signage.</p></article><article class="card fade-in"><h3>From Woodlands</h3><p>Join Independence Avenue toward town, connect to Great East Road, then turn off toward Roma Golf Club.</p></article></div></div></section></main>`
  },
  {
    file: 'portal.html',
    title: 'Patient Portal | CarePoint Medical Center',
    description: 'A CarePoint patient portal concept for appointments, records, prescriptions, and care updates.',
    demoNotice: true,
    body: `<main>${pageHero('Patient portal mockup', 'A private dashboard concept for appointments, records, and prescriptions.', 'Patient Portal')}<section class="section"><div class="container"><form class="card portal-login fade-in" id="portalLogin"><h2>Sign in</h2><div class="form-grid"><label>Email<input type="email" value="patient@example.com"></label><label>Password<input type="password" value="demo123"></label></div><button class="btn btn-primary" type="submit">Sign In</button></form><div class="portal-dashboard"><h2>Welcome back, Naledi</h2><div class="grid-2"><article class="card"><h3>Upcoming appointment</h3><p>Dr. Thandiwe Phiri &middot; Women's Health<br>12 June 2026 &middot; 10:00</p></article><article class="card"><h3>Active prescription</h3><p>Iron supplement &middot; 30 days &middot; Take after meals</p></article></div><div class="card records-card"><h3>Medical records</h3><table><tr><th>Date</th><th>Visit</th><th>Doctor</th></tr><tr><td>18 Mar 2026</td><td>Annual screening</td><td>Dr. Banda</td></tr><tr><td>4 Feb 2026</td><td>Lab review</td><td>Dr. Chanda</td></tr><tr><td>11 Jan 2026</td><td>Women's health</td><td>Dr. Phiri</td></tr></table><button class="btn btn-outline" data-download-records>Download Records</button></div></div></div></section></main>`
  },
  {
    file: 'privacy.html',
    title: 'Privacy Policy | CarePoint Medical Center',
    description: 'CarePoint Medical Center privacy policy for appointment, contact, and patient information.',
    body: `<main>${pageHero('Privacy Policy', 'Last updated: January 2026', 'Privacy')}<section class="section"><div class="container narrow card fade-in"><h2>Privacy Policy - CarePoint Medical Center</h2><h3>1. Information We Collect</h3><p>We collect name, contact details, and appointment information when you use our booking system or contact forms.</p><h3>2. How We Use Your Information</h3><p>To confirm appointments, communicate about your care, and improve our services. We do not sell patient information to third parties.</p><h3>3. Data Security</h3><p>All data is stored securely. Our systems comply with Zambian data protection guidelines and HPCZ patient confidentiality requirements.</p><h3>4. Your Rights</h3><p>You may request access to, correction of, or deletion of your personal data by contacting info@carepointzm.com.</p><h3>5. Contact</h3><p>For privacy concerns: privacy@carepointzm.com<br>CarePoint Medical Center, Plot 1247 Brentwood Lane, Roma, Lusaka.</p></div></section></main>`
  },
  {
    file: 'symptom-checker.html',
    title: 'Symptom Checker | CarePoint Medical Center',
    description: 'Educational symptom information from CarePoint. This tool does not diagnose or replace medical advice.',
    body: `<main>${pageHero('Symptom checker', 'General educational information only. For emergencies, call +260 96 000 9999.', 'Symptom Checker')}<section class="section"><div class="container"><form class="card fade-in" id="symptomForm"><h2>Select symptoms</h2><div class="checkbox-grid">${['fever:Fever', 'headache:Headache', 'cough:Cough', 'breath:Shortness of breath', 'chest:Chest pain', 'fatigue:Fatigue', 'nausea:Nausea', 'vomiting:Vomiting', 'diarrhoea:Diarrhoea', 'abdominal:Abdominal pain', 'dizziness:Dizziness', 'throat:Sore throat', 'joint:Joint pain', 'rash:Skin rash', 'appetite:Loss of appetite', 'back:Back pain', 'urination:Frequent urination', 'lymph:Swollen lymph nodes', 'sweats:Night sweats', 'weight:Weight loss'].map((item) => { const [value, label] = item.split(':'); return `<label><input type="checkbox" name="symptoms" value="${value}"> ${label}</label>`; }).join('')}</div><button class="btn btn-primary" type="submit">Check Symptoms</button></form><div class="results-panel card" id="symptomResults"></div></div></section></main><div class="modal" id="symptomModal" hidden role="dialog" aria-modal="true" aria-labelledby="symptomNoticeTitle"><div class="modal-box"><h2 id="symptomNoticeTitle">Important notice</h2><p>This symptom checker is for general educational information only. It does not provide medical diagnosis or replace professional medical advice. If you are experiencing a medical emergency, call +260 96 000 9999 immediately.</p><button class="btn btn-primary" data-understand>I understand</button></div></div>`
  },
  {
    file: '404.html',
    title: '404 | CarePoint Medical Center',
    description: 'CarePoint page not found.',
    active: '',
    body: `<main class="section error-page"><div class="container grid-2"><div class="fade-in"><p class="eyebrow">404</p><h1>This page has been discharged.</h1><p>It seems what you were looking for has moved or does not exist.</p><div class="hero-actions"><a class="btn btn-primary" href="index.html">Back to Home</a><a class="btn btn-outline" href="appointment.html">Book an Appointment</a></div></div><div class="card fade-in med-illustration"><svg viewBox="0 0 240 180" role="img" aria-label="Medical bed illustration"><rect x="24" y="88" width="192" height="42" rx="8" fill="currentColor" opacity=".08"/><rect x="40" y="58" width="64" height="48" rx="8" fill="#2EAE8F"/><path d="M72 70v24M60 82h24" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M40 130v28M200 130v28M24 110h192" stroke="#1B5E8C" stroke-width="8" stroke-linecap="round"/><circle cx="186" cy="72" r="22" fill="#C9A84C"/><path d="M176 72h20" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg></div></div></main>`
  }
];

for (const page of pages) {
  fs.writeFileSync(path.join(outDir, page.file), layout(page));
}

console.log(`Built ${pages.length} pages.`);
