# Corbatera Eco Lab · Economia Bàsica

Gamificació d'**Economia Bàsica · 4t ESO** (Corbatera Institut Escola, curs 2026–2027), feta a partir de la programació de cada avaluació:

- **1a avaluació:** SA **«Res no es llença. De l'illa de les flors a la nostra cooperativa»**. Cada alumne crea el seu **carnet de soci/a** amb el nom de la seva cooperativa i la ruta del projecte (A · Aliments, B · Tèxtil, C · Aparells); els enunciats fan servir el nom de la cooperativa i productes de la seva ruta.
- **2a avaluació:** projecte **«Quant costa viure pel teu compte?»**, en tres fases: *Els meus diners, ara* · *La primera feina* · *Pel meu compte*. Cada alumne fa la seva **carta de vida**.

Les missions es resolen **pas a pas** i tot el procés queda registrat en un **diari** que es descarrega com a informe.

**App:** <https://laurasc14.github.io/jocs-economia/>

## Inici: tria l'avaluació

En entrar, l'app mostra tres targetes: **1a**, **2a** i **3a avaluació**. Cada avaluació té el seu perfil:

- **1a · La cooperativa:** carnet de soci/a (nom, cooperativa, ruta, logotip i color).
- **2a · Quant costa viure pel teu compte?:** carta de vida (nom i feina de la carta que ha tocat a classe). Rangs: Estudiant → En pràctiques → Contracte temporal → Contracte indefinit → Independitzat/da → Expert/a en finances.
- **3a:** properament.

Les avaluacions que encara no han començat surten amb 🔒. Ara mateix hi ha oberta la **1a** i la **2a** (`var MOSTRA_AVAL2 = true;`, des del 19/12/2026); la 3a s'obre posant `var MOSTRA_AVAL3 = true;` a `js/app.js`. Per tornar a amagar-ne una, posa-la a `false`. En mode docent (`?docent`) es veuen totes. El botó **← Avaluacions** torna a la pantalla d'inici. L'informe només inclou els nivells de l'avaluació del perfil.

## 2a avaluació · La meva vida en números

Al mapa de la 2a avaluació hi ha un resum (tinc · gasto · em queda) i el botó **Obre el meu tauler**:

