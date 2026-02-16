window.addEventListener('scroll', function () {
    const overlay = document.querySelector('.noir-overlay');
    let value = window.scrollY;

    // L'opacité augmente au fur et à mesure du scroll
    // 0.002 est le facteur de vitesse de l'assombrissement
    overlay.style.opacity = Math.min(value * 0.002, 0.9);
});


window.addEventListener('scroll', function () {
    const trait = document.getElementById('trait-bleu');

    // On récupère la position du scroll
    let scrollValue = window.scrollY;

    // Plus le multiplicateur est élevé, plus le trait monte vite.
    // La valeur négative fait monter l'image.
    let movement = scrollValue * -0.4;

    // On applique le mouvement
    trait.style.transform = `translateY(${movement}px)`;
});


document.addEventListener('DOMContentLoaded', () => {
    // On cache les éléments au départ
    const elements = document.querySelectorAll('.pc.travaille');
    elements.forEach(el => el.classList.add('hidden'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // On active les éléments avec un léger décalage pour l'effet visuel
                elements.forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add('active');
                    }, index * 100); // 100ms entre chaque bloc pour un effet rapide
                });
            }
        });
    }, { threshold: 0.4 }); // Déclenche quand 40% de la section est visible

    observer.observe(document.querySelector('.herve'));
});
