/* Missions noves de la 2a avaluació (desembre 2026): Fase 1 «Els meus diners, ara», Fase 2 «La primera feina» i Fase 3 «Pel meu compte» */
(function () {
  var f = CE.f, eur = CE.eur, r2 = CE.r2;
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function qui(r) { return CE.pick(r, ['la Júlia', 'en Pau', 'la Nora', 'l\'Omar', 'la Clara', 'en Biel', 'la Laia', 'en Marc']); }
  function nd(x) { var c = Math.round(x * 100); return f(x, c % 100 === 0 ? 0 : c % 10 === 0 ? 1 : 2); }

  CE.BANC.push({
    id: 'VI2',
    missions: [

      /* ======================= FASE 1 · ELS MEUS DINERS, ARA ======================= */

      { id: 'PCT', titol: 'Puja i baixa', sabers: 'Percentatges successius: per què pujar i baixar el mateix fa perdre',
        recorda: 'Pujar un x % és multiplicar per <b>(1 + x)</b>; baixar un x % és multiplicar per <b>(1 − x)</b>. Els percentatges no se sumen: es multipliquen. Per això, si puja un 30 % i després baixa un 30 %, no tornes al principi.',
        gen: function (r) {
          var C = CE.int(r, 2, 8) * 100, p = CE.pick(r, [20, 25, 30, 40, 50]);
          var a = r2(C * (1 + p / 100)), b = r2(a * (1 - p / 100)), perd = r2(C - b);
          var cripto = CE.pick(r, ['una criptomoneda nova', 'el Bitcoin', 'una moneda que surt a TikTok', 'un token d\'un videojoc']);
          return {
            intro: cap(qui(r)) + ' posa <b>' + eur(C) + '</b> en ' + cripto + '. El primer mes puja un <b>' + p + ' %</b>; el segon mes baixa un <b>' + p + ' %</b>.',
            steps: [
              { q: 'Quant val la inversió després de <b>pujar</b> un ' + p + ' %?', type: 'num', ans: a, unit: '€', hint: 'Multiplica per (1 + ' + f(p / 100) + ').', line: f(C) + ' × ' + f(1 + p / 100) + ' = ' + eur(a) },
              { q: 'I després de <b>baixar</b> un ' + p + ' %?', type: 'num', ans: b, unit: '€', hint: 'Multiplica el resultat anterior per (1 − ' + f(p / 100) + ').', line: f(a) + ' × ' + f(1 - p / 100) + ' = ' + eur(b) },
              { q: 'Ha pujat i baixat el mateix percentatge. Quants euros ha <b>perdut</b> respecte als ' + eur(C) + ' inicials?', type: 'num', ans: perd, unit: '€', hint: 'Inicial − final.', line: 'Perd ' + f(C) + ' − ' + f(b) + ' = ' + eur(perd) }
            ] };
        } },

      { id: 'PUB', titol: 'Qui decideix per mi?', sabers: 'Trucs de la publicitat i descomptes de veritat',
        recorda: 'Trucs habituals: <b>escassetat</b> («només avui»), <b>prova social</b> («tothom el porta»), <b>FOMO</b> (por de quedar-te’n fora) i <b>preu ancorat</b> (un preu «abans» ratllat perquè l’actual sembli barat). <b>Descompte (%) = (preu abans − preu ara) ÷ preu abans × 100.</b>',
        gen: function (r) {
          var trucs = [['«Queden 3 unitats! Només fins a mitjanit!»', 0], ['«El 90 % dels teus amics ja el tenen.»', 1], ['«Si no t’hi apuntes avui, et quedaràs fora de la festa de l’any.»', 2], ['«Abans 120 €. Ara 59,99 €.»', 3]];
          var opts = ['Escassetat', 'Prova social', 'FOMO', 'Preu ancorat'];
          var ask = CE.shuffle(r, trucs).slice(0, 2);
          var abans = CE.int(r, 6, 16) * 10, d = CE.pick(r, [20, 25, 30, 40]), ara = r2(abans * (1 - d / 100));
          var steps = ask.map(function (it) { return { q: 'Quin truc fa servir aquest anunci? ' + it[0], type: 'choice', opts: opts, ans: it[1], hint: 'Rellegeix el «Recorda».', line: it[0] + ' → ' + opts[it[1]].toLowerCase() }; });
          steps.push({ q: 'Unes bambes marquen «abans <b>' + eur(abans) + '</b>, ara <b>' + eur(ara) + '</b>». Quin percentatge de descompte és?', type: 'num', ans: d, tol: 0.6, unit: '%', hint: '(abans − ara) ÷ abans × 100.', line: '(' + f(abans) + ' − ' + f(ara) + ') ÷ ' + f(abans) + ' × 100 = ' + d + ' %' });
          return { intro: 'Mentre mires el mòbil et surten aquests anuncis. Descobreix el truc de cadascun.', steps: steps };
        } },

      { id: 'LAI', titol: 'Els meus diners d’ara', sabers: 'Pressupost personal, saldo i objectiu d’estalvi',
        recorda: '<b>Saldo = ingressos − despeses.</b> Per estalviar per a un objectiu: <b>estalvi al mes = objectiu ÷ mesos</b>. Truc: estalvia primer, quan arriben els diners, i no esperis que en sobrin.',
        gen: function (r) {
          var paga = CE.pick(r, [20, 25, 30, 40]), extra = CE.pick(r, [10, 15, 20, 30]);
          var mob = CE.pick(r, [8, 10, 12]), ber = CE.int(r, 8, 20), oci = CE.int(r, 5, 25, 5), roba = CE.int(r, 0, 20, 5);
          var ing = paga + extra, des = mob + ber + oci + roba, sal = ing - des;
          var obj = CE.pick(r, [30, 36, 45, 60]), mesos = CE.pick(r, [3, 4, 6]), m = r2(obj / mesos);
          var feina = CE.pick(r, ['fent de cangur', 'ajudant al bar dels avis', 'donant classes de repàs', 'passejant gossos']);
          return {
            intro: cap(qui(r)) + ' té 15 anys. Cada mes rep <b>' + eur(paga) + '</b> de paga i guanya <b>' + eur(extra) + '</b> ' + feina + '. Gasta: mòbil ' + eur(mob) + ', berenars ' + eur(ber) + ', sortides ' + eur(oci) + ' i roba ' + eur(roba) + '.',
            steps: [
              { q: 'Quants són els <b>ingressos</b> del mes?', type: 'num', ans: ing, unit: '€', hint: 'Paga + el que guanya.', line: 'Ingressos = ' + f(paga) + ' + ' + f(extra) + ' = ' + eur(ing) },
              { q: 'Quin és el <b>saldo</b>? Si és negatiu, posa el signe menys.', type: 'num', ans: sal, unit: '€', hint: 'Ingressos − totes les despeses.', line: 'Saldo = ' + f(ing) + ' − ' + f(des) + ' = ' + eur(sal) },
              { q: 'Vol estalviar <b>' + eur(obj) + '</b> per a una entrada de concert d’aquí a <b>' + mesos + ' mesos</b>. Quant ha d’apartar cada mes?', type: 'num', ans: m, unit: '€', hint: 'Objectiu ÷ mesos.', line: f(obj) + ' ÷ ' + mesos + ' = ' + eur(m) + ' al mes' }
            ] };
        } },

      { id: 'RIS', titol: 'On poso els meus diners?', sabers: 'Rendibilitat, risc, liquiditat i diversificació',
        recorda: '<b>Rendibilitat:</b> el que guanyes. <b>Risc:</b> la possibilitat de perdre. <b>Liquiditat:</b> com de pressa recuperes els diners. De menys a més risc: compte d’estalvi → lletres del Tresor → fons d’inversió → accions → criptomonedes. <b>Diversificar</b> és repartir els diners per no perdre-ho tot si una cosa va malament.',
        gen: function (r) {
          var C = CE.int(r, 2, 6) * 100, half = C / 2, baixa = CE.pick(r, [10, 20, 30]), cmp = CE.pick(r, [1, 2, 3]);
          var A = r2(C * (1 - baixa / 100)), B = r2(half * (1 - baixa / 100) + half * (1 + cmp / 100));
          var parells = [['un compte d’estalvi', 'unes accions'], ['unes lletres del Tresor', 'una criptomoneda'], ['un compte d’estalvi', 'una criptomoneda'], ['unes lletres del Tresor', 'unes accions']];
          var p = CE.pick(r, parells), ord = r() < 0.5;
          return {
            intro: cap(qui(r)) + ' té <b>' + eur(C) + '</b> estalviats i no sap on posar-los.',
            steps: [
              { q: 'Què té <b>més risc</b>: ' + (ord ? p[0] + ' o ' + p[1] : p[1] + ' o ' + p[0]) + '?', type: 'choice', opts: ord ? [cap(p[0]), cap(p[1])] : [cap(p[1]), cap(p[0])], ans: ord ? 1 : 0, hint: 'Ordre de menys a més risc: compte, lletres, fons, accions, cripto.', line: 'Té més risc ' + p[1] },
              { q: 'Opció A: ho posa tot en accions i baixen un <b>' + baixa + ' %</b>. Quant li queda?', type: 'num', ans: A, unit: '€', hint: 'Multiplica per (1 − ' + f(baixa / 100) + ').', line: 'A: ' + f(C) + ' × ' + f(1 - baixa / 100) + ' = ' + eur(A) },
              { q: 'Opció B: la meitat en accions (que baixen un ' + baixa + ' %) i l’altra meitat en un compte al <b>' + cmp + ' %</b>. Quant li queda en total?', type: 'num', ans: B, unit: '€', hint: 'Calcula cada meitat per separat i suma-les.', line: 'B: ' + f(half) + ' × ' + f(1 - baixa / 100) + ' + ' + f(half) + ' × ' + f(1 + cmp / 100) + ' = ' + eur(B) }
            ] };
        } },

      { id: 'ASS', titol: 'Les assegurances', sabers: 'Prima, franquícia i quan té sentit assegurar',
        recorda: 'La <b>prima</b> és el que pagues per l’assegurança. Si passa un accident, l’asseguradora paga el dany <b>menys la franquícia</b>, que és la part que pagues tu. La pregunta clau: <b>em podria permetre pagar-ho jo?</b> Si no, assegura-ho.',
        gen: function (r) {
          var cosa = CE.pick(r, [['la moto', 1200, 2500], ['el portàtil', 600, 1200], ['la bici elèctrica', 800, 1600]]);
          var prima = CE.int(r, 4, 12) * 10, fr = CE.pick(r, [50, 100, 150]), dany = CE.int(r, cosa[1] / 100, cosa[2] / 100) * 100 / 2;
          var paga = dany - fr, tu = prima + fr;
          return {
            intro: cap(qui(r)) + ' assegura ' + cosa[0] + ' amb una <b>prima de ' + eur(prima) + ' l’any</b> i una <b>franquícia de ' + eur(fr) + '</b>. Un dia té un accident i la reparació costa <b>' + eur(dany) + '</b>.',
            steps: [
              { q: 'Quant paga l’<b>asseguradora</b>?', type: 'num', ans: paga, unit: '€', hint: 'Dany − franquícia.', line: 'Asseguradora: ' + f(dany) + ' − ' + f(fr) + ' = ' + eur(paga) },
              { q: 'Aquell any, quant ha pagat en total entre la prima i la franquícia?', type: 'num', ans: tu, unit: '€', hint: 'Prima + franquícia.', line: 'Total: ' + f(prima) + ' + ' + f(fr) + ' = ' + eur(tu) + ' (en lloc de ' + eur(dany) + ')' },
              { q: 'Quin d’aquests motius explica millor per què té sentit assegurar-se?', type: 'choice', opts: ['Perquè sempre guanyes diners', 'Perquè canvies un cost gran i inesperat per un de petit i segur', 'Perquè és obligatori per a tot'], ans: 1, hint: 'De mitjana, l’asseguradora guanya diners. Per què paguem, doncs?', line: 'Canvies un cost gran i incert per un de petit i segur' }
            ] };
        } },

      { id: 'INT', titol: 'Simple o compost?', sabers: 'Interès simple, interès compost i regla del 72',
        recorda: '<b>Interès simple:</b> I = C × i × t (sempre sobre el capital inicial). <b>Interès compost:</b> Cf = C × (1 + i)<sup>n</sup> (els interessos també generen interessos). <b>Regla del 72:</b> 72 ÷ tipus = anys que triguen a doblar-se els diners (aproximat).',
        gen: function (r) {
          var C = CE.int(r, 2, 10) * 100, i = CE.pick(r, [2, 3, 4, 5]), t = 2;
          var Is = r2(C * i / 100 * t), Cs = r2(C + Is), Cc = r2(C * Math.pow(1 + i / 100, t));
          var tx = CE.pick(r, [3, 4, 6, 8, 9, 12]);
          return {
            intro: cap(qui(r)) + ' deixa <b>' + eur(C) + '</b> en un compte al <b>' + i + ' % anual</b> durant <b>' + t + ' anys</b>.',
            steps: [
              { q: 'Amb <b>interès simple</b>, quant tindrà al final?', type: 'num', ans: Cs, unit: '€', hint: 'Interessos = C × ' + f(i / 100) + ' × 2. Després suma’ls al capital.', line: 'Simple: ' + f(C) + ' + ' + f(C) + ' × ' + f(i / 100) + ' × 2 = ' + eur(Cs) },
              { q: 'Amb <b>interès compost</b>, quant tindrà al final?', type: 'num', ans: Cc, unit: '€', hint: 'C × (1 + ' + f(i / 100) + ')².', line: 'Compost: ' + f(C) + ' × ' + f(1 + i / 100) + '² = ' + eur(Cc) },
              { q: 'Amb la <b>regla del 72</b>, en quants anys es doblen uns diners al <b>' + tx + ' %</b>?', type: 'num', ans: 72 / tx, unit: 'anys', hint: '72 ÷ ' + tx + '.', line: '72 ÷ ' + tx + ' = ' + f(72 / tx) + ' anys' }
            ] };
        } },

      { id: 'PAG', titol: 'Dèbit, crèdit o Bizum?', sabers: 'Mitjans de pagament, interessos i estafes',
        recorda: '<b>Dèbit:</b> paga amb els diners que tens al compte. <b>Crèdit:</b> el banc t’avança els diners; si ajornes el pagament, pagues interessos (de vegades molt alts). <b>Bizum:</b> envies diners amb el telèfon. Si algú et diu «t’he enviat un Bizum, accepta’l», pot ser una <b>petició</b> de diners: és una estafa habitual.',
        gen: function (r) {
          var cas = [
            ['Només vols gastar els diners que tens al compte.', ['Targeta de dèbit', 'Targeta de crèdit ajornada', 'Microcrèdit'], 0, 'Amb el dèbit no pots gastar més del que tens'],
            ['Un desconegut et diu: «T’he enviat 50 € per error, accepta el Bizum i torna-me’ls».', ['Acceptar-lo ràpid', 'Mirar si és una petició de diners i no acceptar', 'Enviar-li 50 € més'], 1, 'Sovint és una petició de diners disfressada'],
            ['El banc t’ofereix pagar la compra en quotes petites cada mes, amb un interès alt.', ['És gratis', 'Pagaràs més del que costa', 'Pagaràs menys'], 1, 'Ajornar amb interessos alts fa pagar més']
          ];
          var c = CE.shuffle(r, cas);
          var D = CE.int(r, 3, 8) * 100, tae = CE.pick(r, [18, 20, 24]), interes = r2(D * tae / 100);
          var steps = c.slice(0, 2).map(function (x) { return { q: x[0] + ' Què fas o què passa?', type: 'choice', opts: x[1], ans: x[2], hint: 'Rellegeix el «Recorda».', line: x[3] }; });
          steps.push({ q: 'Deus <b>' + eur(D) + '</b> a la targeta de crèdit al <b>' + tae + ' % anual</b>. Si no en tornes res en tot un any, quants euros d’interessos pagaràs (interès simple)?', type: 'num', ans: interes, unit: '€', hint: 'Deute × ' + f(tae / 100) + '.', line: f(D) + ' × ' + tae + ' % = ' + eur(interes) });
          return { intro: cap(qui(r)) + ' acaba de fer 16 anys i obre el seu primer compte amb targeta. Dona-li un cop de mà.', steps: steps };
        } },

      { id: 'CA4', titol: 'Caça l’error', sabers: 'Errors típics de la Fase 1',
        recorda: 'Errors habituals: sumar percentatges en lloc de multiplicar-los, creure que la renda fixa no pot perdre mai, confondre el TIN i la TAE o pensar que la blockchain fa que una inversió sigui segura.',
        gen: function (r) {
          var bugs = [
            ['pct', 'Si una inversió puja un 20 % i després baixa un 20 %, tornes a tenir el mateix.', ['Acabes amb menys: 100 × 1,2 × 0,8 = 96.', 'Acabes amb més diners.', 'Depèn del dia.']],
            ['blk', 'Si una criptomoneda fa servir blockchain, no pots perdre diners.', ['El registre és segur, però el preu pot caure igualment.', 'La blockchain garanteix guanys.', 'Les criptomonedes estan garantides pel banc.']],
            ['tae', 'Per comparar dos préstecs s’ha de mirar el TIN.', ['S’ha de mirar la TAE, que inclou les comissions.', 'S’ha de mirar el color de la targeta.', 'S’ha de mirar el nombre de quotes.']],
            ['ass', 'Una assegurança, de mitjana, surt a compte a qui la paga.', ['De mitjana no surt a compte: paguem per evitar un cost gran i inesperat.', 'Sempre et retornen la prima.', 'L’asseguradora no guanya mai diners.']],
            ['div', 'Diversificar vol dir posar tots els diners al producte que dona més.', ['Diversificar és repartir els diners en productes diferents.', 'Diversificar és gastar-ho tot.', 'Diversificar és demanar un préstec.']],
            ['deb', 'Amb la targeta de dèbit pots gastar més diners dels que tens.', ['Amb el dèbit només gastes el que tens al compte.', 'El dèbit és un préstec.', 'El dèbit cobra interessos cada mes.']]
          ];
          var ok = [['pct', 'Pujar un x % és multiplicar per (1 + x).'], ['tae', 'La TAE inclou l’interès i les comissions.'], ['div', 'Diversificar redueix les pèrdues, però també els guanys.'], ['ass', 'La franquícia és la part del dany que pagues tu.'], ['blk', 'El preu d’una criptomoneda depèn de l’oferta i la demanda.'], ['deb', 'Amb un Bizum envies diners amb el número de telèfon.']];
          var b = CE.pick(r, bugs), oks = CE.shuffle(r, ok.filter(function (o) { return o[0] !== b[0]; })).slice(0, 2);
          var lines = CE.shuffle(r, [[b[1], true], [oks[0][1], false], [oks[1][1], false]]);
          var wrong = lines.findIndex(function (l) { return l[1]; });
          var corr = CE.shuffle(r, b[2].map(function (t, i) { return [t, i === 0]; }));
          return {
            intro: 'Un influencer ha penjat aquests consells sobre diners. Un és fals:<ol class="bugs">' + lines.map(function (l) { return '<li>' + l[0] + '</li>'; }).join('') + '</ol>',
            steps: [
              { q: 'Quina frase és falsa?', type: 'choice', opts: ['Frase 1', 'Frase 2', 'Frase 3'], ans: wrong, hint: 'Rellegeix el «Recorda».', line: 'La frase falsa és la ' + (wrong + 1) },
              { q: 'Com s’hauria de corregir? «' + b[1] + '»', type: 'choice', opts: corr.map(function (c) { return c[0]; }), ans: corr.findIndex(function (c) { return c[1]; }), hint: 'Tria la frase certa que contradiu l’error.', line: 'Correcció: ' + b[2][0] }
            ] };
        } },

      /* ======================= FASE 2 · LA PRIMERA FEINA ======================= */

      { id: 'ATU', titol: 'Qui treballa?', sabers: 'Població activa, ocupada, aturada i inactiva · taxa d’atur',
        recorda: '<b>Actius:</b> persones de 16 anys o més que treballen (<b>ocupats</b>) o que busquen feina i poden començar (<b>aturats</b>). <b>Inactius:</b> ni treballen ni en busquen (estudiants, jubilats…). <b>Taxa d’atur = aturats ÷ actius × 100.</b>',
        gen: function (r) {
          var gent = [['Una noia de 16 anys que estudia batxillerat i no busca feina', 3], ['Un cambrer que treballa tot l’any', 0], ['Una dona que s’ha quedat sense feina i n’envia currículums cada setmana', 1], ['Un avi jubilat', 3], ['Un electricista autònom', 0], ['Un noi de 19 anys que busca feina des de fa tres mesos', 1]];
          var opts = ['Actiu · ocupat', 'Actiu · aturat', 'Menor de 16 anys', 'Inactiu'];
          var ask = CE.shuffle(r, gent).slice(0, 2);
          var act = CE.int(r, 20, 60) * 10, at = Math.round(act * CE.pick(r, [0.06, 0.08, 0.1, 0.12, 0.15, 0.18]));
          var t = r2(at / act * 100);
          var steps = ask.map(function (it) { return { q: '«' + it[0] + '». Què és?', type: 'choice', opts: opts, ans: it[1], hint: 'Treballa? Busca feina? Pot començar ja?', line: it[0] + ' → ' + opts[it[1]].toLowerCase() }; });
          steps.push({ q: 'En una comarca hi ha <b>' + f(act) + ' persones actives</b> i <b>' + f(at) + ' aturades</b>. Quina és la <b>taxa d’atur</b>? Arrodoneix a les dècimes.', type: 'num', ans: t, tol: 0.06, unit: '%', hint: 'Aturats ÷ actius × 100.', line: f(at) + ' ÷ ' + f(act) + ' × 100 = ' + f(t, 1) + ' %' });
          return { intro: 'L’Institut d’Estadística fa una enquesta a la comarca. Classifica les persones i calcula la taxa d’atur.', steps: steps };
        } },

      { id: 'DRE', titol: 'Els meus drets amb 16 o 17 anys', sabers: 'Límits legals per als treballadors menors de 18 anys',
        recorda: 'Amb menys de 18 anys: <b>no</b> pots treballar de nit (de 22 h a 6 h), <b>no</b> pots fer hores extres (ni pagant-les), màxim <b>8 hores al dia</b>, <b>30 minuts</b> de descans si treballes més de 4 hores i mitja seguides i <b>2 dies</b> de descans seguits cada setmana. El permís dels pares no permet saltar-se aquests límits.',
        gen: function (r) {
          var ofertes = [
            ['Treballar en una pizzeria de 19 h a 23 h.', 1, 'A partir de les 22 h és feina de nit: prohibida'],
            ['Fer de monitor al casal de 9 h a 14 h, de dilluns a divendres.', 0, '5 hores al dia i dissabte i diumenge lliures: és legal'],
            ['Fer 2 hores extres el dissabte «perquè hi ha molta feina», pagades a part.', 1, 'Els menors no poden fer hores extres'],
            ['Treballar 9 hores al dia a la collita, amb permís dels pares.', 1, 'Màxim 8 hores al dia, encara que hi hagi permís'],
            ['Treballar a la botiga de 10 h a 14 h, de dimarts a dissabte.', 0, '4 hores al dia i diumenge i dilluns de descans seguits: és legal']
          ];
          var ask = CE.shuffle(r, ofertes).slice(0, 2), h = CE.pick(r, [5, 6, 7]);
          var steps = ask.map(function (o) { return { q: 'Una oferta per a un noi de 17 anys: «' + o[0] + '» És legal?', type: 'choice', opts: ['Sí, és legal', 'No, no és legal'], ans: o[1], hint: 'Repassa: nit, hores extres, 8 hores al dia, descans.', line: o[2] }; });
          steps.push({ q: 'Una noia de 16 anys treballa <b>' + h + ' hores seguides</b>. Quants minuts de descans li toquen com a mínim?', type: 'num', ans: 30, unit: 'min', hint: 'Si són més de 4 hores i mitja seguides…', line: 'Més de 4 h i mitja seguides → 30 minuts de descans' });
          return { intro: 'Busques feina per a l’estiu. Revisa si aquestes ofertes compleixen la llei.', steps: steps };
        } },

      { id: 'BRU', titol: 'La meva primera nòmina', sabers: 'Sou brut per hores, Seguretat Social (6,5 %) i sou net',
        recorda: '<b>Sou brut = hores a la setmana × setmanes × €/hora.</b> <b>Seguretat Social = brut × 0,065.</b> Si cobres poc durant l’any, l’IRPF és 0. <b>Sou net = brut − Seguretat Social − IRPF.</b>',
        gen: function (r) {
          var h = CE.pick(r, [20, 25, 30, 35]), s = 4, eh = CE.pick(r, [9, 10, 10.5, 11, 12]);
          var b = r2(h * s * eh), ss = r2(b * 0.065), net = r2(b - ss);
          var feina = CE.pick(r, ['al casal d’estiu', 'a la terrassa del bar del poble', 'al càmping', 'a la botiga de la plaça']);
          return {
            intro: cap(qui(r)) + ' té 17 anys i aquest juliol treballa ' + feina + ': <b>' + h + ' hores a la setmana</b>, <b>' + s + ' setmanes</b>, a <b>' + eur(eh) + ' l’hora</b>.',
            steps: [
              { q: 'Quin és el <b>sou brut</b> del mes?', type: 'num', ans: b, unit: '€', hint: 'Hores × setmanes × €/hora.', line: 'Brut = ' + h + ' × ' + s + ' × ' + f(eh) + ' = ' + eur(b) },
              { q: 'Quant li descompten de <b>Seguretat Social</b> (6,5 %)?', type: 'num', ans: ss, unit: '€', hint: 'Brut × 0,065.', line: 'SS = ' + f(b) + ' × 0,065 = ' + eur(ss) },
              { q: 'No paga IRPF. Quin és el <b>sou net</b>?', type: 'num', ans: net, unit: '€', hint: 'Brut − Seguretat Social.', line: 'Net = ' + f(b) + ' − ' + f(ss) + ' = ' + eur(net) }
            ] };
        } },

      { id: 'IVA', titol: 'Treu l’IVA', sabers: 'Impostos indirectes: l’IVA i els seus tipus',
        recorda: 'L’<b>IVA</b> és un impost indirecte: el pagues quan compres. Tipus: <b>21 %</b> general, <b>10 %</b> reduït, <b>4 %</b> superreduït (pa, llet, fruita, llibres…). El preu de la botiga ja porta l’IVA: <b>preu sense IVA = preu ÷ 1,21</b> (o ÷ 1,10, o ÷ 1,04). Compte: restar el 21 % del preu final dona un resultat equivocat.',
        gen: function (r) {
          var cosa = CE.pick(r, [['uns auriculars', 21], ['una samarreta', 21], ['un mòbil', 21], ['un sopar al restaurant', 10], ['un bitllet de bus', 10]]);
          var t = cosa[1], base = CE.int(r, 2, 40) * 5, preu = r2(base * (1 + t / 100)), iva = r2(preu - base);
          var tipus = CE.pick(r, [['el pa', 2], ['els mobles', 0], ['un menú de restaurant', 1], ['un llibre de text', 2], ['una consola', 0]]);
          return {
            intro: cap(qui(r)) + ' compra ' + cosa[0] + ' per <b>' + eur(preu) + '</b>, IVA del <b>' + t + ' %</b> inclòs.',
            steps: [
              { q: 'Quin és el preu <b>sense IVA</b>?', type: 'num', ans: base, unit: '€', hint: 'Preu ÷ ' + f(1 + t / 100) + '.', line: f(preu) + ' ÷ ' + f(1 + t / 100) + ' = ' + eur(base) },
              { q: 'Quants euros d’<b>IVA</b> paga?', type: 'num', ans: iva, unit: '€', hint: 'Preu amb IVA − preu sense IVA.', line: 'IVA = ' + f(preu) + ' − ' + f(base) + ' = ' + eur(iva) },
              { q: 'Quin tipus d’IVA té ' + tipus[0] + '?', type: 'choice', opts: ['21 % (general)', '10 % (reduït)', '4 % (superreduït)'], ans: tipus[1], hint: 'Els productes més bàsics paguen menys IVA.', line: cap(tipus[0]) + ' → ' + ['21 %', '10 %', '4 %'][tipus[1]] }
            ] };
        } },

      { id: 'C100', titol: 'On van els meus impostos?', sabers: 'Despesa pública: de cada 100 €',
        recorda: 'De cada 100 € que gasten totes les administracions juntes, uns <b>41 €</b> van a protecció social (pensions, atur, ajuts), <b>14 €</b> a sanitat, <b>13 €</b> a serveis generals (inclou els interessos del deute), <b>11 €</b> a economia, <b>9 €</b> a educació i <b>12 €</b> a la resta. <b>Part = import × partida ÷ 100.</b>',
        gen: function (r) {
          var imp = CE.int(r, 10, 60) * 5, ps = r2(imp * 41 / 100), sa = r2(imp * 14 / 100), ed = r2(imp * 9 / 100);
          var on = CE.pick(r, ['de l’IRPF de la seva primera nòmina', 'de l’IVA de les compres de tot l’any', 'dels impostos d’un mes de feina']);
          return {
            intro: cap(qui(r)) + ' ha pagat <b>' + eur(imp) + '</b> ' + on + '. Vol saber on van.',
            steps: [
              { q: 'Quants euros van a <b>protecció social</b> (41 de cada 100)?', type: 'num', ans: ps, unit: '€', hint: imp + ' × 41 ÷ 100.', line: f(imp) + ' × 41 ÷ 100 = ' + eur(ps) },
              { q: 'I a <b>sanitat</b> (14 de cada 100)?', type: 'num', ans: sa, unit: '€', hint: imp + ' × 14 ÷ 100.', line: f(imp) + ' × 14 ÷ 100 = ' + eur(sa) },
              { q: 'I a <b>educació</b> (9 de cada 100)?', type: 'num', ans: ed, unit: '€', hint: imp + ' × 9 ÷ 100.', line: f(imp) + ' × 9 ÷ 100 = ' + eur(ed) }
            ] };
        } },

      { id: 'NEG', titol: 'En negre o amb factura?', sabers: 'Frau fiscal, economia submergida i qui hi perd',
        recorda: '<b>Frau fiscal:</b> no pagar els impostos que toquen (cobrar en negre, feines sense factura). Qui treballa en negre <b>no cotitza</b>: no té atur, ni baixa pagada, ni anys per a la pensió. I tothom té menys diners per a hospitals i escoles.',
        gen: function (r) {
          var base = CE.int(r, 8, 40) * 10, amb = r2(base * 1.21), iva = r2(amb - base);
          var ofici = CE.pick(r, ['el lampista', 'l’electricista', 'el pintor', 'la mecànica']);
          var perd = CE.pick(r, [['El treballador en negre', ['Res', 'L’atur, la baixa pagada i els anys de pensió', 'Només el sou d’un dia'], 1, 'No cotitza: perd atur, baixa i pensió'], ['La resta de la gent', ['Res, no els afecta', 'Diners per a pensions, hospitals i escoles', 'El seu sou'], 1, 'Hi ha menys diners per als serveis públics']]);
          return {
            intro: ofici.charAt(0).toUpperCase() + ofici.slice(1) + ' et diu: «Són <b>' + eur(base) + '</b> sense factura, o més si en vols factura.» L’IVA és del 21 %.',
            steps: [
              { q: 'Quant costa la feina <b>amb factura</b>?', type: 'num', ans: amb, unit: '€', hint: base + ' × 1,21.', line: f(base) + ' × 1,21 = ' + eur(amb) },
              { q: 'Quants euros d’IVA deixa de cobrar Hisenda si es fa sense factura?', type: 'num', ans: iva, unit: '€', hint: 'Preu amb factura − preu sense factura.', line: f(amb) + ' − ' + f(base) + ' = ' + eur(iva) },
              { q: perd[0] + ', què hi perd?', type: 'choice', opts: perd[1], ans: perd[2], hint: 'Pensa en les cotitzacions i en els serveis públics.', line: perd[3] }
            ] };
        } },

      { id: 'CA5', titol: 'Caça l’error', sabers: 'Errors típics de la Fase 2',
        recorda: 'Errors habituals: confondre brut i net, pensar que un menor pot fer hores extres si les cobra, treure l’IVA restant el 21 % o pensar que un estudiant que no busca feina és aturat.',
        gen: function (r) {
          var bugs = [
            ['atu', 'Un estudiant de 16 anys que no busca feina compta com a aturat.', ['És inactiu: no treballa ni busca feina.', 'És ocupat.', 'És aturat de llarga durada.']],
            ['ext', 'Un treballador de 17 anys pot fer hores extres si l’empresa les paga.', ['Els menors no poden fer hores extres de cap manera.', 'Pot fer-ne fins a 10 al mes.', 'Pot fer-ne si ho diu el conveni.']],
            ['iva', 'Per treure l’IVA d’un preu, li restes el 21 %.', ['Es divideix el preu entre 1,21.', 'Es multiplica per 1,21.', 'Es divideix entre 21.']],
            ['net', 'El sou brut és el que t’arriba al compte.', ['El que t’arriba al compte és el sou net.', 'El brut i el net són iguals.', 'El brut és el que paga l’empresa a Hisenda.']],
            ['neg', 'Treballar en negre no té cap inconvenient per al treballador.', ['No cotitza: no té atur, ni baixa pagada, ni anys de pensió.', 'Cobra el doble.', 'Té més vacances.']],
            ['irp', 'L’IRPF és igual per a tothom, guanyi el que guanyi.', ['L’IRPF és progressiu: com més guanyes, més percentatge pagues.', 'L’IRPF només el paguen les empreses.', 'L’IRPF és un impost sobre el que compres.']]
          ];
          var ok = [['atu', 'Taxa d’atur = aturats ÷ actius × 100.'], ['ext', 'Amb 16 anys no pots treballar de 22 h a 6 h.'], ['iva', 'L’IVA del pa és del 4 %.'], ['net', 'La Seguretat Social del treballador és el 6,5 % del brut.'], ['neg', 'El frau fiscal fa que hi hagi menys diners per als serveis públics.'], ['irp', 'L’empresa et reté l’IRPF i el paga a Hisenda per tu.']];
          var b = CE.pick(r, bugs), oks = CE.shuffle(r, ok.filter(function (o) { return o[0] !== b[0]; })).slice(0, 2);
          var lines = CE.shuffle(r, [[b[1], true], [oks[0][1], false], [oks[1][1], false]]);
          var wrong = lines.findIndex(function (l) { return l[1]; });
          var corr = CE.shuffle(r, b[2].map(function (t, i) { return [t, i === 0]; }));
          return {
            intro: 'Un company ha fet aquest resum per a la Fita 4, però hi ha un error:<ol class="bugs">' + lines.map(function (l) { return '<li>' + l[0] + '</li>'; }).join('') + '</ol>',
            steps: [
              { q: 'Quina frase és falsa?', type: 'choice', opts: ['Frase 1', 'Frase 2', 'Frase 3'], ans: wrong, hint: 'Rellegeix el «Recorda».', line: 'La frase falsa és la ' + (wrong + 1) },
              { q: 'Com s’hauria de corregir? «' + b[1] + '»', type: 'choice', opts: corr.map(function (c) { return c[0]; }), ans: corr.findIndex(function (c) { return c[1]; }), hint: 'Tria la frase certa que contradiu l’error.', line: 'Correcció: ' + b[2][0] }
            ] };
        } },

      /* ======================= FASE 3 · PEL MEU COMPTE ======================= */

      { id: 'ESF', titol: 'Puc viure sol/a?', sabers: 'Esforç d’habitatge i diners per entrar a viure',
        recorda: '<b>Esforç d’habitatge = cost de l’habitatge ÷ sou net × 100.</b> Més del <b>30 %</b> és massa. Per entrar a viure cal pagar el <b>primer mes</b> i la <b>fiança</b> (1 mes), i de vegades fins a 2 mesos més de garantia.',
        gen: function (r) {
          var net = CE.int(r, 18, 26) * 50, hab = CE.int(r, 25, 60) * 10, esf = r2(hab / net * 100), max = r2(net * 0.3), ent = hab * 2;
          var tipus = CE.pick(r, ['una habitació en un pis compartit', 'un estudi petit', 'una habitació a prop de la feina']);
          return {
            intro: cap(qui(r)) + ' té 23 anys i cobra <b>' + eur(net) + ' nets</b>. Ha trobat ' + tipus + ' per <b>' + eur(hab) + ' al mes</b>.',
            steps: [
              { q: 'Quin és el seu <b>esforç d’habitatge</b>? Arrodoneix a les dècimes.', type: 'num', ans: Math.round(esf * 10) / 10, tol: 0.06, unit: '%', hint: hab + ' ÷ ' + net + ' × 100.', line: f(hab) + ' ÷ ' + f(net) + ' × 100 = ' + f(Math.round(esf * 10) / 10, 1) + ' %' },
              { q: 'Fins a quant hauria de costar com a màxim, segons el 30 %?', type: 'num', ans: max, unit: '€', hint: 'Sou net × 0,30.', line: f(net) + ' × 0,30 = ' + eur(max) },
              { q: 'Quants diners necessita per <b>entrar</b> (primer mes + fiança d’un mes)?', type: 'num', ans: ent, unit: '€', hint: 'Lloguer × 2.', line: f(hab) + ' + ' + f(hab) + ' = ' + eur(ent) }
            ] };
        } },

      { id: 'LLO', titol: 'El contracte de lloguer', sabers: 'Drets i deures de l’inquilí',
        recorda: 'Durada mínima: <b>5 anys</b> (7 si el propietari és una empresa). Pots marxar a partir dels <b>6 mesos</b> avisant amb 30 dies. <b>Fiança:</b> 1 mes, dipositada a l’Incasòl. Els <b>honoraris d’agència</b> els paga el propietari. La pujada anual té un límit (l’índex <b>IRAV</b>). Les reparacions necessàries les paga el propietari.',
        gen: function (r) {
          var q = [
            ['El propietari et vol fer fora al cap d’un any «perquè sí». Pot?', ['Sí, quan vulgui', 'No: tens dret a quedar-t’hi com a mínim 5 anys', 'Només si li pagues més'], 1, 'Durada mínima de 5 anys'],
            ['L’agència et vol cobrar 400 € d’honoraris. Qui els ha de pagar?', ['Tu', 'El propietari', 'A mitges'], 1, 'Els honoraris d’agència els paga el propietari'],
            ['La caldera s’espatlla perquè és vella. Qui paga la reparació?', ['Tu', 'El propietari', 'L’Ajuntament'], 1, 'Les reparacions necessàries les paga el propietari'],
            ['Algú et demana un Bizum per reservar un pis que encara no has vist. Què fas?', ['Pago ràpid perquè no me’l prenguin', 'No pago res fins a veure el pis i signar', 'Envio la meitat'], 1, 'No es paga res abans de veure el pis: és una estafa habitual']
          ];
          var ask = CE.shuffle(r, q).slice(0, 2), ll = CE.int(r, 30, 70) * 10, irav = CE.pick(r, [2.2, 2.57, 3]), nou = r2(ll * (1 + irav / 100));
          var steps = ask.map(function (x) { return { q: x[0], type: 'choice', opts: x[1], ans: x[2], hint: 'Rellegeix el «Recorda».', line: x[3] }; });
          steps.push({ q: 'Pagues <b>' + eur(ll) + '</b> de lloguer i el contracte diu que pujarà amb l’IRAV, que és del <b>' + nd(irav) + ' %</b>. Quin serà el lloguer nou?', type: 'num', ans: nou, unit: '€', hint: ll + ' × ' + f(1 + irav / 100, 4) + '.', line: f(ll) + ' × ' + f(1 + irav / 100, 4) + ' = ' + eur(nou) });
          return { intro: cap(qui(r)) + ' acaba de llogar una habitació i té dubtes sobre el contracte.', steps: steps };
        } },

      { id: 'INF', titol: 'La inflació', sabers: 'IPC, preus futurs i poder adquisitiu',
        recorda: 'La <b>inflació</b> és la pujada general dels preus i es mesura amb l’<b>IPC</b>. <b>Preu d’aquí a un any = preu × (1 + inflació).</b> <b>Què podràs comprar amb els mateixos diners = diners ÷ (1 + inflació).</b> Si la inflació baixa, els preus no baixen: pugen més a poc a poc.',
        gen: function (r) {
          var inf = CE.pick(r, [2, 3, 3.5, 4, 4.1, 5]), menj = CE.int(r, 20, 30) * 10, nou = r2(menj * (1 + inf / 100));
          var din = CE.pick(r, [500, 800, 1000, 1200]), pa = r2(din / (1 + inf / 100));
          var sou = CE.pick(r, [1, 2, 3, 5, 6]);
          return {
            intro: cap(qui(r)) + ' gasta <b>' + eur(menj) + '</b> al mes en menjar. L’IPC d’aquest any és del <b>' + nd(inf) + ' %</b>.',
            steps: [
              { q: 'Quant gastarà en menjar d’aquí a un any si compra el mateix?', type: 'num', ans: nou, unit: '€', hint: menj + ' × ' + f(1 + inf / 100, 3) + '.', line: f(menj) + ' × ' + f(1 + inf / 100, 3) + ' = ' + eur(nou) },
              { q: 'Té <b>' + eur(din) + '</b> guardats a casa. D’aquí a un any, què podrà comprar amb ells, en euros d’ara?', type: 'num', ans: pa, unit: '€', hint: din + ' ÷ ' + f(1 + inf / 100, 3) + '.', line: f(din) + ' ÷ ' + f(1 + inf / 100, 3) + ' = ' + eur(pa) },
              { q: 'Si li apugen el sou un <b>' + sou + ' %</b> i els preus pugen un <b>' + nd(inf) + ' %</b>, podrà comprar més o menys coses?', type: 'choice', opts: ['Més', 'Menys', 'Les mateixes'], ans: sou > inf ? 0 : sou < inf ? 1 : 2, hint: 'Compara la pujada del sou amb la dels preus.', line: sou + ' % ' + (sou > inf ? '>' : sou < inf ? '<' : '=') + ' ' + nd(inf) + ' % → ' + (sou > inf ? 'més' : sou < inf ? 'menys' : 'les mateixes') }
            ] };
        } }
    ]
  });
})();
