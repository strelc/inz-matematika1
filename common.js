// Skupno jedro portala Inženirska matematika 1 (VŠGI Kranj)
// Avtor in vodja projekta: Uroš Sterle, prof. mat.

const AUTHOR_EMAIL = 'uros.sterle@sckr.si'; // <-- Po potrebi vpišite svoj točen e-naslov

const PAGES = [
    { id: 'home', title: 'Domov', href: 'index.html' },
    { id: 'osnove', title: '1. Prerezi, Horner & ℂ', href: 'osnove.html' },
    { id: 'vektorji', title: '2. Vektorji', href: 'vektorji.html' },
    { id: 'geometrija', title: '3. Geometrija 3D', href: 'geometrija.html' },
    { id: 'matrike', title: '4. Matrike', href: 'matrike.html' },
    { id: 'zaporedja', title: '5. Zaporedja in odseki', href: 'zaporedja.html' },
    { id: 'analiza', title: '6. Limite in odvodi', href: 'analiza.html' },
    { id: 'optimizacija', title: '7. Nosilci in optimizacija', href: 'optimizacija.html' }
];

function initPortal(activeId) {
    // Samodejna povezava favicon kompleta na vseh podstraneh portala
    if (!document.querySelector("link[rel='icon']")) {
        const icons = [
            { rel: 'icon', type: 'image/svg+xml', href: 'favicon.svg' },
            { rel: 'alternate icon', type: 'image/png', href: 'favicon.png' },
            { rel: 'apple-touch-icon', sizes: '180x180', href: 'apple-touch-icon.png' }
        ];
        icons.forEach(cfg => {
            const link = document.createElement('link');
            Object.entries(cfg).forEach(([k, v]) => link.setAttribute(k, v));
            document.head.appendChild(link);
        });
    }
    const navHost = document.getElementById('app-nav');
    if (navHost) {
        const linksHtml = PAGES.map(p =>
            `<a href="${p.href}" class="${p.id === activeId ? 'active' : ''}">${p.title}</a>`
        ).join('');

        navHost.innerHTML = `
            <header class="top-nav">
                <a href="index.html" class="brand">
                    Inženirska matematika 1 <span>VŠGI Kranj</span>
                </a>
                <nav class="nav-links">
                    ${linksHtml}
                    <button type="button" class="nav-about-btn" onclick="openAboutModal()">ℹ️ O avtorju / Kolofon</button>
                </nav>
            </header>
        `;
    }

    // Modalno okno za QR kode
    if (!document.getElementById('qr-modal')) {
        const qrModal = document.createElement('div');
        qrModal.id = 'qr-modal';
        qrModal.className = 'modal-backdrop';
        qrModal.onclick = (e) => { if (e.target === qrModal) closeQrModal(); };
        qrModal.innerHTML = `
            <div class="modal-box">
                <h3>QR koda za skripto</h3>
                <p style="font-size:0.9rem; color:#64748b;">
                    Študent ob skeniranju odpre točno ta primer z nastavljenimi podatki.
                </p>
                <div id="qr-canvas"></div>
                <input type="text" id="qr-url-input" readonly style="width:100%; margin-bottom:12px; font-size:0.8rem;">
                <div style="display:flex; gap:8px; justify-content:center;">
                    <button class="btn btn-outline" onclick="copyQrUrl()">Kopiraj URL</button>
                    <button class="btn" onclick="closeQrModal()">Zapri</button>
                </div>
            </div>
        `;
        document.body.appendChild(qrModal);
    }

    // Modalno okno: O avtorju, metodologija razvoja in kolofon za COBISS
    if (!document.getElementById('about-modal')) {
        const aboutModal = document.createElement('div');
        aboutModal.id = 'about-modal';
        aboutModal.className = 'modal-backdrop';
        aboutModal.onclick = (e) => { if (e.target === aboutModal) closeAboutModal(); };
        aboutModal.innerHTML = `
            <div class="modal-box modal-box-wide">
                <div style="display:flex; justify-content:space-between; align-items:start; gap:12px; margin-bottom:14px; border-bottom:2px solid #f1f5f9; padding-bottom:10px;">
                    <div>
                        <span style="color:#d97706; font-weight:700; font-size:0.78rem; text-transform:uppercase;">Kolofon in avtorstvo elektronskega učnega gradiva</span>
                        <h2 style="margin:4px 0 0 0; font-size:1.3rem;">Inženirska matematika 1 – Interaktivna orodja</h2>
                    </div>
                    <button class="btn btn-outline" style="padding:5px 10px;" onclick="closeAboutModal()">✕</button>
                </div>

                <div class="about-sec">
                    <h4>Avtor in vodja projekta: Uroš Sterle, prof. mat.</h4>
                    <p>
                        <strong>Uroš Sterle</strong> je diplomiral na Fakulteti za matematiko in fiziko Univerze v Ljubljani. 
                        Poklicno pot je začel v gospodarstvu kot programer, nato pa bogate izkušnje s področja programiranja, 
                        računalništva in informatike povezal s pedagoškim delom v srednješolskem in visokošolskem tehniškem izobraževanju. 
                        Na <strong>Visoki šoli za gradbeno inženirstvo Kranj (VŠGI)</strong> deluje kot predavatelj in nosilec predmetov 
                        <em>Matematika I</em>, <em>Matematika II</em> ter <em>Gradbena informatika</em>. Pri svojem delu sistematično 
                        povezuje matematično teorijo z inženirsko prakso ter raziskuje sodobne didaktične pristope uporabe 
                        umetne inteligence v izobraževanju.
                    </p>
                </div>

                <div class="about-sec accent">
                    <h4>Avtorska zasnova in razvojna metodologija (človek v zanki)</h4>
                    <p>
                        Idejna zasnova interaktivnega portala, arhitektura posameznih računskih in vizualizacijskih modulov, 
                        didaktična prilagoditev gradbenim problemom ter strokovna matematična verifikacija postopkov so 
                        <strong>izvirno avtorsko delo Uroša Sterleta</strong>. Programska implementacija spletnih pripomočkov 
                        (HTML5 Canvas, JavaScript, KaTeX) je bila izvedena po pristopu <em>človek v zanki (human-in-the-loop)</em> 
                        pod avtorjevim načrtovanjem, strokovnim vodenjem in testiranjem v sodelovanju z velikim jezikovnim modelom 
                        umetne inteligence <em>Google Gemini</em>.
                    </p>
                </div>

                <div class="about-sec" style="border-left-color:#15803d; margin-bottom:18px;">
                    <h4>Bibliografski podatki (Kolofon za COBISS.SI)</h4>
                    <ul class="cobiss-list">
                        <li><strong>Naslov:</strong> Inženirska matematika 1 : interaktivna računska in vizualizacijska orodja [Elektronski vir]</li>
                        <li><strong>Povezano gradivo:</strong> Interaktivna dopolnitev visokošolske skripte <em>Inženirska matematika 1 : izbrana poglavja in naloge za študente gradbeništva</em></li>
                        <li><strong>Avtor:</strong> Uroš Sterle</li>
                        <li><strong>Izdajatelj:</strong> Visoka šola za gradbeno inženirstvo Kranj (VŠGI)</li>
                        <li><strong>Kraj in leto izida:</strong> Kranj, 2026</li>
                        <li><strong>Način dostopa:</strong> Spletni portal / e-učno okolje VŠGI Kranj</li>
                    </ul>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <button class="btn btn-outline" onclick="closeAboutModal(); openFeedbackModal();">✉️ Sporoči napako ali predlog avtorju</button>
                    <button class="btn" onclick="closeAboutModal()">Zapri okno</button>
                </div>
            </div>
        `;
        document.body.appendChild(aboutModal);
    }

    // Modalno okno za sporočanje napak / predlogov avtorju
    if (!document.getElementById('feedback-modal')) {
        const fbModal = document.createElement('div');
        fbModal.id = 'feedback-modal';
        fbModal.className = 'modal-backdrop';
        fbModal.onclick = (e) => { if (e.target === fbModal) closeFeedbackModal(); };
        fbModal.innerHTML = `
            <div class="modal-box" style="max-width:520px; text-align:left;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h3 style="margin:0;">✉️ Sporoči napako ali predlog</h3>
                    <button class="btn btn-outline" style="padding:4px 9px;" onclick="closeFeedbackModal()">✕</button>
                </div>
                <p style="font-size:0.9rem; color:#475569; margin-top:0;">
                    Ste pri izračunu, izrisu ali besedilu opazili napako oziroma imate predlog za izboljšavo? 
                    Kratko opišite opažanje – povezava na trenutno odprto stran se priloži samodejno.
                </p>
                <div class="field" style="margin-bottom:10px;">
                    <label>Modul / podstran:</label>
                    <input type="text" id="fb-page" readonly style="background:#f8fafc; font-size:0.85rem;">
                </div>
                <div class="field" style="margin-bottom:12px;">
                    <label>Opis opažene napake ali predloga (vnesite tudi uporabljene podatke):</label>
                    <textarea id="fb-desc" rows="4" placeholder="Npr.: Pri izračunu determinante matrike A = ... se v 2. koraku izpiše..." style="width:100%; padding:10px; border:1px solid #cbd5e1; border-radius:6px; font-family:inherit; font-size:0.92rem; resize:vertical;"></textarea>
                </div>
                <div style="font-size:0.83rem; color:#64748b; margin-bottom:14px;">
                    Prejemnik: <strong id="fb-email-lbl">${AUTHOR_EMAIL}</strong>
                </div>
                <div style="display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap;">
                    <button class="btn btn-outline" onclick="copyFeedbackText()">📋 Kopiraj besedilo in e-naslov</button>
                    <button class="btn btn-success" onclick="sendFeedbackMail()">Odpri e-pošto in pošlji</button>
                </div>
                <div id="fb-status" style="font-size:0.84rem; color:#15803d; font-weight:600; margin-top:8px; display:none;"></div>
            </div>
        `;
        document.body.appendChild(fbModal);
    }

    // Uradna noga na dnu vsake strani z gumbom za prijavo napake
    if (!document.getElementById('app-footer')) {
        const footer = document.createElement('footer');
        footer.id = 'app-footer';
        footer.className = 'site-footer';
        footer.innerHTML = `
            &copy; 2026 <strong>Uroš Sterle, prof. mat.</strong> &bull; 
            <strong>Visoka šola za gradbeno inženirstvo Kranj (VŠGI)</strong> &bull; 
            <a onclick="openAboutModal()">O avtorju in kolofon</a> &bull; 
            <a onclick="openFeedbackModal()">✉️ Sporoči napako</a>
        `;
        document.body.appendChild(footer);
    }
}