- **Ingressos:** el sou brut surt de la carta de vida (es pot canviar pel de l'oferta real de la Fita 4) i l'app calcula SS, IRPF (taula simplificada del quadern) i net.
- **Pressupost:** set partides amb dues columnes, «el que em pensava» (V9.4) i «real» (Fita 5), i la diferència.
- **Com quedo?:** saldo (superàvit o dèficit) i barres d'habitatge (30 %) i regla 50/30/20.
- **Imprevistos:** les cartes de La vida en daus o d'altres; saldo després dels imprevistos i fons d'emergència (3 mesos de necessitats).

Tot es guarda al navegador i surt a l'informe. Les missions continuen fent servir dades inventades (números nous a cada partida).

## Nivells = fases del projecte

| Nivell | Fase i unitat | Fita | Missions |
| --- | --- | --- | --- |
| 1 · El problema | Fase 1 · U1 | Fita 1 · 13/10 | Escassetat o repartiment · Cost d'oportunitat · Costos irrecuperables · Pensar al marge i incentius · Positiu/normatiu i micro/macro · Què, com i per a qui · Factors de producció · Economies plurals, drets i deures · Dades amb font · Caça l'error · BOSS |
| 2 · El mercat | Fase 2 · U2 | Fita 2 · 10/11 | Productivitat i divisió del treball · Recursos i sostenibilitat · Lleis del mercat · Llegeix la taula · Troba l'equilibri · Desplaçaments · Flux circular · De l'enquesta a la demanda · Caça l'error · BOSS |
| 3 · El pla | Fase 3 · U3 | Dossier 27/11 · Pitch 01/12 | Costos fixos i variables · Benefici · Punt mort · Tres escenaris · Formes jurídiques · Un soci, un vot · Principis cooperatius · Elements de l'empresa i organigrama · RSC i rentat verd · Caça l'error · BOSS |
| 4 · Els meus diners, ara | 2a avaluació · Fase 1 · U4 | Presentació · 19/01 | Necessitat o desig? · Els meus diners d'ara · Qui decideix per mi? · Puja i baixa · On poso els meus diners? · Les assegurances · Simple o compost? · Dèbit, crèdit o Bizum? · Caça l'error · BOSS «La setmana dels meus diners» |
| 5 · La primera feina | 2a avaluació · Fase 2 · U5 | Fita 4 · 5/02 | Qui treballa? · Els meus drets amb 16 o 17 anys · La meva primera nòmina · Les paraules de la nòmina · Llegeix la nòmina · Treu l'IVA · On van els meus impostos? · En negre o amb factura? · Caça l'error · BOSS «El primer sou» |
| 6 · Pel meu compte | 2a avaluació · Fase 3 · U6 | Fita 5 · 23/02 · Pla de vida · 11/03 | Puc viure sol/a? · El contracte de lloguer · Fixes o variables? · Quadra el pressupost · La regla 50/30/20 · Imprevistos i deute · Al comptat o a terminis? · La inflació · Caça l'error · BOSS «El primer mes pel teu compte» |

Els nivells 4, 5 i 6 són un per fase de la 2a avaluació i estan oberts per a l'alumnat. Cada nivell s'hauria de tancar abans de la fita de la seva fase. Les missions són a `js/banc-viure.js` (les que ja hi havia) i `js/banc-viure2.js` (les noves de desembre del 2026). Per obrir totes les fases d'un nivell ja treballat a classe, afegeix-lo a `ENTRENAMENT` (per exemple, `['N4']`).

**Nota del joc (5 % de la 2a avaluació):** al full *Joc* de l'Excel d'avaluació es copia, per a cada nivell, quantes fases té fetes l'alumne (màx. 9) i l'XP del BOSS (màx. 90). Nota del nivell = 50 % fases + 50 % BOSS.

## Estudi (teoria)

`estudi.html` té la teoria de les tres unitats de la 1a avaluació i `estudi-2.html`, la de la 2a: unitat 4 *Els meus diners, ara* (necessitats i desitjos, publicitat, drets del consumidor, estalvi i banc), unitat 5 *La primera feina* (treballar als 16 anys, mercat de treball, contracte, nòmina, impostos) i unitat 6 *Pel meu compte* (habitatge, lloguer, despeses, pressupost, 50/30/20, imprevistos i deute, terminis, inflació). Tot va en l'ordre de les fases: definicions, fórmules, exemples resolts (com «Espelmes Corbatera»), errors típics i esquemes. Té índex, cercador i opció d'imprimir o desar en PDF. Cada apartat té botons **Practica-ho** que obren la missió corresponent (`index.html#jugar=N3M4`; a la 2a avaluació, dels nivells 4, 5 i 6).

## Com funciona

- **Pas a pas:** cada exercici està dividit en passos; els passos resolts queden escrits com un procediment.
- **Nombres personalitzats:** es generen a partir del nom de l'alumne; cada partida té nombres nous.
- **XP:** 10 per pas a la primera; −3 per intent fallit (mínim 3); amb pista, màxim 5; amb la solució (després de 3 intents), 0. Compta la millor partida.
- **Rangs:** 1a avaluació: Aspirant → Soci/a en prova → Soci/a → Tresorer/a → Coordinador/a → Presidència. 2a avaluació: Estudiant → En pràctiques → Contracte temporal → Contracte indefinit → Independitzat/da → Expert/a en finances.
- **BOSS:** un exercici de cada fase del nivell, sense pistes; cal un 60 %. A la 1a avaluació es diu «Assemblea final»; a la 2a, «La setmana dels meus diners» (N4), «El primer sou» (N5) i «El primer mes pel teu compte» (N6).
- **Desbloqueig:** les missions s'obren en ordre. Per obrir-les totes d'un nivell treballat a classe, afegeix-lo a `var ENTRENAMENT = [];` de `js/app.js` (per exemple, `['N1']`).
- **Informe:** el botó *Descarrega l'informe* genera un HTML amb el resum i el procés (intents fallits ratllats) per penjar a Classroom.
- **Mode docent:** `?docent` obre totes les missions i mostra la Lliga i la Borsa.
- **Progrés:** es guarda al navegador de cada ordinador. Cal descarregar l'informe en acabar cada sessió.

## A classe

1a avaluació: La prova en una pantalla (`xuleta-prova.html`: conceptes clau de les fites 1 i 2 amb autocorrecció, equilibri interactiu, notícies, la Part 1 de cada alumne desada al navegador i repte de 8 preguntes; la Fase 3 hi està tancada fins que es faci a classe), Posa't a prova (`repas-teoria.html`, per unitats), Entrenament lliure (`exercicis-calcul.html`), Calculadora de la cooperativa (punt mort i tres escenaris), Kit del pitch (5 minuts i consell assessor), El mercat del pa, La caixa de la cooperativa (escape room) i Qui vol ser ric?
2a avaluació: La vida en daus (nòmina, pressupost i imprevistos).
Eines de la professora (només amb `?docent`): `lliga-cooperativa.html` i `borsa-classe.html`.

## Estructura

```
index.html            l'app (carnet, mapa, missions, diari)
estudi.html           teoria de les unitats 1, 2 i 3 (1a avaluació)
estudi-2.html         teoria de les unitats 4, 5 i 6 (2a avaluació)
xuleta-prova.html     la prova en una pantalla (fites 1 i 2, Part 1 de la prova)
css/estil.css         estil de l'app
css/estudi.css        estil de l'estudi (i de la versió impresa)
js/util.js            utilitats: atzar amb llavor, format, productes per ruta
js/banc-*.js          banc de missions (cada missió és un generador pas a pas; banc-viure.js i banc-viure2.js = 2a avaluació)
js/fases.js           quines missions formen cada nivell i en quin ordre
js/app.js             motor: carnet, mapa, passos, XP, rangs, diari i informe
*.html                jocs i eines de classe
2n-trimestre/         esborrany antic d'un nivell de la 2a avaluació (no el carrega l'app)
```

Per canviar l'ordre de les missions o moure'n una d'un nivell a un altre, només cal editar `js/fases.js`.

---

Docent: Laura Solé Català · Corbatera Institut Escola
