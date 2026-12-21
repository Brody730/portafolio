/* ================================================================
   PROYECTOS
   Pinta los casos de estudio, el grid filtrable y el modal de
   vista previa a partir de window.PROJECTS (js/projects-data.js).
   ================================================================ */
(function () {
    'use strict';

    const projects = window.PROJECTS || [];
    const categories = window.PROJECT_CATEGORIES || [];
    if (!projects.length) return;

    const byId = Object.fromEntries(projects.map(p => [p.id, p]));

    const esc = (s) => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    const host = (url) => {
        try { return new URL(url).host + new URL(url).pathname.replace(/\/$/, ''); } catch (e) { return ''; }
    };

    // Texto de la barra del navegador: la demo, o el repo, o "captura local"
    const barLabel = (p) => {
        const l = p.links || {};
        if (l.demo) return host(l.demo);
        if (l.repo) return host(l.repo);
        return 'captura local · código privado';
    };

    const desktopShots = (p) => (p.gallery || []).filter(g => g.type !== 'mobile');
    const mobileShot = (p) => (p.gallery || []).find(g => g.type === 'mobile');

    const browser = (src, alt, url, eager) => `
        <div class="pj-browser">
            <div class="pj-browser-bar"><i></i><i></i><i></i><span class="url">${esc(url || 'localhost')}</span></div>
            <img src="${esc(src)}" alt="${esc(alt)}" ${eager ? '' : 'loading="lazy"'} decoding="async">
        </div>`;

    const phone = (src, alt) => `
        <div class="pj-phone"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;

    const chips = (list, max) => {
        const items = max ? list.slice(0, max) : list;
        const more = max && list.length > max ? `<span>+${list.length - max}</span>` : '';
        return `<div class="pj-chips">${items.map(t => `<span>${esc(t)}</span>`).join('')}${more}</div>`;
    };

    const linkButtons = (p, opts) => {
        const o = opts || {};
        const l = p.links || {};
        let html = '';
        if (o.preview) {
            html += `<button type="button" class="pj-btn pj-btn-dark" data-open="${esc(p.id)}"><i class="fas fa-eye"></i> Vista previa</button>`;
        }
        if (l.demo) html += `<a class="pj-btn pj-btn-accent" href="${esc(l.demo)}" target="_blank" rel="noopener noreferrer"><i class="fas fa-arrow-up-right-from-square"></i> Ver en vivo</a>`;
        if (l.download) html += `<a class="pj-btn pj-btn-outline" href="${esc(l.download)}" target="_blank" rel="noopener noreferrer"><i class="fas fa-download"></i> Descargar app</a>`;
        if (l.repo) html += `<a class="pj-btn pj-btn-outline" href="${esc(l.repo)}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> Código</a>`;
        if (!l.repo && p.privateRepo) html += `<span class="pj-lock"><i class="fas fa-lock"></i> Código privado</span>`;
        return `<div class="pj-actions">${html}</div>`;
    };

    /* ---------------- HERO: estadísticas y stack ---------------- */
    function renderHero() {
        const stats = document.getElementById('pj-stats');
        const marquee = document.getElementById('pj-marquee');
        // Nombres normalizados: "React 18" y "React" cuentan como una sola tecnología
        const norm = (t) => t.replace(/\s*\(.*?\)/g, '').replace(/\s+\d[\w.]*$/, '').split(' / ')[0].trim();
        const seen = new Map();
        projects.flatMap(p => p.stack || []).forEach(t => {
            const k = norm(t).toLowerCase();
            if (!seen.has(k)) seen.set(k, norm(t));
        });
        ['vercel functions'].forEach(k => seen.delete(k));
        const techs = [...seen.values()];

        if (stats) {
            const live = projects.filter(p => /producción|publicado|en uso/i.test(p.status)).length;
            const demos = projects.filter(p => p.links && p.links.demo).length;
            stats.innerHTML = [
                [projects.length, 'proyectos documentados'],
                [live, 'en producción o publicados'],
                [demos, 'demos en vivo para probar'],
                [techs.length, 'tecnologías distintas']
            ].map(([n, t]) => `<div class="pj-stat"><strong>${esc(n)}</strong><span>${esc(t)}</span></div>`).join('');
        }

        if (marquee) {
            const row = techs.map(t => `<span>${esc(t)}</span>`).join('');
            marquee.innerHTML = `<div class="pj-marquee-track">${row}${row}</div>`;
        }
    }

    /* ---------------- CASOS DE ESTUDIO ---------------- */
    function renderFeatured() {
        const wrap = document.getElementById('pj-featured');
        if (!wrap) return;

        wrap.innerHTML = projects.filter(p => p.featured).map((p, i) => {
            const m = mobileShot(p);
            const url = barLabel(p);
            return `
            <article class="pj-case animate-on-scroll" id="${esc(p.id)}" style="--accent:${esc(p.accent)}">
                <div class="pj-case-media" data-open="${esc(p.id)}" role="button" tabindex="0" aria-label="Ver capturas de ${esc(p.title)}">
                    ${browser(p.cover, p.title, url, i === 0)}
                    ${m ? phone(m.src, m.alt) : ''}
                </div>
                <div class="pj-case-text">
                    <span class="pj-case-kicker">${esc(p.kicker)}</span>
                    <h3>${esc(p.title)}</h3>
                    <div class="pj-meta">
                        <span class="pj-status">${esc(p.status)}</span>
                        <span><i class="far fa-calendar"></i>${esc(p.year)}</span>
                        <span><i class="fas fa-user-gear"></i>${esc(p.role)}</span>
                    </div>
                    <p class="pj-case-tagline">${esc(p.tagline)}</p>
                    <ul class="pj-case-list">
                        ${(p.highlights || []).slice(0, 3).map(h => `<li>${esc(h)}</li>`).join('')}
                    </ul>
                    ${chips(p.stack || [], 7)}
                    ${linkButtons(p, { preview: true })}
                </div>
            </article>`;
        }).join('');
    }

    /* ---------------- GRID + FILTROS ---------------- */
    function cardMedia(p) {
        const d = desktopShots(p)[0];
        const m = mobileShot(p);
        const badge = p.links && p.links.demo
            ? '<span class="pj-card-badge"><i class="fas fa-circle" style="font-size:.45rem;color:#4ade80"></i> Demo en vivo</span>'
            : (p.privateRepo ? '<span class="pj-card-badge"><i class="fas fa-lock"></i> Privado</span>' : '');

        if (d) {
            return `<div class="pj-card-media">${badge}${browser(d.src, d.alt, barLabel(p))}</div>`;
        }
        if (m) {
            return `<div class="pj-card-media">${badge}${phone(m.src, m.alt)}</div>`;
        }
        return `<div class="pj-card-media is-icon">${badge}<i class="${esc(p.icon || 'fas fa-code')}"></i></div>`;
    }

    function renderGrid(filter) {
        const grid = document.getElementById('pj-grid');
        if (!grid) return;
        const list = projects.filter(p => !p.featured && (filter === 'all' || (p.categories || []).includes(filter)));

        grid.innerHTML = list.length ? list.map((p, i) => {
            const l = p.links || {};
            const icons = [
                l.demo ? `<a href="${esc(l.demo)}" target="_blank" rel="noopener noreferrer" title="Ver en vivo" aria-label="Ver ${esc(p.title)} en vivo"><i class="fas fa-arrow-up-right-from-square"></i></a>` : '',
                l.repo ? `<a href="${esc(l.repo)}" target="_blank" rel="noopener noreferrer" title="Código en GitHub" aria-label="Código de ${esc(p.title)} en GitHub"><i class="fab fa-github"></i></a>` : ''
            ].join('');
            return `
            <article class="pj-card" style="--accent:${esc(p.accent)};animation-delay:${Math.min(i, 8) * 50}ms" data-open="${esc(p.id)}" tabindex="0" role="button" aria-label="Abrir vista previa de ${esc(p.title)}">
                ${cardMedia(p)}
                <div class="pj-card-body">
                    <span class="pj-card-kicker">${esc(p.kicker)} · ${esc(p.year)}</span>
                    <h3>${esc(p.title)}</h3>
                    <p>${esc(p.tagline)}</p>
                    ${chips(p.stack || [], 4)}
                    <div class="pj-card-foot">
                        <span class="open">Vista previa <i class="fas fa-arrow-right"></i></span>
                        <span class="links">${icons}</span>
                    </div>
                </div>
            </article>`;
        }).join('') : '<p class="pj-empty">No hay proyectos en esta categoría todavía.</p>';
    }

    function renderFilters() {
        const bar = document.getElementById('pj-filters');
        if (!bar) return;
        const rest = projects.filter(p => !p.featured);
        bar.innerHTML = categories.map(c => {
            const n = c.id === 'all' ? rest.length : rest.filter(p => (p.categories || []).includes(c.id)).length;
            if (!n) return '';
            return `<button type="button" class="pj-filter${c.id === 'all' ? ' active' : ''}" data-filter="${esc(c.id)}" aria-pressed="${c.id === 'all'}"><i class="${esc(c.icon)}"></i> ${esc(c.label)} <small>${n}</small></button>`;
        }).join('');

        bar.addEventListener('click', (e) => {
            const btn = e.target.closest('.pj-filter');
            if (!btn) return;
            bar.querySelectorAll('.pj-filter').forEach(b => {
                const on = b === btn;
                b.classList.toggle('active', on);
                b.setAttribute('aria-pressed', String(on));
            });
            renderGrid(btn.dataset.filter);
        });
    }

    /* ---------------- MODAL ---------------- */
    const modal = document.getElementById('pj-modal');
    let current = null;
    let shotIndex = 0;
    let lastFocus = null;

    function showShot(i) {
        const g = current.gallery || [];
        if (!g.length) return;
        shotIndex = (i + g.length) % g.length;
        const s = g[shotIndex];
        const stage = modal.querySelector('.pj-shot-frame');
        stage.innerHTML = s.type === 'mobile' ? phone(s.src, s.alt) : browser(s.src, s.alt, barLabel(current), true);
        modal.querySelector('.pj-caption').textContent = s.alt || '';
        modal.querySelectorAll('.pj-thumbs button').forEach((b, idx) => b.classList.toggle('active', idx === shotIndex));
    }

    function setTab(tab) {
        modal.querySelectorAll('.pj-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
        modal.querySelectorAll('.pj-view').forEach(v => v.classList.toggle('active', v.dataset.view === tab));
        if (tab === 'live') {
            const frame = modal.querySelector('.pj-live iframe');
            if (frame && !frame.src) frame.src = frame.dataset.src;
        }
    }

    function openModal(id, opts) {
        const p = byId[id];
        if (!p || !modal) return;
        current = p;
        lastFocus = document.activeElement;
        const l = p.links || {};
        const g = p.gallery || [];
        const canEmbed = p.embed && l.demo;
        const hasShots = g.length > 0;

        const dialog = modal.querySelector('.pj-modal-dialog');
        dialog.style.setProperty('--accent', p.accent || '');

        const tabs = [];
        if (hasShots) tabs.push(`<button type="button" class="pj-tab" data-tab="shots"><i class="far fa-images"></i> Capturas (${g.length})</button>`);
        if (canEmbed) tabs.push(`<button type="button" class="pj-tab" data-tab="live"><span class="live"></span> Demo en vivo</button>`);

        modal.querySelector('.pj-modal-stage').innerHTML = `
            <div class="pj-tabs">${tabs.join('')}</div>
            ${hasShots ? `
            <div class="pj-view" data-view="shots">
                <div class="pj-shot">
                    ${g.length > 1 ? '<button type="button" class="pj-shot-nav prev" aria-label="Anterior"><i class="fas fa-chevron-left"></i></button>' : ''}
                    <div class="pj-shot-frame" style="display:contents"></div>
                    ${g.length > 1 ? '<button type="button" class="pj-shot-nav next" aria-label="Siguiente"><i class="fas fa-chevron-right"></i></button>' : ''}
                </div>
                <p class="pj-caption"></p>
                ${g.length > 1 ? `<div class="pj-thumbs">${g.map((s, i) => `<button type="button" data-shot="${i}" aria-label="Captura ${i + 1}"><img src="${esc(s.src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
            </div>` : `
            <div class="pj-view" data-view="shots">
                <div class="pj-shot" style="color:#fff;font-size:5rem;opacity:.85"><i class="${esc(p.icon || 'fas fa-code')}"></i></div>
                <p class="pj-caption">Este proyecto todavía no tiene capturas públicas.</p>
            </div>`}
            ${canEmbed ? `
            <div class="pj-view" data-view="live">
                <div class="pj-live">
                    <div class="pj-browser-bar"><i></i><i></i><i></i><span class="url">${esc(l.demo)}</span><a href="${esc(l.demo)}" target="_blank" rel="noopener noreferrer" title="Abrir en otra pestaña"><i class="fas fa-up-right-from-square"></i></a></div>
                    <iframe data-src="${esc(l.demo)}" title="Demo en vivo de ${esc(p.title)}" loading="lazy" allow="fullscreen; clipboard-write; geolocation; microphone; camera" referrerpolicy="no-referrer"></iframe>
                </div>
                <p class="pj-live-note">${p.demoHint ? esc(p.demoHint) + ' · ' : ''}¿No carga? <a href="${esc(l.demo)}" target="_blank" rel="noopener noreferrer">Ábrela en otra pestaña</a>.</p>
            </div>` : ''}
        `;

        modal.querySelector('.pj-modal-info').innerHTML = `
            <span class="pj-case-kicker" style="--accent:${esc(p.accent)}">${esc(p.kicker)}</span>
            <h2 id="pj-modal-title">${esc(p.title)}</h2>
            <div class="pj-meta">
                <span class="pj-status">${esc(p.status)}</span>
                <span><i class="far fa-calendar"></i>${esc(p.year)}</span>
            </div>
            <p>${esc(p.summary || p.tagline)}</p>
            <h4>Lo que hace</h4>
            <ul class="pj-case-list">${(p.highlights || []).map(h => `<li>${esc(h)}</li>`).join('')}</ul>
            <h4>Mi rol</h4>
            <p>${esc(p.role)}</p>
            <h4>Tecnologías</h4>
            ${chips(p.stack || [])}
            ${p.note ? `<p class="pj-note"><i class="fas fa-circle-info"></i> ${esc(p.note)}</p>` : ''}
            ${linkButtons(p)}
        `;

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('pj-lock-scroll');

        if (hasShots) showShot(0);
        setTab(opts && opts.tab === 'live' && canEmbed ? 'live' : 'shots');
        if (!hasShots && canEmbed) setTab('live');

        if (location.hash !== '#' + p.id) history.replaceState(null, '', '#' + p.id);
        modal.querySelector('.pj-modal-close').focus();
    }

    function closeModal() {
        if (!modal || !modal.classList.contains('open')) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('pj-lock-scroll');
        modal.querySelector('.pj-modal-stage').innerHTML = '';
        current = null;
        history.replaceState(null, '', location.pathname + location.search);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function bindModal() {
        if (!modal) return;

        modal.addEventListener('click', (e) => {
            if (e.target.closest('.pj-modal-close') || e.target.classList.contains('pj-modal-backdrop')) return closeModal();
            const tab = e.target.closest('.pj-tab');
            if (tab) return setTab(tab.dataset.tab);
            const thumb = e.target.closest('[data-shot]');
            if (thumb) return showShot(Number(thumb.dataset.shot));
            if (e.target.closest('.pj-shot-nav.prev')) return showShot(shotIndex - 1);
            if (e.target.closest('.pj-shot-nav.next')) return showShot(shotIndex + 1);
        });

        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('open')) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowRight' && current) showShot(shotIndex + 1);
            if (e.key === 'ArrowLeft' && current) showShot(shotIndex - 1);
            if (e.key === 'Tab') {
                const f = [...modal.querySelectorAll('button, a[href], iframe, [tabindex="0"]')].filter(el => el.offsetParent !== null);
                if (!f.length) return;
                const first = f[0];
                const last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        });
    }

    /* Abrir el modal desde cualquier elemento con data-open
       (sin robar el clic a los enlaces que están dentro de una tarjeta) */
    function bindOpeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            const el = e.target.closest('[data-open]');
            if (el && !el.closest('.pj-modal')) openModal(el.dataset.open);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const el = e.target.closest && e.target.closest('[data-open][role="button"]');
            if (el && e.target === el) {
                e.preventDefault();
                openModal(el.dataset.open);
            }
        });
    }

    /* ---------------- INICIO (index.html) ---------------- */
    function renderHome() {
        const grid = document.getElementById('home-projects');
        if (!grid) return;
        const cta = document.getElementById('home-projects-cta');
        if (cta) cta.textContent = `Ver los ${projects.length} proyectos`;

        grid.innerHTML = projects.filter(p => p.featured).slice(0, 3).map(p => {
            const l = p.links || {};
            return `
            <div class="project-card animate-on-scroll visible home-project" style="--accent:${esc(p.accent)}">
                <a class="project-image" href="projects.html#${esc(p.id)}" aria-label="Ver ${esc(p.title)}">
                    <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
                </a>
                <div class="project-info">
                    <span class="home-project-kicker">${esc(p.kicker)}</span>
                    <h3>${esc(p.title)}</h3>
                    <p>${esc(p.tagline)}</p>
                    <div class="project-tags">${(p.stack || []).slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
                    <div class="home-project-links">
                        <a href="projects.html#${esc(p.id)}"><i class="fas fa-eye"></i> Vista previa</a>
                        ${l.demo ? `<a href="${esc(l.demo)}" target="_blank" rel="noopener noreferrer"><i class="fas fa-arrow-up-right-from-square"></i> En vivo</a>` : ''}
                        ${l.repo ? `<a href="${esc(l.repo)}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> Código</a>` : ''}
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    document.addEventListener('DOMContentLoaded', () => {
        renderHome();
        renderHero();
        renderFeatured();
        renderFilters();
        renderGrid('all');
        bindModal();
        bindOpeners();

        // Las secciones se pintaron después de que main.js buscó .animate-on-scroll
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach(en => {
                    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
                });
            }, { threshold: 0.12 });
            document.querySelectorAll('.pj-case.animate-on-scroll').forEach(el => io.observe(el));
        } else {
            document.querySelectorAll('.pj-case').forEach(el => el.classList.add('visible'));
        }

        // projects.html#cheskoretos abre directo la vista previa
        const id = decodeURIComponent(location.hash.slice(1));
        if (id && byId[id]) {
            setTimeout(() => openModal(id), 300);
        }
    });

    window.openProjectPreview = openModal;
})();
