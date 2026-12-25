/**
 * Traduções do conteúdo para inglês, espanhol e chinês simplificado. O português (perfil.ts,
 * trabalhos.ts, servicos.ts, media.json) é a fonte de verdade: aqui só entra
 * a tradução fiel do que já existe lá. Nomes próprios, marcas e títulos de
 * obras ficam como estão. O teste de conteúdo reprova trabalho ou serviço sem
 * tradução completa.
 */
import type { Idioma } from './idiomas';

type Traduzido = Exclude<Idioma, 'pt'>;

export interface TraducaoTrabalho {
  titulo: string;
  cliente?: string;
  funcao: string;
  texto: { contexto: string; oQueFiz: string; resultado?: string };
  creditos: Array<{ rotulo: string; valor: string }>;
}

export interface TraducaoServico {
  nome: string;
  titulo: string;
  tituloSeo: string;
  descricao: string;
  texto: string[];
}

export interface TraducaoPerfil {
  disponibilidade: string;
  funcaoCurta: string;
  cidade: string;
  servicos: string[];
  ferramentas: string[];
  bio: string[];
  manifesto: readonly [string, string];
  mensagemWhatsapp: string;
  rotulos: { whatsapp: string; email: string; linkedin: string; instagram: string; portfolio: string };
  /** Por empresa, na mesma ordem de perfil.ts */
  experiencias: Record<string, { cargo: string; periodo: string; detalhe?: string }>;
  formacao: { curso: string; cursos: string[] };
}

export const perfilEm: Record<Traduzido, TraducaoPerfil> = {
  en: {
    disponibilidade: 'I make ad creatives for advertisers and I am open to video editor or motion designer roles, in São Paulo or remote.',
    funcaoCurta: 'editing · motion · art direction',
    cidade: 'São Paulo, Brazil',
    servicos: ['Video editing', 'Direct response', 'Motion design and VFX', 'Color grading', 'Art direction', 'Generative AI video', 'Websites', 'Apps', 'Social media', 'Photography'],
    ferramentas: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop', 'Canva', 'Generative AI (Higgsfield)'],
    bio: [
      'I am a video editor, motion designer and art director based in São Paulo, Brazil.',
      'I founded WhyNot Visuals, an audiovisual and marketing studio for businesses, and I am the art director of WhyNot Records, a label and production company for trap music videos.',
      'For 4 years I have edited long-form YouTube and talking head content, with creative direction alongside scriptwriters.',
      'I now also make English-language direct response creatives for the US market: VSL, UGC and AI avatars.',
    ],
    manifesto: ['A whole agency fits in one editing suite.', 'Mine.'],
    mensagemWhatsapp: 'Hi Paulo! I saw your portfolio and would like to talk about a project.',
    rotulos: { whatsapp: 'WhatsApp', email: 'Email', linkedin: 'LinkedIn', instagram: 'WhyNot on Instagram', portfolio: 'Portfolio' },
    experiencias: {
      Freelance: { cargo: 'Direct response creative editor', periodo: 'Nov 2026 to present' },
      'OHC Motors': { cargo: 'Art and Marketing Director', periodo: 'Jul 2026 to present' },
      'Uwuant (DDPAI Brasil)': {
        cargo: 'Senior Digital Influencer',
        periodo: 'Apr 2025 to present',
        detalhe: 'Scripting, shooting, hosting and editing. About 130 hours of livestreams a month.',
      },
      'WhyNot Records': { cargo: 'Art Director', periodo: 'Jul 2024 to present' },
      Hiroshima: { cargo: 'Marketplace Assistant', periodo: 'Sep 2024 to Mar 2025' },
      'Resumo Produtora': { cargo: 'Design Director', periodo: 'Jun to Nov 2023' },
      'E-Construmarket': { cargo: 'E-commerce Analyst', periodo: 'Mar 2022 to Jul 2023', detalhe: 'Over 30,000 products onboarded.' },
      'Rabelo Design': { cargo: 'Administrative Assistant', periodo: '2015 to 2020' },
    },
    formacao: {
      curso: 'Undergraduate degree in Marketing (Tecnólogo)',
      cursos: ['Color Grading', 'Editing Rhythm', 'Efficiency and Practicality', 'After Effects', 'Motion Design', 'Growth Marketing Career'],
    },
  },
  es: {
    disponibilidade: 'Hago creatividades para anunciantes y sigo abierto a puestos de editor o motion designer, en São Paulo o remoto.',
    funcaoCurta: 'edición · motion · dirección de arte',
    cidade: 'São Paulo, Brasil',
    servicos: ['Edición de vídeo', 'Direct response', 'Motion design y VFX', 'Color grading', 'Dirección de arte', 'Vídeo con IA generativa', 'Sitios web', 'Apps', 'Redes sociales', 'Fotografía'],
    ferramentas: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop', 'Canva', 'IA generativa (Higgsfield)'],
    bio: [
      'Soy editor de vídeo, motion designer y director de arte en São Paulo, Brasil.',
      'Fundé WhyNot Visuals, una empresa de audiovisual y marketing para negocios, y soy director de arte de WhyNot Records, sello y productora de videoclips de trap.',
      'Desde hace 4 años edito contenido long-form para YouTube y talking head, con dirección creativa junto a guionistas.',
      'Hoy también hago creatividades de direct response en inglés para EE. UU.: VSL, UGC y avatar de IA.',
    ],
    manifesto: ['Una agencia entera cabe en una sala de edición.', 'La mía.'],
    mensagemWhatsapp: '¡Hola, Paulo! Vi tu portafolio y quiero hablar sobre un proyecto.',
    rotulos: { whatsapp: 'WhatsApp', email: 'Correo', linkedin: 'LinkedIn', instagram: 'Instagram de WhyNot', portfolio: 'Portafolio' },
    experiencias: {
      Freelance: { cargo: 'Editor de creatividades de direct response', periodo: 'nov. 2026 a hoy' },
      'OHC Motors': { cargo: 'Director de Arte y Marketing', periodo: 'jul. 2026 a la actualidad' },
      'Uwuant (DDPAI Brasil)': {
        cargo: 'Influencer Digital Sénior',
        periodo: 'abr. 2025 a la actualidad',
        detalhe: 'Guion, grabación, presentación y edición. Cerca de 130 horas de transmisión en vivo al mes.',
      },
      'WhyNot Records': { cargo: 'Director de Arte', periodo: 'jul. 2024 a la actualidad' },
      Hiroshima: { cargo: 'Asistente de Marketplace', periodo: 'sept. 2024 a mar. 2025' },
      'Resumo Produtora': { cargo: 'Director de Diseño', periodo: 'jun. a nov. 2023' },
      'E-Construmarket': { cargo: 'Analista de E-commerce', periodo: 'mar. 2022 a jul. 2023', detalhe: 'Más de 30 mil productos homologados.' },
      'Rabelo Design': { cargo: 'Secretario Administrativo', periodo: '2015 a 2020' },
    },
    formacao: {
      curso: 'Tecnólogo en Marketing',
      cursos: ['Color Grading', 'Ritmo de Edición', 'Eficiencia y Practicidad', 'After Effects', 'Motion Design', 'Carrera Growth Marketing'],
    },
  },
  zh: {
    disponibilidade: '我为广告主制作广告素材，也欢迎视频剪辑师或动态设计师的职位，圣保罗或远程均可。',
    funcaoCurta: '剪辑 · 动态设计 · 艺术指导',
    cidade: '巴西圣保罗',
    servicos: ['视频剪辑', '直接响应广告', '动态设计与视觉特效', '调色', '艺术指导', '生成式 AI 视频', '网站', '应用', '社交媒体', '摄影'],
    ferramentas: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop', 'Canva', '生成式 AI（Higgsfield）'],
    bio: [
      '我是巴西圣保罗的视频剪辑师、动态设计师和艺术总监。',
      '我创办了 WhyNot Visuals，为企业提供视听制作和营销服务；同时担任 WhyNot Records 的艺术总监，这是一家专注于说唱（trap）MV 的厂牌和制作公司。',
      '四年来，我为 YouTube 剪辑长视频和口播内容，并与编剧一起负责创意方向。',
      '现在我也为美国市场制作英文直接响应广告素材：VSL、UGC 和 AI 虚拟形象。',
    ],
    manifesto: ['一整家营销公司，装得进一间剪辑室。', '我的这间。'],
    mensagemWhatsapp: '你好，Paulo！我看了你的作品集，想和你聊一个项目。',
    rotulos: { whatsapp: 'WhatsApp', email: '电子邮件', linkedin: 'LinkedIn', instagram: 'WhyNot 的 Instagram', portfolio: '作品集' },
    experiencias: {
      Freelance: { cargo: '直接响应广告素材剪辑师', periodo: '2026 年 11 月至今' },
      'OHC Motors': { cargo: '艺术与营销总监', periodo: '2026.7 至今' },
      'Uwuant (DDPAI Brasil)': {
        cargo: '资深数字达人（Influencer）',
        periodo: '2025.4 至今',
        detalhe: '负责脚本、拍摄、出镜主持和剪辑。每月直播约 130 小时。',
      },
      'WhyNot Records': { cargo: '艺术总监', periodo: '2024.7 至今' },
      Hiroshima: { cargo: '电商平台助理', periodo: '2024.9 至 2025.3' },
      'Resumo Produtora': { cargo: '设计总监', periodo: '2023.6 至 2023.11' },
      'E-Construmarket': { cargo: '电商分析师', periodo: '2022.3 至 2023.7', detalhe: '上架审核超过 3 万件商品。' },
      'Rabelo Design': { cargo: '行政秘书', periodo: '2015 至 2020' },
    },
    formacao: {
      curso: '市场营销 Tecnólogo 学位（巴西高等技术教育）',
      cursos: ['Color Grading（调色）', 'Ritmo de Edição（剪辑节奏）', 'Eficiência e Praticidade（效率与实用）', 'After Effects', 'Motion Design（动态设计）', 'Carreira Growth Marketing（增长营销职业）'],
    },
  },
};

