// badge-inject.js
/* Auto-insert .algo-badge next to H2 headings inside algorithm-like sections.
   If the section has a data-type attribute it will be used; otherwise try to infer
   from id or heading text with simple heuristics.
*/
document.addEventListener('DOMContentLoaded', () => {
  const map = [
    {regex: /sort|bubble|insertion|merge|heap|selection/i, cls: 'badge-sorting', label: 'Sorting'},
    {regex: /search|binary|linear/i, cls: 'badge-search', label: 'Search'},
    {regex: /bfs|dfs|graph|dijkstra/i, cls: 'badge-graph', label: 'Graph'},
    {regex: /knapsack|greedy/i, cls: 'badge-greedy', label: 'Greedy'},
    {regex: /dp|dynamic/i, cls: 'badge-dp', label: 'DP'},
  ];

  function createBadge(cls, label) {
    const span = document.createElement('span');
    span.className = `algo-badge ${cls}`;
    span.innerHTML = `<span class="algo-dot" aria-hidden="true"></span>${label}`;
    return span;
  }

  // target headings inside these section types
  const selectors = ['.algorithm-section h2', '.codes-section h2', '.knapsack-section h2', '.other-section h2', '.definition-section h2', '.comparison-section h2'];

  document.querySelectorAll(selectors.join(',')).forEach(h2 => {
    // skip if a badge already exists inside the H2
    if (h2.querySelector('.algo-badge')) return;

    // check for a data-type on parent section (preferred)
    const parent = h2.closest('section');
    let type = parent && parent.dataset.type ? parent.dataset.type.trim() : '';

    let cls = 'badge-concept';
    let label = 'Concept';

    if (type) {
      label = type;
      cls = `badge-${type.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    } else {
      // infer from id or heading text
      const text = (parent && parent.id ? parent.id : h2.textContent || '').toLowerCase();
      const matched = map.find(m => m.regex.test(text));
      if (matched) {
        cls = matched.cls;
        label = matched.label;
      }
    }

    const badge = createBadge(cls, label);
    h2.appendChild(badge);
  });
});