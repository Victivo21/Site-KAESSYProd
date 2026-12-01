/* ===== data/site.js ===== */
// Configurações globais. Troque aqui o nome, e-mail, textos e o endpoint do formulário.
window.KAESSY = window.KAESSY || {};
KAESSY.site = {
  "name": "KAESSY Entertainment",
  "shortName": "KAESSY",
  "demo": false,
  "marquee": "Novo lançamento em breve",
  "manifesto": "Fundada em 2026, a Kaessy Ent. nasce com o propósito de valorizar a sonoridade e a cultura periférica, unindo diferentes vertentes e influências do Hip-Hop para construir uma identidade musical autêntica, original e marcante. Mais do que uma gravadora, buscamos representar a diversidade, a criatividade e a essência da cultura urbana.",
  "about": "Somos uma gravadora independente que transforma sentimentos em música, dando voz a emoções, experiências e histórias por meio de cada produção.",
  "email": "kaessyrprod@gmail.com",
  "formEndpoint": null,
  "welcome": { "enabled": true, "duration": 3000 },   // tela temporária de Bem-Vindo (duration em ms)
  "nav": [
    {
      "label": "Home",
      "href": "#home",
      "page": "home"
    },
    {
      "label": "Discografia",
      "href": "#discografia",
      "page": "discografia"
    },
    {
      "label": "Parceiros",
      "href": "#parceiros",
      "page": "parceiros"
    },
    {
      "label": "Redes",
      "href": "#redes",
      "page": "redes"
    },
    {
      "label": "Lançamentos",
      "href": "#lancamentos",
      "page": "lancamentos"
    },
    {
      "label": "Contato",
      "href": "#contato",
      "page": "contato"
    }
  ],
  "statusLabels": {
    "em-desenvolvimento": "Em desenvolvimento",
    "pre-lancamento": "Pré-lançamento",
    "anunciado": "Lançamento anunciado",
    "disponivel": "Disponível"
  }
};

/* ===== data/artists.js ===== */
// Um objeto por artista ou integrante. Fotos em media/team/ (photo: "arquivo.jpg").
// Opcional: "partner": "id-do-parceiro" (id de um item de KAESSY.partners) liga o membro à página Parceiros.
// Só os membros com esse campo ganham o botão "Ver página"; os outros ficam como estão.
KAESSY.artists = [
  {
    "id": "kaessy",
    "name": "KAESSY",
    "role": "Compositor, Letrista e Cantor",
    "bio": "Escreva aqui a descrição em duas ou três frases.",
    "photo": "Kaessy.webp"
  },
  {
    "id": "lua-the-rougue",
    "name": "LUA THE ROUGUE",
    "role": "Produtor e Beatmaker",
    "bio": "Escreva aqui a descrição em duas ou três frases.",
    "photo": "LuaTheRouge.webp",
    "partner": "parceiro-1"
  },
  {
    "id": "trix",
    "name": "TRIX",
    "role": "Acervos & Arquivos",
    "bio": "Escreva aqui a descrição em duas ou três frases.",
    "photo": "Trix.webp"
  },
  {
    "id": "mista",
    "name": "Mista",
    "role": "Direção visual",
    "bio": "Escreva aqui a descrição em duas ou três frases.",
    "photo": "Mista.webp"
  },
  {
    "id": "dj-erif",
    "name": "DJ Erif",
    "role": "DJ",
    "bio": "Escreva aqui a descrição em duas ou três frases.",
    "photo": "DJ Erif.webp",
    "partner": "parceiro-2"
  },
  {
    "id": "vin-victivo",
    "name": "VIN Victivo",
    "role": "Visual e T.I",
    "bio": "Escreva aqui a descrição em duas ou três frases.",
    "photo": "VINVictivo.webp"
  }

];

