(function () {
  var root = document.documentElement;
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var saved = load('theme');
  if (saved) root.setAttribute('data-theme', saved);
  document.getElementById('theme').addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next); save('theme', next);
  });
  var nav = document.getElementById('nav'), menu = document.getElementById('menu');
  menu.addEventListener('click', function () {
    menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
  });
  nav.addEventListener('click', function () { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); });
  document.getElementById('yr').textContent = new Date().getFullYear();

  var form = document.getElementById('form'), status = document.getElementById('status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    if (form.elements.access_key.value.indexOf('YOUR_ACCESS_KEY') !== -1) {
      // Web3Forms key not added yet: fall back to the visitor's email app.
      var body = encodeURIComponent(d.get('message') + '\n\n' + d.get('name') + ' (' + d.get('email') + ')');
      location.href = 'mailto:pravarshithamneni@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + d.get('name')) + '&body=' + body;
      return;
    }
    status.style.color = ''; status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset(); status.textContent = 'Message sent. I’ll reply soon.';
      })
      .catch(function () { status.style.color = '#D6336C'; status.textContent = 'Could not send. Please email me directly instead.'; });
  });
})();
