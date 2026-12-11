/**
 * O globo: a Terra (mapa desenhado num canvas a partir do Natural Earth, pelo
 * pacote world-atlas), as linhas imaginárias, o eixo inclinado, o Brasil em
 * destaque, os 24 fusos teóricos, a sombra da noite e o marcador de um lugar.
 * Tudo fica dentro de "terra", que é inclinado 23,4° como um globo escolar.
 */
import * as THREE from 'three';
import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import paises from 'world-atlas/countries-110m.json';
import { parte } from './partes';

export const R = 2;
const INCLINACAO = THREE.MathUtils.degToRad(23.44);
const LARG = 2048;
const ALT = 1024;

/** Ponto na superfície (ou acima dela) a partir da latitude e da longitude, em graus. */
export function ponto(lat: number, lon: number, raio = R): THREE.Vector3 {
  const f = THREE.MathUtils.degToRad(lat);
  const l = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(Math.cos(f) * Math.cos(l), Math.sin(f), -Math.cos(f) * Math.sin(l)).multiplyScalar(raio);
}

/** Latitude e longitude (graus) de um ponto em coordenadas da Terra. */
export function coordenadas(v: THREE.Vector3): { lat: number; lon: number } {
  const n = v.clone().normalize();
  return { lat: THREE.MathUtils.radToDeg(Math.asin(n.y)), lon: THREE.MathUtils.radToDeg(Math.atan2(-n.z, n.x)) };
}

const tela = (l = LARG, a = ALT): [HTMLCanvasElement, CanvasRenderingContext2D] => {
  const c = document.createElement('canvas');
  c.width = l;
  c.height = a;
  return [c, c.getContext('2d', { willReadFrequently: true })!];
};
const projecao = geoEquirectangular()
  .scale(LARG / (2 * Math.PI))
  .translate([LARG / 2, ALT / 2])
  .precision(0.2);

const topo = paises as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
const terraFirme = feature(topo, topo.objects.land);
const fronteiras = mesh(topo, topo.objects.countries, (a, b) => a !== b);
const brasilForma = feature(topo, {
  type: 'GeometryCollection',
  geometries: topo.objects.countries.geometries.filter((g) => String(g.id) === '076'),
} as GeometryCollection);

function textura(c: HTMLCanvasElement): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Mapa da Terra: mar, terra e fronteiras. */
function mapa(escuro: boolean): HTMLCanvasElement {
  const [c, g] = tela();
  const caminho = geoPath(projecao, g);
  g.fillStyle = escuro ? '#2b5f8e' : '#4f8fc4';
  g.fillRect(0, 0, LARG, ALT);
  g.beginPath();
  caminho(terraFirme);
  g.fillStyle = escuro ? '#86a873' : '#a9c98a';
  g.fill();
  g.lineWidth = 1.4;
  g.strokeStyle = escuro ? '#5f7f52' : '#7fa067';
  g.stroke();
  g.beginPath();
  caminho(fronteiras);
  g.lineWidth = 1;
  g.strokeStyle = escuro ? 'rgba(40,55,35,0.55)' : 'rgba(70,95,55,0.6)';
  g.stroke();
  return c;
}

/** Uma casca em volta da Terra (para o Brasil, os fusos e a noite). */
function casca(raio: number, material: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.SphereGeometry(raio, 128, 64), material);
  m.renderOrder = 1;
  return m;
}

/** Linha fina (tubo) pelos pontos dados, com uma faixa invisível e mais grossa para o toque. */
function linha(pontos: THREE.Vector3[], cor: string, espessura: number, fechada: boolean): THREE.Group {
  const curva = new THREE.CatmullRomCurve3(pontos, fechada, 'centripetal');
  const segs = Math.max(64, pontos.length * 2);
  const mat = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.5, emissive: cor, emissiveIntensity: 0.25 });
  const tubo = new THREE.Mesh(new THREE.TubeGeometry(curva, segs, espessura, 8, fechada), mat);
  const toque = new THREE.Mesh(new THREE.TubeGeometry(curva, segs, Math.max(espessura * 3.5, 0.045), 6, fechada), new THREE.MeshBasicMaterial({ visible: false }));
  const g = new THREE.Group();
  g.add(tubo, toque);
  return g;
}

const paralelo = (lat: number, raio = R * 1.004): THREE.Vector3[] =>
  Array.from({ length: 145 }, (_, i) => ponto(lat, -180 + i * 2.5, raio)).slice(0, 144);
const meridiano = (lon: number, raio = R * 1.004): THREE.Vector3[] =>
  Array.from({ length: 73 }, (_, i) => ponto(-90 + i * 2.5, lon, raio));

export interface Lugar {
  nome: string;
  lat: number;
  lon: number;
  /** Diferença da hora oficial para UTC, em horas (sem horário de verão). */
  utc: number;
}