/* ===== data/releases.js ===== */
// Lançamentos já disponíveis. cover: arquivo em media/covers/. audioPreview: arquivo em media/audio/.
// palette alimenta o Album Color System. links: preencha url para o botão aparecer.
KAESSY.releases = [
  {
    "id": "dualidade",
    "demo": true,
    "title": "Dualidade",
    "type": "Single",
    "artistId": "kaessy",
    "releaseDate": "2026-01-05",
    "cover": "Dualidade.png",
    "audioPreview": "Dualidade PREVIA DEF..mp3",
    "description": "Descrição demonstrativa do lançamento, com o clima, a história e os créditos.",
    "links": [
      {
        "label": "Spotify",
        "url": null
      },
      {
        "label": "YouTube",
        "url": "https://youtu.be/-q2sxg9mPGQ?si=JiI2d5wiZUmr0ey6"
      },
    ],
    "palette": {
      "bg": "#2d0349",
      "fg": "#f0e6d8",
      "accent": "#b906f0",
      "tex": "#400964"
    }
  },
  {
    "id": "opera",
    "demo": true,
    "title": "Ópera",
    "type": "Single",
    "artistId": "kaessy",
    "releaseDate": "2026-09-06",
    "cover": "Opera.png",
    "audioPreview": "Opera PREVIA DEF..MP3",
    "description": "Outro lançamento fictício, com uma paleta própria que muda o site inteiro.",
    "links": [
      {
        "label": "Spotify",
        "url": null
      },
      {
        "label": "YouTube",
        "url": "https://youtu.be/MeK2TxPemsc?si=x505b3oTppABy6nO"
      }
    ],
    "palette": {
      "bg": "#060a08",
      "fg": "#e6efe0",
      "accent": "#0e0909",
      "tex": "#e7ece9"
    }
  },
  {
    "id": "vice-city",
    "demo": true,
    "title": "Vice City",
    "type": "Single",
    "artistId": "kaessy",
    "releaseDate": "2026-11-28",
    "cover": "Vice city.png",
    "audioPreview": "Vice City PREVIA DEF..mp3",
    "description": "Terceiro item de exemplo, em tons de concreto e azul.",
    "links": [
      {
        "label": "Spotify",
        "url": null
      },
      {
        "label": "Youtube",
        "url": "https://youtu.be/108QXh6kaOQ?si=C1bhcgzllp1Jyrsa"
      }
    ],
    "palette": {
      "bg": "#10131c",
      "fg": "#e4e8f2",
      "accent": "#c00fa2",
      "tex": "#e06b0b"
    }
  }
];

/* ===== data/upcoming.js ===== */
// Futuros lançamentos. status: em-desenvolvimento | pre-lancamento | anunciado.
// Quando releaseDate passa, o item passa a aparecer como Disponível.
KAESSY.upcoming = [
  {
    "id": "demo-04",
    "demo": true,
    "title": "Sem Lançameto Futuro",
    "artistId": "kaessy",
    "status": "em-desenvolvimento",
    "releaseDate": null,
    "cover": null,
    "previewAudio": null,
    "description": "Sem Lançameto Futuro",
    "links": [],
    "palette": {
      "bg": "#1c1608",
      "fg": "#f2ead6",
      "accent": "#000000"
    }
  },
  {
    "id": "demo-05",
    "demo": true,
    "title": "Sem Lançameto Futuro",
    "artistId": "kaessy",
    "status": "em-desenvolvimento",
    "releaseDate": null,
    "cover": null,
    "previewAudio": null,
    "description": "Sem Lançameto Futuro",
    "links": [],
    "palette": {
      "bg": "#1b0f1c",
      "fg": "#f0e0f2",
      "accent": "#000000"
    }
  },
  {
    "id": "demo-06",
    "demo": true,
    "title": "Sem Lançameto Futuro",
    "artistId": "kaessy",
    "status": "em-desenvolvimento",
    "releaseDate": null,
    "cover": null,
    "previewAudio": null,
    "description": "Sem Lançameto Futuro",
    "links": [],
    "palette": {
      "bg": "#161616",
      "fg": "#e8e8e8",
      "accent": "#000000"
    }
  }
];

