// Progressive enhancement: without dialog support, the links open the PNG.
const codeDialog = document.getElementById('wechat-code-dialog');

if (codeDialog && typeof codeDialog.showModal === 'function') {
  document.querySelectorAll('[data-open-code]').forEach((entry) => {
    entry.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (codeDialog.open) return;
      codeDialog.showModal();
      document.documentElement.classList.add('code-dialog-open');
    });
  });

  codeDialog.addEventListener('close', () => {
    document.documentElement.classList.remove('code-dialog-open');
  });

  codeDialog.addEventListener('click', (event) => {
    if (event.target !== codeDialog) return;
    const bounds = codeDialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) codeDialog.close();
  });
}
