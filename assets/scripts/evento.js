const imagens = document.querySelectorAll('.galeria img');

imagens.forEach((imagem) => {
  imagem.addEventListener('click', () => {
    if (!imagem.classList.contains('principal')) {
      const principal = document.querySelector('.galeria img.principal');
      principal.classList.remove('principal');
      imagem.classList.add('principal');
    }
  });
});
