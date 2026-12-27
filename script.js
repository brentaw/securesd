{
/* Contact form setup.
   The form opens the visitor's email app with the message filled in, addressed
   to the leads inbox. The address is stored in pieces and only put together when
   a person clicks or sends, so bots that scan the page for addresses don't find it.
   FORM_ENDPOINT stays empty unless you later choose a form service. */
const FORM_ENDPOINT = "";
const MAIL_PARTS = ["net", "securesd", "leads"];
const contactEmail = () => MAIL_PARTS[2] + "\u0040" + MAIL_PARTS[1] + "." + MAIL_PARTS[0];
const MIN_SECONDS = 4; // sends faster than this after the page loads are treated as bots
const loadedAt = Date.now();

const icon = (d) => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#0f0e17"/>${d}</svg>`;
const services = [
  {t:"Fractional CISO", i:'<path d="M20 8 10 12v7c0 6 4.3 10.8 10 12.2 5.7-1.4 10-6.2 10-12.2v-7z" fill="#d9d2ff"/><path d="M20 13v15c3.5-1.2 6-4.6 6-8.7v-4.6z" fill="#8b6cff"/>',
   p:"A senior owner for your security program who reports to founders and the board.",
   l:["Security strategy and roadmap","Board and audit committee reporting","Policy, risk register and metrics","Vendor, MSP and MSSP oversight"]},
  {t:"Fractional CIO and IT leadership", i:'<rect x="9" y="11" width="22" height="14" rx="2" fill="#d9d2ff"/><path d="M16 29h8M20 25v4" stroke="#d9d2ff" stroke-width="2.5" stroke-linecap="round"/><path d="M13 21l4-4 3 3 6-6" stroke="#8b6cff" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
   p:"Run IT like a well-managed service, with clear SLAs and less spend.",
   l:["Help desk, devices and onboarding","Microsoft 365, Okta and Entra ID","MSP accountability to SLAs","Cloud and license cost reviews"]},
  {t:"M&A and private equity diligence", i:'<circle cx="18" cy="18" r="8" fill="none" stroke="#d9d2ff" stroke-width="3"/><path d="m24 24 7 7" stroke="#8b6cff" stroke-width="3.5" stroke-linecap="round"/>',
   p:"Find security risk before a deal closes, and fix it after.",
   l:["Pre-deal security diligence","Findings ranked for the deal team","Post-close security uplift plan","Portfolio security leadership"]},
  {t:"AI and LLM security", i:'<rect x="11" y="11" width="18" height="18" rx="4" fill="#d9d2ff"/><path d="M15 6v5M20 6v5M25 6v5M15 29v5M20 29v5M25 29v5M6 15h5M6 20h5M6 25h5M29 15h5M29 20h5M29 25h5" stroke="#d9d2ff" stroke-width="2"/><circle cx="20" cy="20" r="4" fill="#8b6cff"/>',
   p:"Ship AI features and agents your customers and auditors can trust.",
   l:["AI security baseline","Third-Party AI and agent risk review","Agent identity and scoped tokens","AI usage policy for product and staff"]},
  {t:"Compliance and audit readiness", i:'<rect x="11" y="8" width="18" height="24" rx="3" fill="#d9d2ff"/><path d="m15 20 4 4 7-8" stroke="#8b6cff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
   p:"Get through audits and customer security reviews without derailing the team.",
   l:["SOC 2 and ISO 27001 programs","PCI DSS, HIPAA and SOX ITGC","Customer security questionnaires","Third-party risk management"]},
  {t:"Incident response readiness", i:'<path d="M20 8 8 30h24z" fill="#d9d2ff"/><path d="M20 16v7" stroke="#8b6cff" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="27" r="1.8" fill="#8b6cff"/>',
   p:"Know who does what in the first hour of an incident, before you need to.",
   l:["Incident response plan and playbooks","Tabletop exercises with leadership","Detection and escalation review","Hands-on incident command"]}
];
document.getElementById("svc").innerHTML = services.map(s =>
  `<article class="svc">${icon(s.i)}<h3>${s.t}</h3><p>${s.p}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("");

const tiers = [
  {t:"Advisory", h:"Up to 8 hours a month", w:20, p:"Founder and board-level guidance, quarterly risk reporting, and on-call help with security and IT questions. A low-commitment way to start."},
  {t:"Core vCISO / vCIO", h:"16 to 20 hours a month", w:50, p:"Own the security program: SOC 2 or ISO 27001 audit support, customer security reviews, policy and roadmap, vendor and MSP oversight, board reporting. IT leadership can be included."},
  {t:"Embedded", h:"30 to 40 hours a month", w:100, p:"Heavy lift for an active audit, fundraise, acquisition or IPO prep, or an interim leadership seat. Includes hands-on build work and a handoff plan to a full-time hire."}
];
document.getElementById("tiers").innerHTML = tiers.map(x =>
  `<div class="tier"><h3>${x.t}</h3><div class="hrs">${x.h}</div><div class="bar"><i data-w="${x.w}"></i></div><p>${x.p}</p></div>`).join("");

document.querySelectorAll(".bar i").forEach(i => { i.style.width = i.dataset.w + "%"; });

const steps = [
  {b:"Intro call", s:"A short conversation about where you are and what's coming up."},
  {b:"Assess", s:"A fast read of your program, controls, vendors and open customer asks."},
  {b:"Roadmap", s:"A prioritized plan tied to your audits, deals and budget."},
  {b:"Lead and deliver", s:"I own the program and keep leadership and the board informed."}
];
document.getElementById("steps").innerHTML = steps.map(x => `<li><b>${x.b}</b><span>${x.s}</span></li>`).join("");

const figs = [
  {b:"1 → 18", s:"Security team creation, through the IPO and acquisition"},
  {b:"20%+", s:"Cloud spend reduction, about $550K a year (~20%)"},
  {b:"50%", s:"Faster incident resolution through automation"},
  {b:"40% → <5%", s:"Malicious activity on a 200M-user platform"}
];
document.getElementById("figs").innerHTML = figs.map(x => `<div class="fig"><b>${x.b}</b><span>${x.s}</span></div>`).join("");

const fw = ["SOC 2","ISO 27001","PCI DSS","HIPAA","SOX ITGC","GDPR","CCPA","NIST CSF","DoD IL4"];
document.getElementById("fw").innerHTML = fw.map(x => `<li>${x}</li>`).join("");

const yr = document.getElementById("yr");
yr.textContent = String(new Date().getFullYear());

const form = document.getElementById("form");
let touched = false; // set by a real keypress, tap or click inside the form
["keydown","pointerdown","input"].forEach(ev => form.addEventListener(ev, () => { touched = true; }, { once:true }));

document.querySelectorAll(".reveal").forEach(b => {
  b.addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = "mailto:" + contactEmail();
    a.textContent = contactEmail();
    b.replaceWith(a);
    a.focus();
  });
});
const status = document.getElementById("f-status");
const send = document.getElementById("f-send");
const val = (id) => document.getElementById(id).value.trim();
const say = (msg, cls) => { status.textContent = msg; status.className = "status " + (cls || ""); };

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const tooFast = (Date.now() - loadedAt) / 1000 < MIN_SECONDS;
  if (val("f-hp") || tooFast || !touched) { form.reset(); say("Thanks, your message is on its way."); return; }
  const name = val("f-name"), email = val("f-email"), msg = val("f-msg");
  if (!name || !email || !msg) { say("Please add your name, email and a short message.", "err"); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say("That email address doesn't look complete.", "err"); return; }
  const company = val("f-company"), topic = val("f-topic");

  if (FORM_ENDPOINT) {
    send.disabled = true; say("Sending…");
    try {
      const r = await fetch(FORM_ENDPOINT, { method:"POST", headers:{ Accept:"application/json" }, body:new FormData(form) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset(); say("Thanks, your message is on its way. I'll be in touch soon.", "ok");
    } catch (err) {
      say("Your message didn't go through. Please try again in a minute, or reach me on LinkedIn.", "err");
    } finally { send.disabled = false; }
    return;
  }

  const subject = "Secure SD inquiry: " + topic;
  const body = `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\nTopic: ${topic}\n\n${msg}`;
  window.location.href = "mailto:" + contactEmail() + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  say("Your email app should open with this message ready to send. If it doesn't, please email " + contactEmail() + ".");
});
}