/* ===== data/socials.js ===== */
// Redes oficiais. Preencha url para ativar o bloco. Para nova rede, adicione um objeto (icon = path SVG 24x24).
KAESSY.socials = [
  {
    "id": "spotify",
    "name": "Spotify",
    "url": "https://open.spotify.com/artist/65s7pS5UOhHlt1dUmLeTwZ?si=iyWo9eWlTEm7KHzshU-sIg&utm_source=copy-link&sci=spotify%3Acard-config%3A24auuH8ssk9pBJO5IaGl3q",
    "icon": "M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 14.4a.6.6 0 01-.8.2c-2.2-1.4-5-1.6-8.300-.9a.6.6 0 11-.3-1.200c3.600-.8 6.700-.5 9.200 1a.6.6 0 01.2.9zm1.200-2.700a.7.7 0 01-1 .2c-2.500-1.600-6.300-2-9.200-1.100a.7.7 0 11-.4-1.300c3.400-1 7.600-.5 10.400 1.300.3.200.4.700.2.900zm.1-2.800C14.900 9 9.900 8.800 7 9.700a.8.8 0 11-.5-1.500c3.300-1 8.800-.8 12.200 1.300a.8.8 0 01-.8 1.400z"
  },
  {
    "id": "youtube",
    "name": "YouTube",
    "url": "https://youtube.com/@eokaessy?si=A_vdNIWDBvdVz9H3",
    "icon": "M21.600 7.200a2.500 2.500 0 00-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 002.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 001.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 001.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"
  },
  {
    "id": "instagram",
    "name": "Instagram",
    "url": "https://www.instagram.com/kaessyrecords?bqrl=NTBwOXc1eWQ5bHAw",
    "icon": "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.500-3.200a1.200 1.200 0 110 2.400 1.200 1.200 0 010-2.400z"
  },
  {
    "id": "tiktok",
    "name": "TikTok",
    "url": "https://vm.tiktok.com/ZS95Ru1ErFXpn-2l8ll/",
    "icon": "M16 2h-3v13a3 3 0 11-3-3v-3a6 6 0 106 6V9a7 7 0 004 1.300V7.200A4 4 0 0116 4z"
  },
  {
    "id": "youtube 2",
    "name": "Youtube Gravadora",
    "url": "https://youtube.com/@kaessyrecords?si=75SgPZw1cux0V53v",
    "icon": "M21.600 7.200a2.500 2.500 0 00-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 002.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 001.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 001.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"
  }
];

/* ===== data/partners.js ===== */
// Artistas parceiros. photo e cover: arquivos em media/partners/. Links sem url não aparecem.
// preview (opcional): { "title": "Nome da música", "audio": "arquivo.mp3" } — arquivo em media/audio/.
// links[].type: spotify | youtube | instagram | tiktok (usa o ícone de socials) ou qualquer texto com label.
KAESSY.partners = [
  {
    "id": "parceiro-1",
    "name": "Lua The Rouge",
    "role": "Beatmaker",
    "photo": "LuaTheRouge.webp",
    "bio": "Escreva aqui uma descrição curta do artista parceiro.",
    "preview": { "title": "Nome da música", "audio": null },
    "releases": [
      { "title": "Título do lançamento", "type": "Single", "year": 2026, "cover": null, "url": null }
    ],
    "links": [
      { "type": "instagram", "url": "https://www.instagram.com/luatherougue?gwpx=MTJ3Y2psZGlnNTdqYw==" },
      { "type": "spotify", "url": null },
      { "type": "youtube", "url": null }
    ]
  },
  {
    "id": "parceiro-2",
    "name": "DJ Erif",
    "role": "DJ",
    "photo": "DJ Erif.webp",
    "bio": "Escreva aqui uma descrição curta do artista parceiro.",
    "preview": { "title": "Nome da música", "audio": null },
    "releases": [
         { "title": "Título do lançamento", "type": "Single", "year": 2026, "cover": null, "url": null }
    ],
    "links": [
      { "type": "instagram", "url": null }
    ]
  }
];

