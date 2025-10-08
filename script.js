
// Content for tabs
const SKILLS = {
  Design: ["Branding","Illustration","Layout","Color Theory","Motion Graphics"],
  Tools: ["Photoshop","Illustrator","Figma","Procreate","CapCut"],
  Code: ["HTML/CSS","JavaScript","React","Java (OOP)","Processing"],
  Cybersecurity: ["Networking basics","Linux","Shell","Risk & Controls","Documentation"]
};

// Helpers
const $ = (q, ctx=document) => ctx.querySelector(q);
const $$ = (q, ctx=document) => Array.from(ctx.querySelectorAll(q));

// Theme toggle
$('#themeToggle').addEventListener('click', () => document.body.classList.toggle('dark'));

// Mobile menu
$('#menuToggle')?.addEventListener('click', () => $('#navLinks').classList.toggle('show'));
$$('#navLinks a').forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('show')));

// Footer year
$('#year').textContent = new Date().getFullYear();

// Tabs render
function renderSkills(tab='Design'){
  const wrap = $('#tabContent');
  wrap.innerHTML = SKILLS[tab].map(i => `<span class="chip">${i}</span>`).join('');
  $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
}
$$('.tab').forEach(b => b.addEventListener('click', () => renderSkills(b.dataset.tab)));
renderSkills();

// Contact form (demo)
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! This demo form does not send emails yet. Connect Formspree or EmailJS.');
  e.target.reset();
});

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.15 });
$$('.reveal').forEach(el => io.observe(el));
