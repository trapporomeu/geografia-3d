/**
 * As partes do globo. Textos conferidos no IBGE (IBGE Educa, Atlas Geográfico
 * Escolar e a página dos municípios do hemisfério Norte), na Lei 12.876/2013
 * (fusos horários do Brasil), nas atas da Conferência Internacional do Meridiano
 * (Washington, 1884) e em material de astronomia (OpenStax, Britannica) sobre a
 * inclinação do eixo, os trópicos e os círculos polares.
 */
export type Onde = 'linhas' | 'fusos' | 'ambos';
export type Tipo = 'linha' | 'terra';

export interface Parte {
  id: string;
  nome: string;
  onde: Onde;
  tipo: Tipo;
  /** Linha curta em cima do nome, na ficha. */
  grupo: string;
  cor: string;
  texto: string;
}

export const TIPO_TEXTO: Record<Tipo, string> = {
  linha: 'Linhas imaginárias',
  terra: 'A Terra',
};

export const PARTES: Parte[] = [
  {
    id: 'equador',
    nome: 'Linha do Equador',
    onde: 'ambos',
    tipo: 'linha',
    grupo: 'Paralelo 0°',
    cor: '#e5484d',
    texto:
      'Dá a volta na Terra bem no meio, a 0° de latitude, e divide o planeta em hemisfério Norte e hemisfério Sul. É o maior paralelo, com cerca de 40 mil km. No Brasil, passa pelo Amazonas, por Roraima, pelo Pará e pelo Amapá, perto de Macapá; por isso uma pequena parte do país fica no hemisfério Norte.',
  },
  {
    id: 'tropico-cancer',
    nome: 'Trópico de Câncer',
    onde: 'linhas',
    tipo: 'linha',
    grupo: 'Paralelo de 23°26′ N',
    cor: '#f08c2e',
    texto:
      'Fica a cerca de 23°26′ ao norte do Equador, o mesmo valor da inclinação do eixo da Terra. Perto de 21 de junho (solstício de junho), o Sol do meio-dia fica a pino em cima dele. Cruza o México, o norte da África, a Arábia, a Índia e o sul da China. Não passa pelo Brasil.',
  },
  {
    id: 'tropico-capricornio',
    nome: 'Trópico de Capricórnio',
    onde: 'linhas',
    tipo: 'linha',
    grupo: 'Paralelo de 23°26′ S',
    cor: '#f08c2e',
    texto:
      'Fica a cerca de 23°26′ ao sul do Equador. Perto de 21 de dezembro (solstício de dezembro), o Sol do meio-dia fica a pino em cima dele. Corta o Brasil em Mato Grosso do Sul, no Paraná e em São Paulo. Entre os dois trópicos fica a zona tropical, a mais quente do planeta; a maior parte do Brasil está nela.',
  },
  {
    id: 'circulo-artico',
    nome: 'Círculo Polar Ártico',
    onde: 'linhas',
    tipo: 'linha',
    grupo: 'Paralelo de 66°34′ N',
    cor: '#3fa7d6',
    texto:
      'Fica a cerca de 66°34′ de latitude norte (90° menos a inclinação do eixo). Ao norte dele começa a zona polar: há dias de verão em que o Sol não se põe e dias de inverno em que ele não nasce. Atravessa o norte da Europa, da Ásia e da América do Norte, e a Groenlândia. Entre ele e o Trópico de Câncer fica a zona temperada do norte.',
  },
  {
    id: 'circulo-antartico',
    nome: 'Círculo Polar Antártico',
    onde: 'linhas',
    tipo: 'linha',
    grupo: 'Paralelo de 66°34′ S',
    cor: '#3fa7d6',
    texto:
      'Fica a cerca de 66°34′ de latitude sul. Ao sul dele está a zona polar do sul, quase toda ocupada pela Antártida, onde também há dias de Sol sem se pôr e noites que duram o dia inteiro. Entre ele e o Trópico de Capricórnio fica a zona temperada do sul.',
  },
  {
    id: 'greenwich',
    nome: 'Meridiano de Greenwich',
    onde: 'ambos',
    tipo: 'linha',
    grupo: 'Meridiano 0°',
    cor: '#8e5bd6',
    texto:
      'É o ponto de partida da longitude. Passa pelo Observatório Real de Greenwich, em Londres, e foi escolhido como meridiano de origem numa conferência internacional em Washington, em 1884. Divide a Terra em hemisfério Leste (oriental) e hemisfério Oeste (ocidental): o Brasil fica inteiro a oeste. A hora dele, hoje chamada UTC, é a base dos fusos horários.',
  },
  {
    id: 'linha-data',
    nome: 'Linha Internacional de Data',
    onde: 'fusos',
    tipo: 'linha',
    grupo: 'Perto do meridiano 180°',
    cor: '#d6458f',
    texto:
      'Fica do outro lado da Terra em relação a Greenwich, quase toda no meio do oceano Pacífico. Quem a cruza indo para oeste pula um dia no calendário; quem vai para leste repete um dia. A linha de verdade faz zigue-zagues para não dividir países e ilhas; aqui ela aparece reta, no meridiano 180°. Repare nos fusos: dos dois lados dela o relógio marca a mesma hora, mas em dias diferentes.',
  },
  {
    id: 'paralelos',
    nome: 'Paralelos',
    onde: 'linhas',
    tipo: 'linha',
    grupo: 'Medem a latitude',
    cor: '#b9c7d6',
    texto:
      'Círculos paralelos ao Equador, cada vez menores perto dos polos. Servem para medir a latitude: quantos graus um lugar está ao norte (N) ou ao sul (S) do Equador, de 0° a 90°. Aqui estão de 15 em 15 graus. Um grau de latitude vale cerca de 111 km.',
  },
  {
    id: 'meridianos',
    nome: 'Meridianos',
    onde: 'linhas',
    tipo: 'linha',
    grupo: 'Medem a longitude',
    cor: '#b9c7d6',
    texto:
      'Semicírculos que vão de um polo ao outro, todos do mesmo tamanho. Servem para medir a longitude: quantos graus um lugar está a leste (L) ou a oeste (O) de Greenwich, de 0° a 180°. Aqui estão de 15 em 15 graus, que é a largura de um fuso horário. Latitude e longitude juntas são as coordenadas geográficas: o "endereço" de qualquer ponto da Terra.',
  },
  {
    id: 'eixo',
    nome: 'Eixo e polos',
    onde: 'ambos',
    tipo: 'terra',
    grupo: 'Rotação',
    cor: '#6b7684',
    texto:
      'O eixo é a linha imaginária em volta da qual a Terra gira, uma volta a cada dia (é o movimento de rotação, que faz o dia e a noite). Ele liga o Polo Norte (90° N) ao Polo Sul (90° S) e é inclinado cerca de 23,4°. Por isso o globo da escola fica torto, e é essa inclinação que causa as estações do ano.',
  },
  {
    id: 'brasil',
    nome: 'Brasil',
    onde: 'ambos',
    tipo: 'terra',
    grupo: 'Hemisférios Sul e Oeste',
    cor: '#f2c230',
    texto:
      'Fica quase todo no hemisfério Sul (cerca de 93% da área, pelos dados do IBGE) e inteiro no hemisfério Oeste. É cortado pela Linha do Equador, no norte, e pelo Trópico de Capricórnio, no sul. Brasília fica perto de 15°47′ S e 47°52′ O. O país tem quatro fusos horários: veja no modo Fusos horários.',
  },
  {
    id: 'fusos',
    nome: 'Fusos horários',
    onde: 'fusos',
    tipo: 'terra',
    grupo: '24 faixas de 15°',
    cor: '#7c8cf0',
    texto:
      'A Terra gira 360° em 24 horas: 15° por hora. Por isso ela é dividida em 24 faixas de 15° de longitude, cada uma com uma hora. Indo para leste os relógios adiantam, indo para oeste atrasam, sempre contando a partir de Greenwich (UTC). No Brasil há quatro fusos (Lei 12.876, de 2013): UTC−2 nas ilhas do Atlântico, como Fernando de Noronha; UTC−3, o horário de Brasília, na maior parte do país; UTC−4 no Amazonas (quase todo), em Roraima, Rondônia, Mato Grosso e Mato Grosso do Sul; e UTC−5 no Acre e no oeste do Amazonas.',
  },
  {
    id: 'noite',
    nome: 'Dia e noite',
    onde: 'fusos',
    tipo: 'terra',
    grupo: 'Rotação da Terra',
    cor: '#3a4470',
    texto:
      'O lado escuro é a noite: a metade da Terra que não está virada para o Sol. Mude a hora em Greenwich e veja a noite andar para oeste, porque a Terra gira para leste. Onde o Sol está bem em cima, é meio-dia. Neste globo o Sol está sobre o Equador, como nos equinócios de março e de setembro.',
  },
];

export const parte = (id: string): Parte => PARTES.find((p) => p.id === id)!;
