import type { Idioma, Vitrine } from './idiomas';

/**
 * Vitrines: páginas soltas que o Paulo manda a quem contrata um tipo de
 * trabalho. Quem abre vê só aquele tipo. O texto só afirma o que os trabalhos
 * da própria lista mostram ou o que está em perfil.ts.
 */
interface TextosVitrine {
  titulo: string;
  subtitulo: string;
  tituloSeo: string;
  descricao: string;
  /** Fatos curtos, no fim da página */
  provas: string[];
  /** Título do contato final */
  chamada: string;
  mensagemWhatsapp: string;
}

interface DadosVitrine {
  /** Slugs de trabalhos.ts, na ordem da página. O primeiro com vídeo abre a página. */
  trabalhos: string[];
  textos: Record<Idioma, TextosVitrine>;
}

/** Botão do link de um app (trabalhos.ts só tem o rótulo em português) */
export const baixarApp: Record<Idioma, string> = { pt: 'Baixar o app', en: 'Download the app', es: 'Descargar la app', zh: '下载应用' };

export const dadosVitrines: Record<Vitrine, DadosVitrine> = {
  'direct-response': {
    trabalhos: ['whynot-lab-presta', 'vsl-e-anuncios', 'anuncio-ohc-ia', 'videos-whynot-lab', 'campanhas-hora-bolas', 'reel-site-sob-medida'],
    textos: {
      pt: {
        titulo: 'Criativos de direct response',
        subtitulo: 'Edito VSL, anúncios verticais e Reels de campanha, com motion e legenda. Também produzo anúncio com IA generativa.',
        tituloSeo: 'Criativos de direct response: VSL e anúncios',
        descricao: 'VSL em inglês, anúncios verticais, Reels de campanha e anúncio com IA generativa. Criativos de direct response por Paulo Rabelo.',
        provas: ['VSL talking head em inglês, com legenda.', 'Anúncio vertical de produto e Reels de campanha com chamada para reservar pelo direct.', 'Anúncio da OHC Motors produzido com IA generativa.', 'Edito talking head há 4 anos.'],
        chamada: 'Falar sobre criativos',
        mensagemWhatsapp: 'Oi, Paulo! Vi sua página de direct response e quero falar sobre criativos.',
      },
      en: {
        titulo: 'Direct response ad creatives',
        subtitulo: 'I edit VSLs, vertical ads and campaign Reels, with motion and captions. I also produce ads with generative AI.',
        tituloSeo: 'Direct response ad creatives: VSLs and ads',
        descricao: 'VSL in English, vertical ads, campaign Reels and an ad made with generative AI. Direct response creatives by Paulo Rabelo.',
        provas: ['A talking head VSL in English, with captions.', 'A vertical product ad and campaign Reels with a call to book by direct message.', 'An OHC Motors ad produced with generative AI.', 'I’ve been editing talking head videos for 4 years.'],
        chamada: 'Let’s talk creatives',
        mensagemWhatsapp: 'Hi Paulo! I saw your direct response page and I’d like to talk about ad creatives.',
      },
      es: {
        titulo: 'Creatividades de direct response',
        subtitulo: 'Edito VSL, anuncios verticales y Reels de campaña, con motion y subtítulos. También produzco anuncios con IA generativa.',
        tituloSeo: 'Creatividades de direct response: VSL y anuncios',
        descricao: 'VSL en inglés, anuncios verticales, Reels de campaña y un anuncio con IA generativa. Creatividades de direct response de Paulo Rabelo.',
        provas: ['VSL talking head en inglés, con subtítulos.', 'Anuncio vertical de producto y Reels de campaña con llamada a reservar por mensaje directo.', 'Anuncio de OHC Motors producido con IA generativa.', 'Edito talking head desde hace 4 años.'],
        chamada: 'Hablar sobre creatividades',
        mensagemWhatsapp: '¡Hola, Paulo! Vi tu página de direct response y quiero hablar sobre creatividades.',
      },
      zh: {
        titulo: '直接响应广告素材',
        subtitulo: '我剪辑 VSL、竖屏广告和活动 Reels，包含动态设计和字幕。我也用生成式 AI 制作广告。',
        tituloSeo: '直接响应广告素材：VSL 和广告',
        descricao: '英文 VSL、竖屏广告、活动 Reels 和用生成式 AI 制作的广告。直接响应广告素材，由 Paulo Rabelo 制作。',
        provas: ['英文口播 VSL，带字幕。', '竖屏产品广告，以及引导用户私信预订的活动 Reels。', '用生成式 AI 制作的 OHC Motors 广告。', '我剪辑口播视频已有四年。'],
        chamada: '聊聊广告素材',
        mensagemWhatsapp: '你好，Paulo！我看了你的直接响应广告页面，想和你聊聊广告素材。',
      },
    },
  },
  edicao: {
    trabalhos: ['clipe-sopranos', 'fashion-film-the-invisible-force', 'clipe-eu-sou-coyote', 'hora-bolas-ultima-tacada', 'reel-escada-3d', 'clipe-santxx-azam-mc', 'whynot-lab-presta', 'videos-whynot-lab', 'reels-hora-bolas', 'podcast-opiniao-segura-laad', 'visualizer-anjo005', 'youtube-constance-silksong'],
    textos: {
      pt: {
        titulo: 'Edição de vídeo, motion e cor',
        subtitulo: 'Edito clipes, fashion films, vídeos de YouTube, podcasts e Reels para artistas, marcas e canais.',
        tituloSeo: 'Editor de vídeo: clipes, motion e cor',
        descricao: 'Edição de clipes, fashion film, YouTube, podcast e Reels, com motion, VFX e cor. Paulo Rabelo, São Paulo ou remoto.',
        provas: ['Há 4 anos edito conteúdo long-form para YouTube e talking head.', 'Clipes de Santxx, Azam MC, OG Rich, MC Max da CT e Loko Mooca.', 'Faço corte, motion, VFX e cor.', 'Uso Premiere Pro, After Effects e DaVinci Resolve.'],
        chamada: 'Falar sobre edição',
        mensagemWhatsapp: 'Oi, Paulo! Vi sua página de edição e quero falar sobre um vídeo.',
      },
      en: {
        titulo: 'Video editing, motion and color',
        subtitulo: 'I edit music videos, fashion films, YouTube videos, podcasts and Reels for artists, brands and channels.',
        tituloSeo: 'Video editor: music videos, motion and color',
        descricao: 'Editing for music videos, fashion film, YouTube, podcasts and Reels, with motion, VFX and color. Paulo Rabelo, São Paulo or remote.',
        provas: ['For 4 years I have edited long-form YouTube and talking head content.', 'Music videos for Santxx, Azam MC, OG Rich, MC Max da CT and Loko Mooca.', 'I do the cut, motion, VFX and color.', 'I use Premiere Pro, After Effects and DaVinci Resolve.'],
        chamada: 'Talk about editing',
        mensagemWhatsapp: 'Hi Paulo! I saw your editing page and would like to talk about a video.',
      },
      es: {
        titulo: 'Edición de vídeo, motion y color',
        subtitulo: 'Edito videoclips, fashion films, vídeos de YouTube, podcasts y Reels para artistas, marcas y canales.',
        tituloSeo: 'Editor de vídeo: videoclips, motion y color',
        descricao: 'Edición de videoclips, fashion film, YouTube, podcast y Reels, con motion, VFX y color. Paulo Rabelo, São Paulo o remoto.',
        provas: ['Desde hace 4 años edito contenido long-form para YouTube y talking head.', 'Videoclips de Santxx, Azam MC, OG Rich, MC Max da CT y Loko Mooca.', 'Hago corte, motion, VFX y color.', 'Uso Premiere Pro, After Effects y DaVinci Resolve.'],
        chamada: 'Hablar sobre edición',
        mensagemWhatsapp: '¡Hola, Paulo! Vi tu página de edición y quiero hablar sobre un vídeo.',
      },
      zh: {
        titulo: '视频剪辑、动态设计与调色',
        subtitulo: '我为艺人、品牌和频道剪辑 MV、时尚影片、YouTube 视频、播客和 Reels。',
        tituloSeo: '视频剪辑师：MV、动态设计与调色',
        descricao: '剪辑 MV、时尚影片、YouTube 视频、播客和 Reels，并制作动态设计、视觉特效和调色。Paulo Rabelo，圣保罗或远程。',
        provas: ['四年来，我为 YouTube 剪辑长视频和口播内容。', 'MV 作品：Santxx、Azam MC、OG Rich、MC Max da CT 和 Loko Mooca。', '我负责剪辑、动态设计、视觉特效和调色。', '我使用 Premiere Pro、After Effects 和 DaVinci Resolve。'],
        chamada: '聊聊剪辑',
        mensagemWhatsapp: '你好，Paulo！我看了你的剪辑页面，想和你聊一个视频。',
      },
    },
  },
  marketing: {
    trabalhos: ['hora-bolas-rebranding', 'hora-bolas-ultima-tacada', 'reels-hora-bolas', 'campanhas-hora-bolas', 'hora-bolas-club', 'ohc-vai-pra-pista', 'reel-escada-3d', 'reels-rabelo-design', 'whynot-lab-presta', 'videos-whynot-lab', 'eventos', 'fotografia-e-cor'],
    textos: {
      pt: {
        titulo: 'Marketing e direção de arte',
        subtitulo: 'Faço social media, direção de arte, Reels e fotos para negócios.',
        tituloSeo: 'Marketing, social media e direção de arte',
        descricao: 'Social media, rebranding, artes, Reels e fotos para negócios. Hora Bolas Club com 300 mil de alcance mensal. Paulo Rabelo.',
        provas: ['300 mil de alcance mensal nas redes do Hora Bolas Club, em Lavras (MG).', 'Diretor de Arte e Marketing da OHC Motors.', 'Entrego logo, cardápio, artes, carrosséis, Reels e fotos.', 'Sou formado em Marketing pela Universidade São Judas Tadeu.'],
        chamada: 'Falar sobre marketing',
        mensagemWhatsapp: 'Oi, Paulo! Vi sua página de marketing e quero falar sobre as redes do meu negócio.',
      },
      en: {
        titulo: 'Marketing and art direction',
        subtitulo: 'I do social media, art direction, Reels and photos for businesses.',
        tituloSeo: 'Marketing, social media and art direction',
        descricao: 'Social media, rebranding, artwork, Reels and photos for businesses. Hora Bolas Club at 300,000 monthly reach. Paulo Rabelo.',
        provas: ['300,000 monthly reach on social media for Hora Bolas Club, in Lavras, Brazil.', 'Art and Marketing Director at OHC Motors.', 'I deliver logos, menus, artwork, carousels, Reels and photos.', 'I have a Marketing degree from Universidade São Judas Tadeu.'],
        chamada: 'Talk about marketing',
        mensagemWhatsapp: 'Hi Paulo! I saw your marketing page and would like to talk about social media for my business.',
      },
      es: {
        titulo: 'Marketing y dirección de arte',
        subtitulo: 'Hago redes sociales, dirección de arte, Reels y fotos para negocios.',
        tituloSeo: 'Marketing, redes sociales y dirección de arte',
        descricao: 'Redes sociales, rebranding, artes, Reels y fotos para negocios. Hora Bolas Club con 300 mil de alcance mensual. Paulo Rabelo.',
        provas: ['300 mil de alcance mensual en las redes de Hora Bolas Club, en Lavras, Brasil.', 'Director de Arte y Marketing de OHC Motors.', 'Entrego logo, carta, artes, carruseles, Reels y fotos.', 'Tengo un título en Marketing de la Universidade São Judas Tadeu.'],
        chamada: 'Hablar sobre marketing',
        mensagemWhatsapp: '¡Hola, Paulo! Vi tu página de marketing y quiero hablar sobre las redes de mi negocio.',
      },
      zh: {
        titulo: '营销与艺术指导',
        subtitulo: '我为企业做社交媒体、艺术指导、Reels 和摄影。',
        tituloSeo: '营销、社交媒体与艺术指导',
        descricao: '为企业做社交媒体、品牌重塑、海报、Reels 和摄影。Hora Bolas Club 每月触达 30 万人。Paulo Rabelo。',
        provas: ['巴西拉夫拉斯的 Hora Bolas Club 社交媒体每月触达 30 万人。', 'OHC Motors 艺术与营销总监。', '我交付标志、菜单、海报、轮播图、Reels 和照片。', '我毕业于 Universidade São Judas Tadeu 市场营销专业。'],
        chamada: '聊聊营销',
        mensagemWhatsapp: '你好，Paulo！我看了你的营销页面，想聊聊我公司的社交媒体。',
      },
    },
  },
  apps: {
    trabalhos: ['app-whynot-lab', 'app-financeiro', 'app-contas-rabelo', 'app-cortes-da-live', 'app-whynot-dj', 'app-jarvis'],
    textos: {
      pt: {
        titulo: 'Apps que eu criei',
        subtitulo: 'Crio apps de gestão, áudio, vídeo e voz para empresas e criadores.',
        tituloSeo: 'Criação de apps para empresas e criadores',
        descricao: 'Apps que criei: contas a pagar e a receber, DAW, app de DJ, cortes de live e assistente de voz. Paulo Rabelo, São Paulo.',
        provas: ['WHYNOT LAB: DAW de código aberto para Windows, Mac e Android.', 'Contas da oficina: app web da Rabelo Design, com avisos no Telegram.', 'Cortes da Live: gera cortes verticais com legenda.', 'WHYNOT LAB e WHYNOT DJ estão disponíveis para baixar.'],
        chamada: 'Falar sobre um app',
        mensagemWhatsapp: 'Oi, Paulo! Vi sua página de apps e quero falar sobre um app.',
      },
      en: {
        titulo: 'Apps I built',
        subtitulo: 'I build management, audio, video and voice apps for businesses and creators.',
        tituloSeo: 'App development for businesses and creators',
        descricao: 'Apps I built: accounts payable and receivable, a DAW, a DJ app, livestream clips and a voice assistant. Paulo Rabelo, São Paulo.',
        provas: ['WHYNOT LAB: an open source DAW for Windows, Mac and Android.', 'Contas da oficina: a web app for Rabelo Design, with Telegram alerts.', 'Cortes da Live: makes vertical clips with captions.', 'WHYNOT LAB and WHYNOT DJ are available to download.'],
        chamada: 'Talk about an app',
        mensagemWhatsapp: 'Hi Paulo! I saw your apps page and would like to talk about an app.',
      },
      es: {
        titulo: 'Apps que creé',
        subtitulo: 'Creo apps de gestión, audio, vídeo y voz para empresas y creadores.',
        tituloSeo: 'Creación de apps para empresas y creadores',
        descricao: 'Apps que creé: cuentas por pagar y por cobrar, DAW, app de DJ, clips de directos y asistente de voz. Paulo Rabelo, São Paulo.',
        provas: ['WHYNOT LAB: DAW de código abierto para Windows, Mac y Android.', 'Contas da oficina: app web de Rabelo Design, con avisos en Telegram.', 'Cortes da Live: genera clips verticales con subtítulos.', 'WHYNOT LAB y WHYNOT DJ están disponibles para descargar.'],
        chamada: 'Hablar sobre una app',
        mensagemWhatsapp: '¡Hola, Paulo! Vi tu página de apps y quiero hablar sobre una app.',
      },
      zh: {
        titulo: '我开发的应用',
        subtitulo: '我为企业和创作者开发管理、音频、视频和语音应用。',
        tituloSeo: '为企业和创作者开发应用',
        descricao: '我开发的应用：应付与应收账款、DAW、DJ 应用、直播切片和语音助手。Paulo Rabelo，圣保罗。',
        provas: ['WHYNOT LAB：开源 DAW，支持 Windows、Mac 和 Android。', 'Contas da oficina：Rabelo Design 的网页应用，通过 Telegram 提醒。', 'Cortes da Live：生成带字幕的竖屏切片。', 'WHYNOT LAB 和 WHYNOT DJ 可供下载。'],
        chamada: '聊聊应用',
        mensagemWhatsapp: '你好，Paulo！我看了你的应用页面，想和你聊一个应用。',
      },
    },
  },
  sites: {
    trabalhos: ['site-rabelo-design', 'site-ohc-motors', 'site-whynot', 'site-mh-phones', 'site-passem-a-respeitar'],
    textos: {
      pt: {
        titulo: 'Sites sob medida',
        subtitulo: 'Crio e implemento sites e lojas para marcas e negócios.',
        tituloSeo: 'Criação de sites sob medida e lojas',
        descricao: 'Sites sob medida para OHC Motors, Rabelo Design, MH Phones, Passem a Respeitar e WHYNOT. Criação e implementação por Paulo Rabelo.',
        provas: ['No ar: Rabelo Design, OHC Motors, MH Phones, Passem a Respeitar e WHYNOT.', 'Rabelo Design: vitrine 3D, loja com sacola e painel de pedidos.', 'OHC Motors: site guiado pelo scroll, do celular ao desktop.', 'Faço a criação e a implementação.'],
        chamada: 'Falar sobre um site',
        mensagemWhatsapp: 'Oi, Paulo! Vi sua página de sites e quero falar sobre um site.',
      },
      en: {
        titulo: 'Custom websites',
        subtitulo: 'I design and build websites and online stores for brands and businesses.',
        tituloSeo: 'Custom website and online store design',
        descricao: 'Custom websites for OHC Motors, Rabelo Design, MH Phones, Passem a Respeitar and WHYNOT. Designed and built by Paulo Rabelo.',
        provas: ['Live now: Rabelo Design, OHC Motors, MH Phones, Passem a Respeitar and WHYNOT.', 'Rabelo Design: 3D showcase, store with a cart and an order dashboard.', 'OHC Motors: scroll-driven website, from mobile to desktop.', 'I do both the design and the build.'],
        chamada: 'Talk about a website',
        mensagemWhatsapp: 'Hi Paulo! I saw your websites page and would like to talk about a website.',
      },
      es: {
        titulo: 'Sitios web a medida',
        subtitulo: 'Diseño e implemento sitios web y tiendas para marcas y negocios.',
        tituloSeo: 'Creación de sitios web a medida y tiendas',
        descricao: 'Sitios a medida para OHC Motors, Rabelo Design, MH Phones, Passem a Respeitar y WHYNOT. Diseño e implementación de Paulo Rabelo.',
        provas: ['En línea: Rabelo Design, OHC Motors, MH Phones, Passem a Respeitar y WHYNOT.', 'Rabelo Design: vitrina 3D, tienda con carrito y panel de pedidos.', 'OHC Motors: sitio guiado por el scroll, del móvil al ordenador.', 'Hago el diseño y la implementación.'],
        chamada: 'Hablar sobre un sitio',
        mensagemWhatsapp: '¡Hola, Paulo! Vi tu página de sitios web y quiero hablar sobre un sitio.',
      },
      zh: {
        titulo: '定制网站',
        subtitulo: '我为品牌和企业设计并开发网站和网店。',
        tituloSeo: '定制网站与网店设计开发',
        descricao: '为 OHC Motors、Rabelo Design、MH Phones、Passem a Respeitar 和 WHYNOT 定制的网站。由 Paulo Rabelo 设计并开发。',
        provas: ['已上线：Rabelo Design、OHC Motors、MH Phones、Passem a Respeitar 和 WHYNOT。', 'Rabelo Design：3D 展示、带购物袋的网店和订单管理面板。', 'OHC Motors：随滚动展开的网站，覆盖手机端和桌面端。', '设计和开发都由我完成。'],
        chamada: '聊聊网站',
        mensagemWhatsapp: '你好，Paulo！我看了你的网站页面，想和你聊一个网站。',
      },
    },
  },
};
