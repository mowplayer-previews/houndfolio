/* Houndfolio — Breed Finder + Compare */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // Breed Finder
  var grid = $('f-grid');
  if (grid) {
    var cards = grid.querySelectorAll('.card'), params = new URLSearchParams(location.search);
    var f = { q: $('f-q'), size: $('f-size'), energy: $('f-energy'), shed: $('f-shed'), group: $('f-group'), kids: $('f-kids'), train: $('f-train') };
    if (params.get('q')) f.q.value = params.get('q');
    if (params.get('group')) f.group.value = params.get('group');
    var band = function (v, b) { return !b || (b === 'low' && v <= 2) || (b === 'mid' && v === 3) || (b === 'high' && v >= 4); };
    var run = function () {
      var q = f.q.value.trim().toLowerCase(), n = 0;
      cards.forEach(function (c) {
        var t = c.getAttribute('data-t').split(',').map(Number);
        var ok = (!q || c.getAttribute('data-name').indexOf(q) > -1) && (!f.size.value || c.getAttribute('data-size') === f.size.value) &&
          band(t[0], f.energy.value) && band(t[2], f.shed.value) && (!f.group.value || c.getAttribute('data-group') === f.group.value) &&
          (!f.kids.checked || t[4] >= 4) && (!f.train.checked || t[3] >= 4);
        c.style.display = ok ? '' : 'none'; if (ok) n++;
      });
      $('f-count').textContent = n + ' of ' + cards.length + ' breeds';
      $('f-empty').style.display = n ? 'none' : 'block';
    };
    Object.keys(f).forEach(function (k) { f[k].addEventListener('input', run); f[k].addEventListener('change', run); });
    $('f-reset').addEventListener('click', function () { f.q.value = ''; f.size.value = ''; f.energy.value = ''; f.shed.value = ''; f.group.value = ''; f.kids.checked = false; f.train.checked = false; run(); });
    run();
  }

  // Compare
  var cmp = $('cmp');
  if (cmp && window.HF_BREEDS) {
    var D = window.HF_BREEDS, T = window.HF_TR, a = $('c-a'), b = $('c-b'), p = new URLSearchParams(location.search);
    a.value = p.get('a') && D.some(function (x) { return x.id === p.get('a'); }) ? p.get('a') : 'labrador-retriever';
    b.value = p.get('b') && D.some(function (x) { return x.id === p.get('b'); }) ? p.get('b') : (a.value === 'golden-retriever' ? 'labrador-retriever' : 'golden-retriever');
    var dots = function (n) { var s = '<span class="dots" role="img" aria-label="' + n + ' out of 5">'; for (var i = 1; i <= 5; i++) s += '<i' + (i <= n ? ' class="on"' : '') + '></i>'; return s + '</span> ' + n; };
    var draw = function () {
      var x = D.find(function (d) { return d.id === a.value; }), y = D.find(function (d) { return d.id === b.value; });
      var rows = [['Group', x.g, y.g], ['Size', x.s, y.s], ['Height', x.h, y.h], ['Weight', x.w, y.w], ['Life expectancy', x.l, y.l], ['Coat', x.c, y.c]];
      var html = '<table><thead><tr><th scope="col"><span class="sr">Trait</span></th>' + [x, y].map(function (d) { return '<th scope="col"><img src="' + d.i + '" alt="" width="600" height="450"><a href="' + d.u + '">' + esc(d.n) + '</a></th>'; }).join('') + '</tr></thead><tbody>';
      rows.forEach(function (r) { html += '<tr><th scope="row">' + r[0] + '</th><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; });
      T.forEach(function (t, i) { var hi = x.t[i] === y.t[i] ? '' : (x.t[i] > y.t[i] ? 'a' : 'b'); html += '<tr><th scope="row">' + t + '</th><td' + (hi === 'a' ? ' class="win"' : '') + '>' + dots(x.t[i]) + '</td><td' + (hi === 'b' ? ' class="win"' : '') + '>' + dots(y.t[i]) + '</td></tr>'; });
      cmp.innerHTML = html + '</tbody></table>';
      history.replaceState(null, '', '?a=' + a.value + '&b=' + b.value);
    };
    a.addEventListener('change', draw); b.addEventListener('change', draw); draw();
  }
})();
