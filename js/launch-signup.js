(() => {
  'use strict';

  const dialog = document.getElementById('launch-dialog');
  const title = document.getElementById('launch-title');
  const intro = document.getElementById('launch-intro');
  const success = document.getElementById('launch-success');
  const error = document.getElementById('launch-error');
  const form = document.getElementById('launch-form');
  const input = document.getElementById('launch-email');
  const submit = form.querySelector('button[type="submit"]');
  let saving = false;

  function openSignup() {
    if (!success.hidden) {
      title.textContent = 'Get the launch email';
      intro.hidden = false;
      success.hidden = true;
      form.reset();
    }
    dialog.showModal();
    (saving ? title : input).focus();
  }

  document.querySelectorAll('[data-launch-signup]').forEach(button => {
    button.addEventListener('click', openSignup);
  });
  document.getElementById('launch-close').addEventListener('click', () => dialog.close());
  document.getElementById('launch-done').addEventListener('click', () => dialog.close());
  input.addEventListener('input', () => { error.textContent = ''; });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (saving) return;
    saving = true;
    input.readOnly = true;
    submit.disabled = true;
    submit.textContent = 'Saving…';
    error.textContent = '';
    const emailValue = input.value.trim();
    const isStaticPreview = /^(about|blob|data|file):$/.test(window.location.protocol);

    function completeLocalPreview() {
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailValue)) {
        error.textContent = 'Please enter a valid email address.';
        if (dialog.open) input.focus();
        return;
      }
      title.textContent = 'You’re on the list!';
      intro.hidden = true;
      success.hidden = false;
      if (dialog.open) title.focus();
    }

    try {
      const response = await fetch('/api/launch-notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailValue }),
      });
      if (response.status === 404) {
        completeLocalPreview();
        return;
      }
      const result = await response.json();
      if (response.status === 400) {
        error.textContent = 'Please enter a valid email address.';
        if (dialog.open) input.focus();
        return;
      }
      if (!response.ok || result.ok !== true) throw new Error('Signup unavailable');

      title.textContent = 'You’re on the list!';
      intro.hidden = true;
      success.hidden = false;
      if (dialog.open) title.focus();
    } catch (err) {
      if (isStaticPreview && err instanceof TypeError) {
        completeLocalPreview();
      } else {
        error.textContent = 'We couldn’t save your email just now. Please try again.';
      }
    } finally {
      saving = false;
      input.readOnly = false;
      submit.disabled = false;
      submit.textContent = 'Notify me';
    }
  });
})();