/* ===== data/news.js ===== */
// Novidades da Home, em ordem livre.
KAESSY.news = [];

/* ===== core/theme.js ===== */
// Album Color System: aplica a paleta de um lançamento (ou volta ao tema da marca com null).
(() => {
  const K = window.KAESSY;
  K.applyTheme = p => {
    const s = document.documentElement.style;
    const map = { "--bg": "bg", "--fg": "fg", "--ac": "accent", "--tex": "tex" };
    Object.entries(map).forEach(([v, k]) => {
      const val = p && (p[k] || (k === "tex" ? p.bg : null));
      val ? s.setProperty(v, val) : s.removeProperty(v);
    });
  };
})();

/* ===== components/cover.js ===== */
// Capa: usa a imagem em media/covers/ quando existir, senão gera uma arte a partir da paleta.
(() => {
  const K = window.KAESSY;
  K.$ = s => document.querySelector(s);
  K.artistName = id => (K.artists.find(a => a.id === id) || {}).name || id;
  K.fmtDate = (iso, opt) => new Date(iso).toLocaleDateString("pt-BR", opt || { day: "2-digit", month: "2-digit", year: "numeric" });
  K.cover = (item, showTitle, seed) => {
    if (item.cover) return `<div class="cover"><img src="media/covers/${item.cover}" alt="Capa de ${item.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>`;
    const p = item.palette, a = seed % 3, t = showTitle ? item.title : "";
    return `<div class="cover" role="img" aria-label="Capa de ${item.title}" style="--c-bg:${p.bg};--c-fg:${p.fg}">
      <i style="width:${70 + a * 12}%;aspect-ratio:1;border-radius:50%!important;background:${p.accent};right:-12%;top:-10%"></i>
      <i style="width:130%;height:14%;background:${p.fg};opacity:.9;left:-10%;top:${48 + a * 8}%;rotate:-8deg"></i>
      <i style="inset:0;background:repeating-linear-gradient(135deg,${p.tex || p.bg} 0 6px,transparent 6px 12px);opacity:.5;mix-blend-mode:multiply"></i><b>${t}</b></div>`;
  };
})();

/* ===== components/layout.js ===== */
// Aviso de demonstração, navegação e rodapé compartilhados por todas as páginas.
(() => {
  const K = window.KAESSY, S = K.site;
  const links = S.nav.map(n => `<li><a href="${n.href}" data-p="${n.page}">${n.label}</a></li>`).join("");
  document.body.insertAdjacentHTML("afterbegin",
    `<a class="tag" style="position:absolute;left:-999px" href="#main" id="skip">Pular para o conteúdo</a>` +
    (S.demo ? `<div class="banner">Conteúdo demonstrativo. Nomes, capas, datas e links são fictícios. Edite os arquivos em js/data/.</div>` : "") +
    `<header class="bar"><a class="logo" href="#home">${S.shortName}</a>
     <button class="burger" aria-expanded="false" aria-controls="menu">Menu</button><ul class="menu" id="menu">${links}</ul></header>`);
  document.body.insertAdjacentHTML("beforeend",
    `<footer><span>© ${new Date().getFullYear()} ${S.name}</span><a href="mailto:${S.email}">${S.email}</a></footer>`);
  const skip = K.$("#skip"); skip.onfocus = () => skip.style.cssText = "position:fixed;left:1rem;top:1rem;z-index:100"; skip.onblur = () => skip.style.cssText = "position:absolute;left:-999px";
  skip.onclick = e => { e.preventDefault(); K.$("#main").focus(); };
  const menu = K.$(".menu"), btn = K.$(".burger");
  const set = o => { menu.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); };
  btn.onclick = () => set(!menu.classList.contains("open"));
  document.addEventListener("keydown", e => e.key === "Escape" && set(false));
})();

