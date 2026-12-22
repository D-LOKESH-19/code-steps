const EMAIL = "dlokesh192024@gmail.com";
const SERVICES = ["Custom portfolios", "Landing pages", "Web applications", "Software"];

// Site footer: who built this site and how to contact them.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-card glass">
        <div className="footer-about">
          <p className="footer-brand">
            <span className="logo" aria-hidden="true">{"</>"}</span> Developed by <strong>Team Innovix</strong>
          </p>
          <p>
            Want a website or an app built? Connect with us. We build custom portfolios, landing pages, web applications and software, and we deliver them to you ready to use.
          </p>
          <p>🎓 Tuitions and classes are available too. Connect with us to learn more.</p>
        </div>
        <div className="footer-services">
          <h2>What we build</h2>
          <ul>
            {SERVICES.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="footer-contact">
          <h2>Contact us</h2>
          <a className="btn primary" href={`mailto:${EMAIL}?subject=I%20want%20to%20build%20a%20web%20application`}>✉ Email us</a>
          <a className="footer-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Team Innovix. All rights reserved.</p>
    </footer>
  );
}
