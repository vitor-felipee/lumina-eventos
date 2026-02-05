const url = window.location.href;
const links = document.querySelectorAll('.header-menu li a');

links.forEach((link) => {
  if (link.href === url) {
    link.classList.add('ativo');
  }
});
