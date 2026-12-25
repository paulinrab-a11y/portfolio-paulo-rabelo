/**
 * Cases do portfólio. Só fatos confirmados (docs/BRIEF-ORIGINAL.md e o que
 * aparece na própria mídia). Campo sem dado fica de fora e não aparece no site.
 * A mídia de cada case está em public/media/<midia>/ e descrita em media.json.
 */

import type { Aba } from './idiomas';

export const categorias = {
  edicao: 'Edição',
  motion: 'Motion e VFX',
  cor: 'Cor',
  ia: 'IA',
  sites: 'Sites',
  social: 'Social',
  fotografia: 'Fotografia',
  podcast: 'Podcast',
  apps: 'Apps',
  'direct-response': 'Direct response',
} as const;

export type Categoria = keyof typeof categorias;

export const trilhas = {
  V1: 'Edição e cor',
  V2: 'Motion e VFX',
  V3: 'IA generativa',
  V4: 'Direção de arte',
  V5: 'Apps',
} as const;

export type Trilha = keyof typeof trilhas;

interface Credito {
  rotulo: string;
  valor: string;
}

export interface Trabalho {
  slug: string;
  titulo: string;
  /** Cliente ou artista */
  cliente?: string;
  /** Minha função, curta, para a lista */
  funcao: string;
  categorias: Categoria[];
  trilha: Trilha;
  /** Abas de /trabalhos em que aparece (src/data/idiomas.ts) */
  abas: Aba[];
  /** Mostra o selo "Feito com IA" */
  feitoComIA?: boolean;
  /** Posição entre os 6 destaques da home */
  destaque?: number;
  /** Pasta em public/media com preview, poster e full */
  midia: string;
  /** Vídeos extras do mesmo case (outras pastas de public/media) */
  midiasExtras?: string[];
  creditos: Credito[];
  texto: { contexto: string; oQueFiz: string; resultado?: string };
  /** O tipo dá o texto do botão (textos.ts > trabalho.link) */
  link?: { tipo: 'site' | 'app' | 'demo'; href: string };
}

