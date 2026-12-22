import { useEffect, useRef, useState } from "react";

const EMAIL = "dlokesh192024@gmail.com";
const PHONE = "79755 63125";
const WHATSAPP = "917975563125"; // India (+91) number, for the wa.me link

const SKILLS = ["Problem Solving", "Skill Development", "Frontend & Backend Development", "Full-Stack Development", "AI-Powered Development"];

// "Connect" button in the top bar. Opens a small box with the email and WhatsApp.
export default function ConnectMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div className="connect" ref={box}>
      <button type="button" className="connect-btn" aria-expanded={open} aria-controls="connect-box" onClick={() => setOpen((o) => !o)}>
        Connect
      </button>
      {open && (
        <div id="connect-box" className="connect-box glass" role="dialog" aria-label="Contact Team Innovix">
          <p className="connect-title">Build a website or app with Team Innovix</p>
          <p className="connect-tuition">🎓 Tuitions and classes are available too. Connect with us to learn more.</p>
          <a className="connect-row" href={`mailto:${EMAIL}?subject=I%20want%20to%20build%20a%20web%20application`}>
            <span aria-hidden="true">✉</span>
            <span><strong>Email</strong><br />{EMAIL}</span>
          </a>
          <a className="connect-row wa" href={`https://wa.me/${WHATSAPP}?text=Hi%20Team%20Innovix%2C%20I%20want%20to%20build%20a%20web%20application`} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">💬</span>
            <span><strong>WhatsApp</strong><br />{PHONE}</span>
          </a>
          <p className="connect-skills">{SKILLS.join(" | ")} |</p>
        </div>
      )}
    </div>
  );
}
