/*
 * CRÉDITOS deste projeto
 * - 3D: Three.js (MIT), camera-controls (MIT).
 * - Mapa: Natural Earth (domínio público), pelo pacote world-atlas (ISC);
 *   desenhado com d3-geo (ISC) e topojson-client (ISC).
 * - Fonte: Figtree (SIL Open Font License).
 * - Ícones: Puffy Filled, por Icons8 (https://icons8.com).
 * - Textos conferidos em: IBGE (IBGE Educa, Atlas Geográfico Escolar, municípios
 *   do hemisfério Norte); Lei 12.876/2013 (quatro fusos do Brasil) e Observatório
 *   Nacional (hora legal); atas da Conferência Internacional do Meridiano
 *   (Washington, 1884); OpenStax Astronomia e Britannica (inclinação do eixo,
 *   trópicos e círculos polares).
 */

/**
 * Globo interativo. Dois modos: "Linhas" (Equador, trópicos, círculos polares,
 * Greenwich, paralelos e meridianos) e "Fusos horários" (as 24 faixas, a Linha
 * de Data e a noite, com a hora de Greenwich escolhida pela pessoa). Um lugar
 * escolhido na lista ganha um alfinete com o paralelo e o meridiano dele e as
 * coordenadas escritas.
 * O estilo (com a fonte) vem pelo <link> do index.html, não por import aqui.
 */
import * as THREE from 'three';
import { criarPalco } from './palco';
import { PARTES, TIPO_TEXTO, parte } from './partes';
import { deslizante, grupo, icone, interruptor } from './controles';
import { movimentoReduzido, mudar, temaEscuro } from './preferencias';
import { R, coordenadas, criarGlobo, ponto, type Lugar } from './terra';
import { dicaQueSome } from './dica';

type Modo = 'linhas' | 'fusos';
const telaPequena = (): boolean => matchMedia('(max-width: 820px)').matches;
document.querySelectorAll<HTMLElement>('[data-icone]').forEach((el) => el.replaceWith(icone(el.dataset.icone!)));

// Modo capa (?capa): só o globo, sem interface, para gerar a imagem do índice (capa.png).
const capa = new URLSearchParams(location.search).has('capa');
if (capa) document.documentElement.classList.add('capa');

const palco = criarPalco(document.getElementById('palco')!);
const g = criarGlobo();
palco.scene.add(g.globo);
for (const p of g.pecas) palco.peca(p.objeto, p.id, parte(p.id).nome, new THREE.Vector3(0, R, 0));
palco.controles.minDistance = R * 1.6;
palco.controles.maxDistance = R * 9;
palco.controles.dollyToCursor = false;

// Os nomes que ficam atrás do globo somem.
const raioTeste = new THREE.Ray();
const esferaTeste = new THREE.Sphere(new THREE.Vector3(), R * 0.995);
const achado = new THREE.Vector3();
palco.ocultarRotuloSe((p) => {
  raioTeste.origin.copy(palco.camera.position);
  raioTeste.direction.subVectors(p, palco.camera.position);
  const dist = raioTeste.direction.length();
  raioTeste.direction.normalize();
  return raioTeste.intersectSphere(esferaTeste, achado) !== null && achado.distanceTo(palco.camera.position) < dist - 0.01;
});

// ---------- Lugares (coordenadas aproximadas do centro de cada cidade) ----------
const LUGARES: Lugar[] = [
  { nome: 'Brasília', lat: -(15 + 47 / 60), lon: -(47 + 52 / 60), utc: -3 },
  { nome: 'Manaus', lat: -(3 + 6 / 60), lon: -(60 + 1 / 60), utc: -4 },
  { nome: 'Rio Branco', lat: -(9 + 58 / 60), lon: -(67 + 48 / 60), utc: -5 },
  { nome: 'Fernando de Noronha', lat: -(3 + 51 / 60), lon: -(32 + 25 / 60), utc: -2 },
  { nome: 'Buenos Aires', lat: -(34 + 36 / 60), lon: -(58 + 23 / 60), utc: -3 },
  { nome: 'Cidade do México', lat: 19 + 26 / 60, lon: -(99 + 8 / 60), utc: -6 },
  { nome: 'Nova York', lat: 40 + 43 / 60, lon: -74, utc: -5 },
  { nome: 'Lisboa', lat: 38 + 43 / 60, lon: -(9 + 8 / 60), utc: 0 },
  { nome: 'Londres', lat: 51 + 30 / 60, lon: -(7 / 60), utc: 0 },
  { nome: 'Cidade do Cabo', lat: -(33 + 55 / 60), lon: 18 + 25 / 60, utc: 2 },
  { nome: 'Cairo', lat: 30 + 3 / 60, lon: 31 + 14 / 60, utc: 2 },
  { nome: 'Moscou', lat: 55 + 45 / 60, lon: 37 + 37 / 60, utc: 3 },
  { nome: 'Nova Délhi', lat: 28 + 37 / 60, lon: 77 + 13 / 60, utc: 5.5 },
  { nome: 'Pequim', lat: 39 + 54 / 60, lon: 116 + 24 / 60, utc: 8 },
  { nome: 'Tóquio', lat: 35 + 41 / 60, lon: 139 + 41 / 60, utc: 9 },
  { nome: 'Sydney', lat: -(33 + 52 / 60), lon: 151 + 13 / 60, utc: 10 },
];

