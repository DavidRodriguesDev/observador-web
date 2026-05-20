const PLANETAS = {
  sol: {
    nome: 'Sol', subtitulo: 'Estrela Central',
    img: 'img/sol.png',
    cor: '#ffaa00',
    gradiente: ['#fff9c4','#ffe066','#ffa500','#e06000'],
    stats: { dist:'Centro', diam:'1.392.700 km', periodo:'—', temp:'5.500 °C' },
    descricao: 'O Sol é a estrela no centro do nosso Sistema Solar, responsável por 99,86% de toda a massa do sistema. Gera energia por fusão nuclear em seu núcleo incandescente.',
    curiosidades: '• A luz solar leva ~8 minutos para chegar à Terra.\n• Gira em ~25 dias no equador e ~35 dias nos polos.\n• Tem energia para brilhar por mais 5 bilhões de anos.\n• O núcleo ultrapassa 15 milhões de °C.'
  },
  mercurio: {
    nome: 'Mercúrio', subtitulo: 'O mais próximo do Sol',
    img: 'img/mercurio.png',
    cor: '#9e8c7a',
    gradiente: ['#d4c5b0','#9e8c7a','#6b5d50','#3d3330'],
    stats: { dist:'57,9 M km', diam:'4.879 km', periodo:'88 dias', temp:'-180 / 430 °C' },
    descricao: 'Mercúrio é o menor planeta do Sistema Solar. Sua superfície repleta de crateras lembra a Lua, e a ausência de atmosfera provoca variações extremas de temperatura.',
    curiosidades: '• Um dia em Mercúrio dura 59 dias terrestres.\n• Não possui atmosfera significativa.\n• Visitado pelas sondas Mariner 10 e MESSENGER.\n• Tem o segundo maior núcleo metálico proporcional ao tamanho.'
  },
  venus: {
    nome: 'Vênus', subtitulo: 'O Planeta Gêmeo da Terra',
    img: 'img/venus.png',
    cor: '#d48a20',
    gradiente: ['#fff8d0','#f0c050','#d48a20','#8a4500'],
    stats: { dist:'108,2 M km', diam:'12.104 km', periodo:'225 dias', temp:'465 °C (média)' },
    descricao: 'Vênus é o planeta mais quente do Sistema Solar. Sua densa atmosfera de CO₂ cria um efeito estufa extremo. É frequentemente o objeto mais brilhante no céu noturno.',
    curiosidades: '• Gira no sentido oposto aos outros planetas.\n• Um dia em Vênus é mais longo que seu próprio ano.\n• Pressão atmosférica 90× maior que a terrestre.\n• Tem mais vulcões que qualquer outro planeta.'
  },
  terra: {
    nome: 'Terra', subtitulo: 'Nosso Lar no Cosmos',
    img: 'img/terra.png',
    cor: '#2e8fd9',
    gradiente: ['#b0e0ff','#3a9ad9','#1a6db5','#2a8040'],
    stats: { dist:'149,6 M km', diam:'12.742 km', periodo:'365 dias', temp:'-88 / 58 °C' },
    descricao: 'A Terra é o único corpo celeste conhecido por abrigar vida. Com 71% da superfície coberta por água líquida e atmosfera protetora rica em nitrogênio e oxigênio.',
    curiosidades: '• Campo magnético gerado pelo núcleo de ferro líquido.\n• Único planeta cujo nome não vem da mitologia greco-romana.\n• A atmosfera filtra a maior parte das radiações nocivas.\n• Possui uma lua de tamanho incomum em relação ao planeta.'
  },
  marte: {
    nome: 'Marte', subtitulo: 'O Planeta Vermelho',
    img: 'img/marte.png',
    cor: '#c94020',
    gradiente: ['#ffb080','#d9502a','#a02010','#601008'],
    stats: { dist:'227,9 M km', diam:'6.779 km', periodo:'687 dias', temp:'-143 / 35 °C' },
    descricao: 'Marte deve sua cor ao óxido de ferro em sua superfície. É o planeta mais estudado além da Terra, com dezenas de missões investigando seu potencial para vida passada.',
    curiosidades: '• Abriga o Olympus Mons, vulcão mais alto do Sistema Solar (21 km).\n• Possui duas luas: Fobos e Deimos.\n• Um dia marciano dura 24h e 37 min.\n• Há evidências de água líquida em seu passado.'
  },
  jupiter: {
    nome: 'Júpiter', subtitulo: 'O Gigante Gasoso',
    img: 'img/jupiter.png',
    cor: '#c89060',
    gradiente: ['#f0e0c8','#c8a878','#a06030','#5a3820'],
    stats: { dist:'778,5 M km', diam:'139.820 km', periodo:'11,9 anos', temp:'-108 °C (topo)' },
    descricao: 'Júpiter é o maior planeta do Sistema Solar — todos os outros caberiam dentro dele. Gigante gasoso de hidrogênio e hélio, famoso pela Grande Mancha Vermelha.',
    curiosidades: '• Tem pelo menos 95 luas, incluindo Ganimedes, a maior do sistema solar.\n• A Grande Mancha Vermelha existe há mais de 400 anos.\n• Campo magnético 14× mais forte que o da Terra.\n• Um dia dura apenas 10 horas terrestres.'
  },
  saturno: {
    nome: 'Saturno', subtitulo: 'O Senhor dos Anéis',
    img: 'img/saturno.png',
    cor: '#c8a840',
    gradiente: ['#f8f0d0','#d8c080','#b08840','#4a3820'],
    stats: { dist:'1,43 B km', diam:'116.460 km', periodo:'29,5 anos', temp:'-139 °C (topo)' },
    descricao: 'Saturno é famoso por seu espetacular sistema de anéis de gelo, rochas e poeira. É o menos denso do Sistema Solar — tão leve que flutuaria em água.',
    curiosidades: '• Os anéis têm espessura de apenas 10 a 1.000 metros.\n• Possui 146 luas conhecidas, incluindo Titan com atmosfera densa.\n• Dá uma volta ao redor do Sol a cada 29,5 anos.\n• Seus ventos atingem 1.800 km/h.'
  }
};

const CONFIG_PLANETAS = [
  { chave:'mercurio', orbitRange:90,  orbitDur:18,  tamanho:28,  cor:PLANETAS.mercurio.gradiente, brilho:'rgba(180,160,140,0.5)', aneis:false },
  { chave:'venus',    orbitRange:118, orbitDur:32,  tamanho:44,  cor:PLANETAS.venus.gradiente,    brilho:'rgba(255,180,30,0.5)',  aneis:false },
  { chave:'terra',    orbitRange:145, orbitDur:50,  tamanho:48,  cor:PLANETAS.terra.gradiente,    brilho:'rgba(50,160,220,0.5)', aneis:false },
  { chave:'marte',    orbitRange:128, orbitDur:80,  tamanho:36,  cor:PLANETAS.marte.gradiente,    brilho:'rgba(200,60,20,0.5)',  aneis:false },
  { chave:'jupiter',  orbitRange:175, orbitDur:130, tamanho:80,  cor:PLANETAS.jupiter.gradiente,  brilho:'rgba(200,140,70,0.4)', aneis:false },
  { chave:'saturno',  orbitRange:190, orbitDur:200, tamanho:70,  cor:PLANETAS.saturno.gradiente,  brilho:'rgba(200,170,60,0.4)', aneis:false },
];

const DISTANCIAS = {
  mercurio:'57,9 M km', venus:'108 M km',
  terra:'149,6 M km',   marte:'228 M km',
  jupiter:'778 M km',   saturno:'1,43 B km'
};