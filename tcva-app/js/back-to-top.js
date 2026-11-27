/* ============================================
   BOUTON "RETOUR EN HAUT" - fixe en bas à gauche
   Ajouté à la page uniquement quand on scrolle,
   présent sur tous les écrans de l'application
   ============================================ */
(function () {
    // Seuil de scroll (en px) à partir duquel le bouton apparaît
    const SCROLL_THRESHOLD = 10;

    let btn = null;

    function createButton() {
        if (btn || document.getElementById('back-to-top-btn')) return;

        btn = document.createElement('button');
        btn.id = 'back-to-top-btn';
        btn.type = 'button';
        btn.innerHTML = '⬆️';
        btn.title = 'Retour en haut de la page';
        btn.setAttribute('aria-label', 'Retour en haut de la page');
        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        document.body.appendChild(btn);
    }

    function update() {
        const shouldShow = window.scrollY > SCROLL_THRESHOLD;

        // Le bouton n'est créé que lorsqu'on a scrollé
        if (shouldShow && !btn) {
            createButton();
            // Ajoute la classe visible après insertion pour jouer la transition
            requestAnimationFrame(function () {
                if (btn) btn.classList.add('visible');
            });
        }
        if (btn) {
            btn.classList.toggle('visible', shouldShow);
        }
    }

    function start() {
        window.addEventListener('scroll', update, { passive: true });
        // Couvre le cas d'un rechargement avec restauration de la position de scroll
        window.addEventListener('load', update);
        update();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
