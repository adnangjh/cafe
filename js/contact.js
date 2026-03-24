/* contact.js */

document.addEventListener('DOMContentLoaded', () => {

  // ── Form Validation ──────────────────────────────────────
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = { name: form.name, email: form.email, subject: form.subject, message: form.message };
  const errors = { name: 'err-name', email: 'err-email', subject: 'err-subject', message: 'err-message' };

  const setError = (id, msg) => {
    const el = document.getElementById(errors[id]);
    const input = fields[id];
    if (el) el.textContent = msg;
    if (input) input.classList.toggle('error', !!msg);
  };

  const validate = () => {
    let valid = true;
    const v = { name: fields.name?.value.trim(), email: fields.email?.value.trim(), subject: fields.subject?.value, message: fields.message?.value.trim() };

    if (!v.name || v.name.length < 2) { setError('name', 'Please enter your full name.'); valid = false; }
    else setError('name', '');

    if (!v.email || !/^[^@]+@[^@]+\.[^@]{2,}$/.test(v.email)) { setError('email', 'Please enter a valid email.'); valid = false; }
    else setError('email', '');

    if (!v.subject) { setError('subject', 'Please choose a subject.'); valid = false; }
    else setError('subject', '');

    if (!v.message || v.message.length < 10) { setError('message', 'Message must be at least 10 characters.'); valid = false; }
    else setError('message', '');

    return valid;
  };

  // Live validation on blur
  Object.keys(fields).forEach(key => {
    fields[key]?.addEventListener('blur', validate);
    fields[key]?.addEventListener('input', () => setError(key, ''));
  });

  // Char counter
  const msgArea = document.getElementById('message');
  const counter = document.getElementById('char-count');
  msgArea?.addEventListener('input', () => {
    const len = msgArea.value.length;
    if (counter) counter.textContent = `${len} / 500`;
    if (len > 500) msgArea.value = msgArea.value.slice(0, 500);
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    const btn = form.querySelector('.submit-btn');
    const btnText = form.querySelector('.btn-text');
    const btnLoad = form.querySelector('.btn-loading');
    const success = document.getElementById('form-success');

    btn.disabled = true;
    if (btnText) btnText.style.display = 'none';
    if (btnLoad) btnLoad.style.display = 'inline';

    // Simulate API call
    setTimeout(() => {
      btn.disabled = false;
      if (btnText) btnText.style.display = 'inline';
      if (btnLoad) btnLoad.style.display = 'none';
      if (success) success.style.display = 'flex';
      form.reset();
      if (counter) counter.textContent = '0 / 500';
      setTimeout(() => { if (success) success.style.display = 'none'; }, 5000);
    }, 1600);
  });

  // ── FAQ Accordion ────────────────────────────────────────
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });
});
