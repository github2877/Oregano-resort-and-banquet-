// Images: loaded from Unsplash; falls back to a green block if offline
const IMG = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
document.querySelectorAll('img[data-src]').forEach(img => {
  img.src = IMG(img.dataset.src);
  img.loading = 'lazy';
  img.onerror = () => { img.style.display = 'none'; };
});

// Nav
const nav = document.getElementById('nav'), menu = document.getElementById('menu');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 60));
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
menu.onclick = () => menu.classList.remove('open');
document.getElementById('yr').textContent = new Date().getFullYear();

// Event cards pre-fill the form
document.querySelectorAll('.card').forEach(c => c.querySelector('.link').onclick = () => {
  document.getElementById('eventSelect').value = c.dataset.event;
  document.getElementById('prebooking').scrollIntoView();
});

// Form
const form = document.getElementById('form'), msg = document.getElementById('msg');
document.getElementById('date').min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(f => {
    const bad = !f.value.trim() ||
      (f.name === 'phone' && !/^[6-9]\d{9}$/.test(f.value.replace(/\D/g, '').slice(-10))) ||
      (f.type === 'email' && !f.checkValidity());
    f.classList.toggle('bad', bad);
    if (bad) ok = false;
  });
  if (!ok) { msg.style.color = '#d33'; msg.textContent = 'Please complete the highlighted fields.'; return; }

  const data = Object.fromEntries(new FormData(form));
  data.submittedAt = new Date().toISOString();

  // TODO: replace with your backend / form service, e.g.
  // fetch('https://formspree.io/f/YOUR_ID', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)})
  try {
    const all = JSON.parse(localStorage.getItem('oregano_inquiries') || '[]');
    all.push(data); localStorage.setItem('oregano_inquiries', JSON.stringify(all));
  } catch (_) {}

  msg.style.color = '';
  msg.textContent = `Thank you, ${data.name.split(' ')[0]}! We've received your ${data.event} inquiry and will contact you soon.`;
  form.reset();
});