/* ===== pages/home.js ===== */
(() => {
  const K = window.KAESSY, $ = K.$;
  $("#mq").innerHTML = Array(8).fill(`${K.site.name} &nbsp;/&nbsp; ${K.site.marquee} &nbsp;/&nbsp;`).join("");
  $(".manifest").textContent = K.site.manifesto;
  $(".side").textContent = K.site.about;
  $("#team").innerHTML = K.artists.map(a => {
    const face = a.photo
      ? `<img class="ph" src="media/team/${a.photo}" alt="${a.name}" loading="lazy" style="object-fit:cover">`
      : `<div class="ph"></div>`;
    const pic = a.bio
      ? `<button class="flip" aria-pressed="false" aria-label="Ver descrição de ${a.name}"><span class="flip__in"><span class="flip__front">${face}</span><span class="flip__back"><span>${a.bio}</span></span></span></button>`
      : `<div class="flip-static">${face}</div>`;
    const go = a.partner && (K.partners || []).some(p => p.id === a.partner)
      ? `<a class="btn btn--s member__go" href="#${a.partner}" aria-label="Ver página de ${a.name} em Parceiros">Ver página →</a>` : "";
    return `<div class="member">${pic}<h3>${a.name}</h3><p>${a.role}</p>${go}</div>`;
  }).join("");
  $("#team").addEventListener("click", e => {
    const b = e.target.closest(".flip");
    if (b) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
  });
  const L = [...K.releases].sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))[0];
  if (L) $("#latest").innerHTML = `${K.cover(L, true, 2)}<div><span class="tag">Último lançamento</span>
    <h2 style="margin:1rem 0">${L.title}</h2><p>${L.type} de ${K.artistName(L.artistId)}, ${K.fmtDate(L.releaseDate)}.</p>
    <p style="margin:1rem 0">${L.description}</p><a class="btn" href="#${L.id}">Ouvir na discografia</a></div>`;
  else $("#latest").remove();
  $("#news").innerHTML = [...K.news].sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(n => `<li><time datetime="${n.date}">${K.fmtDate(n.date, { day: "2-digit", month: "2-digit" })}</time><span>${n.text}</span></li>`).join("");
  if (!K.news.length) { $("#news").hidden = true; $("#news").previousElementSibling.hidden = true; }   // sem novidades: esconde título e lista
})();

