/* ===== SUAS LISTAS: edite aqui (precisam ficar no topo) ===== */
window.KAESSY = window.KAESSY || {};

// Prévias. Atenção: o que vai para o site pode ser baixado por qualquer pessoa. Envie só trechos.
KAESSY.previas = [
  // { titulo: "Nome da música", artista: "KAESSY", audio: "arquivo-trecho.mp3", capa: null, texto: "Em breve" },
  { titulo: "Auge", artista: "Kaessy" , audio: "auge.mpeg", capa: null, texto: "Em Breve "},
  { titulo: "Caos", artista: "Kaessy" , audio: "caos.mpeg", capa: null, texto: "Em Breve "},
  { titulo: "Vacilação", artista: "Kaessy" , audio: "vacilação.mpeg", capa: null, texto: "Em Breve "},
  { titulo: "Funk", artista: "Kaessy" , audio: "funk.mpeg", capa: null, texto: "Em Breve "},
  { titulo: "Vestido Vermelho ", artista: "Kaessy" , audio: "vestido vermelho.mpeg", capa: null, texto: "Em Breve "},
  { titulo: "Switch", artista: "Kaessy" , audio: "switch.mpeg", capa: null, texto: "Em Breve "},
];

// Jogo da página Mistério
KAESSY.misterio = {
  jogo: "sintonia",        // "sintonia" (achar o canal) ou "senha" (adivinhar a palavra)
  titulo: "Mistério",
  pista: "Alguma coisa está tentando entrar no ar.",
  frequencia: 730,         // usado na sintonia: de 0 a 1000
  senha: "SINAL",          // usado no jogo de senha
  tema:         { bg: "#000000", fg: "#ffffff", accent: "#5c5c5c", tex: "#161616" },
  temaRevelado: { bg: "#12001c", fg: "#f3e9ff", accent: "#6c25a5", tex: "#2a0a40" },
  temaNoSiteTodo: false,   // true = o tema do mistério vale no site inteiro (menos na discografia)
  revelacao: {
    titulo: "Em breve",
    texto: "Você achou o sinal. Volte logo.",
    capa: null,            // arquivo em media/covers/
    audio: null            // arquivo em media/audio/
  }
};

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
  "welcome": { "enabled": true, "duration": 3800 },   // tela temporária de Bem-Vindo (duration em ms)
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
      "label": "Redes",
      "href": "#redes",
      "page": "redes"
    },
    {
      "label": "Lançamentos",
      "href": "#lancamentos",
      "page": "lancamentos"
    },
    { "label": "Prévias", "href": "#previas", "page": "previas" },
    {
      "label": "Mistério",
      "href": "#misterio",
      "page": "misterio"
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
KAESSY.artists = [
  {
    "id": "kaessy",
    "name": "KAESSY",
    "role": "Compositor, Letrista e Cantor",
    "bio": "As vezes se expressar e uma nova forma de se esquecer do passado.",
    "photo": "Kaessy.webp"
  },
  {
    "id": "lua-the-rougue",
    "name": "LUA THE ROUGUE",
    "role": "Produtor e Beatmaker",
    "bio": "Misturando frequências criando novos sentimentos.",
    "photo": "LuaTheRouge.webp"
  },
  {
    "id": "trix",
    "name": "TRIX",
    "role": "Acervos & Arquivos",
    "bio": "Não apareço nas faixas, mas tô nos bastidores de quase tudo.",
    "photo": "Trix.webp"
  },
  {
    "id": "mista",
    "name": "Mista",
    "role": "Direção visual",
    "bio": "Em buscas de novos angulos, e novos visuais para uma vida nova.",
    "photo": "Mista.webp"
  },
  {
    "id": "dj-erif",
    "name": "DJ Erif",
    "role": "DJ",
    "bio": "Apaixonado por música.",
    "photo": "DJ Erif.webp"
  },
  {
    "id": "vin-victivo",
    "name": "VIN Victivo",
    "role": "Visual e T.I",
    "bio": "Não quero ser mais um no mundo, quero fazer algo que prove que eu estive aqui .",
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
    "description": "Nossa dualidade sempre mostra nosso pior lado.",
    "credits": [
      ["Composição", "Kaessy"],
      ["Produção", "Kaessy"],
      ["Mixagem", "Kaessy"],
      ["Masterização", "Kaessy"],
      ["Arte da capa", "Mista"]
    ],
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
      "bg": "#0f0c17",
      "fg": "#705573",
      "accent": "#6c25a5",
      "tex": "#37193c"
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
    "audioPreview": "Opera PREVIA DEF..mp3",
    "description": "A vida e uma opera, e eu sou o maestro.",
    "credits": [
      ["Composição", "A definir"],
      ["Produção", "A definir"],
      ["Mixagem", "A definir"],
      ["Masterização", "A definir"],
      ["Arte da capa", "A definir"]
    ],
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
      "bg": "#090909",
      "fg": "#a5a5a5",
      "accent": "#666666",
      "tex": "#343434"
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
    "description": "A vida e um jogo, e eu estou em busca das cinco estrelas.",
    "credits": [
      ["Composição", "A definir"],
      ["Produção", "A definir"],
      ["Mixagem", "A definir"],
      ["Masterização", "A definir"],
      ["Arte da capa", "A definir"]
    ],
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
      "bg": "#231433",
      "fg": "#b8a5b9",
      "accent": "#d43098",
      "tex": "#552881"
    }
  },
  {
    "id": "sagaz",
    "demo": true,
    "title": "Sagaz",
    "type": "Single",
    "artistId": "Lua The Rougue",
    "releaseDate": "2026-08-31",
    "cover": "Sagaz.webp",
    "audioPreview": "Sagaz PREVIA DEF.mp3",
    "description": "A vida so melhora quando você se torna sagaz.",
    "credits": [
      ["Composição", "A definir"],
      ["Produção", "A definir"],
      ["Mixagem", "A definir"],
      ["Masterização", "A definir"],
      ["Arte da capa", "A definir"]
    ],
    "links": [
      {
        "label": "Spotify",
        "url": null
      },
      {
        "label": "Youtube",
        "url": "https://youtu.be/1dgTDw4kQ7Q?si=tbf-m5w9JhaVcvIc"
      }
    ],
    "palette": {
      "bg": "#9c2024",
      "fg": "#edb0c2",
      "accent": "#491016",
      "tex": "#ba5c64"
    }
  },
  {
    "id": "batuke",
    "demo": true,
    "title": "BATUKE!!",
    "type": "Single",
    "artistId": "Lua The Rougue",
    "releaseDate": "2026-09-28",
    "cover": "Batuke.webp",
    "audioPreview": "Batuke Previa Def.mp3",
    "description": "Nada como melhorar o dia ouvindo algumas batidas.",
    "credits": [
      ["Composição", "A definir"],
      ["Produção", "A definir"],
      ["Mixagem", "A definir"],
      ["Masterização", "A definir"],
      ["Arte da capa", "A definir"]
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/4mzlXXAVmVihLYfbcCxNDH?si=HTsIprnfTqinm4oTSfDYXg&utm_source=whatsapp&sci=spotify%3Acard-config%3A4CT5bpl1gTnMQvyml8oiJk"
      },
      {
        "label": "Youtube",
        "url": "https://youtu.be/_7c0TdfdVOA?si=VdeaVQwDSfmCXifh"
      }
    ],
    "palette": {
      "bg": "#070607",
      "fg": "#bdbdbc",
      "accent": "#3b3a3a",
      "tex": "#fbfbfb"
    }
  }, 
  {
    "id": "liberte",
    "demo": true,
    "title": "Liberté",
    "type": "Single",
    "artistId": "Lua The Rougue",
    "releaseDate": "2026-11-28",
    "cover": "Liberte.webp",
    "audioPreview": "Liberte Previa Def.mp3",
    "description": "Se libertar e saber que eu posso ser o que eu quiser.",
    "credits": [
      ["Composição", "A definir"],
      ["Produção", "A definir"],
      ["Mixagem", "A definir"],
      ["Masterização", "A definir"],
      ["Arte da capa", "A definir"]
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/intl-pt/track/1PJp7qXzUqVmxr991AlgTH?si=24d23988df0e4763"
      },
      {
        "label": "Youtube",
        "url": "https://youtu.be/yk3Fuc-ZiGg?si=sz68I2wXwHvUanp6"
      }
    ],
    "palette": {
      "bg": "#650755",
      "fg": "#fec3f7",
      "accent": "#fc6fab",
      "tex": "#f71dde"
    }
  },
  {
    "id": "if-u-luv-me",
    "demo": true,
    "title": "If U Luv Me ",
    "type": "Single",
    "artistId": "Lua The Rougue",
    "releaseDate": "2026-12-05",
    "cover": "If U Love Me.webp",
    "audioPreview": "If U Love Me Previa Def.mp3",
    "description": "Se você me ama, porque me deixou?.",
    "credits": [
      ["Composição", "A definir"],
      ["Produção", "A definir"],
      ["Mixagem", "A definir"],
      ["Masterização", "A definir"],
      ["Arte da capa", "A definir"]
    ],
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/1I4lCsiAWedHqRJzddqw14?si=c-EqeLtrSr--iViL0jerBQ&utm_source=whatsapp&sci=spotify%3Acard-config%3A7cZys9cWbLWzvnYz9Ib4oU"
      },
      {
        "label": "Youtube",
        "url": "https://youtu.be/Kjtq0tDiR_g?is=9n2Hp6ncLUEdNl4q"
      }
    ],
    "palette": {
      "bg": "#240203",
      "fg": "#c63131",
      "accent": "#740811",
      "tex": "#3c0307"
    }
  }
];