// ---------- Estado ----------
let modo: Modo = 'linhas';
let nomes = true;
let utc = 12;
let girando = false;
let lugar = LUGARES[0];
const escondidas = new Set<string>();
const existe = (id: string): boolean => parte(id).onde === 'ambos' || parte(id).onde === modo;

// ---------- Lista de partes ----------
const lista = document.querySelector<HTMLUListElement>('.partes-lista')!;
const linhas = new Map<string, { li: HTMLLIElement; botao: HTMLButtonElement; olho: HTMLButtonElement; selo: HTMLSpanElement }>();
let tipoAnterior = '';
for (const p of PARTES) {
  if (p.tipo !== tipoAnterior) {
    tipoAnterior = p.tipo;
    const titulo = document.createElement('li');
    titulo.className = 'partes-grupo';
    titulo.textContent = TIPO_TEXTO[p.tipo];
    lista.append(titulo);
  }
  const li = document.createElement('li');
  li.className = 'parte';
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'parte-botao';
  botao.setAttribute('aria-pressed', 'false');
  const amostra = document.createElement('span');
  amostra.className = 'parte-cor';
  amostra.style.background = p.cor;
  const nome = document.createElement('span');
  nome.className = 'parte-nome';
  nome.textContent = p.nome;
  const selo = document.createElement('span');
  selo.className = 'parte-selo';
  botao.append(amostra, nome, selo);
  botao.addEventListener('click', () => {
    palco.selecionar(palco.selecionada() === p.id ? null : p.id);
    if (telaPequena()) abrirLista(false);
  });
  const olho = document.createElement('button');
  olho.type = 'button';
  olho.className = 'parte-olho';
  olho.addEventListener('click', () => {
    if (escondidas.has(p.id)) escondidas.delete(p.id);
    else escondidas.add(p.id);
    atualizar();
  });
  li.append(botao, olho);
  lista.append(li);
  linhas.set(p.id, { li, botao, olho, selo });
}

// ---------- Ficha ----------
const ficha = document.querySelector<HTMLElement>('.ficha')!;
const fichaGrupo = ficha.querySelector<HTMLElement>('.ficha-onde')!;
const fichaNome = ficha.querySelector('h2')!;
const fichaTexto = ficha.querySelector<HTMLElement>('.ficha-texto')!;
const isolar = ficha.querySelector<HTMLButtonElement>('.ficha-isolar')!;
let isolada = false;
ficha.querySelector('.ficha-fechar')!.addEventListener('click', () => palco.selecionar(null));
isolar.addEventListener('click', () => {
  isolada = !isolada;
  palco.isolar(isolada ? palco.selecionada() : null);
  isolar.setAttribute('aria-pressed', String(isolada));
  isolar.textContent = isolada ? 'Mostrar tudo' : 'Ver só esta parte';
});

palco.aoSelecionar((id) => {
  isolada = false;
  isolar.setAttribute('aria-pressed', 'false');
  isolar.textContent = 'Ver só esta parte';
  ficha.hidden = !id;
  for (const [pid, l] of linhas) l.botao.setAttribute('aria-pressed', String(pid === id));
  if (!id) return;
  const p = parte(id);
  if (escondidas.delete(id)) atualizar();
  fichaGrupo.textContent = p.grupo;
  fichaNome.textContent = p.nome;
  fichaTexto.textContent = p.texto;
  ficha.style.setProperty('--cor-parte', p.cor);
});

// ---------- Controles ----------
const grau = (v: number, pos: string, neg: string): string => {
  const a = Math.abs(v);
  let gr = Math.floor(a);
  let mi = Math.round((a - gr) * 60);
  if (mi === 60) {
    gr += 1;
    mi = 0;
  }
  if (a < 1 / 120) return '0°';
  return `${gr}°${String(mi).padStart(2, '0')}′ ${v >= 0 ? pos : neg}`;
};
const horaTexto = (h: number): string => {
  const x = ((h % 24) + 24) % 24;
  return `${Math.floor(x)}h${String(Math.round((x % 1) * 60)).padStart(2, '0')}`;
};
const utcTexto = (u: number): string => {
  if (u === 0) return 'UTC';
  const a = Math.abs(u);
  const resto = a % 1 ? `h${String(Math.round((a % 1) * 60)).padStart(2, '0')}` : '';
  return `UTC${u > 0 ? '+' : '−'}${Math.floor(a)}${resto}`;
};

