if (location.pathname.indexOf('/en') === 0) {
  document.documentElement.lang = 'en';
  document.querySelectorAll('[data-lang]').forEach(function (el) {
    el.hidden = el.getAttribute('data-lang') !== 'en';
  });
  var img = document.querySelector('.panel img');
  img.alt = img.getAttribute('data-alt-en');
}