function openAboutModal() {
    const m = document.getElementById('about-modal');
    if (m) m.style.display = 'flex';
}
function closeAboutModal() {
    const m = document.getElementById('about-modal');
    if (m) m.style.display = 'none';
}

function openFeedbackModal() {
    const m = document.getElementById('feedback-modal');
    if (!m) return;
    document.getElementById('fb-page').value = `${document.title} (${window.location.href})`;
    document.getElementById('fb-status').style.display = 'none';
    m.style.display = 'flex';
}
function closeFeedbackModal() {
    const m = document.getElementById('feedback-modal');
    if (m) m.style.display = 'none';
}

function buildFeedbackBody() {
    const page = document.getElementById('fb-page').value;
    const desc = document.getElementById('fb-desc').value.trim() || '(brez opisa)';
    return `Pozdravljeni,\n\nna spletnem portalu Inženirska matematika 1 sporočam naslednje opažanje / predlog:\n\nModul: ${page}\n\nOpis:\n${desc}\n\nLep pozdrav`;
}

function sendFeedbackMail() {
    const subject = encodeURIComponent(`Poročilo o napaki / predlog – ${document.title}`);
    const body = encodeURIComponent(buildFeedbackBody());
    window.location.href = `mailto:${AUTHOR_EMAIL}?subject=${subject}&body=${body}`;
}

