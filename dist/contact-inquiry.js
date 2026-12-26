(() => {
  const form = document.querySelector('.inquiry-form');
  if (!form) return;
  const fields = [...form.querySelectorAll('input, select, textarea')];
  const recipient = document.getElementById('email-value').getAttribute('href');
  const status = document.getElementById('draft-status');
  const initialStatus = status.textContent;

  function updateField(field, validate) {
    const row = field.closest('.field-row');
    const filled = field.value.trim().length > 0;
    row.classList.toggle('is-filled', filled);
    const invalid = validate && (!field.validity.valid || (field.required && !filled));
    row.classList.toggle('is-invalid', invalid);
    const error = document.getElementById(field.getAttribute('aria-describedby'));
    if (error) error.hidden = !invalid;
    if (invalid) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return invalid;
  }
  function reflectInput(field) {
    updateField(field, field.hasAttribute('aria-invalid'));
    status.textContent = initialStatus;
  }
  for (const field of fields) {
    field.addEventListener('input', () => reflectInput(field));
    field.addEventListener('change', () => reflectInput(field));
    field.addEventListener('blur', () => updateField(field, true));
  }

  // Use the visitor's mail application for final review and sending.
  form.addEventListener('submit', event => {
    event.preventDefault();
    const firstInvalid = fields.filter(field => updateField(field, true))[0];
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    const data = new FormData(form);
    const value = key => data.get(key).trim();
    const topic = value('topic') || '项目合作';
    const body = [
      value('message'), '', value('name'), value('team'), value('email')
    ].filter((line,index) => index === 1 || line).join('\r\n');
    const subject = topic + ' · ' + value('name');
    status.textContent = '请在邮件应用中核对草稿后发送。';
    window.location.href = recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  form.noValidate = true;
  form.hidden = false;
  const restoreFields = () => fields.forEach(field => updateField(field, false));
  restoreFields();
  window.addEventListener('pageshow', restoreFields);

  function revealService() {
    const id = location.hash.slice(1);
    const service = document.getElementById(id)?.closest('.service-fold');
    if (service) service.open = true;
  }
  window.addEventListener('hashchange', revealService);
  revealService();

  const seat = form.querySelector('.draft-seat');
  const button = seat.querySelector('button');
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  function track(event) {
    if (!motion.matches || event.pointerType === 'touch') return;
    const box = seat.getBoundingClientRect();
    const x = Math.max(-.5, Math.min(.5, (event.clientX - box.left) / box.width - .5));
    const y = Math.max(-.5, Math.min(.5, (event.clientY - box.top) / box.height - .5));
    button.dataset.wash = 'active';
    button.style.setProperty('--drift-x', x * 24 + 'px');
    button.style.setProperty('--drift-y', y * 24 + 'px');
    button.style.setProperty('--label-x', x * 13 + 'px');
    button.style.setProperty('--label-y', y * 13 + 'px');
    button.style.setProperty('--glass-x', (x + .5) * 100 + '%');
    button.style.setProperty('--glass-y', (y + .5) * 100 + '%');
  }
  function release() {
    button.dataset.wash = 'leaving';
    for (const prop of ['--drift-x', '--drift-y', '--label-x', '--label-y', '--glass-x', '--glass-y']) {
      button.style.removeProperty(prop);
    }
  }
  seat.addEventListener('pointermove', track);
  seat.addEventListener('pointerleave', release);
  seat.addEventListener('pointercancel', release);
  motion.addEventListener('change', release);
})();
