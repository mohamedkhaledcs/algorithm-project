// copy-code.js
/*
  Dynamically wrap <pre> blocks with .code-wrapper and add a .copy-btn
  Works even if HTML doesn't contain explicit markup. Provides clipboard
  fallback for older browsers and accessible labels.
*/
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('pre').forEach(pre => {
    // If pre is already wrapped, use the wrapper; otherwise create it
    let wrapper;
    if (pre.parentElement && pre.parentElement.classList.contains('code-wrapper')) {
      wrapper = pre.parentElement;
    } else {
      wrapper = document.createElement('div');
      wrapper.className = 'code-wrapper';
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);
    }

    // Find or create a copy button (idempotent)
    let btn = wrapper.querySelector('.copy-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Copy code');
      btn.textContent = 'Copy';
      wrapper.appendChild(btn);
    }

    // Avoid attaching multiple listeners
    if (btn.dataset.copyInit) return;
    btn.dataset.copyInit = '1';

    btn.addEventListener('click', async () => {
      const code = pre.innerText;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(code);
        } else {
          // fallback
          const textarea = document.createElement('textarea');
          textarea.value = code;
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        const prev = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = prev || 'Copy', 1500);
      } catch (err) {
        const prev = btn.textContent;
        btn.textContent = 'Error';
        setTimeout(() => btn.textContent = prev || 'Copy', 1500);
      }
    });
  });
});