/* ===== data/upcoming.js ===== */
// Futuros lançamentos. status: em-desenvolvimento | pre-lancamento | anunciado.
// Quando releaseDate passa, o item passa a aparecer como Disponível.
KAESSY.upcoming = [
  {
    "id": "vice-city",
    "demo": true,
    "title": "Lançado",
    "artistId": "KAESSY e Lua The Rouge",
    "status": "Lançado",
    "releaseDate": "2026-11-28",
    "cover": "Vice city.png",
    "previewAudio": "Vice City PREVIA DEF..mp3",
    "description": "A música que sempre toca na sua rádio.",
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
      "bg": "#501304",
      "fg": "#f2ead6",
      "accent": "#c00fa2"
    }
  },
  {
    "id": "if-u-luv-me",
    "demo": true,
    "title": "Lançado",
    "artistId": "Lua The Rougue",
    "status": "Lançado",
    "releaseDate": "2026-12-05",
    "cover": "If U Love Me.webp",
    "previewAudio": "If U Love Me Previa Def.mp3",
    "description": "Se você me ama, porque me deixou?.",
    "links": [
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/track/1I4lCsiAWedHqRJzddqw14?si=c-EqeLtrSr--iViL0jerBQ&utm_source=whatsapp&sci=spotify%3Acard-config%3A7cZys9cWbLWzvnYz9Ib4oU"
      },
      {
        "label": "Youtube",
        "url": null
      }
    ],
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
  $("#team").innerHTML = K.artists.map(a => `<details name="team" class="mb"><summary>${a.photo ? `<img src="media/team/${a.photo}" alt="" loading="lazy">` : ""}<span><strong>${a.name}</strong><small>${a.role}</small></span></summary><p>${a.bio || ""}</p></details>`).join("");
  $("#news").innerHTML = [...K.news].sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(n => `<li><time datetime="${n.date}">${K.fmtDate(n.date, { day: "2-digit", month: "2-digit" })}</time><span>${n.text}</span></li>`).join("");
  if (!K.news.length) { $("#news").hidden = true; $("#news").previousElementSibling.hidden = true; }   // sem novidades: esconde título e lista
})();