const escolhaLugar = document.createElement('label');
escolhaLugar.className = 'controle';
const topoLugar = document.createElement('span');
topoLugar.className = 'controle-topo';
topoLugar.textContent = 'Escolha um lugar';
const seletor = document.createElement('select');
seletor.className = 'seletor';
for (const [i, l] of LUGARES.entries()) seletor.add(new Option(l.nome, String(i)));
escolhaLugar.append(topoLugar, seletor);
const leitura = document.createElement('dl');
leitura.className = 'leitura';
leitura.setAttribute('aria-live', 'polite');
function escreverLeitura(): void {
  const itens: [string, string][] = [
    ['Latitude', grau(lugar.lat, 'N', 'S')],
    ['Longitude', grau(lugar.lon, 'L', 'O')],
  ];
  if (modo === 'fusos') {
    const local = utc + lugar.utc;
    const dia = local >= 24 ? ' (dia seguinte)' : local < 0 ? ' (dia anterior)' : '';
    itens.push(['Hora oficial', `${horaTexto(local)}${dia} · ${utcTexto(lugar.utc)}`]);
  }
  leitura.replaceChildren(
    ...itens.flatMap(([k, v]) => {
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      return [dt, dd];
    }),
  );
}
seletor.addEventListener('change', () => {
  lugar = LUGARES[Number(seletor.value)];
  g.marcar(lugar);
  escreverLeitura();
  olharPara(lugar.lat, lugar.lon);
});
grupo('Coordenadas', escolhaLugar, leitura);

const deslizaHora = deslizante('Hora em Greenwich (UTC)', { min: 0, max: 23, passo: 1, valor: utc, unidade: 'h', casas: 0 }, (v) => {
  utc = v;
  g.desenharFusos(utc);
  g.posicionarSol(utc);
  escreverLeitura();
});
const grupoHora = grupo('Hora', deslizaHora);
const giro = interruptor('Girar o globo', girando, (v) => (girando = v));
grupo('Movimento', giro);

// ---------- Câmera ----------
const mundo = (lat: number, lon: number): THREE.Vector3 => g.terra.localToWorld(ponto(lat, lon, 1)).normalize();
function olharPara(lat: number, lon: number, suave = true): void {
  const { camera } = palco;
  const vfov = (camera.fov * Math.PI) / 180;
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
  const meia = Math.min(vfov, hfov) / 2;
  const dist = ((R * (camera.aspect < 0.8 ? 1.3 : 1.7)) / Math.sin(meia)) * (capa ? 0.8 : 1);
  const d = mundo(lat, lon).multiplyScalar(dist);
  void palco.controles.setLookAt(d.x, d.y, d.z, 0, 0, 0, suave && !movimentoReduzido());
}

// ---------- Troca de modo ----------
const trocas = [...document.querySelectorAll<HTMLButtonElement>('.troca [data-modo]')];
function mudarModo(m: Modo): void {
  modo = m;
  trocas.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.modo === m)));
  grupoHora.hidden = m !== 'fusos';
  const sel = palco.selecionada();
  if (sel && !existe(sel)) palco.selecionar(null);
  escreverLeitura();
  atualizar();
}
trocas.forEach((b) => b.addEventListener('click', () => mudarModo(b.dataset.modo as Modo)));
document.querySelector('.troca')!.addEventListener('keydown', (e) => {
  const k = (e as KeyboardEvent).key;
  if (k !== 'ArrowRight' && k !== 'ArrowLeft') return;
  const i = trocas.findIndex((b) => b.dataset.modo === modo);
  const prox = trocas[(i + (k === 'ArrowRight' ? 1 : trocas.length - 1)) % trocas.length];
  prox.focus();
  mudarModo(prox.dataset.modo as Modo);
});

// ---------- Ferramentas ----------
const ferramenta = (acao: string): HTMLButtonElement => document.querySelector(`.ferramenta[data-acao="${acao}"]`)!;
ferramenta('nomes').addEventListener('click', () => {
  nomes = !nomes;
  atualizar();
});
ferramenta('recomecar').addEventListener('click', () => {
  palco.selecionar(null);
  palco.isolar(null);
  escondidas.clear();
  nomes = !telaPequena();
  g.terra.rotation.y = 0;
  giro.definir(false);
  deslizaHora.definir(12);
  seletor.value = '0';
  lugar = LUGARES[0];
  g.marcar(lugar);
  mudarModo(modo);
  olharPara(-12, -50);
});

