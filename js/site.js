/* ================================================================
   site.js — comportamiento compartido por todas las páginas
   - Menú móvil (panel a pantalla completa)
   - Barra de navegación con fondo al hacer scroll
   - Revelado de la portada (un solo momento al cargar)
   - Año actual en el pie de página
   ================================================================ */
(function () {
    'use strict';

    document.documentElement.classList.add('js');

    document.addEventListener('DOMContentLoaded', () => {
        const body = document.body;
        const nav = document.querySelector('.site-nav');
        const toggle = document.querySelector('.nav-toggle');
        const panel = document.getElementById('nav-panel');

        /* Menú móvil */
        if (toggle && panel) {
            const setOpen = (open) => {
                body.classList.toggle('nav-open', open);
                toggle.setAttribute('aria-expanded', String(open));
                toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
            };

            toggle.addEventListener('click', () => setOpen(!body.classList.contains('nav-open')));
            panel.addEventListener('click', (e) => {
                if (e.target.closest('a')) setOpen(false);
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && body.classList.contains('nav-open')) {
                    setOpen(false);
                    toggle.focus();
                }
            });
            window.matchMedia('(min-width: 961px)').addEventListener('change', (mq) => {
                if (mq.matches) setOpen(false);
            });
        }

        /* Fondo de la barra al hacer scroll */
        if (nav) {
            const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
            onScroll();
            window.addEventListener('scroll', onScroll, { passive: true });
        }

        /* Año del pie de página */
        document.querySelectorAll('[data-year]').forEach((el) => {
            el.textContent = new Date().getFullYear();
        });

        /* Revelado de la portada */
        requestAnimationFrame(() => body.classList.add('is-ready'));
    });
})();