/* ===== pages/partners.js ===== */
// Artistas Parceiros (página #parceiros): foto, discografia e links de redes.
(() => {
  const K = window.KAESSY, box = K.$("#partners");
  if (!box) return;
  if (!(K.partners || []).length) { box.innerHTML = `<p class="hint">Artistas parceiros em breve.</p>`; return; }
  const soc = id => K.socials.find(x => x.id === id) || {};
  const svg = p => p ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>` : "";
  box.innerHTML = K.partners.map(p => {
    const face = p.photo
      ? `<img class="ph" src="media/partners/${p.photo}" alt="${p.name}" loading="lazy">`
      : `<div class="ph" aria-hidden="true"></div>`;
    const rels = (p.releases || []).map(r => {
      const thumb = r.cover
        ? `<img src="media/partners/${r.cover}" alt="Capa de ${r.title}" loading="lazy">`
        : `<span class="pt__ph" aria-hidden="true"></span>`;
      const act = r.url ? `<a class="btn btn--s" href="${r.url}" target="_blank" rel="noopener" aria-label="Ouvir ${r.title} (abre em nova aba)">Ouvir</a>` : "";
      return `<li>${thumb}<span><strong>${r.title}</strong><small>${[r.type, r.year].filter(Boolean).join(", ")}</small></span>${act}</li>`;
    }).join("");
    const links = (p.links || []).filter(l => l.url).map(l => {
      const x = soc(l.type);
      return `<a class="btn btn--s" href="${l.url}" target="_blank" rel="noopener">${svg(x.icon)}${l.label || x.name || l.type}</a>`;
    }).join("");
    return `<article class="partner" id="${p.id}">
      <div class="partner__head">${face}<div><h3>${p.name}</h3><p>${p.role || ""}</p></div></div>
      ${p.bio ? `<p class="partner__bio">${p.bio}</p>` : ""}
      ${p.preview ? (p.preview.audio
        ? `<div class="partner__prev"><span><span class="tag">Prévia</span> <strong>${p.preview.title || "Música"}</strong></span>
            <div class="player" data-src="media/audio/${p.preview.audio}"><button type="button" aria-label="Reproduzir prévia de ${p.preview.title || p.name}">▶</button><div class="track"><i></i></div><span class="tm">0:00</span></div></div>`
        : `<p class="hint">Prévia de áudio ainda não configurada para ${p.name}.</p>`) : ""}
      <details class="partner__disc" open><summary>Discografia (${(p.releases || []).length})</summary>
        ${rels ? `<ul>${rels}</ul>` : `<p class="hint">Discografia em breve.</p>`}</details>
      ${links ? `<div class="partner__links">${links}</div>` : `<p class="hint">Redes em breve.</p>`}</article>`;
  }).join("");

  // Prévias de áudio: nunca tocam sozinhas, e só uma toca por vez.
  let cur = null;
  box.querySelectorAll(".player").forEach(pl => {
    const btn = pl.querySelector("button"), bar = pl.querySelector("i"), tm = pl.querySelector(".tm");
    const a = new Audio(); a.preload = "none"; a.src = pl.dataset.src;
    const reset = () => { btn.textContent = "▶"; };
    btn.onclick = () => {
      if (!a.paused) { a.pause(); return; }
      if (cur && cur !== a) cur.pause();
      cur = a; a.play().catch(() => { tm.textContent = "Indisponível"; });
    };
    a.onplay = () => { btn.textContent = "❚❚"; };
    a.onpause = reset;
    a.onended = () => { reset(); bar.style.width = "0"; };
    a.onerror = () => { tm.textContent = "Indisponível"; };
    a.ontimeupdate = () => {
      bar.style.width = (a.currentTime / (a.duration || 1) * 100) + "%";
      const t = Math.floor(a.currentTime); tm.textContent = Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
    };
  });
  // Ao sair da página Parceiros, pausa a prévia.
  addEventListener("hashchange", () => setTimeout(() => {
    if (cur && !box.closest(".page").classList.contains("on")) cur.pause();
  }));
})();

/* ===== pages/discografia.js ===== */
(() => {
  const K = window.KAESSY, $ = K.$, list = $("#list");
  if (!list) return;
  let audio = null;
  list.innerHTML = K.releases.map((r, i) => `<button class="item" data-id="${r.id}" aria-pressed="false">${K.cover(r, false, i)}
    <span><strong>${r.title}</strong><br><small>${r.type}, ${K.fmtDate(r.releaseDate)}</small></span></button>`).join("");

  function pick(id) {
    const i = Math.max(0, K.releases.findIndex(r => r.id === id)), r = K.releases[i];
    K.applyTheme(r.palette);
    list.querySelectorAll(".item").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === r.id));
    if (audio) audio.pause();
    const links = r.links.filter(l => l.url);
    $("#detail").innerHTML = `<div style="max-width:30rem">${K.cover(r, true, i)}</div>
      <h2 style="margin:1.2rem 0 .5rem">${r.title}</h2><span class="tag">${r.type}</span>
      <dl><dt>Artista</dt><dd>${K.artistName(r.artistId)}</dd><dt>Lançamento</dt><dd>${K.fmtDate(r.releaseDate)}</dd></dl>
      <p style="max-width:60ch">${r.description}</p>
      ${r.audioPreview ? `<div class="player"><button id="pl" aria-label="Reproduzir prévia">▶</button><div class="track"><i id="pg"></i></div><span id="tm">0:00</span></div>` : `<p class="hint" style="margin-block:1rem">Prévia de áudio ainda não configurada para este lançamento.</p>`}
      <div class="links">${links.length ? links.map(l => `<a class="btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("") : `<p class="hint">Links de streaming a configurar.</p>`}</div>`;
    if (r.audioPreview) {
      audio = new Audio("media/audio/" + r.audioPreview); audio.preload = "none";   // nunca toca sozinho
      const btn = $("#pl");
      btn.onclick = () => audio.paused ? audio.play() : audio.pause();
      audio.onplay = () => btn.textContent = "❚❚"; audio.onpause = () => btn.textContent = "▶";
      audio.ontimeupdate = () => { $("#pg").style.width = (audio.currentTime / (audio.duration || 1) * 100) + "%";
        const s = Math.floor(audio.currentTime); $("#tm").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    }
  }
  list.addEventListener("click", e => { const b = e.target.closest(".item"); if (b) location.hash = b.dataset.id; });
  K.pickRelease = pick;
})();

/* ===== pages/redes.js ===== */
(() => {
  const K = window.KAESSY, box = K.$("#social");
  if (!box) return;
  const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
  box.innerHTML = K.socials.map(s => s.url
    ? `<a class="tile" href="${s.url}" target="_blank" rel="noopener">${svg(s.icon)}<strong>${s.name}</strong><span class="hint">Abrir ${s.name}</span></a>`
    : `<div class="tile soon">${svg(s.icon)}<strong>${s.name}</strong><span class="hint">Link a configurar em js/data/socials.js</span></div>`).join("");
})();

/* ===== pages/lancamentos.js ===== */
(() => {
  const K = window.KAESSY, box = K.$("#rel");
  if (!box) return;
  const rank = { "em-desenvolvimento": 1, "pre-lancamento": 2, "anunciado": 3, "disponivel": 4 };
  const statusOf = r => r.releaseDate && new Date(r.releaseDate) <= Date.now() ? "disponivel" : r.status;
  function render() {
    box.innerHTML = K.upcoming.map((r, i) => {
      const s = statusOf(r), links = r.links.filter(l => l.url);
      return `<article class="card" style="--ac:${r.palette.accent};border-color:${r.palette.accent}">${K.cover(r, true, i + 3)}
        <span class="st s${rank[s]}">${K.site.statusLabels[s]}</span><h3>${r.title}</h3><p>${K.artistName(r.artistId)}. ${r.description}</p>
        ${r.releaseDate && s !== "disponivel" ? `<div class="cd" data-d="${r.releaseDate}"></div><p class="hint">${new Date(r.releaseDate).toLocaleString("pt-BR", { dateStyle: "long", timeStyle: "short" })}</p>` : ""}
        ${r.previewAudio ? `<audio controls preload="none" src="media/audio/${r.previewAudio}" aria-label="Prévia de ${r.title}"></audio>` : ""}
        ${links.length ? `<div class="links">${links.map(l => `<a class="btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")}</div>` : ""}</article>`;
    }).join("");
  }
  function tick() {
    let expired = false;
    document.querySelectorAll(".cd").forEach(c => {
      let s = Math.max(0, (new Date(c.dataset.d) - Date.now()) / 1e3 | 0);
      if (!s) expired = true;
      c.innerHTML = [["dias", 86400], ["h", 3600], ["min", 60], ["s", 1]].map(([l, k]) => {
        const n = Math.floor(s / k); s -= n * k; return `<div><b>${String(n).padStart(2, "0")}</b><small>${l}</small></div>`; }).join("");
    });
    if (expired) render();
  }
  render(); tick(); setInterval(tick, 1000);
})();

/* ===== pages/contato.js ===== */
(() => {
  const K = window.KAESSY, f = K.$("#f");
  if (!f) return;
  K.$(".side p a").href = "mailto:" + K.site.email; K.$(".side p a").textContent = K.site.email;
  f.addEventListener("submit", async e => {
    e.preventDefault();
    let ok = true;
    [...f.elements].filter(x => x.name).forEach(x => {
      let m = "";
      if (!x.value.trim()) m = "Preencha este campo.";
      else if (x.type === "email" && !/^\S+@\S+\.\S+$/.test(x.value)) m = "Informe um e-mail válido.";
      x.setAttribute("aria-invalid", !!m); x.nextElementSibling.textContent = m; if (m) ok = false;
    });
    const o = K.$("#out"); o.className = "msg show";
    if (!ok) { o.textContent = "Corrija os campos destacados e envie de novo."; return; }
    if (!K.site.formEndpoint) {   // sem integração real: não finge envio
      o.textContent = `O envio pelo site ainda não está configurado. Escreva para ${K.site.email}.`; return;
    }
    try {
      const r = await fetch(K.site.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) });
      if (!r.ok) throw new Error();
      o.textContent = "Mensagem enviada. Responderemos em breve."; f.reset();
    } catch { o.textContent = `Não foi possível enviar agora. Tente de novo ou escreva para ${K.site.email}.`; }
  });
})();

/* ===== router ===== */
// Navegação por hash: #home, #discografia, #parceiros, #redes, #lancamentos, #contato, ou #id-do-lancamento (abre a discografia nele) ou #id-do-parceiro (abre Parceiros naquele cartão).
(() => {
  const K = window.KAESSY, pages = ["home", "discografia", "parceiros", "redes", "lancamentos", "contato"];
  const titles = { home: "Home", discografia: "Discografia", parceiros: "Artistas Parceiros", redes: "Redes", lancamentos: "Futuros lançamentos", contato: "Contato" };
  let current = null;
  function route() {
    const h = location.hash.slice(1), rel = K.releases.some(r => r.id === h), par = (K.partners || []).some(p => p.id === h);
    const id = rel ? "discografia" : par ? "parceiros" : pages.includes(h) ? h : "home";
    document.querySelectorAll(".page").forEach(p => p.classList.toggle("on", p.id === id));
    document.querySelectorAll(".menu a").forEach(a => {
      const on = a.dataset.p === id; a.classList.toggle("on", on);
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    if (id === "discografia") K.pickRelease(rel ? h : (K.$(".item[aria-pressed=true]") || { dataset: {} }).dataset.id);
    else K.applyTheme(null);
    document.title = titles[id] + " | " + K.site.name;
    K.$(".menu").classList.remove("open"); K.$(".burger").setAttribute("aria-expanded", "false");
    if (id !== current) scrollTo(0, 0); current = id;
    if (par) { const card = document.getElementById(h); if (card) card.scrollIntoView(); }
  }
  addEventListener("hashchange", route); route();
})();


/* ===== components/welcome.js ===== */
// Tela temporária de Bem-Vindo. Só aparece ao abrir o site na Home; fecha sozinha, com clique, Enter, Espaço ou Esc.
(() => {
  const K = window.KAESSY, el = K.$("#welcome");
  if (!el) return;
  window.__welcomeReady = true;   // avisa a trava de segurança do index.html que este módulo assumiu
  const W = K.site.welcome || {}, h = location.hash.slice(1);
  if (W.enabled === false || (h && h !== "home")) { el.remove(); return; }
  const dur = W.duration || 3000, root = document.documentElement;
  let done = false, t;
  root.classList.add("welcome-on");
  el.style.setProperty("--dur", dur + "ms");
  const close = () => {
    if (done) return; done = true; clearTimeout(t);
    el.classList.add("out"); root.classList.remove("welcome-on");
    setTimeout(() => el.remove(), 600);
    K.$("#main").focus({ preventScroll: true });
  };
  t = setTimeout(close, dur);
  el.addEventListener("click", close);
  el.addEventListener("keydown", e => { if (["Enter", " ", "Escape"].includes(e.key)) { e.preventDefault(); close(); } });
  el.focus({ preventScroll: true });
})();