const painel = document.querySelector<HTMLElement>('.partes')!;
function abrirLista(sim: boolean): void {
  painel.classList.toggle('aberta', sim);
  ferramenta('partes').setAttribute('aria-expanded', String(sim));
}
ferramenta('partes').addEventListener('click', () => abrirLista(!painel.classList.contains('aberta')));
document.querySelector('.partes-fechar')!.addEventListener('click', () => abrirLista(false));

function atualizar(): void {
  ferramenta('nomes').setAttribute('aria-pressed', String(nomes));
  palco.mostrarRotulos(nomes);
  for (const p of PARTES) {
    const l = linhas.get(p.id)!;
    const tem = existe(p.id);
    const escondida = escondidas.has(p.id);
    palco.mostrarParte(p.id, tem && !escondida);
    l.li.classList.toggle('ausente', !tem);
    l.li.classList.toggle('escondida', escondida);
    l.botao.disabled = !tem;
    l.olho.disabled = !tem;
    l.selo.textContent = tem ? '' : p.onde === 'fusos' ? 'Só nos fusos' : 'Só nas linhas';
    const rotulo = escondida ? `Mostrar ${p.nome}` : `Esconder ${p.nome}`;
    l.olho.setAttribute('aria-label', rotulo);
    l.olho.title = rotulo;
    l.olho.replaceChildren(icone(escondida ? 'escondido' : 'visivel'));
  }
}

// ---------- Barra do topo ----------
function botaoIcone(nome: string, rotulo: string, acao: () => void): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'botao-icone';
  b.title = rotulo;
  b.setAttribute('aria-label', rotulo);
  b.append(icone(nome));
  b.addEventListener('click', acao);
  return b;
}
const tema = botaoIcone('lua', '', () => mudar({ tema: temaEscuro() ? 'claro' : 'escuro' }));
const cheia = botaoIcone('tela-cheia', 'Tela cheia', () => {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.();
});
document.querySelector('.barra-acoes')!.append(tema, cheia);
palco.aoMudarTema((t) => {
  const escuro = t === 'escuro';
  g.tema(escuro);
  tema.replaceChildren(icone(escuro ? 'sol' : 'lua'));
  const r = escuro ? 'Usar tema claro' : 'Usar tema escuro';
  tema.title = r;
  tema.setAttribute('aria-label', r);
});

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    palco.selecionar(null);
    abrirLista(false);
  }
});

// ---------- A cada quadro: girar e pôr os nomes do lado da câmera ----------
const camLocal = new THREE.Vector3();
const limitar = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
const ancorar = (id: string, lat: number, lon: number, raio = R * 1.006): void => {
  palco.ancora(id)?.copy(ponto(lat, lon, raio));
};
palco.aoQuadro((dt) => {
  if (girando && !movimentoReduzido() && !capa) g.terra.rotation.y += dt * 0.25;
  camLocal.copy(palco.camera.position);
  g.terra.worldToLocal(camLocal);
  const { lat: latC, lon: lonC } = coordenadas(camLocal);
  const lado = lonC + 22;
  ancorar('equador', 0, lado);
  ancorar('tropico-cancer', 23.43, lado);
  ancorar('tropico-capricornio', -23.43, lado);
  ancorar('circulo-artico', 66.57, lonC - 10);
  ancorar('circulo-antartico', -66.57, lonC - 10);
  ancorar('greenwich', limitar(latC + 28, -50, 50), 0);
  ancorar('linha-data', limitar(latC + 18, -50, 50), 180);
  ancorar('paralelos', -45, lonC + 38);
  ancorar('meridianos', limitar(latC - 35, -65, 65), Math.round((lonC - 30) / 15) * 15);
  ancorar('brasil', -11, -52, R * 1.003);
  ancorar('fusos', limitar(latC - 20, -50, 50), lonC + 8, R * 1.004);
  ancorar('noite', 0, (12 - utc) * 15 + 180, R * 1.01);
  palco.ancora('eixo')?.set(0, R * 1.35, 0);
});

// Começa com o Brasil de frente. No celular, só os pontos, para não cobrir o globo.
nomes = !telaPequena();
g.marcar(lugar);
g.desenharFusos(utc);
g.posicionarSol(utc);
mudarModo('linhas');
olharPara(-12, -50, false);
if (capa) new ResizeObserver(() => olharPara(-12, -50, false)).observe(document.getElementById('palco')!);
// A fonte das horas dos fusos chega depois: redesenha quando ela estiver pronta.
void document.fonts.ready.then(() => g.desenharFusos(utc));

dicaQueSome(document.getElementById('palco')!);
