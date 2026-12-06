# Geografia 3D

Camadas da Terra, relevo, clima, cartografia e o espaço construído pelas pessoas, em mapas e paisagens 3D.

Projetos 3D interativos para professores e alunos, do 1º ano do fundamental ao 3º do médio. Cada projeto é um lugar para mexer: girar, tocar nas partes e mudar valores para ver o que acontece. Não há modos nem quiz.

## Endereços

- `/`: página inicial, com a vitrine 3D e os projetos em abas, uma por submatéria (`/#<submatéria>` abre a aba)
- `/<submatéria>/`: os projetos de uma submatéria
- `/<submatéria>/<projeto>/`: o projeto 3D, independente (um site completo dentro da pasta)

- `/planeta-terra/` · **Planeta Terra** (8): `camadas-da-terra`, `placas-tectonicas`, `vulcoes`, `deriva-continental`, `formas-de-relevo`, `agentes-do-relevo`, `tipos-de-rocha-e-ciclo-das-rochas`, `solo`
- `/agua-e-clima/` · **Água e clima** (5): `ciclo-da-agua`, `bacias-hidrograficas`, `massas-de-ar-frentes-e-chuvas`, `camadas-da-atmosfera-e-efeito-estufa`, `correntes-maritimas-e-el-nino`
- `/cartografia/` · **Cartografia** (4): `globo-interativo`, `projecoes-cartograficas`, `curvas-de-nivel`, `pontos-cardeais-e-rosa-dos-ventos`
- `/espaco-humano/` · **Espaço humano** (8): `campo-e-cidade`, `evolucao-de-uma-cidade`, `fazenda-agricultura-e-agronegocio`, `industria`, `matriz-energetica-do-brasil`, `impactos-ambientais`, `piramide-etaria`, `regioes-do-brasil`

## Comandos

```powershell
npm install      # primeira vez
npm run dev      # servidor local com recarga automática
npm run build    # checa os tipos e gera a versão final em dist/
npm run preview  # abre a versão final localmente (com modo offline)
```

## Estrutura

```
index.html, inicio/        página inicial e páginas de submatéria (catálogo em inicio/catalogo.ts)
  comum/                   estilos, ícones e preferências das páginas do site
modelo-de-projeto/         ponto de partida de cada projeto novo (não é publicado)
<submatéria>/<projeto>/    o projeto: index.html, main.ts, palco.ts, bancada.ts, estilo.css, tema.css...
scripts/novo-projeto.mjs   cria um projeto a partir do modelo
```

## Projetos independentes

Cada projeto é um site sozinho: só usa arquivos da própria pasta e pacotes do npm. O build recusa um projeto que importe algo de fora da pasta dele, então mexer num projeto nunca quebra outro. O site só aponta para o projeto pelo endereço.

## Como criar um projeto

```powershell
npm run novo -- <submatéria>/<projeto>
```

1. O comando copia o `modelo-de-projeto/` para a pasta do projeto e preenche título, descrição e número com os dados do catálogo.
2. No `main.ts`, troque o exemplo pela cena de verdade: `palco.peca(objeto, { nome, texto })` deixa uma peça tocável (mostra nome e explicação), e `deslizante`, `interruptor`, `escolha` e `acao` põem controles na bancada.
3. Estilo, tema e fontes são do projeto: dá para mudar sem afetar os outros.
4. Confira cada informação em fontes confiáveis antes de publicar. Créditos de modelos, texturas e dados vão no comentário do topo do `main.ts`.
5. A página inicial marca o projeto como "Disponível" sozinha.

## Créditos

Ícones Puffy Filled por [Icons8](https://icons8.com). Páginas de navegação em React (MIT) com componentes do [Astryx](https://github.com/meta/astryx) (Meta, MIT), usando as cores e fontes da matéria. 3D com Three.js (MIT), câmera com camera-controls (MIT). Fontes Figtree e Source Serif 4 (SIL OFL).
