import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const stateNames = {
  en: ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'],
  es: ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawái', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Luisiana', 'Maine', 'Maryland', 'Massachusetts', 'Míchigan', 'Minnesota', 'Misisipi', 'Misuri', 'Montana', 'Nebraska', 'Nevada', 'Nuevo Hampshire', 'Nueva Jersey', 'Nuevo México', 'Nueva York', 'Carolina del Norte', 'Dakota del Norte', 'Ohio', 'Oklahoma', 'Oregón', 'Pensilvania', 'Rhode Island', 'Carolina del Sur', 'Dakota del Sur', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'Virginia Occidental', 'Wisconsin', 'Wyoming']
};
const heroVideos = ['/videos/westbridge-exterior.mp4', '/videos/westbridge-interior.mp4'];
const translations = {
  en: {
    nav: { home: 'Home', rentals: 'Rental market', services: 'Services', about: 'About', process: 'Process', faq: 'FAQ', contact: 'Contact', language: 'Language' },
    kicker: 'PRIVATE PROPERTY MANAGEMENT',
    heroIntro: 'Westbridge Properties provides dependable rental support for privately managed homes and prospective tenants, grounded in consistency, clarity, and accountability throughout the leasing process.',
    heroDetail: 'From first inquiries and scheduling through application guidance and ongoing communication, our process is organized and service-driven. We set clear expectations, follow through promptly, and coordinate carefully so owners and applicants alike experience a smooth, efficient, and respectful journey.',
    market: 'CURRENT RENTAL MARKET', valuesLabel: 'What Westbridge stands for', phrases: ['Clarity', 'Reliability', 'Accountability'],
    servicesTitle: 'Services', services: ['Tenant screening and application review', 'Rental listing and marketing support', 'Lease coordination', 'Scheduling property tours', 'Managing rental inquiries and tenant communication', 'Guiding applicants through the approval process'],
    whyTitle: 'Why work with Westbridge Properties', benefits: ['Professional, organized rental support', 'Clear and transparent communication', 'Responsive support for applicants and inquiries', 'Reliable coordination between tenants and property owners'],
    processTitle: 'How the rental process works', process: [
      ['Inquire About a Listing', 'Contact us about the rental you’re interested in and confirm availability before applying.'],
      ['Submit Application', 'Complete the rental application form with accurate information.'],
      ['Refundable Application Fee Payment', 'A refundable application fee is returned if your application is not approved or if you decide not to move forward after the tour. Refund requests are processed within an hour of receiving your request, provided the application has not been approved.'],
      ['Next Steps', 'Qualified applicants will be contacted with updates, tour details, or further instructions.']
    ],
    feeTitle: 'Why the application fee?', feeLead: 'A clear, refundable step that keeps the review process organized for every applicant.', fee: [
      ['What it covers', 'The application fee supports screening, verification, and direct review of your rental application.'],
      ['When it is refundable', 'The fee is returned if your application is not approved or if you choose not to move forward after your property tour. Refund requests are processed within an hour when the application has not been approved.'],
      ['If you are approved', 'If you decide to lease the home, the application fee is applied toward your first month’s rent.']
    ],
    testimonialsTitle: 'What applicants say', testimonialsLead: 'Feedback from people who completed the application process.', testimonials: [
      ['Tyler M.', '“Applied on a Sunday and got a reply Monday morning. Straightforward process.”', '2025-11-16'],
      ['Rachel K.', '“They walked me through the fee and refund policy upfront. No surprises.”', '2025-11-22'],
      ['Brandon S.', '“Quick responses and clear next steps after I submitted.”', '2025-11-09'],
      ['Amanda L.', '“Professional from start to finish. Felt like a real leasing office.”', '2026-11-08'],
      ['Chris D.', '“Payment instructions were clear and the review moved fast.”', '2026-11-02'],
      ['Jennifer H.', '“Appreciated how direct everything was. No runaround.”', '2025-11-14']
    ],
    faqTitle: 'Rental Process FAQ', faqs: [
      ['How do I apply for a rental?', 'Contact us about the listing first to confirm availability, then complete the rental application with accurate information.'],
      ['Is there an application fee?', 'Yes. A refundable application fee is part of the application review process. It is returned if your application is not approved or you decide not to move forward after the tour.'],
      ['How quickly are application fee refunds processed?', 'Refund requests are processed within an hour of receiving your request, provided the application has not been approved.'],
      ['Are listings always available?', 'Availability can change. Please inquire about a listing to confirm it is still available before applying.'],
      ['How will I be contacted after applying?', 'Qualified applicants will be contacted with updates, tour details, or further instructions.']
    ],
    shareTitle: 'Share your experience', shareLead: 'Tell us about your experience with Westbridge Properties. Your feedback helps us improve the rental process.', name: 'Name', namePlaceholder: 'Enter your name', experience: 'Your experience', experiencePlaceholder: 'Tell us about your experience', shareButton: 'Share your experience', shareSending: 'Sending…', shareThanks: 'Thank you for sharing your experience. We appreciate you taking the time to help us improve.', shareError: 'We couldn’t send your feedback just now. Please try again.',
    contactTitle: 'Get in touch', textLabel: 'Text', emailLabel: 'Email', applyButton: 'Start Application', footerAlt: 'Westbridge Properties team — Last Halloween Together'
  },
  es: {
    nav: { home: 'Inicio', rentals: 'Mercado de alquiler', services: 'Servicios', about: 'Nosotros', process: 'Proceso', faq: 'Preguntas', contact: 'Contacto', language: 'Idioma' },
    kicker: 'ADMINISTRACIÓN PRIVADA DE PROPIEDADES',
    heroIntro: 'Westbridge Properties ofrece apoyo confiable para el alquiler de viviendas administradas de forma privada y para quienes buscan un hogar. Nuestro trabajo se basa en la constancia, la claridad y la responsabilidad durante todo el proceso de arrendamiento.',
    heroDetail: 'Desde las primeras consultas y la coordinación de visitas hasta la orientación para solicitar una vivienda y la comunicación continua, trabajamos de forma organizada y orientada al servicio. Definimos expectativas claras, damos seguimiento oportuno y coordinamos cada paso para que propietarios y solicitantes tengan una experiencia fluida, eficiente y cordial.',
    market: 'MERCADO DE ALQUILER', valuesLabel: 'Lo que representa Westbridge', phrases: ['Claridad', 'Confiabilidad', 'Responsabilidad'],
    servicesTitle: 'Servicios', services: ['Evaluación de inquilinos y revisión de solicitudes', 'Publicación de alquileres y apoyo de marketing', 'Coordinación del contrato de arrendamiento', 'Coordinación de visitas a propiedades', 'Gestión de consultas de alquiler y comunicación con inquilinos', 'Orientación para solicitantes durante el proceso de aprobación'],
    whyTitle: 'Por qué elegir Westbridge Properties', benefits: ['Apoyo profesional y organizado para el alquiler', 'Comunicación clara y transparente', 'Atención ágil para solicitantes y consultas', 'Coordinación confiable entre inquilinos y propietarios'],
    processTitle: 'Cómo funciona el proceso de alquiler', process: [
      ['Consultar sobre una propiedad', 'Contáctenos sobre la vivienda que le interesa y confirme su disponibilidad antes de presentar una solicitud.'],
      ['Presentar la solicitud', 'Complete el formulario de solicitud de alquiler con información precisa.'],
      ['Pago de la tarifa reembolsable de solicitud', 'La tarifa reembolsable se devuelve si su solicitud no es aprobada o si decide no continuar después de la visita. Las solicitudes de reembolso se procesan dentro de una hora de recibirse, siempre que la solicitud no haya sido aprobada.'],
      ['Próximos pasos', 'Nos comunicaremos con los solicitantes que cumplan los requisitos para compartir novedades, detalles de la visita u otras instrucciones.']
    ],
    feeTitle: '¿Por qué se cobra una tarifa de solicitud?', feeLead: 'Un paso claro y reembolsable que ayuda a organizar la revisión de cada solicitud.', fee: [
      ['Qué cubre', 'La tarifa ayuda a cubrir la verificación y la revisión directa de su solicitud de alquiler.'],
      ['Cuándo se reembolsa', 'La tarifa se devuelve si su solicitud no es aprobada o si decide no continuar después de la visita a la propiedad. Los reembolsos se procesan dentro de una hora cuando la solicitud no ha sido aprobada.'],
      ['Si su solicitud es aprobada', 'Si decide alquilar la vivienda, la tarifa se aplica al primer mes de alquiler.']
    ],
    testimonialsTitle: 'Lo que dicen los solicitantes', testimonialsLead: 'Comentarios de personas que completaron el proceso de solicitud.', testimonials: [
      ['Tyler M.', '“Presenté la solicitud un domingo y recibí respuesta el lunes por la mañana. El proceso fue sencillo.”', '2025-11-16'],
      ['Rachel K.', '“Me explicaron la tarifa y la política de reembolso desde el principio. Sin sorpresas.”', '2025-11-22'],
      ['Brandon S.', '“Respondieron rápido y me dieron pasos claros después de enviar la solicitud.”', '2025-11-09'],
      ['Amanda L.', '“El servicio fue profesional de principio a fin. Se sintió como una oficina de alquiler de verdad.”', '2026-11-08'],
      ['Chris D.', '“Las instrucciones de pago fueron claras y la revisión avanzó rápido.”', '2026-11-02'],
      ['Jennifer H.', '“Agradecí que todo fuera directo. Sin rodeos.”', '2025-11-14']
    ],
    faqTitle: 'Preguntas frecuentes sobre el proceso de alquiler', faqs: [
      ['¿Cómo solicito una vivienda?', 'Primero contáctenos para confirmar que la vivienda siga disponible y luego complete la solicitud de alquiler con información precisa.'],
      ['¿Hay una tarifa de solicitud?', 'Sí. La revisión incluye una tarifa de solicitud reembolsable. Se devuelve si su solicitud no es aprobada o si decide no continuar después de la visita.'],
      ['¿Cuánto tardan los reembolsos de la tarifa?', 'Las solicitudes de reembolso se procesan dentro de una hora de recibirse, siempre que la solicitud no haya sido aprobada.'],
      ['¿Las viviendas anunciadas siempre están disponibles?', 'La disponibilidad puede cambiar. Consulte sobre la vivienda para confirmar que siga disponible antes de presentar la solicitud.'],
      ['¿Cómo me contactarán después de presentar la solicitud?', 'Nos comunicaremos con los solicitantes que cumplan los requisitos para compartir novedades, detalles de la visita u otras instrucciones.']
    ],
    shareTitle: 'Comparta su experiencia', shareLead: 'Cuéntenos cómo fue su experiencia con Westbridge Properties. Sus comentarios nos ayudan a mejorar el proceso de alquiler.', name: 'Nombre', namePlaceholder: 'Escriba su nombre', experience: 'Su experiencia', experiencePlaceholder: 'Cuéntenos cómo fue su experiencia', shareButton: 'Compartir experiencia', shareSending: 'Enviando…', shareThanks: 'Gracias por compartir su experiencia. Agradecemos que dedique tiempo a ayudarnos a mejorar.', shareError: 'No pudimos enviar sus comentarios. Inténtelo de nuevo.',
    contactTitle: 'Contáctenos', textLabel: 'Mensaje de texto', emailLabel: 'Correo electrónico', applyButton: 'Iniciar solicitud', footerAlt: 'Equipo de Westbridge Properties — Nuestro último Halloween juntos'
  }
};
function NavIcon({ name }) {
  const paths = {
    home: 'M3 10.5 12 3l9 7.5M5.5 9v11h13V9M9.5 20v-6h5v6',
    pin: 'M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0ZM12 10a2.5 2.5 0 1 0 0-.01Z',
    services: 'M3 8.5h18v12H3zM8 8.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2.5M3 13h18M10 13v2h4v-2',
    about: 'M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 4.2a4 4 0 0 1 0 7.6M17 14.7a4 4 0 0 1 3 3.8V20',
    process: 'M8 5h12M8 12h12M8 19h12M3.5 5h.01M3.5 12h.01M3.5 19h.01',
    help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9a2.5 2.5 0 1 1 4.2 1.8c-1.1 1-1.7 1.4-1.7 2.7M12 17h.01',
    contact: 'M3 5h18v14H3zM3.5 6l8.5 7 8.5-7'
  };
  return <svg className="nav-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={paths[name]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function PageTransitionOverlay({ visible }) {
  return <div className={`page-transition${visible ? ' is-visible' : ''}`} aria-hidden={!visible}><img src="/westbridge-wordmark.svg" alt="" width="240" height="60" /></div>;
}

