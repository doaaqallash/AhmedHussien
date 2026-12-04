const copyStatus = document.querySelector('.copy-status');

document.querySelectorAll('[data-copy]').forEach((button) => {
  const field = document.getElementById(button.dataset.copy);
  button.hidden = false;
  button.addEventListener('click', async () => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(field.value);
        copyStatus.textContent = button.dataset.label + ' copied.';
        return;
      } catch {
        // Select the value when the browser blocks clipboard access.
      }
    }
    field.focus();
    field.select();
    copyStatus.textContent = 'Copy the selected ' + button.dataset.label.toLowerCase() + '.';
  });
});
