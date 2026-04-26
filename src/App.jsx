import React from "react";

const WHATSAPP_NUMBER = "56937221618";
const WHATSAPP_TEXT = encodeURIComponent("Hola ConectaTEL, quiero cotizar un servicio");
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;
const LOGO_SRC = "/logo.png";

const services = [
  {
    title: "Cámaras de Seguridad",
    image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=900&q=80",
    icon: "🛡️",
    description:
      "Instalación de sistemas de cámaras CCTV de alta calidad para proteger lo que más te importa. Monitoreo desde tu celular 24/7.",
  },
  {
    title: "Soporte de Internet",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
    icon: "📶",
    description:
      "Configuración, optimización y solución de problemas de tu conexión a Internet. Navega sin interrupciones.",
  },
  {
    title: "Electricidad",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
    icon: "⚡",
    description:
      "Instalaciones eléctricas, reparaciones y mantenciones seguras y certificadas para tu hogar o negocio.",
  },
];

const css = `
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #f4f8ff; color: #081b35; }
  .page { min-height: 100vh; background: #f4f8ff; }

  .header {
    height: 92px;
    background: #061728;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 48px;
    color: white;
  }
  .logo-header { height: 64px; object-fit: contain; }
  .nav { display: flex; gap: 42px; align-items: center; }
  .nav a { color: white; text-decoration: none; font-weight: 700; font-size: 15px; position: relative; }
  .nav a.active::after { content: ""; position: absolute; left: 0; bottom: -18px; width: 46px; height: 3px; background: #0b86ff; border-radius: 10px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; background: #087bff; color: white; text-decoration: none; font-weight: 800; padding: 15px 25px; border-radius: 8px; box-shadow: 0 12px 28px rgba(8,123,255,.28); }

  .hero {
    min-height: 520px;
    position: relative;
    overflow: hidden;
    background:
      linear-gradient(90deg, rgba(4,18,34,.94) 0%, rgba(4,18,34,.70) 48%, rgba(4,18,34,.90) 100%),
      url("https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1800&q=80") center/cover;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: white;
    padding: 60px 24px;
  }
  .hero::before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 25% 45%, rgba(0,132,255,.28), transparent 26%), radial-gradient(circle at 75% 45%, rgba(0,132,255,.22), transparent 28%); pointer-events: none; }
  .hero-inner { position: relative; z-index: 2; max-width: 960px; }
  .hero-logo { width: 390px; max-width: 78vw; margin-bottom: 18px; filter: drop-shadow(0 16px 35px rgba(0,0,0,.45)); }
  .hero h1 { display:none; }
  .hero h2 { font-size: clamp(30px, 4vw, 44px); margin: 18px 0 8px; font-weight: 900; line-height: 1.16; }
  .hero h2 span { display: block; color: #0b86ff; }
  .hero p { font-size: 21px; margin: 12px 0 28px; color: #eef5ff; }

  .section { max-width: 1180px; margin: 0 auto; padding: 56px 28px; }
  .eyebrow { text-align: center; color: #087bff; font-size: 14px; font-weight: 900; letter-spacing: 1px; margin-bottom: 8px; }
  .section-title { text-align: center; font-size: clamp(28px,4vw,36px); margin: 0 0 34px; font-weight: 900; color: #071b35; }
  .section-title::after { content:""; display:block; width:64px; height:3px; background:#087bff; border-radius:10px; margin:12px auto 0; }

  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
  .service-card { background: white; border-radius: 14px; overflow: hidden; box-shadow: 0 14px 30px rgba(8,27,53,.12); border: 1px solid #e6eef8; transition: .2s ease; }
  .service-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(8,27,53,.16); }
  .service-image { width:100%; height:205px; object-fit:cover; display:block; }
  .service-body { text-align:center; padding: 0 28px 28px; }
  .service-icon { width:62px; height:62px; border-radius:50%; background:#087bff; color:white; display:grid; place-items:center; font-size:28px; margin:-31px auto 18px; position:relative; z-index:2; box-shadow:0 10px 22px rgba(8,123,255,.28); }
  .service-card h3 { margin:0 0 14px; font-size:22px; font-weight:900; color:#071b35; }
  .service-card p { margin:0 0 20px; color:#1d344f; font-size:15px; line-height:1.55; }
  .service-card a { color:#087bff; font-weight:900; text-decoration:none; }

  .about-card { display:grid; grid-template-columns: 1fr 1.18fr; gap:42px; align-items:center; background:linear-gradient(135deg,#ffffff,#eef6ff); border-radius:16px; padding:48px 58px; box-shadow:0 14px 34px rgba(8,27,53,.10); border:1px solid #e6eef8; }
  .about-logo { width:390px; max-width:100%; }
  .about-title-small { color:#087bff; font-size:14px; font-weight:900; margin-bottom:8px; }
  .about-card h2 { margin:0 0 16px; font-size:30px; line-height:1.18; font-weight:900; }
  .about-card p { color:#1d344f; line-height:1.6; margin:0 0 16px; font-size:16px; }
  .about-note { color:#087bff !important; font-weight:900; }

  .cta-band { background: linear-gradient(90deg, rgba(4,18,34,.95), rgba(7,76,143,.92)), url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1500&q=80") center/cover; color:white; padding:34px 28px; }
  .cta-inner { max-width:1180px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; gap:24px; }
  .cta-left { display:flex; align-items:center; gap:20px; }
  .wa-circle { width:72px; height:72px; border-radius:50%; background:#087bff; display:grid; place-items:center; font-size:34px; box-shadow:0 12px 28px rgba(8,123,255,.35); }
  .cta-band h3 { margin:0 0 6px; font-size:23px; font-weight:900; }
  .cta-band p { margin:0; color:#e8f2ff; }

  .footer { background:#061728; color:white; padding:42px 28px 18px; }
  .footer-inner { max-width:1180px; margin:0 auto; display:grid; grid-template-columns:1.3fr .8fr 1fr 1fr; gap:38px; }
  .footer-logo { width:250px; max-width:100%; margin-bottom:14px; }
  .footer p, .footer li { color:#c9d7e8; line-height:1.5; }
  .footer h4 { margin:0 0 14px; font-size:17px; }
  .footer ul { list-style:none; padding:0; margin:0; }
  .footer li { margin-bottom:10px; }
  .socials { display:flex; gap:12px; margin-top:16px; }
  .socials span { width:38px; height:38px; border-radius:50%; border:1px solid rgba(255,255,255,.28); display:grid; place-items:center; }
  .copyright { max-width:1180px; margin:28px auto 0; border-top:1px solid rgba(255,255,255,.16); padding-top:16px; text-align:center; color:#91a4bb; font-size:14px; }

  @media (max-width: 900px) {
    .header { height:auto; padding:18px 22px; flex-wrap:wrap; }
    .logo-header { height:54px; }
    .nav { order:3; width:100%; justify-content:center; gap:22px; flex-wrap:wrap; margin-top:10px; }
    .nav a.active::after { display:none; }
    .services-grid { grid-template-columns:1fr; }
    .about-card { grid-template-columns:1fr; padding:34px 24px; text-align:center; }
    .cta-inner { flex-direction:column; text-align:center; }
    .cta-left { flex-direction:column; }
    .footer-inner { grid-template-columns:1fr; text-align:center; }
    .socials { justify-content:center; }
  }
  @media (max-width: 520px) {
    .header { justify-content:center; }
    .top-whatsapp { width:100%; }
    .hero { min-height:520px; }
    .hero-logo { width:260px; }
    .btn { width:100%; }
  }
`;

