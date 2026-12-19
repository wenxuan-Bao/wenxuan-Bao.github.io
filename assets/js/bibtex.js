document.querySelectorAll('.copy-bibtex').forEach(function (button) {
  if (!navigator.clipboard || !navigator.clipboard.writeText) return;
  const code = button.parentElement.querySelector('code');
  let reset;
  button.hidden = false;
  button.addEventListener('click', async function () {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied!';
    } catch (error) {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Selected — copy manually';
    }
    reset = setTimeout(function () { button.textContent = 'Copy BibTeX'; }, 2500);
  });
});