export const trabalhosEm: Record<Traduzido, Record<string, TraducaoTrabalho>> = {
  en: {
    'whynot-lab-presta': {
      titulo: 'Any good or not?',
      cliente: 'WHYNOT LAB',
      funcao: 'Editing and motion, with AI narration',
      texto: {
        contexto: 'Direct response ad for WHYNOT LAB, the free DAW I am building. It starts from an objection, "a free DAW is no good", and answers by testing the app.',
        oQueFiz: 'I built the ad in four steps: the objection, the demo of a beat made from scratch, the zero price and the call to comment and get the link. I did the edit, the motion and the word-by-word captions. The narration was generated with AI.',
      },
      creditos: [
        { rotulo: 'Brand', valor: 'WHYNOT LAB' },
        { rotulo: 'Format', valor: 'Vertical direct response ad, 38 s' },
        { rotulo: 'Voice', valor: 'AI-generated narration' },
        { rotulo: 'My role', valor: 'Editing, motion, captions and a soundtrack made in WHYNOT LAB' },
      ],
    },
    'hora-bolas-ultima-tacada': {
      titulo: 'The last shot of 2026',
      cliente: 'Hora Bolas Club',
      funcao: '3D animation and editing',
      texto: {
        contexto: "3D Reel for New Year's Eve at Hora Bolas Club in Lavras (MG): a game of pool closes 2026 and opens 2027.",
        oQueFiz: 'I made the table, the balls and the bar lighting in 3D. The break lands on the drop, the balls carry scenes from the year and, from the pocket, 2027 rises with the call to book. The table sounds were created for the video.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Format', valor: 'Vertical Reel, 22 s' },
        { rotulo: 'Made with', valor: 'Blender (Cycles)' },
        { rotulo: 'Music', valor: 'Baile Noturno, by WHYNOT LAB' },
      ],
    },
    'reel-escada-3d': {
      titulo: '3D staircase Reel',
      cliente: 'Rabelo Design',
      funcao: '3D animation and editing',
      texto: {
        contexto: 'Reel for the Rabelo Design furniture workshop: a wooden staircase breaks into floating pieces and puts itself back together, step by step.',
        oQueFiz: 'I started from real footage of the staircase. I animated the steps, balusters and handrail in 3D, one fit per beat, and went back to the real footage on the last fit.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Rabelo Design' },
        { rotulo: 'Format', valor: 'Vertical Reel, 12 s' },
        { rotulo: 'Soundtrack', valor: 'Made for the video' },
      ],
    },
    'app-financeiro': {
      titulo: 'Finance app',
      funcao: 'Building an app for small businesses',
      texto: {
        contexto: 'Finance app for small businesses, with an open demo anyone can use without signing in. Everything on the screens is fictional: the company, the names and the amounts.',
        oQueFiz: 'I built the app: bills to pay and to receive, the monthly profit with the owner’s withdrawal, a cash simulation for the coming weeks, charging with Pix, the bank statement, the calendar and alerts for what needs attention. In the demo, you can set the company’s name, color and line of business.',
      },
      creditos: [
        { rotulo: 'Platform', valor: 'Web, on desktop and phone' },
        { rotulo: 'Demo', valor: 'Open, no sign-in, with a fictional company' },
      ],
    },
    'fashion-film-the-invisible-force': {
      titulo: 'The Invisible Force fashion film',
      funcao: 'Filming, editing, color and sound',
      texto: {
        contexto: 'A fashion film for the SEJI collection, in four acts: origin, memory, connection and permanence. Shot over two days in Paranapiacaba, with one model and fog.',
        oQueFiz: 'I filmed both days of the shoot and edited it in DaVinci Resolve. I chose the takes that focus on the clothes and cut to the bars of the music. The color uses my own LUT, Dehancer and per-shot stabilization. I made the titles and the sound design.',
      },
      creditos: [
        { rotulo: 'Collection', valor: 'SEJI | セジ' },
        { rotulo: 'Format', valor: 'Fashion film, 1 min 45 s' },
        { rotulo: 'Location', valor: 'Paranapiacaba, SP, Brazil' },
        { rotulo: 'My role', valor: 'Filming, editing, color, titles and sound design' },
      ],
    },
    'clipe-santxx-azam-mc': {
      titulo: 'Santxx and Azam MC music video',
      cliente: 'Santxx and Azam MC',
      funcao: 'Editing, VFX, motion and color',
      texto: { contexto: 'Music video for the track Forza, by Santxx and Azam MC, directed by AD ASTRA. I handled the post-production.', oQueFiz: 'I did the editing, the visual effects, the motion and the color.' },
      creditos: [
        { rotulo: 'Artists', valor: 'Santxx and Azam MC' },
        { rotulo: 'Track', valor: 'Forza' },
        { rotulo: 'Director', valor: 'AD ASTRA' },
        { rotulo: 'My role', valor: 'Editing, visual effects, motion and color grading' },
      ],
    },
    'visualizer-anjo005': {
      titulo: 'Anjo005 visualizer',
      cliente: 'Anjo005',
      funcao: 'VFX, motion and cover art',
      texto: { contexto: 'Visualizer and cover art for a song by Anjo005: the video that goes with the track and the image that introduces it.', oQueFiz: 'I did the visual effects, the motion of the visualizer and the cover art.' },
      creditos: [
        { rotulo: 'Artist', valor: 'Anjo005' },
        { rotulo: 'My role', valor: 'Visual effects, motion and cover art' },
        { rotulo: 'Deliverables', valor: 'Visualizer and cover art' },
      ],
    },
    'clipe-eu-sou-coyote': {
      titulo: 'Eu Sou Coyote music video',
      cliente: 'MC Max da CT and Loko Mooca',
      funcao: 'Editing, VFX and color',
      texto: {
        contexto: 'Music video by MC Max da CT and Loko Mooca for Bigode da Mooca Records.',
        oQueFiz: 'I edited the music video in DaVinci Resolve: cuts on the beat, lip sync, color with a custom LUT and VFX in Fusion, with flashes, punch-ins, slow motion, camera shake and a title animated to the beat.',
      },
      creditos: [
        { rotulo: 'Artists', valor: 'MC Max da CT and Loko Mooca' },
        { rotulo: 'Track', valor: 'Eu Sou Coyote' },
        { rotulo: 'Music production', valor: 'RaffTheRaff' },
        { rotulo: 'Label', valor: 'Bigode da Mooca Records' },
        { rotulo: 'My role', valor: 'Beat-synced cuts, lip sync, color and VFX in DaVinci Resolve' },
      ],
    },
    'clipe-sopranos': {
      titulo: 'Sopranos music video',
      cliente: 'Azam and OG Rich',
      funcao: 'Editing and VFX',
      texto: {
        contexto: 'Music video for the track Sopranos, by Azam and OG Rich, with references to the series the song is named after.',
        oQueFiz: 'I edited the music video in DaVinci Resolve, with a split screen that changes on the beat, text in the Sopranos typeface and effects in Fusion.',
      },
      creditos: [
        { rotulo: 'Artists', valor: 'Azam and OG Rich' },
        { rotulo: 'Track', valor: 'Sopranos' },
        { rotulo: 'My role', valor: 'Editing, beat-synced split screen and VFX in DaVinci Resolve' },
      ],
    },
    'videos-whynot-lab': {
      titulo: 'WHYNOT LAB videos',
      funcao: 'Presenting, editing and motion',
      texto: {
        contexto: 'Vertical videos promoting WHYNOT LAB, the DAW I am building.',
        oQueFiz: 'I present the videos. The edit has 3D app screens, typography, captions and color. The second one was remade entirely in After Effects.',
      },
      creditos: [
        { rotulo: 'Format', valor: 'Vertical videos for TikTok and Reels' },
        { rotulo: 'My role', valor: 'Presenting, editing, color, motion and captions' },
      ],
    },
    'reels-hora-bolas': {
      titulo: 'Hora Bolas Reels with motion design',
      cliente: 'Hora Bolas Club',
      funcao: 'Motion design and editing',
      texto: {
        contexto: 'Two Reels for Hora Bolas Club in Lavras (MG): pool, foosball, darts, karaoke on Tuesdays, burgers and open Chopp.',
        oQueFiz: 'I did the motion and the beat-synced edit. The first has kinetic typography, 3D cards and the logo landing on the drop. The second, made in After Effects, is built around the brand\'s clock: "What time is it?".',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Format', valor: 'Two vertical Reels' },
        { rotulo: 'Music', valor: 'Baile Noturno, by WHYNOT LAB' },
        { rotulo: 'My role', valor: 'Motion design and beat-synced editing' },
      ],
    },
    'campanhas-hora-bolas': {
      titulo: 'Hora Bolas campaigns',
      cliente: 'Hora Bolas Club',
      funcao: 'Motion design and editing',
      texto: {
        contexto: 'Campaign Reels for Hora Bolas Club in Lavras (MG): New Year\'s Eve with live music, the end-of-year party, the birthdays of the month and the "it is not therapy, but it is therapeutic" piece.',
        oQueFiz: 'I did the motion and the edit of each piece, with animated type, cards and the call to book through DMs.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Format', valor: 'Vertical Reels' },
        { rotulo: 'Pieces', valor: 'New Year\'s Eve 2027, end-of-year party, birthdays of the month and "not therapy"' },
      ],
    },
    'agenda-aberta': {
      titulo: 'Booking open',
      funcao: 'Editing and motion',
      texto: {
        contexto: 'A showcase of the music videos I edited, with color and VFX, to open bookings for new videos.',
        oQueFiz: 'I put the showcase together with moments from Coyote, Krueger, Tony Soprano, 300 por Hora, Rockstar and Forza, plus the WHYNOT LAB and Hora Bolas motion.',
      },
      creditos: [
        { rotulo: 'Format', valor: 'Vertical Reel' },
        { rotulo: 'Music', valor: 'Nikki Sixx (Azam, DJ Beco)' },
      ],
    },
    'live-gta6': {
      titulo: 'GTA 6 livestream',
      funcao: 'Hosting, livestream and clips',
      texto: {
        contexto: 'A live marathon on the GTA 6 launch, playing on Xbox Series S.',
        oQueFiz: 'I hosted the livestream and edited the long video with chapters, the main short, the compilations and the TikToks.',
      },
      creditos: [{ rotulo: 'Format', valor: 'Livestream, long video, short and compilations' }],
    },
    'fashion-film-human-error': {
      titulo: 'HUMAN ERROR fashion film',
      funcao: 'Editing, color, glitch and sound',
      texto: {
        contexto: 'A denim fashion film for a final-year university project, in three acts: control, failure and freedom.',
        oQueFiz: 'I edited the film, did the color of each act, the glitch in the second act and the sound.',
      },
      creditos: [
        { rotulo: 'Format', valor: 'Fashion film in three acts' },
        { rotulo: 'My role', valor: 'Editing, color, glitch and sound' },
      ],
    },
    'reels-rabelo-design': {
      titulo: 'Rabelo Design Reels',
      cliente: 'Rabelo Design',
      funcao: 'Editing and motion',
      texto: {
        contexto: "Instagram Reels for Rabelo Design, a custom furniture workshop: the path from the workshop to the client's home, a custom sideboard and the sideboard box that lights up when it opens.",
        oQueFiz: 'I edited the Reels. Two have on-screen titles, one tells it all with images only, and all of them end with the brand signature.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Rabelo Design' },
        { rotulo: 'Format', valor: 'Vertical Reels' },
      ],
    },
    'podcast-opiniao-segura-laad': {
      titulo: 'Opinião Segura at LAAD',
      cliente: 'Podcast Opinião Segura',
      funcao: 'Editing and lower thirds',
      texto: {
        contexto: 'Special episode of the Opinião Segura podcast recorded at LAAD Security & Milipol Brazil 2026.',
        oQueFiz: 'I edited the episode and created the lower thirds for each guest.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Podcast Opinião Segura' },
        { rotulo: 'My role', valor: 'Episode editing and lower thirds' },
      ],
    },
    'youtube-constance-silksong': {
      titulo: 'Constance superou Silksong?',
      funcao: 'Editing, motion and hosting',
      texto: { contexto: 'YouTube video that compares two games, Constance and Silksong. The title asks: did Constance surpass Silksong?', oQueFiz: 'I edited it, did the motion and host the video.' },
      creditos: [{ rotulo: 'My role', valor: 'Editing, motion and hosting' }],
    },
    'ugc-com-ia': {
      titulo: 'AI UGC',
      funcao: 'Generative AI production and editing',
      texto: { contexto: 'UGC-style videos: characters present natural ingredients.', oQueFiz: 'I created the videos with generative AI and edited them.' },
      creditos: [{ rotulo: 'Format', valor: 'Vertical UGC videos' }],
    },
    'criativos-direct-response': {
      titulo: 'Direct response creatives',
      funcao: 'VSL and UGC with AI avatars',
      texto: { contexto: 'English-language sales creatives for the US market, with AI-made avatars.', oQueFiz: 'I generated the AI voice, the avatar and the lip sync, and edited in Premiere with hard cuts at the end of each sentence.' },
      creditos: [
        { rotulo: 'Format', valor: 'Vertical English-language ads for the US market' },
        { rotulo: 'My role', valor: 'AI voice, avatar, lip sync and editing' },
      ],
    },
    'site-ohc-motors': {
      titulo: 'OHC Motors website',
      cliente: 'OHC Motors',
      funcao: 'Design and build',
      texto: {
        contexto: 'OHC Motors makes sports steering wheels, grilles and accessories in São Paulo. The website shows the catalog, helps people check compatibility with their car and takes the order to WhatsApp.',
        oQueFiz: 'I designed and built the scroll-driven website, with a 3D steering wheel in the opening, from mobile to desktop.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'OHC Motors' },
        { rotulo: 'My role', valor: 'Website design and build' },
      ],
    },
    'reel-site-sob-medida': {
      titulo: 'Custom website reel',
      cliente: 'WhyNot Visuals',
      funcao: 'Editing and motion',
      texto: {
        contexto: 'WhyNot Visuals reel showing the websites we make: OHC Motors, Passem a Respeitar and MH Phones.',
        oQueFiz: 'I did the editing and the motion of the reel.',
      },
      creditos: [
        { rotulo: 'Brand', valor: 'WhyNot Visuals' },
        { rotulo: 'Format', valor: 'Vertical reel' },
      ],
    },
    'site-rabelo-design': {
      titulo: 'Rabelo Design website',
      cliente: 'Rabelo Design',
      funcao: 'Design and build',
      texto: {
        contexto: 'Website for Rabelo Design, a furniture workshop in Embu das Artes, with a 3D furniture showcase that changes as you scroll, a filterable collection, before and after, and a shop with a bag and orders.',
        oQueFiz: 'I designed and built the website, the 3D showcase, the shop and the orders panel.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Rabelo Design' },
        { rotulo: 'My role', valor: 'Website and shop design and build' },
      ],
    },
    'site-whynot': {
      titulo: 'WHYNOT website',
      funcao: 'Design and build',
      texto: {
        contexto: 'Website for WHYNOT LAB and WHYNOT DJ, with version downloads and the news of each beta.',
        oQueFiz: 'I designed and built the website, with direct downloads, a page for each app, the news of each version and a 3D studio behind the page that you cross as you scroll.',
      },
      creditos: [
        { rotulo: 'Brand', valor: 'WHYNOT LAB and WHYNOT DJ' },
        { rotulo: 'My role', valor: 'Website design and build' },
      ],
    },
    'site-passem-a-respeitar': {
      titulo: 'Passem a Respeitar website',
      cliente: 'Passem a Respeitar',
      funcao: 'Design and build',
      texto: {
        contexto: 'Website for the EP Passem a Respeitar, by Santxx and Ch3fe, released through WhyNot Visuals. It presents the project and sells the made-to-order T-shirt.',
        oQueFiz: 'I designed and built the website, with a VHS opening, REC and timecode, and the T-shirt checkout with shipping by postal code.',
      },
      creditos: [{ rotulo: 'My role', valor: 'Website design and build' }],
    },
    'site-mh-phones': {
      titulo: 'MH Phones website',
      cliente: 'MH Phones',
      funcao: 'Design and build',
      texto: { contexto: 'MH Phones sells sealed, CPO and pre-owned iPhones in Mooca, São Paulo. On the website, customers see the models in 3D and talk to the store on WhatsApp.', oQueFiz: 'I designed and built the website, with the 3D models and a catalog split by type of device.' },
      creditos: [
        { rotulo: 'Client', valor: 'MH Phones' },
        { rotulo: 'My role', valor: 'Website design and build' },
      ],
    },
    'anuncio-ohc-ia': {
      titulo: 'OHC Motors AI ad',
      cliente: 'OHC Motors',
      funcao: 'Generative AI video',
      texto: { contexto: 'Vertical ad for OHC Motors, a maker of sports steering wheels, with the steering wheel as the lead.', oQueFiz: 'I produced the video with generative AI.' },
      creditos: [{ rotulo: 'Client', valor: 'OHC Motors' }],
    },
    'historia-ilustrada-ia': {
      titulo: 'Illustrated story with AI',
      funcao: 'Generative AI video',
      texto: { contexto: 'A true crime story told in English with animated illustrations: the clue that leads to the culprit is a tree.', oQueFiz: 'I produced the video with generative AI.' },
      creditos: [{ rotulo: 'Format', valor: 'Vertical video' }],
    },
    'vsl-e-anuncios': {
      titulo: 'VSL and ads',
      funcao: 'Editing',
      texto: { contexto: 'Two sales videos. The VSL, in English, presents a content service for businesses. The vertical ad sells a BMW steering wheel.', oQueFiz: 'I edited both. In the VSL, I added captions, animations and supporting footage over the speech. In the ad, the product and the price stay on screen.' },
      creditos: [{ rotulo: 'Formats', valor: 'Talking head VSL and vertical ad' }],
    },
    'videos-para-redes': {
      titulo: 'Social media videos',
      cliente: 'OHC Motors and Hora Bolas Club',
      funcao: 'Editing',
      texto: {
        contexto: 'Vertical videos for social media: an Audi at the OHC Motors event and a drink being made at Hora Bolas Club.',
        oQueFiz: 'I edited the videos.',
      },
      creditos: [
        { rotulo: 'Clients', valor: 'OHC Motors (Audi at the event) and Hora Bolas Club (drink)' },
        { rotulo: 'Format', valor: 'Vertical videos' },
      ],
    },
    'hora-bolas-club': {
      titulo: 'Hora Bolas Club',
      cliente: 'Hora Bolas Club',
      funcao: 'Social media artwork and photos',
      texto: {
        contexto: 'Hora Bolas Club is a bar with pool tables in Lavras, Minas Gerais. The artwork brings people in for soccer with open Chopp, karaoke and pool. The photos show the drinks and the snacks.',
        oQueFiz: 'I made the event artwork and the photos of the drinks and the snacks.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Deliverables', valor: 'Social media artwork and product photos' },
      ],
    },
    'hora-bolas-rebranding': {
      titulo: 'Hora Bolas rebrand',
      cliente: 'Hora Bolas Club',
      funcao: 'Rebrand and social media',
      texto: {
        contexto: 'A new brand for Hora Bolas Club, a bar with pool tables in Lavras, Minas Gerais, used on the menu and on social media.',
        oQueFiz: 'I made the new logo, a clock with pool balls for the hours and cues for the hands. I also made the menu and ran the social media.',
        resultado: '300,000 monthly reach on social media.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Deliverables', valor: 'Logo, menu and social media' },
      ],
    },
    'ohc-vai-pra-pista': {
      titulo: 'A OHC Motors vai pra pista',
      cliente: 'OHC Motors',
      funcao: 'Art direction',
      texto: { contexto: 'Carousel telling OHC Motors followers that the brand would be at Race100200 Fight, at SPID Dragway, in Itatiba, São Paulo state.', oQueFiz: 'I did the art direction of the carousel.' },
      creditos: [
        { rotulo: 'Client', valor: 'OHC Motors' },
        { rotulo: 'Deliverable', valor: 'Instagram carousel' },
      ],
    },
    'pecas-de-direcao-de-arte': {
      titulo: 'Art direction pieces',
      funcao: 'Art direction',
      texto: {
        contexto: 'Two pieces: the "Personalize o seu carro agora!" (Customize your car now!) artwork for OHC Motors, with an Audi steering wheel, and an editorial photo with cameras and microphones.',
        oQueFiz: 'I did the art direction of both pieces.',
      },
      creditos: [{ rotulo: 'Pieces', valor: 'OHC Motors artwork with an Audi steering wheel and an editorial photo' }],
    },
    eventos: {
      titulo: 'Events',
      funcao: 'Booth, filming, interviews and photography',
      texto: {
        contexto: 'Booth production for OHC Motors and event coverage: Eletrocar Show, Cena 2K25 and LAAD Defence & Security 2026.',
        oQueFiz: 'I produced the OHC booth. At Eletrocar Show I did filming and interviews. At Cena 2K25 and LAAD 2026, I did filming and photography.',
      },
      creditos: [
        { rotulo: 'Booth production', valor: 'OHC Motors' },
        { rotulo: 'Eletrocar Show (June)', valor: 'Filming and interviews' },
        { rotulo: 'Cena 2K25 (November)', valor: 'Filming and photography' },
        { rotulo: 'LAAD Defence & Security 2026 (April)', valor: 'Filming and photography' },
      ],
    },
    'fotografia-e-cor': {
      titulo: 'Photography and color',
      funcao: 'Photography and color',
      texto: { contexto: 'Photos from a track event, a trade fair, food, a wedding and a studio.', oQueFiz: 'I took the photos and did the color.' },
      creditos: [{ rotulo: 'My role', valor: 'Photography and color' }],
    },
    'app-contas-rabelo': {
      titulo: 'Workshop bills',
      cliente: 'Rabelo Design',
      funcao: 'Building a bills-to-pay and bills-to-receive app',
      texto: {
        contexto: "A bills-to-pay and bills-to-receive app for the Rabelo Design furniture workshop, with light and dark modes. The screens show sample bills, without the company's real data.",
        oQueFiz: 'I built the app: bills to pay are split into overdue, due today and the next days, each with a paid button. It has money to receive by job, the monthly summary, month by month, the staff time clock and the contracts. Every day at 8 am, what falls due arrives on Telegram.',
      },
      creditos: [
        { rotulo: 'Client', valor: 'Rabelo Design' },
        { rotulo: 'Platform', valor: 'Web, installs on the phone' },
      ],
    },
    'app-whynot-lab': {
      titulo: 'WHYNOT LAB',
      funcao: 'Building a DAW',
      texto: {
        contexto: 'A DAW for producing trap and original music, with its own visual identity.',
        oQueFiz: 'I built the DAW: channel rack, piano roll, playlist, mixer, VST3 plugins, AI stem separation, automatic updates and export to MP3, MIDI and stems. The betas come out on the WHYNOT website as a free download.',
      },
      creditos: [
        { rotulo: 'Platform', valor: 'Windows, Mac and Android' },
        { rotulo: 'Built with', valor: 'C++, JUCE and Tracktion Engine' },
        { rotulo: 'License', valor: 'Open source (AGPL-3.0)' },
      ],
    },
    'app-whynot-dj': {
      titulo: 'WHYNOT DJ',
      funcao: 'Building a DJ app',
      texto: { contexto: 'A DJ app with the WHYNOT LAB look.', oQueFiz: 'I built the app: two decks with a three-band waveform, BPM and key detected on load, sync, keylock, AUTO DJ, rekordbox export, an 8-pad sampler and MIDI controller support. It is downloadable from the WHYNOT website.' },
      creditos: [
        { rotulo: 'Platform', valor: 'Windows' },
        { rotulo: 'Built with', valor: 'C++ and JUCE' },
      ],
    },
    'app-cortes-da-live': {
      titulo: 'Cortes da Live',
      funcao: 'Building a clipping app',
      texto: {
        contexto: 'An app that takes a livestream recording and makes vertical clips with captions, ready for Reels and TikTok.',
        oQueFiz: 'I built the app: it finds the best moments, sorts the clips by type and writes a title and the reason for each one. It also clips podcasts from a YouTube link, with the vertical frame following whoever is speaking.',
      },
      creditos: [
        { rotulo: 'Platform', valor: 'Windows' },
        { rotulo: 'Clip format', valor: 'Vertical 9:16 with captions' },
      ],
    },
    'app-baixador': {
      titulo: 'Baixador',
      funcao: 'Building an app',
      texto: {
        contexto: 'An app and a browser extension that download video as MP4 or audio as MP3 from a link.',
        oQueFiz: 'I built the app: a link queue, whole playlists, quality selection and a command line for AI assistants to use. The extension works in Chrome, Edge, Brave, Opera and Firefox, on Windows and Mac.',
      },
      creditos: [{ rotulo: 'Platform', valor: 'Windows; on Mac, through the browser extension' }],
    },
    'app-jarvis': {
      titulo: 'Jarvis',
      funcao: 'Building a voice assistant',
      texto: {
        contexto: 'A voice assistant that keeps track of my Claude Code sessions.',
        oQueFiz: 'I built the app: it says out loud when a session finishes and sums up what it did, asks for approval by voice or with a click and answers quick questions. It responds to "Hey Jarvis" or F2.',
      },
      creditos: [
        { rotulo: 'Platform', valor: 'Windows' },
        { rotulo: 'Built with', valor: 'Electron, Whisper and Claude' },
      ],
    },
  },
  es: {
    'whynot-lab-presta': {
      titulo: '¿Sirve o no sirve?',
      cliente: 'WHYNOT LAB',
      funcao: 'Edición y motion, con narración de IA',
      texto: {
        contexto: 'Anuncio de respuesta directa de WHYNOT LAB, la DAW gratuita que estoy creando. Parte de una objeción, "una DAW gratis no sirve", y responde probando la app.',
        oQueFiz: 'Armé el anuncio en cuatro pasos: la objeción, la demostración de un beat hecho desde cero, el precio cero y la llamada para comentar y recibir el enlace. Hice la edición, el motion y los subtítulos palabra por palabra. La narración se generó con IA.',
      },
      creditos: [
        { rotulo: 'Marca', valor: 'WHYNOT LAB' },
        { rotulo: 'Formato', valor: 'Anuncio vertical de respuesta directa, 38 s' },
        { rotulo: 'Voz', valor: 'Narración generada con IA' },
        { rotulo: 'Mi rol', valor: 'Edición, motion, subtítulos y música hecha en WHYNOT LAB' },
      ],
    },
    'hora-bolas-ultima-tacada': {
      titulo: 'El último tiro de 2026',
      cliente: 'Hora Bolas Club',
      funcao: 'Animación 3D y edición',
      texto: {
        contexto: 'Reel en 3D para la Nochevieja de Hora Bolas Club, en Lavras (MG): una partida de billar cierra 2026 y abre 2027.',
        oQueFiz: 'Hice la mesa, las bolas y la luz del bar en 3D. El tiro estalla en el drop de la música, las bolas traen escenas del año y, de la tronera, sube 2027 con la llamada para reservar. Los sonidos de la mesa se crearon para el vídeo.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Formato', valor: 'Reel vertical, 22 s' },
        { rotulo: 'Hecho en', valor: 'Blender (Cycles)' },
        { rotulo: 'Música', valor: 'Baile Noturno, de WHYNOT LAB' },
      ],
    },
    'reel-escada-3d': {
      titulo: 'Reel de la escalera en 3D',
      cliente: 'Rabelo Design',
      funcao: 'Animación 3D y edición',
      texto: {
        contexto: 'Reel para la carpintería Rabelo Design: una escalera de madera se suelta en piezas en el aire y vuelve a montarse, peldaño a peldaño.',
        oQueFiz: 'Partí de un vídeo real de la escalera. Animé en 3D los peldaños, los balaustres y el pasamanos, con un encaje por golpe de ritmo, y volví al vídeo real en el último encaje.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Rabelo Design' },
        { rotulo: 'Formato', valor: 'Reel vertical, 12 s' },
        { rotulo: 'Banda sonora', valor: 'Hecha para el vídeo' },
      ],
    },
    'app-financeiro': {
      titulo: 'App financiera',
      funcao: 'Creación de una app para pequeñas empresas',
      texto: {
        contexto: 'App financiera para pequeñas empresas, con una demostración abierta que cualquiera usa sin iniciar sesión. Todo en las pantallas es ficticio: la empresa, los nombres y los importes.',
        oQueFiz:
          'Creé la app: cuentas por pagar y por cobrar, el beneficio del mes con el retiro del dueño, la simulación de la caja de las próximas semanas, el cobro con Pix, el extracto del banco, la agenda y los avisos de lo que merece atención. En la demostración se puede poner el nombre, el color y el ramo de la empresa.',
      },
      creditos: [
        { rotulo: 'Plataforma', valor: 'Web, en el ordenador y en el móvil' },
        { rotulo: 'Demostración', valor: 'Abierta, sin iniciar sesión, con empresa ficticia' },
      ],
    },
    'fashion-film-the-invisible-force': {
      titulo: 'Fashion film The Invisible Force',
      funcao: 'Rodaje, edición, color y sonido',
      texto: {
        contexto: 'Fashion film de la colección SEJI, en cuatro actos: origen, memoria, conexión y permanencia. Rodado en dos días en Paranapiacaba, con una modelo y niebla.',
        oQueFiz: 'Filmé los dos días de rodaje y lo edité en DaVinci Resolve. Elegí las tomas centradas en la ropa y corté al compás de la música. El color lleva una LUT propia, Dehancer y estabilización plano a plano. Hice los títulos y el diseño sonoro.',
      },
      creditos: [
        { rotulo: 'Colección', valor: 'SEJI | セジ' },
        { rotulo: 'Formato', valor: 'Fashion film, 1 min 45 s' },
        { rotulo: 'Locación', valor: 'Paranapiacaba, SP, Brasil' },
        { rotulo: 'Mi rol', valor: 'Rodaje, edición, color, títulos y diseño sonoro' },
      ],
    },
    'clipe-santxx-azam-mc': {
      titulo: 'Videoclip de Santxx y Azam MC',
      cliente: 'Santxx y Azam MC',
      funcao: 'Edición, VFX, motion y color',
      texto: { contexto: 'Videoclip del tema Forza, de Santxx y Azam MC, con dirección de AD ASTRA. La posproducción quedó a mi cargo.', oQueFiz: 'Hice los cortes, los efectos visuales, el motion y el color.' },
      creditos: [
        { rotulo: 'Artistas', valor: 'Santxx y Azam MC' },
        { rotulo: 'Canción', valor: 'Forza' },
        { rotulo: 'Dirección', valor: 'AD ASTRA' },
        { rotulo: 'Mi rol', valor: 'Cortes, efectos visuales, motion y color grading' },
      ],
    },
    'visualizer-anjo005': {
      titulo: 'Visualizer de Anjo005',
      cliente: 'Anjo005',
      funcao: 'VFX, motion y portada',
      texto: { contexto: 'Visualizer y portada para una canción de Anjo005: el vídeo que acompaña el tema y la imagen que lo presenta.', oQueFiz: 'Hice los efectos visuales, el motion del visualizer y la portada.' },
      creditos: [
        { rotulo: 'Artista', valor: 'Anjo005' },
        { rotulo: 'Mi rol', valor: 'Efectos visuales, motion y portada' },
        { rotulo: 'Entregas', valor: 'Visualizer y portada' },
      ],
    },
    'clipe-eu-sou-coyote': {
      titulo: 'Videoclip Eu Sou Coyote',
      cliente: 'MC Max da CT y Loko Mooca',
      funcao: 'Edición, VFX y color',
      texto: {
        contexto: 'Videoclip de MC Max da CT y Loko Mooca para Bigode da Mooca Records.',
        oQueFiz: 'Edité el videoclip en DaVinci Resolve: cortes al beat, sincronía labial, color con LUT propia y VFX en Fusion, con flashes, punch-ins, cámara lenta, temblor de cámara y el título animado al beat.',
      },
      creditos: [
        { rotulo: 'Artistas', valor: 'MC Max da CT y Loko Mooca' },
        { rotulo: 'Tema', valor: 'Eu Sou Coyote' },
        { rotulo: 'Producción musical', valor: 'RaffTheRaff' },
        { rotulo: 'Sello', valor: 'Bigode da Mooca Records' },
        { rotulo: 'Mi rol', valor: 'Cortes al beat, sincronía labial, color y VFX en DaVinci Resolve' },
      ],
    },
    'clipe-sopranos': {
      titulo: 'Videoclip Sopranos',
      cliente: 'Azam y OG Rich',
      funcao: 'Edición y VFX',
      texto: {
        contexto: 'Videoclip del tema Sopranos, de Azam y OG Rich, con referencias a la serie que da nombre a la canción.',
        oQueFiz: 'Edité el videoclip en DaVinci Resolve, con pantalla dividida que cambia al beat, textos con la tipografía de Los Soprano y efectos en Fusion.',
      },
      creditos: [
        { rotulo: 'Artistas', valor: 'Azam y OG Rich' },
        { rotulo: 'Tema', valor: 'Sopranos' },
        { rotulo: 'Mi rol', valor: 'Edición, pantalla dividida al beat y VFX en DaVinci Resolve' },
      ],
    },
    'videos-whynot-lab': {
      titulo: 'Vídeos de WHYNOT LAB',
      funcao: 'Presentación, edición y motion',
      texto: {
        contexto: 'Vídeos verticales que promocionan WHYNOT LAB, la DAW que estoy creando.',
        oQueFiz: 'Presento los vídeos. En la edición entran las pantallas de la app en 3D, tipografía, subtítulos y color. El segundo se rehízo entero en After Effects.',
      },
      creditos: [
        { rotulo: 'Formato', valor: 'Vídeos verticales para TikTok y Reels' },
        { rotulo: 'Mi rol', valor: 'Presentación, edición, color, motion y subtítulos' },
      ],
    },
    'reels-hora-bolas': {
      titulo: 'Reels de Hora Bolas con motion design',
      cliente: 'Hora Bolas Club',
      funcao: 'Motion design y edición',
      texto: {
        contexto: 'Dos Reels para Hora Bolas Club, en Lavras (MG): billar, futbolín, dardos, karaoke los martes, hamburguesa y open Chopp.',
        oQueFiz: 'Hice el motion y la edición al beat. El primero tiene tipografía cinética, tarjetas en 3D y el logo entrando en el drop. El segundo, hecho en After Effects, gira en torno al reloj de la marca: "¿Qué hora es?".',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Formato', valor: 'Dos Reels verticales' },
        { rotulo: 'Música', valor: 'Baile Noturno, de WHYNOT LAB' },
        { rotulo: 'Mi rol', valor: 'Motion design y edición al beat' },
      ],
    },
    'campanhas-hora-bolas': {
      titulo: 'Campañas de Hora Bolas',
      cliente: 'Hora Bolas Club',
      funcao: 'Motion design y edición',
      texto: {
        contexto: 'Reels de campaña para Hora Bolas Club, en Lavras (MG): la Nochevieja con música en vivo, la fiesta de fin de año, los cumpleaños del mes y la pieza "no es terapia, pero es terapéutico".',
        oQueFiz: 'Hice el motion y la edición de cada pieza, con tipografía animada, tarjetas y la llamada para reservar por mensaje directo.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Formato', valor: 'Reels verticales' },
        { rotulo: 'Piezas', valor: 'Nochevieja 2027, fiesta de fin de año, cumpleaños del mes y "no es terapia"' },
      ],
    },
    'agenda-aberta': {
      titulo: 'Agenda abierta',
      funcao: 'Edición y motion',
      texto: {
        contexto: 'Vitrina de los videoclips que edité, con color y VFX, para abrir la agenda de clips.',
        oQueFiz: 'Armé la vitrina con fragmentos de Coyote, Krueger, Tony Soprano, 300 por Hora, Rockstar y Forza, con el motion de WHYNOT LAB y de Hora Bolas.',
      },
      creditos: [
        { rotulo: 'Formato', valor: 'Reel vertical' },
        { rotulo: 'Música', valor: 'Nikki Sixx (Azam, DJ Beco)' },
      ],
    },
    'live-gta6': {
      titulo: 'Directo de GTA 6',
      funcao: 'Presentación, directo y clips',
      texto: {
        contexto: 'Maratón en directo en el lanzamiento de GTA 6, jugando en Xbox Series S.',
        oQueFiz: 'Presenté el directo y edité el vídeo largo con capítulos, el short principal, los recopilatorios y los TikToks.',
      },
      creditos: [{ rotulo: 'Formato', valor: 'Directo, vídeo largo, short y recopilatorios' }],
    },
    'fashion-film-human-error': {
      titulo: 'Fashion film HUMAN ERROR',
      funcao: 'Montaje, color, glitch y sonido',
      texto: {
        contexto: 'Fashion film de jeans para un trabajo de fin de carrera, en tres actos: control, fallo y libertad.',
        oQueFiz: 'Monté la película, hice el color de cada acto, el glitch del segundo acto y el sonido.',
      },
      creditos: [
        { rotulo: 'Formato', valor: 'Fashion film en tres actos' },
        { rotulo: 'Mi rol', valor: 'Montaje, color, glitch y sonido' },
      ],
    },
    'reels-rabelo-design': {
      titulo: 'Reels de Rabelo Design',
      cliente: 'Rabelo Design',
      funcao: 'Edición y motion',
      texto: {
        contexto: 'Reels para el Instagram de Rabelo Design, carpintería a medida: el camino del taller a la casa del cliente, un aparador a medida y la caja del aparador que se enciende al abrirse.',
        oQueFiz: 'Edité los Reels. Dos tienen títulos en pantalla, uno lo cuenta todo solo con imágenes, y todos cierran con la firma de la marca.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Rabelo Design' },
        { rotulo: 'Formato', valor: 'Reels verticales' },
      ],
    },
    'podcast-opiniao-segura-laad': {
      titulo: 'Opinião Segura en LAAD',
      cliente: 'Podcast Opinião Segura',
      funcao: 'Montaje y lower thirds',
      texto: {
        contexto: 'Edición especial del podcast Opinião Segura grabada en LAAD Security & Milipol Brazil 2026.',
        oQueFiz: 'Monté el episodio y creé los lower thirds de cada invitado.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Podcast Opinião Segura' },
        { rotulo: 'Mi rol', valor: 'Montaje del episodio y creación de los lower thirds' },
      ],
    },
    'youtube-constance-silksong': {
      titulo: 'Constance superou Silksong?',
      funcao: 'Edición, motion y presentación',
      texto: { contexto: 'Vídeo para YouTube que compara dos juegos, Constance y Silksong. El título pregunta: ¿Constance superó a Silksong?', oQueFiz: 'Lo edité, hice el motion y presento el vídeo.' },
      creditos: [{ rotulo: 'Mi rol', valor: 'Edición, motion y presentación' }],
    },
    'ugc-com-ia': {
      titulo: 'UGC con IA',
      funcao: 'Creación con IA generativa y edición',
      texto: { contexto: 'Vídeos en formato UGC: personajes presentan ingredientes naturales.', oQueFiz: 'Creé los vídeos con IA generativa y los edité.' },
      creditos: [{ rotulo: 'Formato', valor: 'Vídeos verticales UGC' }],
    },
    'criativos-direct-response': {
      titulo: 'Creatividades de direct response',
      funcao: 'VSL y UGC con avatar de IA',
      texto: { contexto: 'Creatividades de venta en inglés para el mercado estadounidense, con avatar hecho con IA.', oQueFiz: 'Generé la voz con IA, el avatar y el lip sync, y edité en Premiere con corte seco al final de la frase.' },
      creditos: [
        { rotulo: 'Formato', valor: 'Anuncios verticales en inglés para el mercado estadounidense' },
        { rotulo: 'Mi rol', valor: 'Voz con IA, avatar, lip sync y edición' },
      ],
    },
    'site-ohc-motors': {
      titulo: 'Sitio web de OHC Motors',
      cliente: 'OHC Motors',
      funcao: 'Diseño e implementación',
      texto: {
        contexto: 'OHC Motors fabrica volantes deportivos, parrillas y accesorios en São Paulo. El sitio muestra el catálogo, ayuda a comprobar la compatibilidad con el coche y lleva el pedido a WhatsApp.',
        oQueFiz: 'Diseñé e implementé el sitio, guiado por el scroll, con un volante en 3D en la apertura, del móvil al ordenador.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'OHC Motors' },
        { rotulo: 'Mi rol', valor: 'Diseño e implementación del sitio' },
      ],
    },
    'reel-site-sob-medida': {
      titulo: 'Reel Sitio a medida',
      cliente: 'WhyNot Visuals',
      funcao: 'Edición y motion',
      texto: {
        contexto: 'Reel de WhyNot Visuals que presenta los sitios que hacemos: OHC Motors, Passem a Respeitar y MH Phones.',
        oQueFiz: 'Hice la edición y el motion del reel.',
      },
      creditos: [
        { rotulo: 'Marca', valor: 'WhyNot Visuals' },
        { rotulo: 'Formato', valor: 'Reel vertical' },
      ],
    },
    'site-rabelo-design': {
      titulo: 'Sitio web de Rabelo Design',
      cliente: 'Rabelo Design',
      funcao: 'Diseño e implementación',
      texto: {
        contexto: 'Sitio web de Rabelo Design, carpintería en Embu das Artes, con una vitrina de muebles en 3D que cambia con el scroll, colección con filtro, antes y después y tienda con bolsa y pedidos.',
        oQueFiz: 'Diseñé e implementé el sitio, la vitrina 3D, la tienda y el panel de pedidos.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Rabelo Design' },
        { rotulo: 'Mi rol', valor: 'Diseño e implementación del sitio y la tienda' },
      ],
    },
    'site-whynot': {
      titulo: 'Sitio web de WHYNOT',
      funcao: 'Diseño e implementación',
      texto: {
        contexto: 'Sitio web de WHYNOT LAB y WHYNOT DJ, con la descarga de las versiones y las novedades de cada beta.',
        oQueFiz: 'Diseñé e implementé el sitio, con descarga directa, una página para cada app, las novedades de cada versión y un estudio 3D detrás de la página que se atraviesa con el scroll.',
      },
      creditos: [
        { rotulo: 'Marca', valor: 'WHYNOT LAB y WHYNOT DJ' },
        { rotulo: 'Mi rol', valor: 'Diseño e implementación del sitio' },
      ],
    },
    'site-passem-a-respeitar': {
      titulo: 'Sitio web de Passem a Respeitar',
      cliente: 'Passem a Respeitar',
      funcao: 'Diseño e implementación',
      texto: { contexto: 'Sitio web del EP Passem a Respeitar, de Santxx y Ch3fe, por WhyNot Visuals. Presenta el proyecto y vende la camiseta, hecha por encargo.', oQueFiz: 'Diseñé e implementé el sitio, con apertura en VHS, REC y timecode, y la compra de la camiseta con envío por código postal.' },
      creditos: [{ rotulo: 'Mi rol', valor: 'Diseño e implementación del sitio' }],
    },
    'site-mh-phones': {
      titulo: 'Sitio web de MH Phones',
      cliente: 'MH Phones',
      funcao: 'Diseño e implementación',
      texto: { contexto: 'MH Phones vende iPhones sellados, CPO y seminuevos en Mooca, São Paulo. En el sitio, el cliente ve los modelos en 3D y habla con la tienda por WhatsApp.', oQueFiz: 'Diseñé e implementé el sitio, con los modelos en 3D y el catálogo separado por tipo de dispositivo.' },
      creditos: [
        { rotulo: 'Cliente', valor: 'MH Phones' },
        { rotulo: 'Mi rol', valor: 'Diseño e implementación del sitio' },
      ],
    },
    'anuncio-ohc-ia': {
      titulo: 'Anuncio de OHC Motors con IA',
      cliente: 'OHC Motors',
      funcao: 'Vídeo con IA generativa',
      texto: { contexto: 'Anuncio vertical para OHC Motors, fabricante de volantes deportivos, con el volante como protagonista.', oQueFiz: 'Produje el vídeo con IA generativa.' },
      creditos: [{ rotulo: 'Cliente', valor: 'OHC Motors' }],
    },
    'historia-ilustrada-ia': {
      titulo: 'Historia ilustrada con IA',
      funcao: 'Vídeo con IA generativa',
      texto: { contexto: 'Historia de un crimen real contada en inglés, con ilustraciones animadas: la pista que lleva al culpable es un árbol.', oQueFiz: 'Produje el vídeo con IA generativa.' },
      creditos: [{ rotulo: 'Formato', valor: 'Vídeo vertical' }],
    },
    'vsl-e-anuncios': {
      titulo: 'VSL y anuncios',
      funcao: 'Edición',
      texto: { contexto: 'Dos vídeos de venta. La VSL, en inglés, presenta un servicio de contenido para empresas. El anuncio vertical vende un volante BMW.', oQueFiz: 'Edité los dos. En la VSL, puse subtítulos, animaciones e imágenes de apoyo sobre la voz. En el anuncio, el producto y el precio quedan en pantalla.' },
      creditos: [{ rotulo: 'Formatos', valor: 'VSL talking head y anuncio vertical' }],
    },
    'videos-para-redes': {
      titulo: 'Vídeos para redes sociales',
      cliente: 'OHC Motors y Hora Bolas Club',
      funcao: 'Edición',
      texto: {
        contexto: 'Vídeos verticales para redes sociales: un Audi en el evento de OHC Motors y una bebida mientras se prepara en Hora Bolas Club.',
        oQueFiz: 'Edité los vídeos.',
      },
      creditos: [
        { rotulo: 'Clientes', valor: 'OHC Motors (Audi en el evento) y Hora Bolas Club (bebida)' },
        { rotulo: 'Formato', valor: 'Vídeos verticales' },
      ],
    },
    'hora-bolas-club': {
      titulo: 'Hora Bolas Club',
      cliente: 'Hora Bolas Club',
      funcao: 'Artes para redes y fotos',
      texto: {
        contexto: 'Hora Bolas Club es un bar con billar en Lavras, Minas Gerais. Las artes invitan al público al fútbol con open Chopp, al karaoke y al billar. Las fotos muestran las bebidas y las raciones.',
        oQueFiz: 'Hice las artes de los eventos y las fotos de las bebidas y de las raciones.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Entregas', valor: 'Artes para redes sociales y fotos de producto' },
      ],
    },
    'hora-bolas-rebranding': {
      titulo: 'Rebranding de Hora Bolas',
      cliente: 'Hora Bolas Club',
      funcao: 'Rebranding y redes sociales',
      texto: {
        contexto: 'Marca nueva para Hora Bolas Club, bar con billar en Lavras, Minas Gerais, usada en el menú y en las redes.',
        oQueFiz: 'Hice el nuevo logo, un reloj con bolas de billar en las horas y tacos en lugar de agujas. También hice el menú y me encargué de las redes sociales.',
        resultado: 'Un alcance mensual de 300 mil en redes.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
        { rotulo: 'Entregas', valor: 'Logo, menú y redes sociales' },
      ],
    },
    'ohc-vai-pra-pista': {
      titulo: 'A OHC Motors vai pra pista',
      cliente: 'OHC Motors',
      funcao: 'Dirección de arte',
      texto: { contexto: 'Carrusel para avisar a los seguidores de OHC Motors de que la marca estaría en el Race100200 Fight, en el SPID Dragway, en Itatiba, estado de São Paulo.', oQueFiz: 'Hice la dirección de arte del carrusel.' },
      creditos: [
        { rotulo: 'Cliente', valor: 'OHC Motors' },
        { rotulo: 'Entrega', valor: 'Carrusel para Instagram' },
      ],
    },
    'pecas-de-direcao-de-arte': {
      titulo: 'Piezas de dirección de arte',
      funcao: 'Dirección de arte',
      texto: {
        contexto: 'Dos piezas: el arte "Personalize o seu carro agora!" (¡Personaliza tu coche ahora!) de OHC Motors, con un volante Audi, y una foto editorial con cámaras y micrófonos.',
        oQueFiz: 'Hice la dirección de arte de las dos piezas.',
      },
      creditos: [{ rotulo: 'Piezas', valor: 'Arte de OHC Motors con volante Audi y foto editorial' }],
    },
    eventos: {
      titulo: 'Eventos',
      funcao: 'Stand, filmación, entrevistas y fotografía',
      texto: {
        contexto: 'Producción del stand de OHC Motors y cobertura de eventos: Eletrocar Show, Cena 2K25 y LAAD Defence & Security 2026.',
        oQueFiz: 'Produje el stand de OHC. En Eletrocar Show hice filmación y entrevistas. En Cena 2K25 y en LAAD 2026, hice filmación y fotografía.',
      },
      creditos: [
        { rotulo: 'Producción de stand', valor: 'OHC Motors' },
        { rotulo: 'Eletrocar Show (junio)', valor: 'Filmación y entrevistas' },
        { rotulo: 'Cena 2K25 (noviembre)', valor: 'Filmación y fotografía' },
        { rotulo: 'LAAD Defence & Security 2026 (abril)', valor: 'Filmación y fotografía' },
      ],
    },
    'fotografia-e-cor': {
      titulo: 'Fotografía y color',
      funcao: 'Fotografía y color',
      texto: { contexto: 'Fotos de un evento de pista, una feria, gastronomía, una boda y un estudio.', oQueFiz: 'Tomé las fotos e hice el color.' },
      creditos: [{ rotulo: 'Mi rol', valor: 'Fotografía y color' }],
    },
    'app-contas-rabelo': {
      titulo: 'Cuentas del taller',
      cliente: 'Rabelo Design',
      funcao: 'Creación de una app de cuentas por pagar y por cobrar',
      texto: {
        contexto: 'App de cuentas por pagar y por cobrar para la carpintería Rabelo Design, con modo claro y oscuro. Las pantallas muestran cuentas de ejemplo, sin los datos reales de la empresa.',
        oQueFiz: 'Creé la app: las cuentas por pagar se separan en atrasadas, vencen hoy y próximos días, cada una con el botón de ya pagué. Tiene las cuentas por cobrar por obra, el resumen del mes, mes a mes, el fichaje de los empleados y los contratos. Cada día a las 8 h, lo que vence llega a Telegram.',
      },
      creditos: [
        { rotulo: 'Cliente', valor: 'Rabelo Design' },
        { rotulo: 'Plataforma', valor: 'Web, se instala en el móvil' },
      ],
    },
    'app-whynot-lab': {
      titulo: 'WHYNOT LAB',
      funcao: 'Creación de una DAW',
      texto: {
        contexto: 'DAW para producir trap y música propia, con identidad visual propia.',
        oQueFiz: 'Creé la DAW: channel rack, piano roll, playlist, mezclador, plugins VST3, separación de stems con IA, actualización automática y exportación a MP3, MIDI y stems. Las betas salen en el sitio de WHYNOT con descarga gratuita.',
      },
      creditos: [
        { rotulo: 'Plataforma', valor: 'Windows, Mac y Android' },
        { rotulo: 'Hecha con', valor: 'C++, JUCE y Tracktion Engine' },
        { rotulo: 'Licencia', valor: 'Código abierto (AGPL-3.0)' },
      ],
    },
    'app-whynot-dj': {
      titulo: 'WHYNOT DJ',
      funcao: 'Creación de una app de DJ',
      texto: { contexto: 'App de DJ con el estilo visual de WHYNOT LAB.', oQueFiz: 'Creé la app: dos decks con onda en tres bandas, BPM y tono detectados al abrir el tema, sync, keylock, AUTO DJ, exportación a rekordbox, sampler de 8 pads y controladora MIDI. Se descarga en el sitio de WHYNOT.' },
      creditos: [
        { rotulo: 'Plataforma', valor: 'Windows' },
        { rotulo: 'Hecha con', valor: 'C++ y JUCE' },
      ],
    },
    'app-cortes-da-live': {
      titulo: 'Cortes da Live',
      funcao: 'Creación de una app de clips',
      texto: {
        contexto: 'App que toma la grabación de un directo y genera clips verticales con subtítulos, listos para Reels y TikTok.',
        oQueFiz: 'Creé la app: encuentra los mejores momentos, separa los clips por tipo y escribe el título y el motivo de cada uno. También corta pódcasts desde un enlace de YouTube, con el encuadre vertical siguiendo a quien habla.',
      },
      creditos: [
        { rotulo: 'Plataforma', valor: 'Windows' },
        { rotulo: 'Formato de los clips', valor: 'Vertical 9:16 con subtítulos' },
      ],
    },
    'app-baixador': {
      titulo: 'Baixador',
      funcao: 'Creación de una app',
      texto: {
        contexto: 'App y extensión de navegador que descargan vídeo en MP4 o audio en MP3 desde un enlace.',
        oQueFiz: 'Creé la app: cola de enlaces, playlists completas, elección de calidad y una línea de comandos para que la usen asistentes de IA. La extensión funciona en Chrome, Edge, Brave, Opera y Firefox, en Windows y Mac.',
      },
      creditos: [{ rotulo: 'Plataforma', valor: 'Windows; en Mac, con la extensión de navegador' }],
    },
    'app-jarvis': {
      titulo: 'Jarvis',
      funcao: 'Creación de un asistente de voz',
      texto: {
        contexto: 'Asistente de voz que sigue mis sesiones de Claude Code.',
        oQueFiz: 'Creé la app: avisa en voz alta cuando una sesión termina y resume lo que hizo, pide aprobación por voz o con un clic y responde preguntas rápidas. Responde a "Hey Jarvis" o F2.',
      },
      creditos: [
        { rotulo: 'Plataforma', valor: 'Windows' },
        { rotulo: 'Hecha con', valor: 'Electron, Whisper y Claude' },
      ],
    },
  },
  zh: {
    'whynot-lab-presta': {
      titulo: '好用还是不好用？',
      cliente: 'WHYNOT LAB',
      funcao: '剪辑与动态设计，AI 配音',
      texto: {
        contexto: '我正在开发的免费 DAW WHYNOT LAB 的直接响应广告。从“免费的 DAW 不好用”这个质疑出发，用实测来回答。',
        oQueFiz: '广告分四步：质疑、从零做一段 beat 的演示、零价格，以及引导评论获取链接。我负责剪辑、动态设计和逐字字幕。旁白由 AI 生成。',
      },
      creditos: [
        { rotulo: '品牌', valor: 'WHYNOT LAB' },
        { rotulo: '格式', valor: '竖屏直接响应广告，38 秒' },
        { rotulo: '配音', valor: 'AI 生成的旁白' },
        { rotulo: '我的职责', valor: '剪辑、动态设计、字幕，以及用 WHYNOT LAB 制作的配乐' },
      ],
    },
    'hora-bolas-ultima-tacada': {
      titulo: '2026 年的最后一杆',
      cliente: 'Hora Bolas Club',
      funcao: '3D 动画与剪辑',
      texto: {
        contexto: '为位于拉夫拉斯（米纳斯吉拉斯州）的 Hora Bolas Club 跨年夜制作的 3D Reel：一局台球送走 2026，迎来 2027。',
        oQueFiz: '我用 3D 制作了球台、台球和酒吧灯光。开球正好落在音乐的 drop 上，球里映出这一年的画面，最后 2027 从球袋中升起，并引导订位。球台的音效是为这支视频专门制作的。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Hora Bolas Club，拉夫拉斯（米纳斯吉拉斯州）' },
        { rotulo: '格式', valor: '竖屏 Reel，22 秒' },
        { rotulo: '制作工具', valor: 'Blender（Cycles）' },
        { rotulo: '音乐', valor: 'Baile Noturno，来自 WHYNOT LAB' },
      ],
    },
    'reel-escada-3d': {
      titulo: '3D 楼梯 Reel',
      cliente: 'Rabelo Design',
      funcao: '3D 动画与剪辑',
      texto: {
        contexto: '为木作工坊 Rabelo Design 制作的 Reel：一座木楼梯在空中散成零件，再一级一级重新拼好。',
        oQueFiz: '素材来自楼梯的真实视频。我用 3D 制作了踏板、栏杆柱和扶手的动画，每一拍装上一件，最后一件装好时回到真实画面。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Rabelo Design' },
        { rotulo: '格式', valor: '竖屏 Reel，12 秒' },
        { rotulo: '配乐', valor: '为这支视频制作' },
      ],
    },
    'app-financeiro': {
      titulo: '财务应用',
      funcao: '为小企业开发一款应用',
      texto: {
        contexto: '面向小企业的财务应用，有一个无需登录、人人可用的公开演示。截图中的公司、姓名和金额全部是虚构的。',
        oQueFiz: '我开发了这个应用：应付和应收账款、含老板提款的月度利润、未来几周的现金模拟、Pix 收款、银行对账单、日程，以及需要关注事项的提醒。在演示中可以设置公司的名称、颜色和行业。',
      },
      creditos: [
        { rotulo: '平台', valor: '网页，支持电脑和手机' },
        { rotulo: '演示', valor: '公开，无需登录，使用虚构公司' },
      ],
    },
    'fashion-film-the-invisible-force': {
      titulo: 'The Invisible Force 时装短片',
      funcao: '拍摄、剪辑、调色与声音',
      texto: {
        contexto: 'SEJI 系列的时装短片，分为四幕：起源、记忆、连接与永恒。在巴西 Paranapiacaba 拍摄了两天，一位模特，还有雾。',
        oQueFiz: '两天的拍摄都由我掌镜，并用 DaVinci Resolve 剪辑。我挑选了聚焦服装的镜头，按音乐的小节剪辑。调色用了我自己的 LUT、Dehancer 和逐镜头稳定。标题和声音设计也由我完成。',
      },
      creditos: [
        { rotulo: '系列', valor: 'SEJI | セジ' },
        { rotulo: '格式', valor: '时装短片，1 分 45 秒' },
        { rotulo: '拍摄地', valor: '巴西圣保罗州 Paranapiacaba' },
        { rotulo: '我的职责', valor: '拍摄、剪辑、调色、标题和声音设计' },
      ],
    },
    'clipe-santxx-azam-mc': {
      titulo: 'Santxx 与 Azam MC MV',
      cliente: 'Santxx 与 Azam MC',
      funcao: '剪辑、视觉特效、动态设计和调色',
      texto: { contexto: 'Santxx 与 Azam MC 的歌曲 Forza 的 MV，由 AD ASTRA 执导，后期制作由我负责。', oQueFiz: '我负责剪辑、视觉特效、动态设计和调色。' },
      creditos: [
        { rotulo: '艺人', valor: 'Santxx 与 Azam MC' },
        { rotulo: '歌曲', valor: 'Forza' },
        { rotulo: '导演', valor: 'AD ASTRA' },
        { rotulo: '我的职责', valor: '剪辑、视觉特效、动态设计和调色' },
      ],
    },
    'visualizer-anjo005': {
      titulo: 'Anjo005 Visualizer',
      cliente: 'Anjo005',
      funcao: '视觉特效、动态设计和封面',
      texto: { contexto: '为 Anjo005 的一首歌制作的 Visualizer 和封面：一支陪伴歌曲的视频，一张介绍歌曲的图。', oQueFiz: '我负责视觉特效、Visualizer 的动态设计和封面。' },
      creditos: [
        { rotulo: '艺人', valor: 'Anjo005' },
        { rotulo: '我的职责', valor: '视觉特效、动态设计和封面' },
        { rotulo: '交付内容', valor: 'Visualizer 和封面' },
      ],
    },
    'clipe-eu-sou-coyote': {
      titulo: 'Eu Sou Coyote 音乐录影带',
      cliente: 'MC Max da CT 和 Loko Mooca',
      funcao: '剪辑、特效与调色',
      texto: {
        contexto: 'MC Max da CT 和 Loko Mooca 为 Bigode da Mooca Records 推出的音乐录影带。',
        oQueFiz: '我用 DaVinci Resolve 剪辑了这支音乐录影带：卡点剪辑、对口型、用自制 LUT 调色，并在 Fusion 中做特效，包括闪光、推近、慢动作、镜头抖动和随节拍出现的标题动画。',
      },
      creditos: [
        { rotulo: '艺人', valor: 'MC Max da CT 和 Loko Mooca' },
        { rotulo: '曲目', valor: 'Eu Sou Coyote' },
        { rotulo: '音乐制作', valor: 'RaffTheRaff' },
        { rotulo: '厂牌', valor: 'Bigode da Mooca Records' },
        { rotulo: '我的职责', valor: '在 DaVinci Resolve 中卡点剪辑、对口型、调色和特效' },
      ],
    },
    'clipe-sopranos': {
      titulo: 'Sopranos 音乐录影带',
      cliente: 'Azam 和 OG Rich',
      funcao: '剪辑与特效',
      texto: {
        contexto: 'Azam 和 OG Rich 的歌曲 Sopranos 的 MV，画面引用了与歌曲同名的剧集。',
        oQueFiz: '我用 DaVinci Resolve 剪辑了这支音乐录影带：随节拍切换的分屏、《黑道家族》字体的文字，以及在 Fusion 中制作的特效。',
      },
      creditos: [
        { rotulo: '艺人', valor: 'Azam 和 OG Rich' },
        { rotulo: '曲目', valor: 'Sopranos' },
        { rotulo: '我的职责', valor: '在 DaVinci Resolve 中剪辑、卡点分屏和特效' },
      ],
    },
    'videos-whynot-lab': {
      titulo: 'WHYNOT LAB 宣传视频',
      funcao: '出镜、剪辑与动态设计',
      texto: {
        contexto: '宣传我正在开发的 DAW WHYNOT LAB 的竖屏视频。',
        oQueFiz: '视频由我出镜。剪辑中有 3D 的应用界面、字体设计、字幕和调色。第二支视频完全在 After Effects 中重做。',
      },
      creditos: [
        { rotulo: '格式', valor: 'TikTok 和 Reels 竖屏视频' },
        { rotulo: '我的职责', valor: '出镜、剪辑、调色、动态设计和字幕' },
      ],
    },
    'reels-hora-bolas': {
      titulo: 'Hora Bolas 动态设计 Reels',
      cliente: 'Hora Bolas Club',
      funcao: '动态设计与剪辑',
      texto: {
        contexto: '为位于拉夫拉斯（米纳斯吉拉斯州）的 Hora Bolas Club 制作的两支 Reels：台球、桌上足球、飞镖、周二卡拉 OK、汉堡和畅饮 Chopp。',
        oQueFiz: '我负责动态设计和卡点剪辑。第一支有动态文字、3D 卡片和在节拍高潮出现的标志。第二支在 After Effects 中制作，围绕品牌的时钟展开：“现在几点？”。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Hora Bolas Club，拉夫拉斯（米纳斯吉拉斯州）' },
        { rotulo: '格式', valor: '两支竖屏 Reels' },
        { rotulo: '音乐', valor: 'Baile Noturno，WHYNOT LAB 出品' },
        { rotulo: '我的职责', valor: '动态设计和卡点剪辑' },
      ],
    },
    'campanhas-hora-bolas': {
      titulo: 'Hora Bolas 推广系列',
      cliente: 'Hora Bolas Club',
      funcao: '动态设计与剪辑',
      texto: {
        contexto: '为位于拉夫拉斯（米纳斯吉拉斯州）的 Hora Bolas Club 制作的推广 Reels：有现场音乐的跨年夜、年终聚会、当月寿星，以及“不是治疗，但很治愈”这支。',
        oQueFiz: '我负责每支作品的动态设计和剪辑，包括动态文字、卡片和私信订位的引导。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Hora Bolas Club，拉夫拉斯（米纳斯吉拉斯州）' },
        { rotulo: '格式', valor: '竖屏 Reels' },
        { rotulo: '作品', valor: '2027 跨年夜、年终聚会、当月寿星和“不是治疗”' },
      ],
    },
    'agenda-aberta': {
      titulo: '档期开放',
      funcao: '剪辑与动态设计',
      texto: {
        contexto: '展示我剪辑、调色并制作特效的音乐录影带，用来开放新的档期。',
        oQueFiz: '我用 Coyote、Krueger、Tony Soprano、300 por Hora、Rockstar 和 Forza 的片段，加上 WHYNOT LAB 和 Hora Bolas 的动态设计，剪成这支作品集。',
      },
      creditos: [
        { rotulo: '格式', valor: '竖屏 Reel' },
        { rotulo: '音乐', valor: 'Nikki Sixx（Azam、DJ Beco）' },
      ],
    },
    'live-gta6': {
      titulo: 'GTA 6 直播',
      funcao: '主持、直播与剪辑',
      texto: {
        contexto: '在 GTA 6 发售时进行的马拉松直播，用 Xbox Series S 游玩。',
        oQueFiz: '我主持了直播，并剪辑了带章节的长视频、主短视频、合集和 TikTok。',
      },
      creditos: [{ rotulo: '格式', valor: '直播、长视频、短视频和合集' }],
    },
    'fashion-film-human-error': {
      titulo: 'HUMAN ERROR 时装短片',
      funcao: '剪辑、调色、故障特效与声音',
      texto: {
        contexto: '为一个毕业设计拍摄的牛仔时装短片，分三幕：控制、失误和自由。',
        oQueFiz: '我剪辑了这部短片，为每一幕调色，制作了第二幕的故障特效和声音。',
      },
      creditos: [
        { rotulo: '格式', valor: '三幕时装短片' },
        { rotulo: '我的职责', valor: '剪辑、调色、故障特效与声音' },
      ],
    },
    'reels-rabelo-design': {
      titulo: 'Rabelo Design Reels',
      cliente: 'Rabelo Design',
      funcao: '剪辑与动态设计',
      texto: {
        contexto: '为定制木作工坊 Rabelo Design 的 Instagram 制作的 Reels：从工坊到客户家中的过程、一件定制边柜，以及打开时会亮灯的边柜箱体。',
        oQueFiz: '我剪辑了这些 Reels。两支有屏幕标题，一支只用画面讲述，结尾都有品牌签名。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Rabelo Design' },
        { rotulo: '格式', valor: '竖屏 Reels' },
      ],
    },
    'podcast-opiniao-segura-laad': {
      titulo: 'Opinião Segura 播客 LAAD 特辑',
      cliente: 'Podcast Opinião Segura',
      funcao: '剪辑和人名条',
      texto: {
        contexto: 'Opinião Segura 播客在 LAAD Security & Milipol Brazil 2026 录制的特别节目。',
        oQueFiz: '我剪辑了这一期节目，并为每位嘉宾制作了人名条（lower thirds）。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Podcast Opinião Segura' },
        { rotulo: '我的职责', valor: '节目剪辑和人名条制作' },
      ],
    },
    'youtube-constance-silksong': {
      titulo: 'Constance superou Silksong?',
      funcao: '剪辑、动态设计和出镜主持',
      texto: { contexto: '一支 YouTube 视频，比较 Constance 和 Silksong 两款游戏。标题提问：Constance 超越 Silksong 了吗？', oQueFiz: '我负责剪辑和动态设计，并出镜主持这支视频。' },
      creditos: [{ rotulo: '我的职责', valor: '剪辑、动态设计和出镜主持' }],
    },
    'ugc-com-ia': {
      titulo: 'AI UGC 视频',
      funcao: '生成式 AI 制作和剪辑',
      texto: { contexto: 'UGC 风格的视频：由角色介绍天然食材。', oQueFiz: '我用生成式 AI 制作了这些视频并完成剪辑。' },
      creditos: [{ rotulo: '形式', valor: '竖版 UGC 视频' }],
    },
    'criativos-direct-response': {
      titulo: '直接响应广告素材',
      funcao: 'AI 虚拟形象的 VSL 和 UGC',
      texto: { contexto: '为美国市场制作的英文销售素材，使用 AI 制作的虚拟形象。', oQueFiz: '我用 AI 生成配音、虚拟形象和对口型，并在 Premiere 中剪辑，句末硬切。' },
      creditos: [
        { rotulo: '格式', valor: '面向美国市场的英文竖屏广告' },
        { rotulo: '我的职责', valor: 'AI 配音、虚拟形象、对口型和剪辑' },
      ],
    },
    'site-ohc-motors': {
      titulo: 'OHC Motors 网站',
      cliente: 'OHC Motors',
      funcao: '设计与开发',
      texto: { contexto: 'OHC Motors 在圣保罗生产运动方向盘、格栅和配件。网站展示产品目录，帮助客户确认与车型是否兼容，并通过 WhatsApp 下单。', oQueFiz: '我设计并开发了这个随滚动展开的网站，开场是一个 3D 方向盘，覆盖手机端和桌面端。' },
      creditos: [
        { rotulo: '客户', valor: 'OHC Motors' },
        { rotulo: '我的职责', valor: '网站设计与开发' },
      ],
    },
    'reel-site-sob-medida': {
      titulo: '定制网站宣传短片',
      cliente: 'WhyNot Visuals',
      funcao: '剪辑和动态设计',
      texto: {
        contexto: 'WhyNot Visuals 的宣传短片，展示我们制作的网站：OHC Motors、Passem a Respeitar 和 MH Phones。',
        oQueFiz: '我负责这支短片的剪辑和动态设计。',
      },
      creditos: [
        { rotulo: '品牌', valor: 'WhyNot Visuals' },
        { rotulo: '形式', valor: '竖版短片' },
      ],
    },
    'site-rabelo-design': {
      titulo: 'Rabelo Design 网站',
      cliente: 'Rabelo Design',
      funcao: '设计与开发',
      texto: {
        contexto: '位于恩布达斯阿尔特斯的木作工坊 Rabelo Design 的网站，有随滚动切换的 3D 家具展示、可筛选的作品集、前后对比，以及带购物袋和订单的商店。',
        oQueFiz: '我设计并开发了网站、3D 展示、商店和订单面板。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Rabelo Design' },
        { rotulo: '我的职责', valor: '网站与商店的设计和开发' },
      ],
    },
    'site-whynot': {
      titulo: 'WHYNOT 网站',
      funcao: '设计与开发',
      texto: {
        contexto: 'WHYNOT LAB 和 WHYNOT DJ 的网站，提供各版本下载和每个测试版的更新内容。',
        oQueFiz: '我设计并开发了这个网站，包括直接下载、每个应用的页面、每个版本的更新内容，以及页面背后随滚动穿越的 3D 工作室。',
      },
      creditos: [
        { rotulo: '品牌', valor: 'WHYNOT LAB 和 WHYNOT DJ' },
        { rotulo: '我的职责', valor: '网站设计与开发' },
      ],
    },
    'site-passem-a-respeitar': {
      titulo: 'Passem a Respeitar 网站',
      cliente: 'Passem a Respeitar',
      funcao: '设计与开发',
      texto: { contexto: 'Santxx 与 Ch3fe 的 EP Passem a Respeitar 的网站，由 WhyNot Visuals 出品。网站介绍这个项目，并销售按订单制作的 T 恤。', oQueFiz: '我设计并开发了这个网站：VHS 风格的开场，带 REC 标志和时间码，以及按邮编计算运费的 T 恤购买流程。' },
      creditos: [{ rotulo: '我的职责', valor: '网站设计与开发' }],
    },
    'site-mh-phones': {
      titulo: 'MH Phones 网站',
      cliente: 'MH Phones',
      funcao: '设计与开发',
      texto: { contexto: 'MH Phones 位于圣保罗 Mooca 区，销售全新未拆封、CPO 和二手 iPhone。客户可以在网站上查看 3D 机型，并通过 WhatsApp 联系门店。', oQueFiz: '我设计并开发了这个网站，包括 3D 机型展示和按设备类型划分的目录。' },
      creditos: [
        { rotulo: '客户', valor: 'MH Phones' },
        { rotulo: '我的职责', valor: '网站设计与开发' },
      ],
    },
    'anuncio-ohc-ia': {
      titulo: 'OHC Motors AI 广告',
      cliente: 'OHC Motors',
      funcao: '生成式 AI 视频',
      texto: { contexto: '为运动方向盘制造商 OHC Motors 制作的竖版广告，方向盘是主角。', oQueFiz: '我用生成式 AI 制作了这支视频。' },
      creditos: [{ rotulo: '客户', valor: 'OHC Motors' }],
    },
    'historia-ilustrada-ia': {
      titulo: 'AI 插画故事',
      funcao: '生成式 AI 视频',
      texto: { contexto: '用英文讲述的真实罪案故事，配以动态插画：指向凶手的线索是一棵树。', oQueFiz: '我用生成式 AI 制作了这支视频。' },
      creditos: [{ rotulo: '形式', valor: '竖版视频' }],
    },
    'vsl-e-anuncios': {
      titulo: 'VSL 和广告',
      funcao: '剪辑',
      texto: { contexto: '两支销售视频。英文 VSL 介绍一项面向企业的内容服务，竖版广告销售一款 BMW 方向盘。', oQueFiz: '两支视频都由我剪辑。VSL 中，我为口播加上字幕、动画和辅助画面；广告中，产品和价格留在画面上。' },
      creditos: [{ rotulo: '形式', valor: '口播 VSL 和竖版广告' }],
    },
    'videos-para-redes': {
      titulo: '社交媒体视频',
      cliente: 'OHC Motors 与 Hora Bolas Club',
      funcao: '剪辑',
      texto: {
        contexto: '社交媒体竖版视频：OHC Motors 活动上的一辆奥迪，以及在 Hora Bolas Club 调制的一杯饮品。',
        oQueFiz: '我剪辑了这些视频。',
      },
      creditos: [
        { rotulo: '客户', valor: 'OHC Motors（活动上的奥迪）与 Hora Bolas Club（饮品）' },
        { rotulo: '形式', valor: '竖版视频' },
      ],
    },
    'hora-bolas-club': {
      titulo: 'Hora Bolas Club',
      cliente: 'Hora Bolas Club',
      funcao: '社交媒体设计和摄影',
      texto: {
        contexto: 'Hora Bolas Club 是位于米纳斯吉拉斯州拉夫拉斯（Lavras）的一家台球酒吧。海报邀请大家来看足球、喝 open Chopp（生啤畅饮）、唱卡拉 OK 和打台球；照片展示饮品和小吃。',
        oQueFiz: '我设计了活动海报，并拍摄了饮品和小吃的照片。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Hora Bolas Club，Lavras（MG）' },
        { rotulo: '交付内容', valor: '社交媒体设计和产品照片' },
      ],
    },
    'hora-bolas-rebranding': {
      titulo: 'Hora Bolas 品牌重塑',
      cliente: 'Hora Bolas Club',
      funcao: '品牌重塑和社交媒体',
      texto: {
        contexto: '为米纳斯吉拉斯州拉夫拉斯（Lavras）的台球酒吧 Hora Bolas Club 打造的新品牌，用于菜单和社交媒体。',
        oQueFiz: '我设计了新标志：一只时钟，用台球表示钟点，用球杆作指针。我还设计了菜单，并负责社交媒体运营。',
        resultado: '社交媒体每月触达 30 万人。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Hora Bolas Club，Lavras（MG）' },
        { rotulo: '交付内容', valor: '标志、菜单和社交媒体' },
      ],
    },
    'ohc-vai-pra-pista': {
      titulo: 'A OHC Motors vai pra pista',
      cliente: 'OHC Motors',
      funcao: '艺术指导',
      texto: { contexto: '一组轮播图，告诉 OHC Motors 的粉丝：品牌将亮相圣保罗州伊塔蒂巴（Itatiba）SPID Dragway 的 Race100200 Fight。', oQueFiz: '我负责这组轮播图的艺术指导。' },
      creditos: [
        { rotulo: '客户', valor: 'OHC Motors' },
        { rotulo: '交付内容', valor: 'Instagram 轮播图' },
      ],
    },
    'pecas-de-direcao-de-arte': {
      titulo: '艺术指导作品',
      funcao: '艺术指导',
      texto: {
        contexto: '两件作品：OHC Motors 的海报“Personalize o seu carro agora!”（立即定制你的爱车！），画面是一个奥迪方向盘；以及一张有相机和麦克风的杂志风格照片。',
        oQueFiz: '我负责这两件作品的艺术指导。',
      },
      creditos: [{ rotulo: '作品', valor: 'OHC Motors 奥迪方向盘海报和一张杂志风格照片' }],
    },
    eventos: {
      titulo: '活动',
      funcao: '展台、摄像、采访和摄影',
      texto: {
        contexto: 'OHC Motors 的展台制作，以及活动报道：Eletrocar Show、Cena 2K25 和 LAAD Defence & Security 2026。',
        oQueFiz: '我制作了 OHC 的展台。在 Eletrocar Show 负责摄像和采访；在 Cena 2K25 和 LAAD 2026 负责摄像和摄影。',
      },
      creditos: [
        { rotulo: '展台制作', valor: 'OHC Motors' },
        { rotulo: 'Eletrocar Show（6 月）', valor: '摄像和采访' },
        { rotulo: 'Cena 2K25（11 月）', valor: '摄像和摄影' },
        { rotulo: 'LAAD Defence & Security 2026（4 月）', valor: '摄像和摄影' },
      ],
    },
    'fotografia-e-cor': {
      titulo: '摄影与调色',
      funcao: '摄影与调色',
      texto: { contexto: '赛道活动、展会、美食、婚礼和影棚的照片。', oQueFiz: '我负责拍摄和调色。' },
      creditos: [{ rotulo: '我的职责', valor: '摄影与调色' }],
    },
    'app-contas-rabelo': {
      titulo: '工坊账单',
      cliente: 'Rabelo Design',
      funcao: '开发一款应付和应收账款应用',
      texto: {
        contexto: '为木作工坊 Rabelo Design 开发的应付和应收账款应用，有浅色和深色模式。截图里是示例账单，没有公司的真实数据。',
        oQueFiz: '我开发了这个应用：应付账款分为已逾期、今天到期和近几天到期，每笔都有“已付款”按钮。还有按工程的应收账款、月度汇总、逐月对比、员工打卡和合同。每天早上 8 点，到期的账单会发送到 Telegram。',
      },
      creditos: [
        { rotulo: '客户', valor: 'Rabelo Design' },
        { rotulo: '平台', valor: '网页，可安装到手机' },
      ],
    },
    'app-whynot-lab': {
      titulo: 'WHYNOT LAB',
      funcao: '开发一款 DAW',
      texto: { contexto: '用于制作 trap 和原创音乐的 DAW，拥有自己的视觉风格。', oQueFiz: '我开发了这款 DAW：channel rack、钢琴卷帘、播放列表、混音台、VST3 插件、AI 分轨、自动更新，以及导出 MP3、MIDI 和分轨。测试版在 WHYNOT 网站上免费下载。' },
      creditos: [
        { rotulo: '平台', valor: 'Windows、Mac 和 Android' },
        { rotulo: '开发工具', valor: 'C++、JUCE 和 Tracktion Engine' },
        { rotulo: '许可证', valor: '开源（AGPL-3.0）' },
      ],
    },
    'app-whynot-dj': {
      titulo: 'WHYNOT DJ',
      funcao: '开发一款 DJ 应用',
      texto: { contexto: '采用 WHYNOT LAB 视觉风格的 DJ 应用。', oQueFiz: '我开发了这个应用：两个唱盘，三频波形，载入歌曲时自动检测 BPM 和调性，同步、调性锁定、AUTO DJ、导出到 rekordbox、8 格采样器和 MIDI 控制器支持。可以在 WHYNOT 网站下载。' },
      creditos: [
        { rotulo: '平台', valor: 'Windows' },
        { rotulo: '开发工具', valor: 'C++ 和 JUCE' },
      ],
    },
    'app-cortes-da-live': {
      titulo: 'Cortes da Live',
      funcao: '开发一款切片应用',
      texto: { contexto: '把直播录像做成带字幕的竖屏切片的应用，可直接发到 Reels 和 TikTok。', oQueFiz: '我开发了这个应用：它找出最精彩的片段，按类型整理切片，并为每段写好标题和理由。它也能从 YouTube 链接剪辑播客，竖屏画面会跟随正在说话的人。' },
      creditos: [
        { rotulo: '平台', valor: 'Windows' },
        { rotulo: '切片格式', valor: '9:16 竖屏，带字幕' },
      ],
    },
    'app-baixador': {
      titulo: 'Baixador',
      funcao: '开发一款应用',
      texto: { contexto: '通过链接下载 MP4 视频或 MP3 音频的应用和浏览器扩展。', oQueFiz: '我开发了这个应用：链接队列、整个播放列表、画质选择，以及供 AI 助手使用的命令行。扩展可用于 Windows 和 Mac 上的 Chrome、Edge、Brave、Opera 和 Firefox。' },
      creditos: [{ rotulo: '平台', valor: 'Windows；Mac 上可用浏览器扩展' }],
    },
    'app-jarvis': {
      titulo: 'Jarvis',
      funcao: '开发一款语音助手',
      texto: {
        contexto: '跟踪我的 Claude Code 会话的语音助手。',
        oQueFiz: '我开发了这个应用：会话结束时它会说出来并总结做了什么，可以用语音或点击来批准请求，也能回答简单的问题。用 “Hey Jarvis” 或 F2 唤醒。',
      },
      creditos: [
        { rotulo: '平台', valor: 'Windows' },
        { rotulo: '开发工具', valor: 'Electron、Whisper 和 Claude' },
      ],
    },
  },
};