/* ===== pages/discografia.js ===== */
(() => {
  let vol = 1, muted = false;
  const K = window.KAESSY, $ = K.$, list = $("#list");
  if (!list) return;
  let audio = null, idx = 0, wantPlay = false, shuffle = false, repeat = false;
  const P = $("#sp"), N = K.releases.length;
  const fmt = s => { s = Math.floor(s || 0); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  list.innerHTML = K.releases.map((r, i) => `<button class="item" data-id="${r.id}" aria-pressed="false">${K.cover(r, false, i)}
    <span><strong>${r.title}</strong><br><small>${r.type}, ${K.fmtDate(r.releaseDate)}</small></span></button>`).join("");
  const play = '<svg class="sp__pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  $("#spQueue").innerHTML = K.releases.map((r, i) => `<li><button class="sp__row" data-id="${r.id}"><span class="sp__n"><b>${i + 1}</b>${play}<span class="sp__eq" aria-hidden="true"><i></i><i></i><i></i></span></span>
    <img src="media/covers/${r.cover}" alt=""><span class="sp__t"><strong>${r.title}</strong><small>${K.artistName(r.artistId)}</small></span><time>${K.fmtDate(r.releaseDate)}</time></button></li>`).join("");

  const setPlay = on => { P.classList.toggle("playing", on); P.querySelector("#spState").textContent = on ? "Tocando agora" : "Selecionado"; };
  // Ficha técnica: preencha "credits" no lançamento, ex.: "credits": [["Composição", "Fulano"], ["Produção", "Beltrano"]]
  const sheet = r => [["Artista", K.artistName(r.artistId)], ["Tipo", r.type], ["Lançamento", K.fmtDate(r.releaseDate)],
    ...(r.credits || [["Composição", "A definir"], ["Produção", "A definir"], ["Mixagem", "A definir"], ["Masterização", "A definir"], ["Arte da capa", "A definir"]])];
  const flipCard = c => c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
  $("#detail").addEventListener("click", e => { if (e.target.closest("a")) return; const c = e.target.closest(".fcard"); if (c) flipCard(c); });
  $("#detail").addEventListener("keydown", e => { const c = e.target.closest(".fcard"); if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); flipCard(c); } });
  function go(i, autoplay = true) {
    const r = K.releases[(i + N) % N]; wantPlay = autoplay;
    if (location.hash.slice(1) === r.id) pick(r.id); else location.hash = r.id;
  }
  const nextIdx = () => shuffle && N > 1 ? (idx + 1 + Math.floor(Math.random() * (N - 1))) % N : idx + 1;

  function pick(id) {
    const i = Math.max(0, K.releases.findIndex(r => r.id === id)), r = K.releases[i]; idx = i;
    K.applyTheme(r.palette);
    list.querySelectorAll(".item").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === r.id));
    if (audio) { audio.onplay = audio.onpause = audio.onended = audio.ontimeupdate = audio.onloadedmetadata = null; audio.pause(); }
    setPlay(false); P.remove();
    const links = r.links.filter(l => l.url);
    $("#detail").innerHTML = `<div class="detail__top"><div class="fcard" role="button" tabindex="0" aria-pressed="false" aria-label="Ver ficha técnica de ${r.title}"><div class="fcard__in">
        <div class="fcard__face fcard__front"><div style="max-width:30rem">${K.cover(r, true, i)}</div>
          <h2 style="margin:1.2rem 0 .5rem">${r.title}</h2><span class="tag">${r.type}</span>
          <dl><dt>Artista</dt><dd>${K.artistName(r.artistId)}</dd><dt>Lançamento</dt><dd>${K.fmtDate(r.releaseDate)}</dd></dl>
          <p style="max-width:60ch">${r.description}</p><span class="fcard__hint">Ficha técnica ↻</span></div>
        <div class="fcard__face fcard__back"><h3>Ficha técnica</h3><p class="fcard__t">${r.title}</p>
          <dl>${sheet(r).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl><div class="fcard__links">${links.length ? links.map(l => `<a class="btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("") : `<p class="hint">Links de streaming a configurar.</p>`}</div><span class="fcard__hint">Voltar ↻</span></div>
      </div></div><div class="detail__vinyl" id="vinylSlot"></div></div>`;
    $("#vinylSlot").appendChild(P);
    $("#spCover").src = "media/covers/" + r.cover; $("#spTitle").textContent = r.title; $("#spArtist").textContent = K.artistName(r.artistId);
    P.querySelectorAll(".sp__row").forEach(b => b.classList.toggle("on", b.dataset.id === r.id));
    const seek = $("#spSeek"); seek.value = 0; seek.style.setProperty("--p", "0%"); $("#spCur").textContent = "0:00"; $("#spDur").textContent = "--:--";
    P.classList.toggle("noaudio", !r.audioPreview);
    if (r.audioPreview) {
      audio = new Audio("media/audio/" + r.audioPreview); audio.preload = "none"; audio.loop = repeat; audio.volume = vol; audio.muted = muted;   // só toca por ação da pessoa
      audio.onplay = () => { document.querySelectorAll("audio").forEach(a => a.pause()); setPlay(true); }; audio.onpause = () => setPlay(false);
      audio.onloadedmetadata = () => { $("#spDur").textContent = fmt(audio.duration); };
      audio.ontimeupdate = () => { const p = audio.currentTime / (audio.duration || 1) * 100; seek.value = p * 10; seek.style.setProperty("--p", p + "%"); $("#spCur").textContent = fmt(audio.currentTime); };
      audio.onended = () => { if (shuffle || idx < N - 1) go(nextIdx()); else setPlay(false); };
      if (wantPlay) audio.play().catch(() => {});
    } else audio = null;
    wantPlay = false;
  }

  $("#spPlay").onclick = () => { if (audio) audio.paused ? audio.play() : audio.pause(); };
  $("#spPrev").onclick = () => { if (audio && audio.currentTime > 3) audio.currentTime = 0; else go(idx - 1); };
  $("#spNext").onclick = () => go(nextIdx());
  $("#spShuf").onclick = e => { shuffle = !shuffle; e.currentTarget.classList.toggle("on", shuffle); e.currentTarget.setAttribute("aria-pressed", shuffle); };
  $("#spRep").onclick = e => { repeat = !repeat; if (audio) audio.loop = repeat; e.currentTarget.classList.toggle("on", repeat); e.currentTarget.setAttribute("aria-pressed", repeat); };
  $("#spSeek").oninput = e => { if (audio && audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; e.target.style.setProperty("--p", e.target.value / 10 + "%"); };
  $("#spQueue").addEventListener("click", e => {
    const b = e.target.closest(".sp__row"); if (!b) return;
    if (b.dataset.id === K.releases[idx].id) { if (audio) audio.paused ? audio.play() : audio.pause(); } else go(K.releases.findIndex(r => r.id === b.dataset.id));
  });
  list.addEventListener("click", e => { const b = e.target.closest(".item"); if (b) location.hash = b.dataset.id; });
  K.pickRelease = pick;
  // volume do player (fica salvo no navegador)
  const volEl = $("#spVol"), volN = $("#spVolN"), muteEl = $("#spMute");
  const setVol = () => {
    const p = muted ? 0 : Math.round(vol * 100);
    volEl.value = p; volEl.style.setProperty("--p", p + "%"); volN.textContent = p + "%";
    muteEl.classList.toggle("on", muted); muteEl.setAttribute("aria-pressed", muted);
    if (audio) { audio.volume = vol; audio.muted = muted; }
    try { localStorage.setItem("kaessy-vol", vol); } catch {}
  };
  try { const s = parseFloat(localStorage.getItem("kaessy-vol")); if (s >= 0 && s <= 1) vol = s; } catch {}
  volEl.oninput = () => { vol = volEl.value / 100; muted = false; setVol(); };
  muteEl.onclick = () => { muted = !muted; setVol(); };
  const probe = new Audio(); probe.volume = .5; volEl.hidden = volN.hidden = probe.volume !== .5;  // alguns celulares não permitem
  setVol();
  K.stopPlayer = () => audio && audio.pause();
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

/* ===== pages/misterio.js ===== */
// A configuração de cada lançamento fica em misterio.js.
(() => {
  const K = window.KAESSY, M = K.misterio, box = K.$("#game");
  K.noise = cv => {
    const cx = cv.getContext("2d"), d = cx.createImageData(cv.width, cv.height);
    const draw = () => { for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; } cx.putImageData(d, 0, 0); };
    draw(); return matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : setInterval(draw, 60);
  };
  let solved = false, timer, hold;
  K.mysteryTheme = () => M && (solved && M.temaRevelado || M.tema);
  if (!box || !M) return;
  K.$("#mTitle").textContent = M.titulo; K.$("#mHint").textContent = M.pista;
  const win = () => {
    const r = M.revelacao; solved = true; clearInterval(timer);
    if (location.hash === "#misterio" || M.temaNoSiteTodo) K.applyTheme(K.mysteryTheme());
    box.innerHTML = `<div class="prize" role="status">${r.capa ? `<img src="media/covers/${r.capa}" alt="">` : ""}<h3>${r.titulo}</h3><p>${r.texto}</p>${r.audio ? `<audio controls src="media/audio/${r.audio}"></audio>` : ""}</div>`;
  };
  if (M.jogo === "senha") {
    const clean = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim(), key = clean(M.senha);
    box.innerHTML = `<form><label>Senha de ${key.length} letras<input autocomplete="off" maxlength="${key.length}"></label><button class="btn">Testar senha</button><p role="status"></p></form>`;
    box.firstChild.onsubmit = e => {
      e.preventDefault(); const v = clean(box.querySelector("input").value);
      if (v === key) return win();
      box.querySelector("p").textContent = `Ainda não. Letras no lugar certo: ${[...key].filter((c, i) => c === v[i]).length}.`;
    };
  } else {
    box.innerHTML = `<div class="set"><canvas width="160" height="90" aria-hidden="true"></canvas><b aria-hidden="true">?</b></div><label>Gire o seletor até achar o sinal<input type="range" min="0" max="1000" value="0"></label><p role="status">Só chiado.</p>`;
    const cv = box.querySelector("canvas"), out = box.querySelector("p"); timer = K.noise(cv);
    box.querySelector("input").oninput = e => {
      const d = Math.abs(e.target.value - M.frequencia);
      cv.style.opacity = 1 - Math.max(0, 1 - d / 250) * .9;
      out.textContent = d <= 10 ? "Sinal encontrado. Segure aí." : d < 80 ? "Quase." : d < 250 ? "Tem alguma coisa perto." : "Só chiado.";
      clearTimeout(hold); if (d <= 10) hold = setTimeout(win, 1200);
    };
  }
})();

/* ===== pages/previas.js ===== */
// As músicas ficam no arquivo previas.js.
(() => {
  const K = window.KAESSY, box = K.$("#pv"), L = K.previas || [];
  if (!box) return;
  box.innerHTML = L.length ? L.map(p => `<article class="card">${p.capa ? `<img src="media/covers/${p.capa}" alt="">` : ""}<h3>${p.titulo}</h3><p>${[p.artista, p.texto].filter(Boolean).join(". ")}</p><audio controls controlsList="nodownload" preload="none" src="media/audio/${p.audio}" aria-label="Prévia de ${p.titulo}"></audio></article>`).join("") : `<p class="hint">Nenhuma prévia por enquanto.</p>`;
  // só uma música toca por vez
  document.addEventListener("play", e => { if (K.stopPlayer) K.stopPlayer(); document.querySelectorAll("audio").forEach(a => a !== e.target && a.pause()); }, true);
})();

/* ===== router ===== */
// Navegação por hash: #home, #discografia, #redes, #lancamentos, #contato, ou #id-do-lancamento (abre a discografia nele).
(() => {
  const K = window.KAESSY, pages = ["home", "discografia", "redes", "lancamentos", "previas", "misterio"];
  const titles = { home: "Home", discografia: "Discografia", redes: "Redes", lancamentos: "Futuros lançamentos", misterio: "Mistério", previas: "Prévias" };
  let current = null;
  function route() {
    const h = location.hash.slice(1), rel = K.releases.some(r => r.id === h);
    const id = rel ? "discografia" : pages.includes(h) ? h : "home";
    document.querySelectorAll(".page").forEach(p => p.classList.toggle("on", p.id === id));
    document.querySelectorAll(".menu a").forEach(a => {
      const on = a.dataset.p === id; a.classList.toggle("on", on);
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    if (id === "discografia") K.pickRelease(rel ? h : (K.$(".item[aria-pressed=true]") || { dataset: {} }).dataset.id);
    else K.applyTheme(id === "misterio" || (K.misterio || {}).temaNoSiteTodo ? K.mysteryTheme() : null);
    document.title = titles[id] + " | " + K.site.name;
    K.$(".menu").classList.remove("open"); K.$(".burger").setAttribute("aria-expanded", "false");
    if (id !== current) scrollTo(0, 0); current = id;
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
    setTimeout(() => { el.remove(); clearInterval(tv); }, 600);
    K.$("#main").focus({ preventScroll: true });
  };
  el.querySelector(".ent").innerHTML = [..."ENTERTAINMENT"].map((c, i) => `<b style="--i:${i}">${c}</b>`).join("");
  const tv = K.noise(K.$("#tv"));
  t = setTimeout(close, dur);
  el.addEventListener("click", close);
  el.addEventListener("keydown", e => { if (["Enter", " ", "Escape"].includes(e.key)) { e.preventDefault(); close(); } });
  el.focus({ preventScroll: true });
})();
// Troque este arquivo a cada lançamento. O conteúdo abaixo é um exemplo.