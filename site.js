const dialog = document.querySelector('#sharing');
const toast = document.querySelector('#toast');
let timeout;
function message(text) {
  clearTimeout(timeout);
  toast.textContent = text;
  toast.hidden = false;
  timeout = setTimeout(() => { toast.hidden = true; }, 2600);
}
document.querySelector('#share-button').addEventListener('click', () => {
  dialog.append(toast);
  dialog.showModal();
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  toast.hidden = true;
  document.body.append(toast);
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      message(button.textContent.trim().slice(2) + '已复制');
    } catch {
      window.prompt('请手动复制以下地址', button.dataset.copy);
    }
  });
}
if (/MicroMessenger|QQ\/|DingTalk|Weibo/i.test(navigator.userAgent)) {
  document.querySelector('#in-app').hidden = false;
}