function ApplicationPage() {
  const [theme, setTheme] = useState(() => localStorage.getItem('westbridge-theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('westbridge-language') || 'en');
  const [transitioning, setTransitioning] = useState(false);
  const es = language === 'es';
  const navigateWithTransition = event => {
    const href = event.currentTarget.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('sms:') || href.startsWith('tel:') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setTransitioning(true);
    window.setTimeout(() => { window.location.href = href; }, 120);
  };
  useEffect(() => { localStorage.setItem('westbridge-theme', theme); document.documentElement.dataset.theme = theme; document.title = es ? 'Solicitud de alquiler | Westbridge Properties' : 'Rental Application | Westbridge Properties'; }, [theme, es]);
  useEffect(() => { localStorage.setItem('westbridge-language', language); document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    const loader = document.getElementById('loading-screen');
    if (!loader) return undefined;
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 220);
    return undefined;
  }, []);
  const field = (id, label, type = 'text', required = false, extra = {}) => <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}<input id={id} name={id} type={type} required={required} {...extra} /></label>;
  return <div className={`site-shell ${theme}-mode application-page`}>
    <PageTransitionOverlay visible={transitioning} />
    <header className="site-header application-header"><a className="brand" href="/" onClick={navigateWithTransition} aria-label="Westbridge Properties home"><img className="brand-mark" src="/westbridge-wordmark.svg" alt="Westbridge Properties" width="210" height="52" /></a><div className="application-header-actions"><a className="privacy-back" href="/" onClick={navigateWithTransition}>{es ? 'Volver al inicio' : 'Back to home'}</a><div className="language-switch" role="group" aria-label={es ? 'Idioma' : 'Language'}><button type="button" className={!es ? 'is-selected' : ''} aria-pressed={!es} onClick={() => setLanguage('en')}>English</button><button type="button" className={es ? 'is-selected' : ''} aria-pressed={es} onClick={() => setLanguage('es')}>Español</button></div><button className="privacy-theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}>{theme === 'dark' ? 'Light' : 'Dark'}</button></div></header>
    <main className="application-main"><section className="application-intro"><p className="kicker">Westbridge Properties</p><h1>{es ? 'Solicitud de alquiler' : 'Rental application'}</h1><p>{es ? 'Complete el formulario para comenzar su solicitud. Revise la información antes de enviarla.' : 'Complete the form below to begin your application. Please review your information before submitting.'}</p></section><form className="application-form" action="https://formspree.io/f/mdeonjen" method="POST"><input type="hidden" name="_subject" value="New Rental Application - Westbridge Properties" /><input type="hidden" name="selected-language" value={language} /><fieldset><legend>{es ? 'Información de la vivienda' : 'Property information'}</legend>{field('property', es ? 'Vivienda que solicita' : 'Property applying for')}<div className="application-form-grid">{field('application-date', es ? 'Fecha de solicitud' : 'Application date', 'date', true)}{field('move-date', es ? 'Fecha deseada de mudanza' : 'Desired move-in date', 'date', true)}</div><label htmlFor="lease-term">{es ? 'Duración del contrato' : 'Lease duration'}<select id="lease-term" name="lease-term"><option value="">{es ? 'Seleccione una opción' : 'Choose an option'}</option><option>Month to month</option><option>6 months</option><option>12 months (1 year)</option><option>18 months</option><option>24 months (2 years)</option></select></label></fieldset><fieldset><legend>{es ? 'Información del solicitante' : 'Applicant information'}</legend>{field('name', es ? 'Nombre legal completo' : 'Full legal name', 'text', true, { autoComplete: 'name' })}<div className="application-form-grid">{field('email', 'Email', 'email', true, { autoComplete: 'email' })}{field('phone', es ? 'Teléfono móvil' : 'Mobile number', 'tel', true, { autoComplete: 'tel' })}</div><div className="application-form-grid">{field('dob', es ? 'Fecha de nacimiento' : 'Date of birth', 'date', true)}<label htmlFor="residency-status">{es ? 'Estado de ciudadanía/residencia' : 'Citizenship/residency status'}<select id="residency-status" name="residency-status"><option value="">{es ? 'Seleccione' : 'Select'}</option><option>US Citizen</option><option>Permanent Resident</option><option>Temporary Resident</option><option>Other</option></select></label></div></fieldset><fieldset><legend>{es ? 'Residencia y empleo' : 'Residence and employment'}</legend>{field('current-address', es ? 'Dirección actual' : 'Current address')}{field('previous-address', es ? 'Dirección anterior' : 'Previous address')}{field('employer', es ? 'Empleador actual' : 'Current employer')}<div className="application-form-grid">{field('monthly-income', es ? 'Ingresos brutos mensuales' : 'Monthly gross income', 'number', false, { min: 0, inputMode: 'decimal' })}<label htmlFor="number-occupants">{es ? 'Número de ocupantes' : 'Number of occupants'}<select id="number-occupants" name="number-occupants"><option value="">{es ? 'Seleccione' : 'Select'}</option>{[1, 2, 3, 4, 5, 6].map(number => <option key={number}>{number}</option>)}<option value="other">{es ? 'Otro' : 'Other'}</option></select></label></div></fieldset><fieldset><legend>{es ? 'Antecedentes e información adicional' : 'Background and additional information'}</legend><div className="application-form-grid">{field('credit-score', es ? 'Puntuación de crédito' : 'Credit score', 'number', false, { min: 300, max: 850, inputMode: 'numeric' })}<label htmlFor="evicted">{es ? '¿Alguna vez ha sido desalojado?' : 'Have you ever been evicted?'}<select id="evicted" name="evicted"><option value="">{es ? 'Seleccione' : 'Select'}</option><option>Yes</option><option>No</option></select></label></div><label htmlFor="convicted">{es ? '¿Alguna vez ha sido condenado por un delito?' : 'Have you ever been convicted of a crime?'}<select id="convicted" name="convicted"><option value="">{es ? 'Seleccione' : 'Select'}</option><option>Yes</option><option>No</option></select></label><label htmlFor="reason-moving">{es ? 'Motivo de la mudanza' : 'Reason for moving'}<textarea id="reason-moving" name="reason-moving" rows="2" /></label><label htmlFor="pets">{es ? 'Mascotas: tipo y raza' : 'Pets: type and breed'}<textarea id="pets" name="pets" rows="3" /></label><label htmlFor="emergency-contact">{es ? 'Contacto de emergencia' : 'Emergency contact'}<textarea id="emergency-contact" name="emergency-contact" rows="2" /></label><label htmlFor="references">{es ? 'Referencia principal' : 'Primary reference'}<textarea id="references" name="references" rows="2" /></label><label htmlFor="notes">{es ? 'Información adicional' : 'Additional notes'}<textarea id="notes" name="notes" rows="3" /></label></fieldset><section className="application-agreement"><h2>{es ? 'Confirmación y privacidad' : 'Acknowledgment and privacy'}</h2><p>{es ? 'Certifico que la información proporcionada es completa y precisa según mi leal saber y entender.' : 'I certify that the information provided is complete and accurate to the best of my knowledge.'}</p><label className="checkbox-label"><input name="agreement" type="checkbox" required /><span>{es ? 'He leído y acepto esta declaración.' : 'I have read and agree to this statement.'}</span></label><label className="checkbox-label"><input name="privacy-consent" type="checkbox" required /><span>{es ? 'Acepto la recopilación y el procesamiento de mi información para la revisión de la solicitud y la coordinación del alquiler.' : 'I consent to the collection and processing of my information for application review and rental coordination.'}</span></label><p className="application-privacy-link"><a href="/privacy-notice.html" onClick={navigateWithTransition}>{es ? 'Leer el aviso de privacidad' : 'Read the privacy notice'}</a></p></section><button className="application-submit" type="submit">{es ? 'Enviar solicitud' : 'Submit application'} <span aria-hidden="true">↗</span></button></form></main>
    <footer className="site-footer application-footer"><a className="footer-brand" href="/" onClick={navigateWithTransition} aria-label="Westbridge Properties home"><img src="/westbridge-wordmark.svg" alt="Westbridge Properties" width="158" height="40" /></a><a className="footer-application-link" href="/privacy-notice.html" onClick={navigateWithTransition}>{es ? 'Aviso de privacidad' : 'Privacy notice'}</a><span className="footer-copyright">© 2026 Westbridge Properties</span></footer>
  </div>;
}

