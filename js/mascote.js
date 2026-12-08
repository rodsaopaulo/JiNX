// Mascote do Rodrigo: aparece no canto da tela sempre que a página é rolada,
// "digita", faz joinha e mostra o balão do WhatsApp. Some 4 s depois da última rolagem.
(function () {
  var el = document.getElementById('rdg');
  if (!el) return;
  var link = el.querySelector('.rdg-bubble');
  var on = false;
  var play = false;
  var hideT;
  var stopT;

  function render() {
    el.className = 'rdg' + (on ? ' on' : '') + (play ? ' play' : '');
    el.setAttribute('aria-hidden', on ? 'false' : 'true');
    if (link) link.tabIndex = on ? 0 : -1;
  }
  function hideNow() {
    on = false;
    render();
    clearTimeout(stopT);
    stopT = setTimeout(function () { play = false; render(); }, 600);
  }
  function armHide(ms) {
    clearTimeout(hideT);
    hideT = setTimeout(hideNow, ms);
  }
  function poke() {
    armHide(4200);
    if (on) return;
    clearTimeout(stopT);
    if (play) {
      // Reinicia a animação do começo
      play = false;
      render();
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { on = true; play = true; render(); });
      });
    } else {
      on = true;
      play = true;
      render();
    }
  }

  window.addEventListener('scroll', poke, { passive: true });
  window.addEventListener('touchmove', poke, { passive: true });
  el.addEventListener('mouseenter', function () { clearTimeout(hideT); });
  el.addEventListener('mouseleave', function () { armHide(2500); });
  if (link) {
    link.addEventListener('focus', function () { clearTimeout(hideT); });
    link.addEventListener('blur', function () { armHide(2500); });
  }
  // Aparece uma vez logo depois da abertura, para quem não rolar
  setTimeout(poke, 3400);
})();