function copyFeedbackText() {
    const full = `Za: ${AUTHOR_EMAIL}\nZadeva: Poročilo o napaki – ${document.title}\n\n${buildFeedbackBody()}`;
    navigator.clipboard.writeText(full).then(() => {
        const st = document.getElementById('fb-status');
        st.textContent = `✓ Poročilo in naslov (${AUTHOR_EMAIL}) sta skopirana v odložišče – prilepite ju v svojo e-pošto.`;
        st.style.display = 'block';
    });
}

function numToLatex(val, useFractions = true) {
    if (typeof val !== 'number' || !isFinite(val)) return '\\text{nedef.}';
    if (Math.abs(val) < 1e-10) return '0';

    if (useFractions && window.math) {
        try {
            const f = math.fraction(val);
            const s = Number(f.s) < 0 ? '-' : '';
            const n = Number(f.n);
            const d = Number(f.d);
            if (d === 1) return `${s}${n}`;
            if (d <= 1000) return `${s}\\frac{${n}}{${d}}`;
        } catch (e) {}
    }
    const clean = Math.abs(val) < 1e-10 ? 0 : Number(val.toFixed(4));
    return clean.toString();
}

function matrixToLatex(M, useFractions = true, splitCol = -1) {
    if (!M || !M.length) return '';
    const cols = M[0].length;
    const rowsLatex = M.map(row =>
        row.map(v => numToLatex(v, useFractions)).join(' & ')
    ).join(' \\\\ ');

    if (splitCol > 0 && splitCol < cols) {
        const spec = 'c'.repeat(splitCol) + '|' + 'c'.repeat(cols - splitCol);
        return `\\left[\\begin{array}{${spec}} ${rowsLatex} \\end{array}\\right]`;
    }
    return `\\begin{bmatrix} ${rowsLatex} \\end{bmatrix}`;
}

function renderLatex(container, latexStr, displayMode = true) {
    const el = typeof container === 'string' ? document.getElementById(container) : container;
    if (!el) return;
    if (window.katex) {
        katex.render(latexStr, el, { displayMode, throwOnError: false });
    } else {
        el.textContent = latexStr;
    }
}

function getQueryParams() {
    return Object.fromEntries(new URLSearchParams(window.location.search).entries());
}

function showQrForParams(paramsObj) {
    const url = new URL(window.location.href.split('?')[0]);
    Object.entries(paramsObj).forEach(([k, v]) => url.searchParams.set(k, v));
    const finalUrl = url.toString();

    document.getElementById('qr-url-input').value = finalUrl;
    const qrBox = document.getElementById('qr-canvas');
    qrBox.innerHTML = '';

    if (window.QRCode) {
        new QRCode(qrBox, { text: finalUrl, width: 180, height: 180 });
    } else {
        qrBox.textContent = 'Knjižnica QRCode ni naložena.';
    }
    document.getElementById('qr-modal').style.display = 'flex';
}

function copyQrUrl() {
    const inp = document.getElementById('qr-url-input');
    inp.select();
    navigator.clipboard.writeText(inp.value);
}

function closeQrModal() {
    document.getElementById('qr-modal').style.display = 'none';
}