const privacyContent = {
  en: {
    back: 'Back to home', language: 'Language', title: 'Privacy Notice', intro: 'This Privacy Notice explains how Westbridge Properties handles information collected through this website and through rental-related communications.', updated: 'Last updated: December 2, 2026', sections: [
      ['Information we may receive', 'We may receive information you choose to provide when you contact us by text message or email, submit feedback, ask about a rental, or use a linked rental application. This may include your name, contact details, message content, and information needed to evaluate or coordinate a rental inquiry.'],
      ['How we use information', 'We use information to respond to questions, communicate about listings and tours, coordinate rental services, review feedback, maintain the website, and protect the security and integrity of our services.'],
      ['Rental applications and service providers', 'If you follow a link to submit a rental application, the application may be processed by a third-party service or property owner. Information submitted there is also subject to that service’s or owner’s privacy notice. We may share information with service providers that help with hosting, communications, screening, payment processing, or rental coordination, only as reasonably needed for those purposes.'],
      ['Information sharing and sale', 'We do not sell personal information. We may disclose information when needed to provide requested services, comply with law, respond to lawful requests, prevent fraud or misuse, or protect the rights and safety of Westbridge Properties and others.'],
      ['Cookies and local storage', 'This website may use browser storage to remember preferences such as language and display theme. We do not use those preference settings to create advertising profiles. Your browser may also provide standard technical information to the hosting provider when you visit the site.'],
      ['Data security and retention', 'We use reasonable administrative and technical measures to protect information. We retain information only for as long as reasonably needed for the purposes described above, legal obligations, dispute resolution, and business records. No online system can be guaranteed completely secure.'],
      ['Your choices', 'You may contact us to ask about, correct, or request deletion of information you have provided, subject to legal and operational requirements. You can also control browser storage through your browser settings.'],
      ['Contact us', 'Questions about this notice or our privacy practices can be sent to katherineriordanppm@gmail.com or by text to 302 312-5230.']
    ], footer: '© 2026 Westbridge Properties'
  },
  es: {
    back: 'Volver al inicio', language: 'Idioma', title: 'Aviso de privacidad', intro: 'Este Aviso de privacidad explica cómo Westbridge Properties gestiona la información recopilada a través de este sitio web y de las comunicaciones relacionadas con el alquiler.', updated: 'Última actualización: 2 de diciembre de 2026', sections: [
      ['Información que podemos recibir', 'Podemos recibir la información que usted decide proporcionar cuando nos contacta por mensaje de texto o correo electrónico, comparte comentarios, pregunta sobre una vivienda o utiliza una solicitud de alquiler enlazada. Esto puede incluir su nombre, datos de contacto, el contenido de su mensaje y la información necesaria para evaluar o coordinar una consulta de alquiler.'],
      ['Cómo usamos la información', 'Usamos la información para responder preguntas, comunicarnos sobre viviendas y visitas, coordinar servicios de alquiler, revisar comentarios, mantener el sitio web y proteger la seguridad e integridad de nuestros servicios.'],
      ['Solicitudes de alquiler y proveedores de servicios', 'Si sigue un enlace para presentar una solicitud de alquiler, la solicitud puede ser procesada por un servicio externo o por el propietario de la vivienda. La información presentada allí también está sujeta al aviso de privacidad de ese servicio o propietario. Podemos compartir información con proveedores que ayudan con el alojamiento web, las comunicaciones, la evaluación, el procesamiento de pagos o la coordinación del alquiler, únicamente cuando sea razonablemente necesario para esos fines.'],
      ['Intercambio y venta de información', 'No vendemos información personal. Podemos divulgar información cuando sea necesario para prestar los servicios solicitados, cumplir con la ley, responder a solicitudes legales, prevenir fraude o uso indebido, o proteger los derechos y la seguridad de Westbridge Properties y de otras personas.'],
      ['Cookies y almacenamiento local', 'Este sitio puede utilizar el almacenamiento del navegador para recordar preferencias como el idioma y el tema visual. No usamos esas preferencias para crear perfiles publicitarios. Su navegador también puede proporcionar información técnica estándar al proveedor de alojamiento cuando visita el sitio.'],
      ['Seguridad y conservación', 'Usamos medidas administrativas y técnicas razonables para proteger la información. Conservamos la información solo durante el tiempo razonablemente necesario para los fines descritos, las obligaciones legales, la resolución de disputas y los registros comerciales. Ningún sistema en línea puede garantizar una seguridad absoluta.'],
      ['Sus opciones', 'Puede contactarnos para preguntar sobre la información que nos ha proporcionado, corregirla o solicitar su eliminación, sujeto a los requisitos legales y operativos. También puede controlar el almacenamiento del navegador desde la configuración de su navegador.'],
      ['Contáctenos', 'Las preguntas sobre este aviso o nuestras prácticas de privacidad pueden enviarse a katherineriordanppm@gmail.com o por mensaje de texto al 302 312-5230.']
    ], footer: '© 2026 Westbridge Properties'
  }
};

