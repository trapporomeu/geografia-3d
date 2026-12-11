/**
 * Catálogo de Geografia 3D: submatérias e projetos, na ordem da lista geral (1 a 323; do 120 em diante, os temas acrescentados depois).
 * A URL de cada projeto é /<submatéria>/<projeto>/, igual às pastas.
 * Um projeto aparece como "Disponível" assim que a pasta dele ganha um index.html.
 */
import type { MateriaCatalogo } from './tipos-catalogo';

export const MATERIA: MateriaCatalogo = {
  "id": "geografia",
  "nome": "Geografia",
  "chamada": [
    "O planeta ",
    "por dentro e por fora",
    "."
  ],
  "frase": "Camadas da Terra, relevo, clima, cartografia e o espaço construído pelas pessoas, em mapas e paisagens 3D.",
  "submaterias": [
    {
      "slug": "planeta-terra",
      "nome": "Planeta Terra",
      "descricao": "Camadas da Terra, placas tectônicas, vulcões, relevo, rochas e solo.",
      "projetos": [
        {
          "numero": 49,
          "slug": "camadas-da-terra",
          "titulo": "Camadas da Terra",
          "descricao": "Corte o globo e veja crosta, manto e núcleo."
        },
        {
          "numero": 50,
          "slug": "placas-tectonicas",
          "titulo": "Placas tectônicas",
          "descricao": "Montanhas, terremotos e tsunamis."
        },
        {
          "numero": 51,
          "slug": "vulcoes",
          "titulo": "Vulcões",
          "descricao": "Vulcão em corte, erupção e tipos de vulcão."
        },
        {
          "numero": 52,
          "slug": "deriva-continental",
          "titulo": "Deriva continental",
          "descricao": "Da Pangeia até hoje, numa linha do tempo."
        },
        {
          "numero": 53,
          "slug": "formas-de-relevo",
          "titulo": "Formas de relevo",
          "descricao": "Planalto, planície, depressão, montanha, chapada e serra, com voo sobre o terreno."
        },
        {
          "numero": 54,
          "slug": "agentes-do-relevo",
          "titulo": "Agentes do relevo",
          "descricao": "Erosão por água, vento e geleiras, acelerada no tempo."
        },
        {
          "numero": 55,
          "slug": "tipos-de-rocha-e-ciclo-das-rochas",
          "titulo": "Rochas e ciclo das rochas",
          "descricao": "Ígneas, sedimentares e metamórficas."
        },
        {
          "numero": 56,
          "slug": "solo",
          "titulo": "Solo",
          "descricao": "Horizontes do solo e formação de voçorocas."
        },
        {
          "numero": 134,
          "slug": "terremotos-e-tsunamis",
          "titulo": "Terremotos e tsunamis",
          "descricao": "O tremor que nasce no encontro das placas e a onda que ele empurra."
        },
        {
          "numero": 135,
          "slug": "relevo-do-brasil",
          "titulo": "Relevo do Brasil",
          "descricao": "Planaltos, planícies e depressões do território brasileiro."
        },
        {
          "numero": 136,
          "slug": "continentes-e-oceanos",
          "titulo": "Continentes e oceanos",
          "descricao": "Os seis continentes e os cinco oceanos no globo."
        }
      ]
    },
    {
      "slug": "agua-e-clima",
      "nome": "Água e clima",
      "descricao": "Ciclo da água, bacias hidrográficas, massas de ar, atmosfera e correntes marítimas.",
      "projetos": [
        {
          "numero": 57,
          "slug": "ciclo-da-agua",
          "titulo": "Ciclo da água",
          "descricao": "Evaporação, condensação, chuva e infiltração."
        },
        {
          "numero": 58,
          "slug": "bacias-hidrograficas",
          "titulo": "Bacias hidrográficas",
          "descricao": "Nascente, afluentes e foz, com as bacias brasileiras."
        },
        {
          "numero": 59,
          "slug": "massas-de-ar-frentes-e-chuvas",
          "titulo": "Massas de ar, frentes e chuvas",
          "descricao": "Frentes frias e chuvas orográficas e convectivas."
        },
        {
          "numero": 60,
          "slug": "camadas-da-atmosfera-e-efeito-estufa",
          "titulo": "Atmosfera e efeito estufa",
          "descricao": "Camadas da atmosfera e o efeito estufa animado."
        },
        {
          "numero": 61,
          "slug": "correntes-maritimas-e-el-nino",
          "titulo": "Correntes marítimas e El Niño",
          "descricao": "Como o oceano espalha calor pelo planeta."
        },
        {
          "numero": 137,
          "slug": "climas-do-mundo",
          "titulo": "Climas do mundo",
          "descricao": "Equatorial, tropical, desértico, temperado e polar."
        },
        {
          "numero": 140,
          "slug": "aguas-subterraneas",
          "titulo": "Águas subterrâneas e aquíferos",
          "descricao": "A água guardada debaixo do chão e o poço que a alcança."
        },
        {
          "numero": 202,
          "slug": "mudancas-climaticas",
          "titulo": "Mudanças climáticas",
          "descricao": "Aquecimento global: causas, efeitos e acordos."
        },
        {
          "numero": 270,
          "slug": "rios-do-brasil",
          "titulo": "Rios do Brasil",
          "descricao": "Amazonas, São Francisco, Paraná: as grandes bacias brasileiras."
        },
        {
          "numero": 271,
          "slug": "climas-do-brasil",
          "titulo": "Climas do Brasil",
          "descricao": "Equatorial, tropical, semiárido e subtropical no mapa."
        },
        {
          "numero": 272,
          "slug": "tempo-e-estacao-meteorologica",
          "titulo": "Tempo e estação meteorológica",
          "descricao": "Termômetro, barômetro, pluviômetro e a previsão do tempo."
        },
        {
          "numero": 273,
          "slug": "geleiras",
          "titulo": "Geleiras e calotas polares",
          "descricao": "O gelo que esculpe montanhas e guarda água doce."
        },
        {
          "numero": 274,
          "slug": "litoral-e-oceanos",
          "titulo": "Litoral brasileiro e Amazônia Azul",
          "descricao": "Praias, falésias, ilhas e o mar que pertence ao Brasil."
        },
        {
          "numero": 275,
          "slug": "desastres-naturais",
          "titulo": "Desastres naturais no Brasil",
          "descricao": "Enchentes, deslizamentos e secas: causas e prevenção."
        }
      ]
    },
    {
      "slug": "vegetacao-e-biomas",
      "nome": "Vegetação e biomas",
      "descricao": "Florestas, cerrados, caatinga, campos e as formações vegetais do mundo.",
      "projetos": [
        {
          "numero": 138,
          "slug": "biomas-do-mundo",
          "titulo": "Biomas do mundo",
          "descricao": "Florestas, savanas, desertos, tundra: a vegetação de cada clima."
        },
        {
          "numero": 139,
          "slug": "dominios-morfoclimaticos",
          "titulo": "Domínios morfoclimáticos",
          "descricao": "Relevo, clima e vegetação juntos nas paisagens do Brasil."
        },
        {
          "numero": 259,
          "slug": "floresta-amazonica",
          "titulo": "Floresta Amazônica",
          "descricao": "Os andares da floresta, do chão à copa das árvores."
        },
        {
          "numero": 260,
          "slug": "mata-atlantica",
          "titulo": "Mata Atlântica",
          "descricao": "A floresta do litoral e o pouco que restou dela."
        },
        {
          "numero": 261,
          "slug": "cerrado",
          "titulo": "Cerrado",
          "descricao": "Árvores tortas, raízes fundas e o berço das águas."
        },
        {
          "numero": 262,
          "slug": "caatinga",
          "titulo": "Caatinga",
          "descricao": "A vegetação do Semiárido na seca e na chuva."
        },
        {
          "numero": 263,
          "slug": "pantanal",
          "titulo": "Pantanal",
          "descricao": "A planície que alaga e seca todo ano."
        },
        {
          "numero": 264,
          "slug": "pampa",
          "titulo": "Pampa",
          "descricao": "Os campos do Sul do Brasil."
        },
        {
          "numero": 265,
          "slug": "mata-de-araucarias",
          "titulo": "Mata de Araucárias",
          "descricao": "O pinheiro-do-paraná e as florestas do planalto sul."
        },
        {
          "numero": 266,
          "slug": "manguezal-e-restinga",
          "titulo": "Manguezal e restinga",
          "descricao": "A vegetação do encontro do rio com o mar."
        },
        {
          "numero": 267,
          "slug": "desertos",
          "titulo": "Desertos",
          "descricao": "Quentes e frios: a vida com pouca água."
        },
        {
          "numero": 268,
          "slug": "tundra-e-taiga",
          "titulo": "Tundra e taiga",
          "descricao": "As paisagens geladas do norte do planeta."
        },
        {
          "numero": 269,
          "slug": "savanas",
          "titulo": "Savanas",
          "descricao": "Os campos com árvores esparsas da África e da América."
        }
      ]
    },
    {
      "slug": "cartografia",
      "nome": "Cartografia",
      "descricao": "Globo, coordenadas, fusos horários, projeções, curvas de nível e orientação.",
      "projetos": [
        {
          "numero": 62,
          "slug": "globo-interativo",
          "titulo": "Globo interativo",
          "descricao": "Latitude, longitude e fusos horários."
        },
        {
          "numero": 63,
          "slug": "projecoes-cartograficas",
          "titulo": "Projeções cartográficas",
          "descricao": "Descasque o globo e compare Mercator, Peters e outras."
        },
        {
          "numero": 64,
          "slug": "curvas-de-nivel",
          "titulo": "Curvas de nível",
          "descricao": "Do mapa topográfico ao relevo 3D, e de volta."
        },
        {
          "numero": 65,
          "slug": "pontos-cardeais-e-rosa-dos-ventos",
          "titulo": "Pontos cardeais e rosa dos ventos",
          "descricao": "Orientação pelo Sol e pela bússola."
        },
        {
          "numero": 141,
          "slug": "escala-de-mapas",
          "titulo": "Escala e leitura de mapas",
          "descricao": "Escala, legenda e como medir distâncias no mapa."
        },
        {
          "numero": 142,
          "slug": "satelites-gps-e-imagens",
          "titulo": "Satélites, GPS e imagens",
          "descricao": "Como o GPS acha você e como se faz um mapa por satélite."
        },
        {
          "numero": 276,
          "slug": "planta-e-maquete",
          "titulo": "Planta e maquete",
          "descricao": "A sala de aula vista de cima, do 3D para o papel."
        },
        {
          "numero": 277,
          "slug": "mapas-tematicos",
          "titulo": "Mapas temáticos e gráficos",
          "descricao": "Mapas de população, clima e economia; como ler cada um."
        }
      ]
    },
    {
      "slug": "espaco-humano",
      "nome": "Espaço humano",
      "descricao": "Campo e cidade, agricultura, indústria, energia, impactos ambientais e as regiões do Brasil.",
      "projetos": [
        {
          "numero": 66,
          "slug": "campo-e-cidade",
          "titulo": "Campo e cidade",
          "descricao": "Uma paisagem que se transforma com o tempo."
        },
        {
          "numero": 67,
          "slug": "evolucao-de-uma-cidade",
          "titulo": "Evolução de uma cidade",
          "descricao": "Urbanização e mobilidade."
        },
        {
          "numero": 68,
          "slug": "fazenda-agricultura-e-agronegocio",
          "titulo": "Fazenda 3D",
          "descricao": "Agricultura familiar e agronegócio lado a lado."
        },
        {
          "numero": 69,
          "slug": "industria",
          "titulo": "Indústria",
          "descricao": "Da Revolução Industrial à Indústria 4.0."
        },
        {
          "numero": 70,
          "slug": "matriz-energetica-do-brasil",
          "titulo": "Matriz energética do Brasil",
          "descricao": "Fontes de energia no mapa 3D."
        },
        {
          "numero": 71,
          "slug": "impactos-ambientais",
          "titulo": "Impactos ambientais",
          "descricao": "Desmatamento, assoreamento e ilha de calor, antes e depois."
        },
        {
          "numero": 72,
          "slug": "piramide-etaria",
          "titulo": "Pirâmide etária",
          "descricao": "A população do Brasil mudando ao longo das décadas."
        },
        {
          "numero": 73,
          "slug": "regioes-do-brasil",
          "titulo": "Regiões do Brasil",
          "descricao": "Relevo, clima, vegetação e economia em camadas."
        },
        {
          "numero": 143,
          "slug": "migracoes",
          "titulo": "Migrações",
          "descricao": "Quem sai, para onde vai e por quê."
        },
        {
          "numero": 144,
          "slug": "transportes-e-globalizacao",
          "titulo": "Transportes e globalização",
          "descricao": "Portos, rodovias, ferrovias e o caminho de um produto pelo mundo."
        },
        {
          "numero": 145,
          "slug": "lixo-e-reciclagem",
          "titulo": "Lixo e reciclagem",
          "descricao": "Do lixão ao aterro sanitário e à coleta seletiva."
        },
        {
          "numero": 146,
          "slug": "amazonia-e-desmatamento",
          "titulo": "Amazônia e desmatamento",
          "descricao": "A floresta, os rios voadores e o avanço do desmatamento."
        },
        {
          "numero": 197,
          "slug": "populacao-mundial-e-idh",
          "titulo": "População mundial e IDH",
          "descricao": "Onde vivem as pessoas e como se mede a qualidade de vida."
        },
        {
          "numero": 198,
          "slug": "urbanizacao",
          "titulo": "Urbanização",
          "descricao": "O crescimento das cidades e seus problemas."
        },
        {
          "numero": 199,
          "slug": "blocos-economicos",
          "titulo": "Blocos econômicos",
          "descricao": "Mercosul, União Europeia e outros acordos entre países."
        },
        {
          "numero": 200,
          "slug": "recursos-minerais",
          "titulo": "Recursos minerais e mineração",
          "descricao": "Do minério na rocha ao produto pronto, e os impactos."
        },
        {
          "numero": 201,
          "slug": "geopolitica",
          "titulo": "Conflitos e geopolítica",
          "descricao": "Fronteiras, disputas e conflitos do mundo atual."
        },
        {
          "numero": 203,
          "slug": "industrializacao-do-brasil",
          "titulo": "Industrialização do Brasil",
          "descricao": "De Vargas aos dias de hoje: onde estão as fábricas."
        },
        {
          "numero": 204,
          "slug": "questao-agraria",
          "titulo": "Questão agrária no Brasil",
          "descricao": "Concentração de terra, agronegócio e agricultura familiar."
        },
        {
          "numero": 205,
          "slug": "rede-urbana",
          "titulo": "Rede urbana e metrópoles",
          "descricao": "Hierarquia das cidades e as metrópoles brasileiras."
        },
        {
          "numero": 278,
          "slug": "estados-e-capitais",
          "titulo": "Estados e capitais do Brasil",
          "descricao": "As 27 unidades da federação no mapa."
        },
        {
          "numero": 279,
          "slug": "territorio-e-fronteiras",
          "titulo": "Território e fronteiras do Brasil",
          "descricao": "Limites, vizinhos e pontos extremos."
        },
        {
          "numero": 280,
          "slug": "agricultura-e-pecuaria",
          "titulo": "Agricultura e pecuária",
          "descricao": "Lavouras, criações e as máquinas do campo."
        },
        {
          "numero": 281,
          "slug": "saneamento-basico",
          "titulo": "Saneamento básico",
          "descricao": "Água tratada, esgoto e coleta de lixo na cidade."
        },
        {
          "numero": 282,
          "slug": "comercio-e-servicos",
          "titulo": "Comércio e serviços",
          "descricao": "Do mercado da esquina ao porto e à internet."
        },
        {
          "numero": 283,
          "slug": "povos-e-comunidades-tradicionais",
          "titulo": "Povos e comunidades tradicionais",
          "descricao": "Quilombolas, ribeirinhos, caiçaras e extrativistas."
        },
        {
          "numero": 284,
          "slug": "unidades-de-conservacao",
          "titulo": "Unidades de conservação",
          "descricao": "Parques, reservas e terras protegidas no Brasil."
        }
      ]
    },
    {
      "slug": "regioes-do-mundo",
      "nome": "Regiões do mundo",
      "descricao": "Continentes e regiões: paisagens, população e economia.",
      "projetos": [
        {
          "numero": 191,
          "slug": "america-latina",
          "titulo": "América Latina",
          "descricao": "Paisagens, povos e economia do México à Patagônia."
        },
        {
          "numero": 192,
          "slug": "america-anglo-saxonica",
          "titulo": "América Anglo-Saxônica",
          "descricao": "Estados Unidos e Canadá."
        },
        {
          "numero": 193,
          "slug": "europa",
          "titulo": "Europa",
          "descricao": "Relevo, países e a União Europeia."
        },
        {
          "numero": 194,
          "slug": "africa",
          "titulo": "África",
          "descricao": "Do Saara às savanas: diversidade e história do continente."
        },
        {
          "numero": 195,
          "slug": "asia",
          "titulo": "Ásia",
          "descricao": "Do Himalaia às megacidades: o continente mais populoso."
        },
        {
          "numero": 196,
          "slug": "oceania",
          "titulo": "Oceania",
          "descricao": "Austrália, Nova Zelândia e as ilhas do Pacífico."
        }
      ]
    }
  ]
};
