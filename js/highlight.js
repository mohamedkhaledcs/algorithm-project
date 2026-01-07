// highlight.js
/* Ensure code blocks get a language class and run highlight when hljs is available */
document.addEventListener('DOMContentLoaded', () => {
  // Add default language class to help highlighters and tools
  document.querySelectorAll('pre code').forEach(block => {
    if (!block.classList.contains('language-cpp')) 
      block.classList.add('language-cpp');
  });

  if (window.hljs && typeof hljs.highlightElement === 'function') {
    document.querySelectorAll('pre code').forEach(block => {
      try { 
        hljs.highlightElement(block); 
      } 
      catch (e) { /* ignore */ }
    });
  }
});