function PrivacyNotice() {
  const [theme, setTheme] = useState(() => localStorage.getItem('westbridge-theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('westbridge-language') || 'en');
  const [transitioning, setTransitioning] = useState(false);
  const copy = privacyContent[language];
  const navigateWithTransition = event => {
    const href = event.currentTarget.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('sms:') || href.startsWith('tel:') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setTransitioning(true);
    window.setTimeout(() => { window.location.href = href; }, 120);
  };
  useEffect(() => { localStorage.setItem('westbridge-theme', theme); document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { localStorage.setItem('westbridge-language', language); document.documentElement.lang = language; document.title = `${copy.title} | Westbridge Properties`; }, [language, copy.title]);
  useEffect(() => {
    const loader = document.getElementById('loading-screen');
    if (!loader) return undefined;
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 220);
    return undefined;
  }, []);
  return <div className={`site-shell ${theme}-mode privacy-page`}>
    <PageTransitionOverlay visible={transitioning} /><header className="site-header privacy-header"><a className="privacy-back" href="/" onClick={navigateWithTransition}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5m0 0 7-7m-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg><span>{copy.back}</span></a></header>
    <main className="privacy-main"><article className="privacy-card"><p className="kicker">Westbridge Properties</p><h1>{copy.title}</h1><p className="privacy-intro">{copy.intro}</p><p className="privacy-updated">{copy.updated}</p><div className="privacy-sections">{copy.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div></article></main>
    <footer className="site-footer privacy-footer"><a className="footer-brand" href="/" aria-label="Westbridge Properties home"><img src="/westbridge-wordmark.svg" alt="Westbridge Properties" width="158" height="40" /></a><span className="footer-copyright">{copy.footer}</span></footer>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('westbridge-theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('westbridge-language') || 'en');
  const [feedbackStatus, setFeedbackStatus] = useState('idle');
  const [videoReady, setVideoReady] = useState(false);
  const [heroVideoIndex, setHeroVideoIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const heroVideoRef = useRef(null);
  const t = translations[language];
  const closeMenu = () => setMenuOpen(false);
  const navigateWithTransition = event => {
    const href = event.currentTarget.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('sms:') || href.startsWith('tel:') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setTransitioning(true);
    window.setTimeout(() => { window.location.href = href; }, 420);
  };
  const handleExperienceSubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set('form-name', 'share-experience');
    setFeedbackStatus('sending');
    if (import.meta.env.DEV) {
      try {
        const saved = JSON.parse(localStorage.getItem('westbridge-feedback-preview') || '[]');
        saved.push({ name: data.get('name'), experience: data.get('experience'), submittedAt: new Date().toISOString() });
        localStorage.setItem('westbridge-feedback-preview', JSON.stringify(saved));
        form.reset();
        setFeedbackStatus('success');
      } catch {
        setFeedbackStatus('error');
      }
      return;
    }
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() });
      if (!response.ok) throw new Error('Feedback submission failed');
      form.reset();
      setFeedbackStatus('success');
    } catch {
      setFeedbackStatus('error');
    }
  };
  const navLinks = [
    { href: '#home', label: t.nav.home, icon: 'home' },
    { href: '#rentals-section', label: t.nav.rentals, icon: 'pin' },
    { href: '#services', label: t.nav.services, icon: 'services' },
    { href: '#why-westbridge', label: t.nav.about, icon: 'about' },
    { href: '#rental-process', label: t.nav.process, icon: 'process' },
    { href: '#rental-faq', label: t.nav.faq, icon: 'help' },
    { href: '#contact', label: t.nav.contact, icon: 'contact', contact: true }
  ];
  useEffect(() => {
    if (!menuOpen) return undefined;
    const handlePointerDown = event => {
      if (!event.target.closest?.('.site-nav') && !event.target.closest?.('.menu-toggle')) closeMenu();
    };
    const handleKeyDown = event => { if (event.key === 'Escape') closeMenu(); };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = event => setPrefersReducedMotion(event.matches);
    preference.addEventListener?.('change', updatePreference);
    return () => preference.removeEventListener?.('change', updatePreference);
  }, []);
  useEffect(() => {
    const loader = document.getElementById('loading-screen');
    if (!loader) return undefined;
    const hideTimer = window.setTimeout(() => {
      loader.classList.add('is-hidden');
      window.setTimeout(() => loader.remove(), 220);
    }, 560);
    return () => window.clearTimeout(hideTimer);
  }, []);
  useEffect(() => { localStorage.setItem('westbridge-theme', theme); document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { localStorage.setItem('westbridge-language', language); document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return undefined;
    if (prefersReducedMotion) {
      video.pause();
      return undefined;
    }
    const startVideo = () => { if (video.paused) video.play().catch(() => {}); };
    startVideo();
    const resumeVideo = () => { if (document.visibilityState === 'visible' && video.paused) video.play().catch(() => {}); };
    document.addEventListener('visibilitychange', resumeVideo);
    window.addEventListener('pageshow', resumeVideo);
    return () => {
      document.removeEventListener('visibilitychange', resumeVideo);
      window.removeEventListener('pageshow', resumeVideo);
    };
  }, [heroVideoIndex, prefersReducedMotion]);
  return <div className={`site-shell ${theme}-mode`}>
    <PageTransitionOverlay visible={transitioning} />
    <header className="site-header"><a className="brand" href="#home" onClick={closeMenu} aria-label="Westbridge Properties home"><img className="brand-mark" src="/westbridge-wordmark.svg" alt="Westbridge Properties" width="180" height="45" fetchPriority="high" decoding="async" /></a><div className="header-right"><button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={language === 'es' ? 'Abrir navegación' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}><span className="sr-only">{language === 'es' ? 'Alternar navegación' : 'Toggle navigation'}</span><span /><span /><span /></button><nav id="site-nav" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label={language === 'es' ? 'Navegación principal' : 'Main navigation'}>{navLinks.map(link => <a key={link.href} className={`nav-link${link.contact ? ' nav-contact' : ''}`} href={link.href} onClick={closeMenu}><NavIcon name={link.icon} /><span>{link.label}</span></a>)}<div className="language-switch" role="group" aria-label={t.nav.language}><button type="button" className={language === 'en' ? 'is-selected' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>English</button><button type="button" className={language === 'es' ? 'is-selected' : ''} aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>Español</button></div></nav></div></header>
    <main>
      <section className="hero legacy-hero" id="home"><video ref={heroVideoRef} key={heroVideoIndex} className={`hero-background-video ${videoReady ? 'is-ready' : ''}`} autoPlay={!prefersReducedMotion} muted playsInline preload={prefersReducedMotion ? 'metadata' : 'auto'} poster="/westbridge-hero-poster.webp" aria-hidden="true" onCanPlay={() => setVideoReady(true)} onError={() => setVideoReady(false)} onEnded={() => { setVideoReady(false); setHeroVideoIndex(index => (index + 1) % heroVideos.length); }}><source src={heroVideos[heroVideoIndex]} type="video/mp4" /></video><div className="hero-copy"><p className="kicker">{t.kicker}</p><h1>Westbridge <em>Properties</em></h1><p className="hero-intro">{t.heroIntro}</p><p className="hero-detail">{t.heroDetail}</p></div></section>
      <details className="market-dropdown market-dropdown-hero" id="rentals-section"><summary className="market-toggle"><span className="market-label-group"><svg className="market-location-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="10" r="2.7" stroke="currentColor" strokeWidth="1.7"/></svg><span className="market-label">{t.market}</span></span><span className="market-chevron" aria-hidden="true" /></summary><div className="market-dropdown-content"><ul className="state-grid">{stateNames[language].map(state => <li key={state}>{state}</li>)}</ul></div></details>
      <section className="brand-phrases" aria-label={t.valuesLabel}><ul>{t.phrases.map(phrase => <li key={phrase}>{phrase}</li>)}</ul></section>
      <section className="services-section" id="services" aria-labelledby="services-title"><h2 id="services-title">{t.servicesTitle}</h2><div className="services-grid">{t.services.map((service, index) => <article key={service}><span>{String(index + 1).padStart(2, '0')}</span><h3>{service}</h3></article>)}</div></section>
      <section className="why-westbridge" id="why-westbridge" aria-labelledby="why-westbridge-title"><h2 id="why-westbridge-title">{t.whyTitle}</h2><ul className="why-westbridge-grid">{t.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul></section>
      <section className="rental-process" id="rental-process" aria-labelledby="rental-process-title"><div className="rental-process-heading"><h2 id="rental-process-title">{t.processTitle}</h2></div><div className="rental-process-steps">{t.process.map(([title, description], index) => <article key={title}><span className="rental-process-number">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="application-fee-section" id="application-fee" aria-labelledby="application-fee-title"><div className="content-section-heading"><h2 id="application-fee-title">{t.feeTitle}</h2><p>{t.feeLead}</p></div><div className="application-fee-grid">{t.fee.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="applicant-feedback" id="applicant-feedback" aria-labelledby="applicant-feedback-title"><div className="content-section-heading"><h2 id="applicant-feedback-title">{t.testimonialsTitle}</h2><p>{t.testimonialsLead}</p></div><div className="testimonials-grid">{t.testimonials.map(([name, quote, date]) => <figure key={name}><blockquote>{quote}</blockquote><figcaption><span>{name}</span><time dateTime={date}>{new Intl.DateTimeFormat(language === 'es' ? 'es-US' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(`${date}T12:00:00`))}</time></figcaption></figure>)}</div></section>
      <section className="rental-faq" id="rental-faq" aria-labelledby="rental-faq-title"><div className="content-section-heading"><h2 id="rental-faq-title">{t.faqTitle}</h2></div><div className="rental-faq-list">{t.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      <section className="share-experience" id="share-experience" aria-labelledby="share-experience-title"><div className="share-experience-copy"><h2 id="share-experience-title">{t.shareTitle}</h2><p>{t.shareLead}</p></div><form className="share-experience-form" name="share-experience" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleExperienceSubmit}><input type="hidden" name="form-name" value="share-experience" /><label>{t.name}<input name="name" type="text" autoComplete="name" placeholder={t.namePlaceholder} required /></label><label>{t.experience}<textarea name="experience" rows="4" placeholder={t.experiencePlaceholder} required /></label><p className="honeypot-field" aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex="-1" autoComplete="off" /></label></p><button type="submit" disabled={feedbackStatus === 'sending'}>{feedbackStatus === 'sending' ? t.shareSending : t.shareButton}</button>{feedbackStatus === 'success' && <p className="feedback-thanks" role="status" aria-live="polite"><span aria-hidden="true">✓</span>{t.shareThanks}</p>}{feedbackStatus === 'error' && <p className="feedback-error" role="alert">{t.shareError}</p>}<img className="experience-keepsake" src="/westbridge-halloween-keepsake.webp" alt={t.footerAlt} loading="lazy" decoding="async" /></form></section>
      <section className="contact-info" id="contact" aria-labelledby="contact-info-title"><div><h2 className="section-label" id="contact-info-title">{t.contactTitle}</h2></div><div className="contact-info-links"><a href="sms:+13023125230"><svg className="contact-detail-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7"/><path d="M9 6h6M11 18h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg><div className="contact-copy"><span>{t.textLabel}</span><strong>302 312-5230</strong></div></a><a href="mailto:katherineriordanppm@gmail.com"><svg className="contact-detail-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 5h18v14H3zM3.5 6l8.5 7 8.5-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg><div className="contact-copy"><span>{t.emailLabel}</span><strong>katherineriordanppm@gmail.com</strong></div></a></div></section>
    </main>
    <footer className="site-footer"><div className="footer-topline"><a className="footer-brand" href="#home" aria-label="Westbridge Properties home"><img src="/westbridge-wordmark.svg" alt="Westbridge Properties" width="160" height="40" loading="lazy" decoding="async" /></a></div><div className="footer-partners" aria-label={language === 'es' ? 'Organizaciones profesionales' : 'Professional organizations'}><div className="footer-partner-card footer-partner-naa"><img src="/partner-logos/national-apartment-association.png" alt="National Apartment Association" width="1581" height="700" loading="lazy" decoding="async" /></div><div className="footer-partner-card footer-partner-hud"><img src="/partner-logos/hud.png" alt="U.S. Department of Housing and Urban Development seal" width="611" height="611" loading="lazy" decoding="async" /></div><div className="footer-partner-card footer-partner-nahro"><img src="/partner-logos/nahro.png" alt="National Association of Housing and Redevelopment Officials (NAHRO)" width="152" height="70" loading="lazy" decoding="async" /></div><div className="footer-partner-card footer-partner-clpha"><div className="footer-partner-clpha-mark"><img src="/partner-logos/clpha.png" alt="Council of Large Public Housing Authorities" width="900" height="900" loading="lazy" decoding="async" /></div></div></div><div className="footer-legal-links"><a href="/privacy-notice.html" onClick={navigateWithTransition}>{language === 'es' ? 'Aviso de privacidad' : 'Privacy notice'}</a></div><span className="footer-copyright">© 2026 Westbridge Properties</span></footer>
    <a className="floating-apply" href={language === 'es' ? '/apply.html?lang=es' : '/apply.html'} onClick={navigateWithTransition}>{t.applyButton} <span aria-hidden="true">↗</span></a>
  </div>;
}
createRoot(document.getElementById('root')).render(window.location.pathname === '/privacy-notice.html' || window.location.pathname === '/privacy-notice' ? <PrivacyNotice /> : window.location.pathname === '/apply.html' || window.location.pathname === '/apply' ? <ApplicationPage /> : <App />);