/** Por slug do serviço em português */
export const servicosEm: Record<Traduzido, Record<string, TraducaoServico>> = {
  en: {
    'editor-de-video': {
      nome: 'Video editing',
      titulo: 'Video editor in São Paulo, Brazil',
      tituloSeo: 'Video editor in São Paulo, Brazil (also remote)',
      descricao: 'Video editing for YouTube, talking head, music videos, VSLs, podcasts and social media. Paulo Rabelo, editor in São Paulo, also remote.',
      texto: ['For 4 years I have edited long-form YouTube and talking head content, with creative direction alongside scriptwriters.', 'I also edit music videos, VSLs, ads, podcasts and vertical videos for social media.', 'I work in São Paulo and remotely.'],
    },
    'motion-design-e-vfx': {
      nome: 'Motion design and VFX',
      titulo: 'Motion design and VFX',
      tituloSeo: 'Motion design and VFX for music videos, YouTube and brands',
      descricao: 'Motion design and visual effects for music videos, visualizers, YouTube videos and lower thirds. Portfolio of Paulo Rabelo, São Paulo.',
      texto: ['I do motion design and visual effects for music videos, visualizers and YouTube videos.', 'For podcasts and interviews, I create the lower thirds that introduce each guest.'],
    },
    'color-grading': {
      nome: 'Color grading',
      titulo: 'Color grading',
      tituloSeo: 'Color grading for music videos and photos',
      descricao: 'Color grading for music videos and photo color correction. Work by Paulo Rabelo, editor and colorist in São Paulo.',
      texto: ['I grade music videos and color the photos I take.', 'I studied color grading at Alura.'],
    },
    'video-com-ia': {
      nome: 'AI video',
      titulo: 'Generative AI video',
      tituloSeo: 'Generative AI video: UGC, ads and stories',
      descricao: 'Videos made with generative AI: UGC, ads and illustrated stories. Every piece made with AI is labeled as such.',
      texto: ['I create videos with generative AI: UGC, ads and illustrated stories, edited at the end.', 'I use tools like Higgsfield. Every piece made with AI is shown here with the "Made with AI" label.'],
    },
    'direct-response': {
      nome: 'Direct response',
      titulo: 'Direct response creatives',
      tituloSeo: 'Direct response creatives: VSL, UGC and AI avatars',
      descricao: 'English-language sales creatives for the US market: VSLs, UGC and AI avatar ads, in variation batches. Paulo Rabelo, São Paulo.',
      texto: [
        'I make English-language sales creatives for the US market, with VSLs, UGC and AI-made avatars.',
        'I generate the AI voice, the avatar and the lip sync, and I edit with hard cuts at the end of each sentence, split screen and floating avatar.',
        'I also make direct response ads in Portuguese, like the one for WHYNOT LAB: objection, demo, price and call to action.',
        'I build variation batches (new hook, visual hook, another avatar, stacked hooks) to find which version holds attention and sells best.',
      ],
    },
    'criacao-de-sites': {
      nome: 'Websites',
      titulo: 'Custom websites',
      tituloSeo: 'Custom website design and build',
      descricao: 'Custom website design and build: OHC Motors, Rabelo Design, WHYNOT, Passem a Respeitar and MH Phones. Paulo Rabelo, WhyNot Visuals.',
      texto: ['I design and build custom websites through WhyNot Visuals, the audiovisual and marketing company I founded.', 'Live now: OHC Motors, Rabelo Design, with a shop and a 3D showcase, WHYNOT, Passem a Respeitar and MH Phones.'],
    },
    'criacao-de-apps': {
      nome: 'Apps',
      titulo: 'App development',
      tituloSeo: 'App development for desktop, phone and web',
      descricao: 'Apps I built for Windows, Mac, Android and the web: the WHYNOT LAB DAW, WHYNOT DJ, Cortes da Live and finance apps. Paulo Rabelo, São Paulo.',
      texto: [
        'I build apps for my audio and video work and for businesses.',
        'For audio and video: the open source WHYNOT LAB DAW, on Windows, Mac and Android, the WHYNOT DJ app, Cortes da Live, which makes vertical clips from livestreams, and Baixador.',
        'For businesses, on the web: bills to pay and to receive for the Rabelo Design furniture workshop, and a finance app with an open demo.',
      ],
    },
    'social-media-e-direcao-de-arte': {
      nome: 'Social media and art direction',
      titulo: 'Social media and art direction',
      tituloSeo: 'Social media and art direction for brands',
      descricao: 'Art direction and social media: rebrands, event artwork, carousels and vertical videos. Hora Bolas Club at 300,000 monthly reach.',
      texto: ['I do art direction and social media: rebrands, event artwork, carousels and vertical videos.', 'At Hora Bolas Club, in Lavras, Minas Gerais, the rebrand with social media reached 300,000 people a month.', 'I am the art director of OHC Motors and WhyNot Records.'],
    },
    fotografia: {
      nome: 'Photography',
      titulo: 'Photography',
      tituloSeo: 'Event, food and studio photography',
      descricao: 'Photography of events, trade fairs, food, weddings and studio sessions, color graded by me. Paulo Rabelo, São Paulo.',
      texto: ['I photograph events, trade fairs, food, weddings and studio sessions, and I color the photos myself.'],
    },
    'edicao-de-podcast': {
      nome: 'Podcast editing',
      titulo: 'Podcast editing',
      tituloSeo: 'Video podcast editing with lower thirds',
      descricao: 'Video podcast editing with lower thirds for each guest. Example: Podcast Opinião Segura at LAAD Security & Milipol Brazil 2026.',
      texto: ['I edit video podcasts and create the lower thirds that introduce each guest.', 'Example: the special episode of the Opinião Segura podcast at LAAD Security & Milipol Brazil 2026.'],
    },
  },
  es: {
    'editor-de-video': {
      nome: 'Edición de vídeo',
      titulo: 'Editor de vídeo en São Paulo, Brasil',
      tituloSeo: 'Editor de vídeo en São Paulo, Brasil (también en remoto)',
      descricao: 'Edición de vídeo para YouTube, talking head, videoclips, VSL, podcasts y redes sociales. Paulo Rabelo, editor en São Paulo, también en remoto.',
      texto: ['Desde hace 4 años edito contenido long-form para YouTube y talking head, con dirección creativa junto a guionistas.', 'También edito videoclips, VSL, anuncios, podcasts y vídeos verticales para redes sociales.', 'Trabajo en São Paulo y en remoto.'],
    },
    'motion-design-e-vfx': {
      nome: 'Motion design y VFX',
      titulo: 'Motion design y VFX',
      tituloSeo: 'Motion design y VFX para videoclips, YouTube y marcas',
      descricao: 'Motion design y efectos visuales para videoclips, visualizers, vídeos de YouTube y lower thirds. Portafolio de Paulo Rabelo, São Paulo.',
      texto: ['Hago motion design y efectos visuales para videoclips, visualizers y vídeos de YouTube.', 'En podcasts y entrevistas, creo los lower thirds que presentan a cada invitado.'],
    },
    'color-grading': {
      nome: 'Color grading',
      titulo: 'Color grading',
      tituloSeo: 'Color grading de videoclips y fotos',
      descricao: 'Color grading de videoclips y corrección de color de fotos. Trabajos de Paulo Rabelo, editor y colorista en São Paulo.',
      texto: ['Hago el color de videoclips y de las fotos que tomo.', 'Estudié color grading en Alura.'],
    },
    'video-com-ia': {
      nome: 'Vídeo con IA',
      titulo: 'Vídeo con IA generativa',
      tituloSeo: 'Vídeo con IA generativa: UGC, anuncios e historias',
      descricao: 'Vídeos creados con IA generativa: UGC, anuncios e historias ilustradas. Todo trabajo hecho con IA aparece identificado.',
      texto: ['Creo vídeos con IA generativa: UGC, anuncios e historias ilustradas, con edición al final.', 'Uso herramientas como Higgsfield. Todo trabajo hecho con IA aparece aquí con la etiqueta "Hecho con IA".'],
    },
    'direct-response': {
      nome: 'Direct response',
      titulo: 'Creatividades de direct response',
      tituloSeo: 'Creatividades de direct response: VSL, UGC y avatar de IA',
      descricao: 'Creatividades de venta en inglés para el mercado estadounidense: VSL, UGC y anuncios con avatar de IA, en tandas de variaciones. Paulo Rabelo.',
      texto: [
        'Hago creatividades de venta en inglés para el mercado estadounidense, con VSL, UGC y avatar hecho con IA.',
        'Genero la voz con IA, el avatar y el lip sync, y edito con corte seco al final de la frase, pantalla dividida y avatar flotante.',
        'También hago anuncios de respuesta directa en portugués, como el de WHYNOT LAB: objeción, demostración, precio y llamada.',
        'Armo tandas de variaciones (hook nuevo, hook visual, otro avatar, hooks apilados) para descubrir qué versión retiene y vende más.',
      ],
    },
    'criacao-de-sites': {
      nome: 'Sitios web',
      titulo: 'Sitios web a medida',
      tituloSeo: 'Diseño e implementación de sitios web a medida',
      descricao: 'Diseño e implementación de sitios web a medida: OHC Motors, Rabelo Design, WHYNOT, Passem a Respeitar y MH Phones. Paulo Rabelo, WhyNot Visuals.',
      texto: ['Diseño e implemento sitios web a medida con WhyNot Visuals, empresa de audiovisual y marketing que fundé.', 'En línea: OHC Motors, Rabelo Design, con tienda y vitrina 3D, WHYNOT, Passem a Respeitar y MH Phones.'],
    },
    'criacao-de-apps': {
      nome: 'Apps',
      titulo: 'Creación de apps',
      tituloSeo: 'Creación de apps para ordenador, móvil y web',
      descricao: 'Apps que creé para Windows, Mac, Android y web: la DAW WHYNOT LAB, WHYNOT DJ, Cortes da Live y apps financieras. Paulo Rabelo, São Paulo.',
      texto: [
        'Creo apps para mi trabajo con audio y vídeo y para empresas.',
        'Para audio y vídeo: la DAW de código abierto WHYNOT LAB, en Windows, Mac y Android, la app de DJ WHYNOT DJ, Cortes da Live, que genera clips verticales de directos, y Baixador.',
        'Para empresas, en la web: las cuentas por pagar y por cobrar de la carpintería Rabelo Design y una app financiera con demostración abierta.',
      ],
    },
    'social-media-e-direcao-de-arte': {
      nome: 'Redes sociales y dirección de arte',
      titulo: 'Redes sociales y dirección de arte',
      tituloSeo: 'Redes sociales y dirección de arte para marcas',
      descricao: 'Dirección de arte y redes sociales: rebranding, artes de eventos, carruseles y vídeos verticales. Hora Bolas Club con un alcance mensual de 300 mil.',
      texto: ['Hago dirección de arte y redes sociales: rebranding, artes de eventos, carruseles y vídeos verticales.', 'En Hora Bolas Club, en Lavras, Minas Gerais, el rebranding con redes sociales llegó a un alcance mensual de 300 mil.', 'Soy director de arte de OHC Motors y de WhyNot Records.'],
    },
    fotografia: {
      nome: 'Fotografía',
      titulo: 'Fotografía',
      tituloSeo: 'Fotografía de eventos, gastronomía y estudio',
      descricao: 'Fotografía de eventos, ferias, gastronomía, bodas y estudio, con la corrección de color hecha por mí. Paulo Rabelo, São Paulo.',
      texto: ['Fotografío eventos, ferias, gastronomía, bodas y estudio, y hago el color de las fotos.'],
    },
    'edicao-de-podcast': {
      nome: 'Edición de podcast',
      titulo: 'Edición de podcast',
      tituloSeo: 'Edición de podcast en vídeo con lower thirds',
      descricao: 'Montaje de podcast en vídeo con lower thirds de los invitados. Ejemplo: Podcast Opinião Segura en LAAD Security & Milipol Brazil 2026.',
      texto: ['Monto podcasts en vídeo y creo los lower thirds que presentan a cada invitado.', 'Ejemplo: la edición especial del podcast Opinião Segura en LAAD Security & Milipol Brazil 2026.'],
    },
  },
  zh: {
    'editor-de-video': {
      nome: '视频剪辑',
      titulo: '巴西圣保罗视频剪辑师',
      tituloSeo: '巴西圣保罗视频剪辑师（可远程）',
      descricao: '为 YouTube、口播、MV、VSL、播客和社交媒体剪辑视频。Paulo Rabelo，圣保罗的剪辑师，也可远程合作。',
      texto: ['四年来，我为 YouTube 剪辑长视频和口播内容，并与编剧一起负责创意方向。', '我也剪辑 MV、VSL、广告、播客和社交媒体竖版视频。', '我在圣保罗工作，也接受远程合作。'],
    },
    'motion-design-e-vfx': {
      nome: '动态设计与视觉特效',
      titulo: '动态设计与视觉特效',
      tituloSeo: '为 MV、YouTube 和品牌制作动态设计与视觉特效',
      descricao: '为 MV、Visualizer、YouTube 视频制作动态设计和视觉特效，以及人名条。Paulo Rabelo 作品集，圣保罗。',
      texto: ['我为 MV、Visualizer 和 YouTube 视频制作动态设计和视觉特效。', '在播客和访谈中，我制作介绍每位嘉宾的人名条。'],
    },
    'color-grading': {
      nome: '调色',
      titulo: '调色',
      tituloSeo: 'MV 和照片调色',
      descricao: 'MV 调色和照片调色。Paulo Rabelo 的作品，圣保罗的剪辑师和调色师。',
      texto: ['我为 MV 调色，也为自己拍摄的照片调色。', '我在 Alura 学习过调色。'],
    },
    'video-com-ia': {
      nome: 'AI 视频',
      titulo: '生成式 AI 视频',
      tituloSeo: '生成式 AI 视频：UGC、广告和故事',
      descricao: '用生成式 AI 制作的视频：UGC、广告和插画故事。所有 AI 制作的作品都会明确标注。',
      texto: ['我用生成式 AI 制作视频：UGC、广告和插画故事，最后再进行剪辑。', '我使用 Higgsfield 等工具。所有 AI 制作的作品在这里都带有“AI 制作”标签。'],
    },
    'direct-response': {
      nome: '直接响应',
      titulo: '直接响应广告素材',
      tituloSeo: '直接响应广告素材：VSL、UGC 和 AI 虚拟形象',
      descricao: '为美国市场制作的英文销售素材：VSL、UGC 和 AI 虚拟形象广告，按多版本批量测试。Paulo Rabelo，圣保罗。',
      texto: [
        '我为美国市场制作英文销售素材，包括 VSL、UGC 和 AI 制作的虚拟形象。',
        '我用 AI 生成配音、虚拟形象和对口型，剪辑时句末硬切，并使用分屏和悬浮虚拟形象。',
        '我也制作葡萄牙语的直接响应广告，例如 WHYNOT LAB 的那支：质疑、演示、价格和行动号召。',
        '我会做多版本测试（新开场钩子、视觉钩子、换虚拟形象、叠加钩子），找出最能留住观众、卖得最好的版本。',
      ],
    },
    'criacao-de-sites': {
      nome: '网站',
      titulo: '定制网站',
      tituloSeo: '定制网站设计与开发',
      descricao: '定制网站的设计与开发：OHC Motors、Rabelo Design、WHYNOT、Passem a Respeitar 和 MH Phones。Paulo Rabelo，WhyNot Visuals。',
      texto: ['我通过自己创办的视听与营销公司 WhyNot Visuals 设计并开发定制网站。', '已上线：OHC Motors、带商店和 3D 展示的 Rabelo Design、WHYNOT、Passem a Respeitar 和 MH Phones。'],
    },
    'criacao-de-apps': {
      nome: '应用开发',
      titulo: '应用开发',
      tituloSeo: '电脑、手机和网页应用开发',
      descricao: '我为 Windows、Mac、Android 和网页开发的应用：DAW WHYNOT LAB、WHYNOT DJ、Cortes da Live 和财务应用。Paulo Rabelo，圣保罗。',
      texto: ['我为自己的音频和视频工作以及企业开发应用。', '音频和视频方面：支持 Windows、Mac 和 Android 的开源 DAW WHYNOT LAB、DJ 应用 WHYNOT DJ、把直播做成竖屏切片的 Cortes da Live，以及 Baixador。', '企业方面（网页）：木作工坊 Rabelo Design 的应付和应收账款应用，以及一款带公开演示的财务应用。'],
    },
    'social-media-e-direcao-de-arte': {
      nome: '社交媒体与艺术指导',
      titulo: '社交媒体与艺术指导',
      tituloSeo: '品牌的社交媒体与艺术指导',
      descricao: '艺术指导和社交媒体：品牌重塑、活动海报、轮播图和竖版视频。Hora Bolas Club 每月触达 30 万人。',
      texto: ['我做艺术指导和社交媒体：品牌重塑、活动海报、轮播图和竖版视频。', '在米纳斯吉拉斯州拉夫拉斯的 Hora Bolas Club，品牌重塑加上社交媒体运营，每月触达 30 万人。', '我是 OHC Motors 和 WhyNot Records 的艺术总监。'],
    },
    fotografia: {
      nome: '摄影',
      titulo: '摄影',
      tituloSeo: '活动、美食和影棚摄影',
      descricao: '活动、展会、美食、婚礼和影棚摄影，并由我自己调色。Paulo Rabelo，圣保罗。',
      texto: ['我拍摄活动、展会、美食、婚礼和影棚照片，并亲自为照片调色。'],
    },
    'edicao-de-podcast': {
      nome: '播客剪辑',
      titulo: '播客剪辑',
      tituloSeo: '带人名条的视频播客剪辑',
      descricao: '视频播客剪辑，为每位嘉宾制作人名条。示例：Opinião Segura 播客在 LAAD Security & Milipol Brazil 2026 的特辑。',
      texto: ['我剪辑视频播客，并制作介绍每位嘉宾的人名条。', '示例：Opinião Segura 播客在 LAAD Security & Milipol Brazil 2026 的特别节目。'],
    },
  },
};