export function criarGlobo() {
  const globo = new THREE.Group(); // inclinado
  globo.rotation.z = -INCLINACAO;
  const terra = new THREE.Group(); // tudo o que gira junto com a Terra
  globo.add(terra);

  // ---------- A Terra ----------
  const mapaClaro = textura(mapa(false));
  const mapaEscuro = textura(mapa(true));
  const matTerra = new THREE.MeshStandardMaterial({ map: mapaClaro, roughness: 0.85, metalness: 0 });
  const esfera = new THREE.Mesh(new THREE.SphereGeometry(R, 160, 96), matTerra);
  terra.add(esfera);

  // ---------- Brasil (casca transparente; só o Brasil é tocável) ----------
  const [cBr, gBr] = tela();
  gBr.beginPath();
  geoPath(projecao, gBr)(brasilForma);
  gBr.fillStyle = parte('brasil').cor;
  gBr.fill();
  gBr.lineWidth = 2;
  gBr.strokeStyle = '#b88a10';
  gBr.stroke();
  const alfaBr = gBr.getImageData(0, 0, LARG, ALT).data;
  const matBr = new THREE.MeshStandardMaterial({ map: textura(cBr), transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const brasil = casca(R * 1.0015, matBr);
  brasil.raycast = (raio, saida) => {
    const achados: THREE.Intersection[] = [];
    THREE.Mesh.prototype.raycast.call(brasil, raio, achados);
    for (const h of achados) {
      if (!h.uv) continue;
      const x = Math.min(LARG - 1, Math.floor(h.uv.x * LARG));
      const y = Math.min(ALT - 1, Math.floor((1 - h.uv.y) * ALT));
      if (alfaBr[(y * LARG + x) * 4 + 3] > 40) saida.push(h);
    }
  };
  terra.add(brasil);

  // ---------- Linhas ----------
  const linhas: Record<string, THREE.Group> = {};
  const especial = (id: string, pts: THREE.Vector3[], fechada = true, esp = 0.014): void => {
    linhas[id] = linha(pts, parte(id).cor, esp, fechada);
    terra.add(linhas[id]);
  };
  const TROPICO = 23 + 26 / 60;
  const POLAR = 66 + 34 / 60;
  especial('equador', paralelo(0, R * 1.006), true, 0.016);
  especial('tropico-cancer', paralelo(TROPICO, R * 1.006));
  especial('tropico-capricornio', paralelo(-TROPICO, R * 1.006));
  especial('circulo-artico', paralelo(POLAR, R * 1.006));
  especial('circulo-antartico', paralelo(-POLAR, R * 1.006));
  especial('greenwich', meridiano(0, R * 1.006), false, 0.016);
  especial('linha-data', meridiano(180, R * 1.006), false, 0.014);

  // Grade de 15 em 15 graus (sem repetir as linhas especiais).
  const grade = (id: string, conjuntos: THREE.Vector3[][], fechada: boolean): void => {
    const g = new THREE.Group();
    for (const pts of conjuntos) g.add(linha(pts, parte(id).cor, 0.0065, fechada));
    linhas[id] = g;
    terra.add(g);
  };
  const lats: number[] = [];
  for (let l = -75; l <= 75; l += 15) if (l !== 0) lats.push(l);
  grade('paralelos', lats.map((l) => paralelo(l)), true);
  const lons: number[] = [];
  for (let l = -165; l < 180; l += 15) if (l !== 0) lons.push(l);
  grade('meridianos', lons.map((l) => meridiano(l)), false);

  // ---------- Eixo e polos ----------
  const eixo = new THREE.Group();
  const matEixo = new THREE.MeshStandardMaterial({ color: parte('eixo').cor, roughness: 0.4, metalness: 0.3 });
  const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, R * 2.7, 16), matEixo);
  const matPolo = new THREE.MeshStandardMaterial({ color: '#f4f6f8', roughness: 0.4 });
  const poloN = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), matPolo);
  poloN.position.y = R * 1.01;
  const poloS = poloN.clone();
  poloS.position.y = -R * 1.01;
  const ponta = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 14), matEixo);
  ponta.position.y = R * 1.35;
  const ponta2 = ponta.clone();
  ponta2.position.y = -R * 1.35;
  eixo.add(haste, poloN, poloS, ponta, ponta2);
  globo.add(eixo); // o eixo não gira com a Terra (mas fica inclinado com ela)

  // ---------- Fusos ----------
  const [cFu, gFu] = tela(LARG, ALT);
  const texFusos = textura(cFu);
  const matFusos = new THREE.MeshBasicMaterial({ map: texFusos, transparent: true, depthWrite: false });
  const fusos = casca(R * 1.003, matFusos);
  fusos.raycast = () => {}; // as faixas cobrem tudo: escolhe-se pela lista ou pelo nome
  terra.add(fusos);
  const hora = (h: number): string => `${Math.floor(h)}h`;
  function desenharFusos(utc: number): void {
    gFu.clearRect(0, 0, LARG, ALT);
    const px = LARG / 360;
    for (let k = -12; k <= 12; k++) {
      const x0 = (Math.max(-180, k * 15 - 7.5) + 180) * px;
      const x1 = (Math.min(180, k * 15 + 7.5) + 180) * px;
      gFu.fillStyle = k % 2 === 0 ? 'rgba(124,140,240,0.30)' : 'rgba(255,255,255,0.10)';
      gFu.fillRect(x0, 0, x1 - x0, ALT);
      gFu.fillStyle = 'rgba(40,46,110,0.55)';
      gFu.fillRect(x0, 0, 1.5, ALT);
      if (Math.abs(k) === 12) continue; // as metades da ponta ganham o texto abaixo
      escreverFuso((x0 + x1) / 2, utc + k, k);
    }
    // As duas metades do fuso 12, separadas pela Linha de Data.
    escreverFuso(LARG - 3.75 * px, utc + 12, 12);
    escreverFuso(3.75 * px, utc - 12, -12);
    texFusos.needsUpdate = true;
  }
  function escreverFuso(x: number, local: number, k: number): void {
    const dia = local >= 24 ? '+1 dia' : local < 0 ? '−1 dia' : '';
    const h = ((local % 24) + 24) % 24;
    const lin = (y: number, texto: string, tamanho: number, peso = 700): void => {
      gFu.font = `${peso} ${tamanho}px Figtree Variable, system-ui, sans-serif`;
      gFu.lineWidth = tamanho / 5;
      gFu.strokeStyle = 'rgba(20,24,60,0.75)';
      gFu.strokeText(texto, x, y);
      gFu.fillStyle = '#ffffff';
      gFu.fillText(texto, x, y);
    };
    gFu.textAlign = 'center';
    gFu.textBaseline = 'middle';
    const larga = Math.abs(k) !== 12;
    const t = larga ? 30 : 19;
    for (const y of [ALT * 0.36, ALT * 0.62]) {
      lin(y, hora(h), t);
      lin(y + t * 1.05, k === 0 ? 'UTC' : `UTC${k > 0 ? '+' : '−'}${Math.abs(k)}`, t * 0.62, 600);
      if (dia) lin(y + t * 1.9, dia, t * 0.6, 600);
    }
  }

  // ---------- Noite ----------
  const solLocal = new THREE.Vector3(1, 0, 0);
  const matNoite = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { sol: { value: solLocal }, forca: { value: 0.62 } },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 sol;
      uniform float forca;
      varying vec3 vNormal;
      void main() {
        float d = dot(normalize(vNormal), normalize(sol));
        float a = smoothstep(0.06, -0.10, d) * forca;
        gl_FragColor = vec4(0.03, 0.05, 0.16, a);
      }`,
  });
  const noite = casca(R * 1.008, matNoite);
  noite.raycast = () => {};
  terra.add(noite);
  /** Hora em Greenwich (UTC) → o Sol fica a pino onde é meio-dia (aqui, no Equador). */
  function posicionarSol(utc: number): void {
    solLocal.copy(ponto(0, (12 - utc) * 15, 1));
  }

  // ---------- Marcador de lugar ----------
  const marcador = new THREE.Group();
  const matPino = new THREE.MeshStandardMaterial({ color: '#ffd23f', roughness: 0.35, emissive: '#ffd23f', emissiveIntensity: 0.35 });
  const cabeca = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 16), matPino);
  cabeca.position.y = 0.16;
  const pe = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.16, 16), matPino);
  pe.rotation.x = Math.PI;
  pe.position.y = 0.08;
  const pino = new THREE.Group();
  pino.add(cabeca, pe);
  marcador.add(pino);
  let guias = new THREE.Group();
  marcador.add(guias);
  terra.add(marcador);
  function marcar(l: Lugar): void {
    pino.position.copy(ponto(l.lat, l.lon, R * 1.004));
    pino.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pino.position.clone().normalize());
    marcador.remove(guias);
    guias = new THREE.Group();
    // O paralelo e o meridiano do lugar, tracejados em amarelo.
    const tracos = (pts: THREE.Vector3[], fechada: boolean): void => {
      const geo = new THREE.BufferGeometry().setFromPoints(fechada ? [...pts, pts[0]] : pts);
      const l2 = new THREE.Line(geo, new THREE.LineDashedMaterial({ color: '#ffd23f', dashSize: 0.06, gapSize: 0.045 }));
      l2.computeLineDistances();
      guias.add(l2);
    };
    tracos(paralelo(l.lat, R * 1.009), true);
    tracos(meridiano(l.lon, R * 1.009), false);
    marcador.add(guias);
  }

  return {
    globo,
    terra,
    esfera,
    marcador,
    pecas: [
      ...Object.entries(linhas).map(([id, objeto]) => ({ id, objeto })),
      { id: 'eixo', objeto: eixo },
      { id: 'brasil', objeto: brasil },
      { id: 'fusos', objeto: fusos },
      { id: 'noite', objeto: noite },
    ],
    tema(escuro: boolean): void {
      matTerra.map = escuro ? mapaEscuro : mapaClaro;
      matTerra.needsUpdate = true;
    },
    desenharFusos,
    posicionarSol,
    marcar,
  };
}