export const trabalhos: Trabalho[] = [
  {
    slug: 'fashion-film-the-invisible-force',
    titulo: 'Fashion film The Invisible Force',
    funcao: 'Filmagem, edição, cor e som',
    categorias: ['edicao', 'cor', 'motion'],
    trilha: 'V1',
    abas: ['video'],
    midia: 'fashion-film-the-invisible-force',
    creditos: [
      { rotulo: 'Coleção', valor: 'SEJI | セジ' },
      { rotulo: 'Formato', valor: 'Fashion film, 1 min 45 s' },
      { rotulo: 'Locação', valor: 'Paranapiacaba, SP' },
      { rotulo: 'Minha função', valor: 'Filmagem, edição, cor, títulos e desenho de som' },
    ],
    texto: {
      contexto: 'Fashion film da coleção SEJI, em quatro atos: origem, memória, conexão e permanência. Gravado em dois dias em Paranapiacaba, com uma modelo e neblina.',
      oQueFiz: 'Filmei os dois dias de gravação e editei no DaVinci Resolve. Escolhi os takes com foco nas roupas e cortei no compasso da música. A cor tem LUT própria, Dehancer e estabilização plano a plano. Fiz os títulos e o desenho de som.',
    },
  },
  {
    slug: 'clipe-santxx-azam-mc',
    titulo: 'Clipe Santxx e Azam MC',
    cliente: 'Santxx e Azam MC',
    funcao: 'Edição, VFX, motion e cor',
    categorias: ['edicao', 'motion', 'cor'],
    trilha: 'V1',
    abas: ['video'],
    destaque: 5,
    midia: 'clipe-santxx-azam-mc',
    creditos: [
      { rotulo: 'Artistas', valor: 'Santxx e Azam MC' },
      { rotulo: 'Faixa', valor: 'Forza' },
      { rotulo: 'Direção', valor: 'AD ASTRA' },
      { rotulo: 'Minha função', valor: 'Cortes, efeitos visuais, motion e color grading' },
    ],
    texto: {
      contexto: 'Clipe da faixa Forza, de Santxx e Azam MC, com direção da AD ASTRA. A pós-produção ficou comigo.',
      oQueFiz: 'Fiz os cortes, os efeitos visuais, o motion e a cor.',
    },
  },
  {
    slug: 'visualizer-anjo005',
    titulo: 'Visualizer Anjo005',
    cliente: 'Anjo005',
    funcao: 'VFX, motion e capa',
    categorias: ['motion', 'social'],
    trilha: 'V2',
    abas: ['video'],
    midia: 'visualizer-anjo005',
    creditos: [
      { rotulo: 'Artista', valor: 'Anjo005' },
      { rotulo: 'Minha função', valor: 'Efeitos visuais, motion e capa' },
      { rotulo: 'Entregas', valor: 'Visualizer e capa' },
    ],
    texto: {
      contexto: 'Visualizer e capa para uma música do Anjo005: o vídeo que acompanha a faixa e a imagem que a apresenta.',
      oQueFiz: 'Fiz os efeitos visuais, o motion do visualizer e a capa.',
    },
  },
  {
    slug: 'clipe-eu-sou-coyote',
    titulo: 'Clipe Eu Sou Coyote',
    cliente: 'MC Max da CT e Loko Mooca',
    funcao: 'Edição, VFX e cor',
    categorias: ['edicao', 'motion', 'cor'],
    trilha: 'V1',
    abas: ['video'],
    destaque: 2,
    midia: 'clipe-eu-sou-coyote',
    creditos: [
      { rotulo: 'Artistas', valor: 'MC Max da CT e Loko Mooca' },
      { rotulo: 'Faixa', valor: 'Eu Sou Coyote' },
      { rotulo: 'Produção musical', valor: 'RaffTheRaff' },
      { rotulo: 'Selo', valor: 'Bigode da Mooca Records' },
      { rotulo: 'Minha função', valor: 'Cortes no beat, sincronia labial, cor e VFX no DaVinci Resolve' },
    ],
    texto: {
      contexto: 'Clipe musical de MC Max da CT e Loko Mooca pela Bigode da Mooca Records.',
      oQueFiz: 'Editei o clipe no DaVinci Resolve: cortes no beat, sincronia labial, cor com LUT própria e VFX no Fusion, com flashes, punch-ins, câmera lenta, tremida e o título animado no beat.',
    },
  },
  {
    slug: 'clipe-sopranos',
    titulo: 'Clipe Sopranos',
    cliente: 'Azam e OG Rich',
    funcao: 'Edição e VFX',
    categorias: ['edicao', 'motion'],
    trilha: 'V1',
    abas: ['video'],
    destaque: 1,
    midia: 'clipe-sopranos',
    midiasExtras: ['sopranos-ja-saiu'],
    creditos: [
      { rotulo: 'Artistas', valor: 'Azam e OG Rich' },
      { rotulo: 'Faixa', valor: 'Sopranos' },
      { rotulo: 'Minha função', valor: 'Edição, tela dividida no beat e VFX no DaVinci Resolve' },
    ],
    texto: {
      contexto: 'Clipe da faixa Sopranos, de Azam e OG Rich, com referências à série que dá nome à música.',
      oQueFiz: 'Editei o clipe no DaVinci Resolve, com tela dividida que troca no beat, textos na fonte dos Sopranos e efeitos no Fusion.',
    },
  },
  {
    slug: 'videos-whynot-lab',
    titulo: 'Vídeos da WHYNOT LAB',
    funcao: 'Apresentação, edição e motion',
    categorias: ['social', 'edicao', 'motion'],
    trilha: 'V2',
    abas: ['video', 'marketing'],
    destaque: 4,
    midia: 'whynot-lab-video-1',
    midiasExtras: ['whynot-lab-video-2'],
    creditos: [
      { rotulo: 'Formato', valor: 'Vídeos verticais para TikTok e Reels' },
      { rotulo: 'Minha função', valor: 'Apresentação, edição, cor, motion e legendas' },
    ],
    texto: {
      contexto: 'Vídeos verticais que divulgam a WHYNOT LAB, a DAW que estou criando.',
      oQueFiz: 'Apresento os vídeos. Na edição entram as telas do app em 3D, tipografia, legendas e cor. O segundo foi refeito inteiro no After Effects.',
    },
  },
  {
    slug: 'whynot-lab-presta',
    titulo: 'Presta ou não presta?',
    cliente: 'WHYNOT LAB',
    funcao: 'Edição e motion, com narração de IA',
    categorias: ['direct-response', 'motion', 'social'],
    trilha: 'V2',
    abas: ['video', 'marketing', 'direct-response'],
    feitoComIA: true,
    midia: 'whynot-lab-presta',
    creditos: [
      { rotulo: 'Marca', valor: 'WHYNOT LAB' },
      { rotulo: 'Formato', valor: 'Anúncio vertical de resposta direta, 38 s' },
      { rotulo: 'Voz', valor: 'Narração gerada com IA' },
      { rotulo: 'Minha função', valor: 'Edição, motion, legendas e trilha feita na WHYNOT LAB' },
    ],
    texto: {
      contexto: 'Anúncio de resposta direta da WHYNOT LAB, a DAW grátis que estou criando. Parte de uma objeção, "DAW grátis não presta", e responde testando o app.',
      oQueFiz: 'Montei o anúncio em quatro passos: a objeção, a demonstração de um beat feito do zero, o preço zero e a chamada para comentar e receber o link. Fiz a edição, o motion e as legendas palavra a palavra. A narração foi gerada com IA.',
    },
  },
  {
    slug: 'vsl-e-anuncios',
    titulo: 'VSL e anúncios',
    funcao: 'Edição',
    categorias: ['edicao', 'social', 'direct-response'],
    trilha: 'V1',
    abas: ['video', 'marketing', 'direct-response'],
    midia: 'vsl',
    midiasExtras: ['anuncio-volante'],
    creditos: [{ rotulo: 'Formatos', valor: 'VSL talking head e anúncio vertical' }],
    texto: {
      contexto: 'Dois vídeos de venda. A VSL, em inglês, apresenta um serviço de conteúdo para empresas. O anúncio vertical vende um volante BMW.',
      oQueFiz: 'Editei os dois. Na VSL, coloquei legendas, animações e imagens de apoio sobre a fala. No anúncio, o produto e o preço ficam na tela.',
    },
  },
  {
    slug: 'reels-hora-bolas',
    titulo: 'Reels do Hora Bolas com motion design',
    cliente: 'Hora Bolas Club',
    funcao: 'Motion design e edição',
    categorias: ['motion', 'social', 'edicao'],
    trilha: 'V2',
    abas: ['video', 'marketing'],
    midia: 'reels-hora-bolas-v1',
    midiasExtras: ['reels-hora-bolas-v2'],
    creditos: [
      { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
      { rotulo: 'Formato', valor: 'Dois Reels verticais' },
      { rotulo: 'Música', valor: 'Baile Noturno, da WHYNOT LAB' },
      { rotulo: 'Minha função', valor: 'Motion design e edição no beat' },
    ],
    texto: {
      contexto: 'Dois Reels para o Hora Bolas Club, em Lavras (MG): sinuca, pebolim, dardos, karaokê às terças, hambúrguer e open Chopp.',
      oQueFiz: 'Fiz o motion e a edição no beat. O primeiro tem tipografia cinética, cartões em 3D e o logo entrando no drop. O segundo, feito no After Effects, gira em torno do relógio da marca: "Que horas são?".',
    },
  },
  {
    slug: 'hora-bolas-ultima-tacada',
    titulo: 'A última tacada de 2026',
    cliente: 'Hora Bolas Club',
    funcao: 'Animação 3D e edição',
    categorias: ['motion', 'social'],
    trilha: 'V2',
    abas: ['video', 'marketing'],
    destaque: 3,
    midia: 'hora-bolas-ultima-tacada',
    creditos: [
      { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
      { rotulo: 'Formato', valor: 'Reel vertical, 22 s' },
      { rotulo: 'Feito em', valor: 'Blender (Cycles)' },
      { rotulo: 'Música', valor: 'Baile Noturno, da WHYNOT LAB' },
    ],
    texto: {
      contexto: 'Reel em 3D para o réveillon do Hora Bolas Club, em Lavras (MG): uma partida de sinuca fecha 2026 e abre 2027.',
      oQueFiz: 'Fiz a mesa, as bolas e a luz do bar em 3D. A tacada estoura no drop da música, as bolas trazem cenas do ano e, da caçapa, sobe 2027 com a chamada para reservar. Os sons da mesa foram criados para o vídeo.',
    },
  },
  {
    slug: 'campanhas-hora-bolas',
    titulo: 'Campanhas do Hora Bolas',
    cliente: 'Hora Bolas Club',
    funcao: 'Motion design e edição',
    categorias: ['motion', 'social', 'edicao'],
    trilha: 'V2',
    abas: ['video', 'marketing'],
    midia: 'hora-bolas-reveillon-2027',
    midiasExtras: ['hora-bolas-confraternizacao', 'hora-bolas-aniversariantes', 'hora-bolas-terapia'],
    creditos: [
      { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
      { rotulo: 'Formato', valor: 'Reels verticais' },
      { rotulo: 'Peças', valor: 'Réveillon 2027, confraternização, aniversariantes do mês e "não é terapia"' },
    ],
    texto: {
      contexto: 'Reels de campanha para o Hora Bolas Club, em Lavras (MG): o réveillon com música ao vivo, a confraternização de fim de ano, os aniversariantes do mês e a peça "não é terapia, mas é terapêutico".',
      oQueFiz: 'Fiz o motion e a edição de cada peça, com tipografia animada, cartões e a chamada para reservar pelo direct.',
    },
  },
  {
    slug: 'agenda-aberta',
    titulo: 'Agenda aberta',
    funcao: 'Edição e motion',
    categorias: ['edicao', 'motion', 'social'],
    trilha: 'V1',
    abas: ['video', 'marketing'],
    midia: 'agenda-aberta',
    creditos: [
      { rotulo: 'Formato', valor: 'Reels vertical' },
      { rotulo: 'Música', valor: 'Nikki Sixx (Azam, DJ Beco)' },
    ],
    texto: {
      contexto: 'Vitrine dos clipes que editei, com cor e VFX, para abrir a agenda de clipes.',
      oQueFiz: 'Montei a vitrine com trechos de Coyote, Krueger, Tony Soprano, 300 por Hora, Rockstar e Forza, com o motion da WHYNOT LAB e do Hora Bolas.',
    },
  },
  {
    slug: 'live-gta6',
    titulo: 'Live do GTA 6',
    funcao: 'Apresentação, live e cortes',
    categorias: ['edicao', 'social'],
    trilha: 'V1',
    abas: ['video'],
    midia: 'live-gta6-short',
    creditos: [{ rotulo: 'Formato', valor: 'Live, vídeo longo, short e compilados' }],
    texto: {
      contexto: 'Maratona ao vivo no lançamento do GTA 6, jogando no Xbox Series S.',
      oQueFiz: 'Apresentei a live e editei o vídeo longo com capítulos, o short principal, os compilados e os TikToks.',
    },
  },
  {
    slug: 'fashion-film-human-error',
    titulo: 'Fashion film HUMAN ERROR',
    funcao: 'Montagem, cor, glitch e som',
    categorias: ['edicao', 'cor', 'motion'],
    trilha: 'V1',
    abas: ['video'],
    midia: 'fashion-film-human-error',
    creditos: [
      { rotulo: 'Formato', valor: 'Fashion film em três atos' },
      { rotulo: 'Minha função', valor: 'Montagem, cor, glitch e som' },
    ],
    texto: {
      contexto: 'Fashion film de jeans para um TCC, em três atos: controle, falha e liberdade.',
      oQueFiz: 'Montei o filme, fiz a cor de cada ato, o glitch do segundo ato e o som.',
    },
  },
  {
    slug: 'reel-escada-3d',
    titulo: 'Reel da escada em 3D',
    cliente: 'Rabelo Design',
    funcao: 'Animação 3D e edição',
    categorias: ['motion', 'social', 'edicao'],
    trilha: 'V2',
    abas: ['video', 'marketing'],
    midia: 'reel-escada-3d',
    creditos: [
      { rotulo: 'Cliente', valor: 'Rabelo Design' },
      { rotulo: 'Formato', valor: 'Reel vertical, 12 s' },
      { rotulo: 'Trilha', valor: 'Feita para o vídeo' },
    ],
    texto: {
      contexto: 'Reel para a marcenaria Rabelo Design: uma escada de madeira se solta em peças no ar e volta a se montar, degrau por degrau.',
      oQueFiz: 'Parti de um vídeo real da escada. Animei em 3D os degraus, os balaústres e o corrimão, com um encaixe por batida, e voltei para o vídeo real no último encaixe.',
    },
  },
  {
    slug: 'reels-rabelo-design',
    titulo: 'Reels da Rabelo Design',
    cliente: 'Rabelo Design',
    funcao: 'Edição e motion',
    categorias: ['social', 'edicao'],
    trilha: 'V2',
    abas: ['video', 'marketing'],
    midia: 'reel-rabelo-oficina',
    midiasExtras: ['reel-rabelo-aparador', 'reel-rabelo-aparador-luz'],
    creditos: [
      { rotulo: 'Cliente', valor: 'Rabelo Design' },
      { rotulo: 'Formato', valor: 'Reels verticais' },
    ],
    texto: {
      contexto: 'Reels para o Instagram da Rabelo Design, marcenaria sob medida: o caminho da oficina até a casa do cliente, um aparador sob medida e a caixa do aparador que acende quando abre.',
      oQueFiz: 'Editei os Reels. Dois têm títulos na tela, um conta tudo só com imagem, e todos fecham com a assinatura da marca.',
    },
  },
  {
    slug: 'podcast-opiniao-segura-laad',
    titulo: 'Opinião Segura na LAAD',
    cliente: 'Podcast Opinião Segura',
    funcao: 'Montagem e lower thirds',
    categorias: ['podcast', 'edicao', 'motion'],
    trilha: 'V1',
    abas: ['video'],
    midia: 'podcast-opiniao-segura',
    creditos: [
      { rotulo: 'Cliente', valor: 'Podcast Opinião Segura' },
      { rotulo: 'Minha função', valor: 'Montagem do episódio e criação dos lower thirds' },
    ],
    texto: {
      contexto: 'Edição especial do Podcast Opinião Segura gravada na LAAD Security & Milipol Brazil 2026.',
      oQueFiz: 'Montei o episódio e criei os lower thirds de cada convidado.',
    },
  },
  {
    slug: 'youtube-constance-silksong',
    titulo: 'Constance superou Silksong?',
    funcao: 'Edição, motion e apresentação',
    categorias: ['edicao', 'motion'],
    trilha: 'V2',
    abas: ['video'],
    midia: 'youtube-constance-silksong',
    creditos: [{ rotulo: 'Minha função', valor: 'Edição, motion e apresentação' }],
    texto: {
      contexto: 'Vídeo para YouTube que compara dois jogos, Constance e Silksong, a partir da pergunta do título.',
      oQueFiz: 'Editei, fiz o motion e apresento o vídeo.',
    },
  },
  {
    slug: 'ugc-com-ia',
    titulo: 'UGC com IA',
    funcao: 'Criação com IA generativa e edição',
    categorias: ['ia', 'social', 'direct-response'],
    trilha: 'V3',
    abas: ['video', 'marketing', 'direct-response'],
    feitoComIA: true,
    midia: 'ia-ugc',
    creditos: [{ rotulo: 'Formato', valor: 'Vídeos verticais UGC' }],
    texto: {
      contexto: 'Vídeos no formato UGC: personagens apresentam ingredientes naturais.',
      oQueFiz: 'Criei os vídeos com IA generativa e fiz a edição.',
    },
  },
  {
    slug: 'criativos-direct-response',
    titulo: 'Criativos de direct response',
    funcao: 'VSL e UGC com avatar de IA',
    categorias: ['ia', 'social', 'direct-response'],
    trilha: 'V3',
    abas: ['video', 'marketing', 'direct-response'],
    feitoComIA: true,
    midia: 'direct-response-1',
    midiasExtras: ['direct-response-2', 'direct-response-3'],
    creditos: [
      { rotulo: 'Formato', valor: 'Anúncios verticais em inglês para o mercado americano' },
      { rotulo: 'Minha função', valor: 'Voz com IA, avatar, lip sync e edição' },
    ],
    texto: {
      contexto: 'Criativos de venda em inglês para o mercado americano, com avatar feito com IA.',
      oQueFiz: 'Gerei a voz com IA, o avatar e o lip sync, e editei no Premiere com corte seco no fim da frase.',
    },
  },
  {
    slug: 'site-ohc-motors',
    titulo: 'Site OHC Motors',
    cliente: 'OHC Motors',
    funcao: 'Criação e implementação',
    categorias: ['sites'],
    trilha: 'V4',
    abas: ['sites'],
    midia: 'site-ohc-desktop',
    midiasExtras: ['site-ohc-celular'],
    creditos: [
      { rotulo: 'Cliente', valor: 'OHC Motors' },
      { rotulo: 'Minha função', valor: 'Criação e implementação do site' },
    ],
    texto: {
      contexto: 'A OHC Motors fabrica volantes esportivos, grades e acessórios em São Paulo. O site mostra o catálogo, ajuda a conferir a compatibilidade com o carro e leva o pedido para o WhatsApp.',
      oQueFiz: 'Criei e implementei o site, guiado pelo scroll, com um volante em 3D na abertura, do celular ao desktop.',
    },
    link: { tipo: 'site', href: 'https://ohc-seven.vercel.app' },
  },
  {
    slug: 'reel-site-sob-medida',
    titulo: 'Reel Site sob medida',
    cliente: 'WhyNot Visuals',
    funcao: 'Edição e motion',
    categorias: ['social', 'edicao', 'motion'],
    trilha: 'V2',
    abas: ['video', 'marketing'],
    midia: 'reel-whynot',
    creditos: [
      { rotulo: 'Marca', valor: 'WhyNot Visuals' },
      { rotulo: 'Formato', valor: 'Reel vertical' },
    ],
    texto: {
      contexto: 'Reel da WhyNot Visuals que apresenta os sites que fazemos: OHC Motors, Passem a Respeitar e MH Phones.',
      oQueFiz: 'Fiz a edição e o motion do reel.',
    },
  },
  {
    slug: 'site-rabelo-design',
    titulo: 'Site da Rabelo Design',
    cliente: 'Rabelo Design',
    funcao: 'Criação e implementação',
    categorias: ['sites'],
    trilha: 'V4',
    abas: ['sites'],
    midia: 'site-rabelo-design-2',
    creditos: [
      { rotulo: 'Cliente', valor: 'Rabelo Design' },
      { rotulo: 'Minha função', valor: 'Criação e implementação do site e da loja' },
    ],
    texto: {
      contexto: 'Site da Rabelo Design, marcenaria em Embu das Artes, com uma vitrine de móveis em 3D que troca com a rolagem, coleção com filtro, antes e depois e loja com sacola e pedidos.',
      oQueFiz: 'Criei e implementei o site, a vitrine 3D, a loja e o painel de pedidos.',
    },
    link: { tipo: 'site', href: 'https://rabelo-design.vercel.app' },
  },
  {
    slug: 'site-whynot',
    titulo: 'Site da WHYNOT',
    funcao: 'Criação e implementação',
    categorias: ['sites'],
    trilha: 'V4',
    abas: ['sites'],
    midia: 'site-whynot-3d',
    creditos: [
      { rotulo: 'Marca', valor: 'WHYNOT LAB e WHYNOT DJ' },
      { rotulo: 'Minha função', valor: 'Criação e implementação do site' },
    ],
    texto: {
      contexto: 'Site da WHYNOT LAB e do WHYNOT DJ, com o download das versões e as novidades de cada beta.',
      oQueFiz: 'Criei e implementei o site, com download direto, a página de cada app, as novidades de cada versão e um estúdio 3D atrás da página, atravessado pela rolagem.',
    },
    link: { tipo: 'site', href: 'https://whynot-site-gamma.vercel.app' },
  },
  {
    slug: 'site-passem-a-respeitar',
    titulo: 'Site Passem a Respeitar',
    cliente: 'Passem a Respeitar',
    funcao: 'Criação e implementação',
    categorias: ['sites'],
    trilha: 'V4',
    abas: ['sites'],
    midia: 'site-passem-a-respeitar-desktop',
    midiasExtras: ['site-passem-a-respeitar-celular'],
    creditos: [{ rotulo: 'Minha função', valor: 'Criação e implementação do site' }],
    texto: {
      contexto: 'Site do EP Passem a Respeitar, de Santxx e Ch3fe, pela WhyNot Visuals. Ele apresenta o projeto e vende a camiseta, feita sob encomenda.',
      oQueFiz: 'Criei e implementei o site, com abertura em VHS, REC e timecode, e a compra da camiseta com frete por CEP.',
    },
    link: { tipo: 'site', href: 'https://www.cbacoccupation.com.br' },
  },
  {
    slug: 'site-mh-phones',
    titulo: 'Site MH Phones',
    cliente: 'MH Phones',
    funcao: 'Criação e implementação',
    categorias: ['sites'],
    trilha: 'V4',
    abas: ['sites'],
    midia: 'site-mh-phones-desktop',
    midiasExtras: ['site-mh-phones-celular'],
    creditos: [
      { rotulo: 'Cliente', valor: 'MH Phones' },
      { rotulo: 'Minha função', valor: 'Criação e implementação do site' },
    ],
    texto: {
      contexto: 'A MH Phones vende iPhones lacrados, CPO e seminovos na Mooca, em São Paulo. No site, o cliente vê os modelos em 3D e fala com a loja pelo WhatsApp.',
      oQueFiz: 'Criei e implementei o site, com os modelos em 3D e o catálogo separado por tipo de aparelho.',
    },
    link: { tipo: 'site', href: 'https://mh-phones.vercel.app' },
  },
  {
    slug: 'anuncio-ohc-ia',
    titulo: 'Anúncio OHC Motors com IA',
    cliente: 'OHC Motors',
    funcao: 'Vídeo com IA generativa',
    categorias: ['ia', 'social', 'direct-response'],
    trilha: 'V3',
    abas: ['video', 'marketing', 'direct-response'],
    feitoComIA: true,
    midia: 'ia-anuncio-ohc',
    creditos: [{ rotulo: 'Cliente', valor: 'OHC Motors' }],
    texto: {
      contexto: 'Anúncio vertical para a OHC Motors, fabricante de volantes esportivos, com o volante como protagonista.',
      oQueFiz: 'Produzi o vídeo com IA generativa.',
    },
  },
  {
    slug: 'historia-ilustrada-ia',
    titulo: 'História ilustrada com IA',
    funcao: 'Vídeo com IA generativa',
    categorias: ['ia'],
    trilha: 'V3',
    abas: ['video'],
    feitoComIA: true,
    midia: 'ia-historia-ilustrada',
    creditos: [{ rotulo: 'Formato', valor: 'Vídeo vertical' }],
    texto: {
      contexto: 'História de crime real contada em inglês, com ilustrações animadas: a pista que leva ao culpado é uma árvore.',
      oQueFiz: 'Produzi o vídeo com IA generativa.',
    },
  },
  {
    slug: 'videos-para-redes',
    titulo: 'Vídeos para redes sociais',
    cliente: 'OHC Motors e Hora Bolas Club',
    funcao: 'Edição',
    categorias: ['social', 'edicao'],
    trilha: 'V1',
    abas: ['video', 'marketing'],
    midia: 'social-verticais',
    creditos: [
      { rotulo: 'Clientes', valor: 'OHC Motors (Audi no evento) e Hora Bolas Club (drink)' },
      { rotulo: 'Formato', valor: 'Vídeos verticais' },
    ],
    texto: {
      contexto: 'Vídeos verticais para redes sociais: um Audi no evento da OHC Motors e um drink sendo preparado no Hora Bolas Club.',
      oQueFiz: 'Editei os vídeos.',
    },
  },
  {
    slug: 'hora-bolas-club',
    titulo: 'Hora Bolas Club',
    cliente: 'Hora Bolas Club',
    funcao: 'Artes para redes sociais e fotos',
    categorias: ['social', 'fotografia'],
    trilha: 'V4',
    abas: ['marketing'],
    midia: 'hora-bolas',
    creditos: [
      { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
      { rotulo: 'Entregas', valor: 'Artes para redes sociais e fotos de produto' },
    ],
    texto: {
      contexto: 'O Hora Bolas Club é um bar com sinuca em Lavras (MG). As artes chamam o público para o futebol com open Chopp, o karaokê e a sinuca. As fotos mostram os drinks e as porções.',
      oQueFiz: 'Fiz as artes dos eventos e as fotos dos drinks e das porções.',
    },
  },
  {
    slug: 'hora-bolas-rebranding',
    titulo: 'Rebranding Hora Bolas',
    cliente: 'Hora Bolas Club',
    funcao: 'Rebranding e social media',
    categorias: ['social'],
    trilha: 'V4',
    abas: ['marketing'],
    midia: 'hora-bolas-rebranding',
    creditos: [
      { rotulo: 'Cliente', valor: 'Hora Bolas Club, Lavras (MG)' },
      { rotulo: 'Entregas', valor: 'Logo, cardápio e social media' },
    ],
    texto: {
      contexto: 'Marca nova para o Hora Bolas Club, bar com sinuca em Lavras (MG), usada no cardápio e nas redes.',
      oQueFiz: 'Fiz o novo logo, um relógio com bolas de sinuca nas horas e tacos no lugar dos ponteiros. Fiz também o cardápio e cuidei das redes sociais.',
      resultado: '300 mil de alcance mensal nas redes.',
    },
  },
  {
    slug: 'ohc-vai-pra-pista',
    titulo: 'A OHC Motors vai pra pista',
    cliente: 'OHC Motors',
    funcao: 'Direção de arte',
    categorias: ['social'],
    trilha: 'V4',
    abas: ['marketing'],
    midia: 'ohc-carrossel',
    creditos: [
      { rotulo: 'Cliente', valor: 'OHC Motors' },
      { rotulo: 'Entrega', valor: 'Carrossel para Instagram' },
    ],
    texto: {
      contexto: 'Carrossel para avisar os seguidores da OHC Motors que a marca estaria no Race100200 Fight, no SPID Dragway, em Itatiba (SP).',
      oQueFiz: 'Fiz a direção de arte do carrossel.',
    },
  },
  {
    slug: 'pecas-de-direcao-de-arte',
    titulo: 'Peças de direção de arte',
    funcao: 'Direção de arte',
    categorias: ['social'],
    trilha: 'V4',
    abas: ['marketing'],
    midia: 'ohc-artes',
    creditos: [{ rotulo: 'Peças', valor: 'Arte da OHC Motors com volante Audi e foto editorial' }],
    texto: {
      contexto: 'Duas peças: a arte "Personalize o seu carro agora!" da OHC Motors, com um volante Audi, e uma foto editorial com câmeras e microfones.',
      oQueFiz: 'Fiz a direção de arte das duas peças.',
    },
  },
  {
    slug: 'eventos',
    titulo: 'Eventos',
    funcao: 'Stand, filmagem, entrevistas e fotografia',
    categorias: ['fotografia', 'edicao'],
    trilha: 'V4',
    abas: ['marketing'],
    midia: 'eventos',
    creditos: [
      { rotulo: 'Produção de stand', valor: 'OHC Motors' },
      { rotulo: 'Eletrocar Show (junho)', valor: 'Filmagem e entrevistas' },
      { rotulo: 'Cena 2K25 (novembro)', valor: 'Filmagem e fotografia' },
      { rotulo: 'LAAD Defence & Security 2026 (abril)', valor: 'Filmagem e fotografia' },
    ],
    texto: {
      contexto: 'Produção do stand da OHC Motors e cobertura de eventos: Eletrocar Show, Cena 2K25 e LAAD Defence & Security 2026.',
      oQueFiz: 'Produzi o stand da OHC. No Eletrocar Show fiz filmagem e entrevistas. Na Cena 2K25 e na LAAD 2026, fiz filmagem e fotografia.',
    },
  },
  {
    slug: 'fotografia-e-cor',
    titulo: 'Fotografia e cor',
    funcao: 'Fotografia e coloração',
    categorias: ['fotografia', 'cor'],
    trilha: 'V4',
    abas: ['marketing'],
    midia: 'fotografia',
    creditos: [{ rotulo: 'Minha função', valor: 'Fotografia e coloração' }],
    texto: {
      contexto: 'Fotos de evento de pista, feira, gastronomia, casamento e estúdio.',
      oQueFiz: 'Fotografei e fiz a coloração.',
    },
  },
  {
    slug: 'app-financeiro',
    titulo: 'App financeiro',
    funcao: 'Criação de um app para pequenas empresas',
    categorias: ['apps'],
    trilha: 'V5',
    abas: ['apps'],
    midia: 'app-financeiro',
    creditos: [
      { rotulo: 'Plataforma', valor: 'Web, no computador e no celular' },
      { rotulo: 'Demonstração', valor: 'Aberta, sem login, com empresa fictícia' },
    ],
    texto: {
      contexto: 'App financeiro para pequenas empresas, com uma demonstração aberta que qualquer pessoa usa sem login. Tudo nas telas é fictício: a empresa, os nomes e os valores.',
      oQueFiz: 'Criei o app: contas a pagar e a receber, o lucro do mês com a retirada do dono, a simulação do caixa das próximas semanas, a cobrança com Pix, o extrato do banco, a agenda e os avisos do que merece atenção. Na demonstração, dá para pôr o nome, a cor e o ramo da empresa.',
    },
    link: { tipo: 'demo', href: 'https://painel-financeiro-demo-amber.vercel.app' },
  },
  {
    slug: 'app-contas-rabelo',
    titulo: 'Contas da oficina',
    cliente: 'Rabelo Design',
    funcao: 'Criação de um app de contas a pagar e a receber',
    categorias: ['apps'],
    trilha: 'V5',
    abas: ['apps'],
    midia: 'app-contas-rabelo-2',
    creditos: [
      { rotulo: 'Cliente', valor: 'Rabelo Design' },
      { rotulo: 'Plataforma', valor: 'Web, instala no celular' },
    ],
    texto: {
      contexto: 'App de contas a pagar e a receber para a marcenaria Rabelo Design, com modo claro e escuro. As telas mostram contas de exemplo, sem os dados reais da empresa.',
      oQueFiz: 'Criei o app: as contas a pagar se separam em atrasadas, vencem hoje e próximos dias, cada uma com o botão de já paguei. Tem as contas a receber por obra, o resumo do mês, o mês a mês, o ponto dos funcionários e os contratos. Todo dia às 8h, o que vence chega no Telegram.',
    },
  },
  {
    slug: 'app-whynot-lab',
    titulo: 'WHYNOT LAB',
    funcao: 'Criação de uma DAW',
    categorias: ['apps'],
    trilha: 'V5',
    abas: ['apps'],
    midia: 'app-whynot-lab-beta',
    creditos: [
      { rotulo: 'Plataforma', valor: 'Windows, Mac e Android' },
      { rotulo: 'Feito em', valor: 'C++, JUCE e Tracktion Engine' },
      { rotulo: 'Licença', valor: 'Código aberto (AGPL-3.0)' },
    ],
    texto: {
      contexto: 'DAW para produzir trap e música autoral, com identidade visual própria.',
      oQueFiz: 'Criei a DAW: channel rack, piano roll, playlist, mixer, plugins VST3, separação de stems por IA, atualização automática e exportação em MP3, MIDI e stems. As betas saem no site da WHYNOT, com download grátis.',
    },
    link: { tipo: 'app', href: 'https://whynot-site-gamma.vercel.app' },
  },
  {
    slug: 'app-whynot-dj',
    titulo: 'WHYNOT DJ',
    funcao: 'Criação de um app de DJ',
    categorias: ['apps'],
    trilha: 'V5',
    abas: ['apps'],
    midia: 'app-whynot-dj-neon',
    creditos: [
      { rotulo: 'Plataforma', valor: 'Windows' },
      { rotulo: 'Feito em', valor: 'C++ e JUCE' },
    ],
    texto: {
      contexto: 'App de DJ com o visual da WHYNOT LAB.',
      oQueFiz: 'Criei o app: dois decks com onda em três faixas, BPM e tom detectados ao abrir a música, sync, keylock, AUTO DJ, exportação para o rekordbox, sampler de 8 pads e controladora MIDI. Ele se baixa no site da WHYNOT.',
    },
    link: { tipo: 'app', href: 'https://whynot-site-gamma.vercel.app/dj' },
  },
  {
    slug: 'app-cortes-da-live',
    titulo: 'Cortes da Live',
    funcao: 'Criação de um app de cortes',
    categorias: ['apps', 'edicao'],
    trilha: 'V5',
    abas: ['apps'],
    midia: 'app-cortes-da-live',
    creditos: [
      { rotulo: 'Plataforma', valor: 'Windows' },
      { rotulo: 'Formato dos cortes', valor: 'Vertical 9:16 com legenda' },
    ],
    texto: {
      contexto: 'App que pega a gravação de uma live e gera cortes verticais com legenda, prontos para Reels e TikTok.',
      oQueFiz: 'Criei o app: ele acha os melhores momentos, separa os cortes por tipo e escreve o título e o motivo de cada um. Também corta podcasts a partir de um link do YouTube, com o vertical seguindo quem está falando.',
    },
  },
  {
    slug: 'app-baixador',
    titulo: 'Baixador',
    funcao: 'Criação de um app',
    categorias: ['apps'],
    trilha: 'V5',
    abas: ['apps'],
    midia: 'app-baixador-2',
    creditos: [{ rotulo: 'Plataforma', valor: 'Windows; no Mac, pela extensão de navegador' }],
    texto: {
      contexto: 'App e extensão de navegador que baixam vídeo em MP4 ou áudio em MP3 a partir de um link.',
      oQueFiz: 'Criei o app: fila de links, playlist inteira, escolha de qualidade e uma linha de comando para assistentes de IA usarem. A extensão funciona no Chrome, Edge, Brave, Opera e Firefox, no Windows e no Mac.',
    },
  },
  {
    slug: 'app-jarvis',
    titulo: 'Jarvis',
    funcao: 'Criação de um assistente de voz',
    categorias: ['apps'],
    trilha: 'V5',
    abas: ['apps'],
    destaque: 6,
    midia: 'app-jarvis',
    creditos: [
      { rotulo: 'Plataforma', valor: 'Windows' },
      { rotulo: 'Feito em', valor: 'Electron, Whisper e Claude' },
    ],
    texto: {
      contexto: 'Assistente de voz que acompanha as minhas sessões do Claude Code.',
      oQueFiz: 'Criei o app: ele avisa falando quando uma sessão termina e resume o que ela fez, pede aprovação por voz ou com um clique e responde perguntas rápidas. Atende por "Hey Jarvis" ou F2.',
    },
  },
];

/** Seção "Saiu agora" da home: os trabalhos mais recentes, com o mês e o link de baixar quando houver */
export const novidades: Array<{ slug: string; mes: string; baixar?: string }> = [
  // As duas primeiras aparecem grandes e na horizontal
  { slug: 'app-financeiro', mes: '2026-12' },
  { slug: 'app-whynot-lab', mes: '2026-12', baixar: 'https://whynot-site-gamma.vercel.app' },
  { slug: 'whynot-lab-presta', mes: '2026-12' },
  { slug: 'reel-escada-3d', mes: '2026-12' },
  { slug: 'hora-bolas-ultima-tacada', mes: '2026-12' },
  { slug: 'site-rabelo-design', mes: '2026-12' },
];