/** Legendas das imagens (texto alternativo), pelo texto em português de media.json */
export const legendasEm: Record<Traduzido, Record<string, string>> = {
  en: {
    'App financeiro: o caixa das próximas semanas, com simulação (empresa fictícia)': 'Finance app: cash for the coming weeks, with a simulation (fictional company)',
    'App financeiro no celular: contas de hoje e o que merece atenção (empresa fictícia)': 'Finance app on the phone: today’s bills and what needs attention (fictional company)',
    'App financeiro: tela Hoje, com o que vence, os avisos e a agenda (empresa fictícia)': 'Finance app: Today screen, with what is due, alerts and the calendar (fictional company)',
    'App financeiro: lucro do mês, com a retirada do dono (empresa fictícia)': 'Finance app: monthly profit, with the owner’s withdrawal (fictional company)',
    'App financeiro no celular: resumo do mês por categoria (empresa fictícia)': 'Finance app on the phone: monthly summary by category (fictional company)',
    'Site da Rabelo Design: a oficina em Embu das Artes': 'Rabelo Design website: the workshop in Embu das Artes',
    'Site da Rabelo Design: página de um projeto entregue': 'Rabelo Design website: page of a delivered project',
    'Contas da oficina: contas a pagar separadas em atrasadas, vencem hoje e próximos dias (contas de exemplo)': 'Workshop bills: bills to pay split into overdue, due today and next days (sample bills)',
    'Contas da oficina no celular (contas de exemplo)': 'Workshop bills on the phone (sample bills)',
    'Contas da oficina: o que os clientes vão pagar, por obra (contas de exemplo)': 'Workshop bills: what clients will pay, by job (sample bills)',
    'Contas da oficina: resumo do mês, com o que entrou, saiu e o saldo (contas de exemplo)': 'Workshop bills: monthly summary with money in, money out and balance (sample bills)',
    'Contas da oficina: entrou e saiu mês a mês (contas de exemplo)': 'Workshop bills: money in and out month by month (sample bills)',
    'Site da Rabelo Design: capa com a cadeira em 3D': 'Rabelo Design website: home page with the 3D chair',
    'Site da Rabelo Design: a vitrine troca de móvel com a rolagem': 'Rabelo Design website: the showcase changes furniture as you scroll',
    'Baixador: a extensão de navegador, com vídeo MP4 ou áudio MP3': 'Baixador: the browser extension, with MP4 video or MP3 audio',
    'Site da WHYNOT: os apps em profundidade, no redesign 3D': 'WHYNOT website: the apps in depth, in the 3D redesign',
    'WHYNOT DJ: visual neon com dois decks, mixer, biblioteca, sampler e microfone': 'WHYNOT DJ: neon look with two decks, mixer, library, sampler and microphone',
    'WHYNOT DJ: onda em três faixas': 'WHYNOT DJ: three-band waveform',
    'WHYNOT LAB: piano roll com o painel Ideias': 'WHYNOT LAB: piano roll with the Ideas panel',
    'WHYNOT LAB: sintetizador, camadas': 'WHYNOT LAB: synthesizer, layers',
    'WHYNOT LAB: plugin VST3 no insert do mixer': 'WHYNOT LAB: VST3 plugin on a mixer insert',
    'Site da WHYNOT: página inicial da WHYNOT LAB': 'WHYNOT website: WHYNOT LAB home page',
    'Site da WHYNOT: página do WHYNOT DJ': 'WHYNOT website: WHYNOT DJ page',
    'Jarvis: esfera em espera, tempo de resposta, sessões e pedido de aprovação': 'Jarvis: orb on standby, response time, sessions and an approval request',
    'WHYNOT LAB: mixer': 'WHYNOT LAB: mixer',
    'WHYNOT LAB: channel rack': 'WHYNOT LAB: channel rack',
    'WHYNOT LAB: navegador de sons': 'WHYNOT LAB: sound browser',
    'Cortes da Live: tela de novo corte, com o arquivo da live ou um link do YouTube': 'Cortes da Live: new clip screen, from the livestream file or a YouTube link',
    'Baixador: links, formato MP4 ou MP3 e qualidade': 'Baixador: links, MP4 or MP3 format and quality',
    capa: 'cover art',
    'Porsche 911 preto em evento de pista': 'Black Porsche 911 at a track event',
    'Pistola em estande de feira, luz verde': 'Pistol at a trade fair booth, green light',
    'Hambúrguer empanado com batata': 'Breaded burger with fries',
    'Porção de salgados sobre toalha xadrez amarela': 'Plate of fried snacks on a yellow checkered tablecloth',
    'Noiva jogando o buquê em casamento ao ar livre': 'Bride throwing the bouquet at an outdoor wedding',
    'Rapaz de boné e fone de ouvido em estúdio': 'Young man with a cap and headphones in a studio',
    'Arte: Hoje tem futebol, open Chopp': 'Artwork: soccer today, open Chopp',
    'Arte: Solta a voz, karaokê': 'Artwork: sing it out, karaoke',
    'Arte: O melhor lugar pra jogar sinuca': 'Artwork: the best place to play pool',
    'Foto: porção de salgados': 'Photo: plate of fried snacks',
    'Foto: porção de salgados (vertical)': 'Photo: plate of fried snacks (vertical)',
    'Foto: drink vermelho com morango': 'Photo: red drink with strawberry',
    'Foto: drink amarelo com hortelã': 'Photo: yellow drink with mint',
    'Foto: drink com limão': 'Photo: drink with lime',
    'Logo em relógio do Hora Bolas Bilhar Club': 'Clock logo for Hora Bolas Bilhar Club',
    'Cardápio: capa com o logo e tacos de sinuca': 'Menu: cover with the logo and pool cues',
    'Cardápio: Para jogar junto e Rodada completa': 'Menu: "Para jogar junto" and "Rodada completa" sections',
    'Cardápio: Sabor de boteco e Sobremesas': 'Menu: "Sabor de boteco" and desserts sections',
    'Capa do carrossel A OHC Motors vai pra pista': 'Cover of the carousel A OHC Motors vai pra pista',
    'Arte OHC: Personalize o seu carro agora, volante Audi': 'OHC artwork: customize your car now, Audi steering wheel',
    'Foto editorial: rapaz de óculos laranja cercado de câmeras e microfones': 'Editorial photo: young man in orange glasses surrounded by cameras and microphones',
    'Stand da OHC Motors: tenda e expositor de volantes': 'OHC Motors booth: tent and steering wheel display',
    'Stand da OHC Motors: homem de camisa branca diante do expositor': 'OHC Motors booth: man in a white shirt in front of the display',
    'Grupo posando sob o letreiro Yala': 'Group posing under the Yala sign',
    'Dois rapazes num show com luzes de celular': 'Two young men at a concert with phone lights',
    'Entrevista em painel com marcas Protecta, UR, Flash, Milipol': 'Interview in front of a Protecta, UR, Flash and Milipol backdrop',
  },
  es: {
    'App financeiro: o caixa das próximas semanas, com simulação (empresa fictícia)': 'App financiera: la caja de las próximas semanas, con simulación (empresa ficticia)',
    'App financeiro no celular: contas de hoje e o que merece atenção (empresa fictícia)': 'App financiera en el móvil: cuentas de hoy y lo que merece atención (empresa ficticia)',
    'App financeiro: tela Hoje, com o que vence, os avisos e a agenda (empresa fictícia)': 'App financiera: pantalla Hoy, con lo que vence, los avisos y la agenda (empresa ficticia)',
    'App financeiro: lucro do mês, com a retirada do dono (empresa fictícia)': 'App financiera: beneficio del mes, con el retiro del dueño (empresa ficticia)',
    'App financeiro no celular: resumo do mês por categoria (empresa fictícia)': 'App financiera en el móvil: resumen del mes por categoría (empresa ficticia)',
    'Site da Rabelo Design: a oficina em Embu das Artes': 'Sitio de Rabelo Design: el taller en Embu das Artes',
    'Site da Rabelo Design: página de um projeto entregue': 'Sitio de Rabelo Design: página de un proyecto entregado',
    'Contas da oficina: contas a pagar separadas em atrasadas, vencem hoje e próximos dias (contas de exemplo)': 'Cuentas del taller: cuentas por pagar separadas en atrasadas, vencen hoy y próximos días (cuentas de ejemplo)',
    'Contas da oficina no celular (contas de exemplo)': 'Cuentas del taller en el móvil (cuentas de ejemplo)',
    'Contas da oficina: o que os clientes vão pagar, por obra (contas de exemplo)': 'Cuentas del taller: lo que pagarán los clientes, por obra (cuentas de ejemplo)',
    'Contas da oficina: resumo do mês, com o que entrou, saiu e o saldo (contas de exemplo)': 'Cuentas del taller: resumen del mes, con lo que entró, salió y el saldo (cuentas de ejemplo)',
    'Contas da oficina: entrou e saiu mês a mês (contas de exemplo)': 'Cuentas del taller: entró y salió mes a mes (cuentas de ejemplo)',
    'Site da Rabelo Design: capa com a cadeira em 3D': 'Sitio de Rabelo Design: portada con la silla en 3D',
    'Site da Rabelo Design: a vitrine troca de móvel com a rolagem': 'Sitio de Rabelo Design: la vitrina cambia de mueble con el scroll',
    'Baixador: a extensão de navegador, com vídeo MP4 ou áudio MP3': 'Baixador: la extensión de navegador, con vídeo MP4 o audio MP3',
    'Site da WHYNOT: os apps em profundidade, no redesign 3D': 'Sitio de WHYNOT: las apps en profundidad, en el rediseño 3D',
    'WHYNOT DJ: visual neon com dois decks, mixer, biblioteca, sampler e microfone': 'WHYNOT DJ: estilo neón con dos decks, mezclador, biblioteca, sampler y micrófono',
    'WHYNOT DJ: onda em três faixas': 'WHYNOT DJ: onda en tres bandas',
    'WHYNOT LAB: piano roll com o painel Ideias': 'WHYNOT LAB: piano roll con el panel Ideas',
    'WHYNOT LAB: sintetizador, camadas': 'WHYNOT LAB: sintetizador, capas',
    'WHYNOT LAB: plugin VST3 no insert do mixer': 'WHYNOT LAB: plugin VST3 en un insert del mezclador',
    'Site da WHYNOT: página inicial da WHYNOT LAB': 'Sitio de WHYNOT: página de inicio de WHYNOT LAB',
    'Site da WHYNOT: página do WHYNOT DJ': 'Sitio de WHYNOT: página de WHYNOT DJ',
    'Jarvis: esfera em espera, tempo de resposta, sessões e pedido de aprovação': 'Jarvis: esfera en espera, tiempo de respuesta, sesiones y una solicitud de aprobación',
    'WHYNOT LAB: mixer': 'WHYNOT LAB: mezclador',
    'WHYNOT LAB: channel rack': 'WHYNOT LAB: channel rack',
    'WHYNOT LAB: navegador de sons': 'WHYNOT LAB: navegador de sonidos',
    'Cortes da Live: tela de novo corte, com o arquivo da live ou um link do YouTube': 'Cortes da Live: pantalla de nuevo clip, desde el archivo del directo o un enlace de YouTube',
    'Baixador: links, formato MP4 ou MP3 e qualidade': 'Baixador: enlaces, formato MP4 o MP3 y calidad',
    capa: 'portada',
    'Porsche 911 preto em evento de pista': 'Porsche 911 negro en un evento de pista',
    'Pistola em estande de feira, luz verde': 'Pistola en un stand de feria, luz verde',
    'Hambúrguer empanado com batata': 'Hamburguesa rebozada con patatas fritas',
    'Porção de salgados sobre toalha xadrez amarela': 'Ración de fritos sobre un mantel a cuadros amarillo',
    'Noiva jogando o buquê em casamento ao ar livre': 'Novia lanzando el ramo en una boda al aire libre',
    'Rapaz de boné e fone de ouvido em estúdio': 'Joven con gorra y auriculares en un estudio',
    'Arte: Hoje tem futebol, open Chopp': 'Arte: hoy hay fútbol, open Chopp',
    'Arte: Solta a voz, karaokê': 'Arte: suelta la voz, karaoke',
    'Arte: O melhor lugar pra jogar sinuca': 'Arte: el mejor lugar para jugar billar',
    'Foto: porção de salgados': 'Foto: ración de fritos',
    'Foto: porção de salgados (vertical)': 'Foto: ración de fritos (vertical)',
    'Foto: drink vermelho com morango': 'Foto: bebida roja con fresa',
    'Foto: drink amarelo com hortelã': 'Foto: bebida amarilla con menta',
    'Foto: drink com limão': 'Foto: bebida con limón',
    'Logo em relógio do Hora Bolas Bilhar Club': 'Logo en forma de reloj de Hora Bolas Bilhar Club',
    'Cardápio: capa com o logo e tacos de sinuca': 'Menú: portada con el logo y tacos de billar',
    'Cardápio: Para jogar junto e Rodada completa': 'Menú: secciones "Para jogar junto" y "Rodada completa"',
    'Cardápio: Sabor de boteco e Sobremesas': 'Menú: secciones "Sabor de boteco" y postres',
    'Capa do carrossel A OHC Motors vai pra pista': 'Portada del carrusel A OHC Motors vai pra pista',
    'Arte OHC: Personalize o seu carro agora, volante Audi': 'Arte de OHC: personaliza tu coche ahora, volante Audi',
    'Foto editorial: rapaz de óculos laranja cercado de câmeras e microfones': 'Foto editorial: joven con gafas naranjas rodeado de cámaras y micrófonos',
    'Stand da OHC Motors: tenda e expositor de volantes': 'Stand de OHC Motors: carpa y exhibidor de volantes',
    'Stand da OHC Motors: homem de camisa branca diante do expositor': 'Stand de OHC Motors: hombre con camisa blanca frente al exhibidor',
    'Grupo posando sob o letreiro Yala': 'Grupo posando bajo el letrero de Yala',
    'Dois rapazes num show com luzes de celular': 'Dos jóvenes en un concierto con las luces de los móviles',
    'Entrevista em painel com marcas Protecta, UR, Flash, Milipol': 'Entrevista frente a un panel con las marcas Protecta, UR, Flash y Milipol',
  },
  zh: {
    'App financeiro: o caixa das próximas semanas, com simulação (empresa fictícia)': '财务应用：未来几周的现金及模拟（虚构公司）',
    'App financeiro no celular: contas de hoje e o que merece atenção (empresa fictícia)': '手机上的财务应用：今日账单和需要关注的事项（虚构公司）',
    'App financeiro: tela Hoje, com o que vence, os avisos e a agenda (empresa fictícia)': '财务应用：“今天”界面，含到期账单、提醒和日程（虚构公司）',
    'App financeiro: lucro do mês, com a retirada do dono (empresa fictícia)': '财务应用：月度利润，含老板提款（虚构公司）',
    'App financeiro no celular: resumo do mês por categoria (empresa fictícia)': '手机上的财务应用：按类别的月度汇总（虚构公司）',
    'Site da Rabelo Design: a oficina em Embu das Artes': 'Rabelo Design 网站：位于恩布达斯阿尔特斯的工坊',
    'Site da Rabelo Design: página de um projeto entregue': 'Rabelo Design 网站：已交付项目的页面',
    'Contas da oficina: contas a pagar separadas em atrasadas, vencem hoje e próximos dias (contas de exemplo)': '工坊账单：应付账款分为已逾期、今天到期和近几天到期（示例账单）',
    'Contas da oficina no celular (contas de exemplo)': '手机上的工坊账单（示例账单）',
    'Contas da oficina: o que os clientes vão pagar, por obra (contas de exemplo)': '工坊账单：按工程列出客户应付的款项（示例账单）',
    'Contas da oficina: resumo do mês, com o que entrou, saiu e o saldo (contas de exemplo)': '工坊账单：月度汇总，含收入、支出和结余（示例账单）',
    'Contas da oficina: entrou e saiu mês a mês (contas de exemplo)': '工坊账单：逐月收入和支出（示例账单）',
    'Site da Rabelo Design: capa com a cadeira em 3D': 'Rabelo Design 网站：带 3D 椅子的首页',
    'Site da Rabelo Design: a vitrine troca de móvel com a rolagem': 'Rabelo Design 网站：展示的家具随滚动切换',
    'Baixador: a extensão de navegador, com vídeo MP4 ou áudio MP3': 'Baixador：浏览器扩展，可选 MP4 视频或 MP3 音频',
    'Site da WHYNOT: os apps em profundidade, no redesign 3D': 'WHYNOT 网站：3D 改版中有景深的应用展示',
    'WHYNOT DJ: visual neon com dois decks, mixer, biblioteca, sampler e microfone': 'WHYNOT DJ：霓虹风格界面，两个唱盘、混音台、曲库、采样器和麦克风',
    'WHYNOT DJ: onda em três faixas': 'WHYNOT DJ：三频波形',
    'WHYNOT LAB: piano roll com o painel Ideias': 'WHYNOT LAB：带“灵感”面板的钢琴卷帘',
    'WHYNOT LAB: sintetizador, camadas': 'WHYNOT LAB：合成器，音色层',
    'WHYNOT LAB: plugin VST3 no insert do mixer': 'WHYNOT LAB：混音台插入位上的 VST3 插件',
    'Site da WHYNOT: página inicial da WHYNOT LAB': 'WHYNOT 网站：WHYNOT LAB 首页',
    'Site da WHYNOT: página do WHYNOT DJ': 'WHYNOT 网站：WHYNOT DJ 页面',
    'Jarvis: esfera em espera, tempo de resposta, sessões e pedido de aprovação': 'Jarvis：待机中的球体、响应时间、会话和一个批准请求',
    'WHYNOT LAB: mixer': 'WHYNOT LAB：混音台',
    'WHYNOT LAB: channel rack': 'WHYNOT LAB：channel rack',
    'WHYNOT LAB: navegador de sons': 'WHYNOT LAB：音色浏览器',
    'Cortes da Live: tela de novo corte, com o arquivo da live ou um link do YouTube': 'Cortes da Live：新建切片界面，可用直播文件或 YouTube 链接',
    'Baixador: links, formato MP4 ou MP3 e qualidade': 'Baixador：链接、MP4 或 MP3 格式和画质',
    capa: '封面',
    'Porsche 911 preto em evento de pista': '赛道活动上的黑色保时捷 911',
    'Pistola em estande de feira, luz verde': '展会展台上的手枪，绿色灯光',
    'Hambúrguer empanado com batata': '裹粉炸肉排汉堡配薯条',
    'Porção de salgados sobre toalha xadrez amarela': '黄色格子桌布上的一盘炸小吃',
    'Noiva jogando o buquê em casamento ao ar livre': '户外婚礼上新娘抛捧花',
    'Rapaz de boné e fone de ouvido em estúdio': '影棚里戴帽子和耳机的年轻人',
    'Arte: Hoje tem futebol, open Chopp': '海报：今天有足球，open Chopp 生啤畅饮',
    'Arte: Solta a voz, karaokê': '海报：放声歌唱，卡拉 OK',
    'Arte: O melhor lugar pra jogar sinuca': '海报：打台球的最佳去处',
    'Foto: porção de salgados': '照片：一盘炸小吃',
    'Foto: porção de salgados (vertical)': '照片：一盘炸小吃（竖版）',
    'Foto: drink vermelho com morango': '照片：配草莓的红色饮品',
    'Foto: drink amarelo com hortelã': '照片：配薄荷的黄色饮品',
    'Foto: drink com limão': '照片：青柠饮品',
    'Logo em relógio do Hora Bolas Bilhar Club': 'Hora Bolas Bilhar Club 的时钟造型标志',
    'Cardápio: capa com o logo e tacos de sinuca': '菜单：带标志和台球杆的封面',
    'Cardápio: Para jogar junto e Rodada completa': '菜单：“Para jogar junto”和“Rodada completa”两个栏目',
    'Cardápio: Sabor de boteco e Sobremesas': '菜单：“Sabor de boteco”和甜点栏目',
    'Capa do carrossel A OHC Motors vai pra pista': '轮播图“A OHC Motors vai pra pista”的封面',
    'Arte OHC: Personalize o seu carro agora, volante Audi': 'OHC 海报：立即定制你的爱车，奥迪方向盘',
    'Foto editorial: rapaz de óculos laranja cercado de câmeras e microfones': '杂志风格照片：戴橙色眼镜的年轻人，被相机和麦克风围绕',
    'Stand da OHC Motors: tenda e expositor de volantes': 'OHC Motors 展台：帐篷和方向盘展架',
    'Stand da OHC Motors: homem de camisa branca diante do expositor': 'OHC Motors 展台：展架前穿白衬衫的男士',
    'Grupo posando sob o letreiro Yala': '在 Yala 招牌下合影的一群人',
    'Dois rapazes num show com luzes de celular': '演唱会上举着手机灯光的两个年轻人',
    'Entrevista em painel com marcas Protecta, UR, Flash, Milipol': '在印有 Protecta、UR、Flash 和 Milipol 标志的背景板前进行的采访',
  },
};