export default function App() {
  return (
    <main className="page">
      <style>{css}</style>

      <header className="header">
        <img src={LOGO_SRC} alt="ConectaTEL" className="logo-header" />
        <nav className="nav">
          <a href="#inicio" className="active">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Quiénes somos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn top-whatsapp">💬 +56 9 3722 1618</a>
      </header>

      <section id="inicio" className="hero">
        <div className="hero-inner">
          <img src={LOGO_SRC} alt="ConectaTEL" className="hero-logo" />
          <h2>Seguridad, Internet y Electricidad<span>para tu hogar y negocio</span></h2>
          <p>Soluciones confiables para tu hogar o negocio.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn">💬 Escríbenos por WhatsApp</a>
        </div>
      </section>

      <section id="servicios" className="section">
        <div className="eyebrow">NUESTROS SERVICIOS</div>
        <h2 className="section-title">Soluciones que se adaptan a tus necesidades</h2>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <img src={service.image} alt={service.title} className="service-image" />
              <div className="service-body">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Más información →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="nosotros" className="section">
        <div className="about-card">
          <div><img src={LOGO_SRC} alt="ConectaTEL" className="about-logo" /></div>
          <div>
            <div className="about-title-small">¿QUIÉNES SOMOS?</div>
            <h2>Comprometidos con tu seguridad y tranquilidad</h2>
            <p>En ConectaTEL entregamos soluciones profesionales en seguridad, conectividad y electricidad, combinando experiencia, calidad y atención personalizada.</p>
            <p className="about-note">Tu confianza es nuestra mejor conexión.</p>
          </div>
        </div>
      </section>

      <section id="contacto" className="cta-band">
        <div className="cta-inner">
          <div className="cta-left">
            <div className="wa-circle">💬</div>
            <div>
              <h3>¿Necesitas asesoría o cotizar un servicio?</h3>
              <p>Escríbenos por WhatsApp y te responderemos a la brevedad.</p>
            </div>
          </div>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn">💬 +56 9 3722 1618</a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <img src={LOGO_SRC} alt="ConectaTEL" className="footer-logo" />
            <p>Seguridad, Internet y Electricidad para tu hogar y negocio.</p>
            <div className="socials"><span>f</span><span>◎</span><span>☏</span></div>
          </div>
          <div><h4>Enlaces</h4><ul><li>Inicio</li><li>Servicios</li><li>Quiénes somos</li><li>Contacto</li></ul></div>
          <div><h4>Servicios</h4><ul><li>Cámaras de Seguridad</li><li>Soporte de Internet</li><li>Electricidad</li></ul></div>
          <div><h4>Contacto</h4><ul><li>💬 +56 9 3722 1618</li><li>✉ conectatel.contacto@gmail.com</li><li>📍 Santiago, Chile</li></ul></div>
        </div>
        <div className="copyright">© 2025 ConectaTEL. Todos los derechos reservados.</div>
      </footer>
    </main>
  );
}
