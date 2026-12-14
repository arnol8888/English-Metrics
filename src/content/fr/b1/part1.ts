import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part1: Unit[] = [
  {
    id: 'fr-b1-conditionnel',
    level: 'B1',
    title: 'Le conditionnel présent',
    titleEs: 'El condicional (je voudrais, j\'aimerais, tu devrais)',
    category: 'grammar',
    summary: 'Raíz del futuro + terminaciones del imperfecto: cortesía, deseos, consejos y rumores',
    goal: 'Pedir con cortesía, expresar deseos, dar consejos y contar noticias sin confirmar.',
    keywords: ['condicional', 'cortesía', 'deseos', 'consejos', 'me gustaría', 'debería', 'podría', 'quisiera'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'Es una mezcla: la **raíz del futuro** (*parler-, ser-, aur-, ir-, fer-…*) con las **terminaciones del imperfecto** (*-ais, -ais, -ait, -ions, -iez, -aient*).',
        table: {
          head: ['', 'aimer', 'être (ser-)', 'pouvoir (pourr-)'],
          rows: [
            ['je', 'aimer**ais**', 'ser**ais**', 'pourr**ais**'],
            ['tu', 'aimer**ais**', 'ser**ais**', 'pourr**ais**'],
            ['il / elle', 'aimer**ait**', 'ser**ait**', 'pourr**ait**'],
            ['nous', 'aimer**ions**', 'ser**ions**', 'pourr**ions**'],
            ['vous', 'aimer**iez**', 'ser**iez**', 'pourr**iez**'],
            ['ils / elles', 'aimer**aient**', 'ser**aient**', 'pourr**aient**'],
          ],
        },
        tip: 'Cuidado al escuchar: *je parlerai* (futuro, "re") y *je parlerais* (condicional, "rè") suenan casi igual. El contexto decide.',
      },
      {
        title: 'Para qué sirve',
        points: [
          '**Cortesía:** *Je voudrais un café. Pourriez-vous m\'aider?*',
          '**Deseos:** *J\'aimerais voyager au Japon. Ce serait génial!*',
          '**Consejos:** *Tu devrais te reposer. À ta place, je partirais.*',
          '**Sugerencias:** *On pourrait aller au cinéma?*',
          '**Información no confirmada** (en las noticias): *Le président serait malade.* = Al parecer, el presidente está enfermo.',
        ],
        examples: [
          ex("J'aimerais bien vivre à la mer.", 'Me gustaría mucho vivir junto al mar.'),
          ex('Vous devriez prendre un parapluie.', 'Debería llevar un paraguas.'),
          ex('À ta place, je dirais la vérité.', 'Yo en tu lugar diría la verdad.'),
        ],
      },
    ],
    vocab: vocab(`
      je voudrais | quisiera | Je voudrais réserver une table.
      j'aimerais | me gustaría | J'aimerais apprendre le piano.
      tu devrais | deberías | Tu devrais dormir plus.
      on pourrait | podríamos | On pourrait sortir ce soir.
      ce serait | sería | Ce serait parfait.
      à ta place | en tu lugar | À ta place, j'accepterais.
      le conseil | el consejo | Je te donne un conseil.
      le souhait | el deseo | Fais un souhait!
      rêver de | soñar con | Je rêve de voyager.
      volontiers | con gusto | Volontiers!
      le parapluie | el paraguas | Prends ton parapluie.
      accepter | aceptar | J'accepterais l'offre.
      selon | según | Selon la radio, il y aurait un accident.
      la rumeur | el rumor | Ce n'est qu'une rumeur.
    `),
    practice: [
      mc('Je ___ un thé, s\'il vous plaît.', ['voudrais', 'voudrai', 'veux bien', 'voulais']),
      mc('Tu ___ te reposer. (consejo)', ['devrais', 'devras', 'dois', 'devrait']),
      mc('Condicional de *aller*, nous:', ['irions', 'allerions', 'irons', 'allions']),
      fill('Ce ___ génial! (être)', 'serait'),
      fill('___-vous m\'aider? (pouvoir, cortés)', 'Pourriez'),
      fill("J'___ voyager au Japon. (aimer)", 'aimerais'),
      fill('On ___ aller au cinéma? (pouvoir)', 'pourrait'),
      match([
        ['le conseil', 'el consejo'],
        ['le souhait', 'el deseo'],
        ['volontiers', 'con gusto'],
        ['selon', 'según'],
      ]),
      order('À ta place, je dirais la vérité.', 'Yo en tu lugar diría la verdad.'),
      listen("J'aimerais bien vivre à la mer."),
    ],
    exam: [
      mc('Vous ___ prendre un parapluie. (deberían)', ['devriez', 'devrez', 'deviez', 'devez']),
      mc('Ils ___ venir? (podrían)', ['pourraient', 'pourront', 'pouvaient', 'pourrait']),
      mc('*Le ministre serait malade* significa…', ['Al parecer, el ministro está enfermo.', 'El ministro será enfermo.', 'El ministro estaba enfermo.', 'El ministro debe de estar enfermo, seguro.']),
      mc('Condicional de *faire*, je:', ['ferais', 'fairais', 'ferai', 'faisais']),
      fill("Nous ___ partir demain. (vouloir)", 'voudrions'),
      fill('Il ___ besoin d\'aide. (avoir)', 'aurait'),
      fill('À votre place, je ___ ce travail. (prendre)', 'prendrais'),
      fill('Tu ___ le temps? (avoir)', 'aurais'),
      fill('Ça te ___ plaisir? (faire)', 'ferait'),
      order('Tu devrais dormir plus.', 'Deberías dormir más.'),
      match([
        ['je voudrais', 'quisiera'],
        ["j'aimerais", 'me gustaría'],
        ['tu devrais', 'deberías'],
        ['on pourrait', 'podríamos'],
      ]),
      listen('Pourriez-vous répéter, s\'il vous plaît?'),
    ],
  },
  {
    id: 'fr-b1-si',
    level: 'B1',
    title: "Les phrases avec si (l'hypothèse)",
    titleEs: 'Las oraciones con si: condiciones reales e hipotéticas',
    category: 'grammar',
    summary: 'si + presente, si + imperfecto con condicional, y la regla de oro: nunca "si + condicional"',
    goal: 'Hablar de condiciones posibles e imaginarias sin cometer el error clásico.',
    keywords: ['si', 'condicional', 'hipótesis', 'condición', 'si tuviera', 'oraciones condicionales'],
    lesson: [
      {
        title: 'Dos tipos de condición',
        table: {
          head: ['Tipo', 'Si + …', 'Resultado', 'Ejemplo'],
          rows: [
            ['posible / real', 'presente', 'presente, futuro o imperativo', "S'il pleut, je reste à la maison."],
            ['imaginaria', 'imperfecto', 'condicional', "Si j'avais de l'argent, je voyagerais."],
          ],
        },
        tip: 'Regla de oro: **después de *si* nunca va el futuro ni el condicional**. Como en español: "Si tuviera" (no "si tendría").',
      },
      {
        title: 'Ejemplos',
        examples: [
          ex("Si tu finis tôt, on ira au cinéma.", 'Si terminas temprano, iremos al cine.'),
          ex('Si tu as faim, mange quelque chose.', 'Si tienes hambre, come algo.'),
          ex("Si j'étais riche, j'achèterais une maison.", 'Si fuera rico, compraría una casa.'),
          ex("Si j'étais toi, je l'appellerais.", 'Si yo fuera tú, lo llamaría.'),
          ex('Que ferais-tu si tu gagnais au loto?', '¿Qué harías si ganaras la lotería?'),
        ],
        points: [
          '*si* + *il* se contrae: ***s\'il***. Pero *si elle* no cambia.',
          'El orden puede invertirse: *Je voyagerais **si** j\'avais de l\'argent.*',
          'Para sugerir algo: *Si on allait au restaurant?* = ¿Y si vamos al restaurante?',
        ],
      },
    ],
    vocab: vocab(`
      si | si (condición) | Si tu veux.
      gagner | ganar | Si je gagnais au loto…
      le loto | la lotería | Jouer au loto.
      riche | rico | Si j'étais riche.
      le monde entier | el mundo entero | Je ferais le tour du monde entier.
      faire le tour du monde | dar la vuelta al mundo | J'aimerais faire le tour du monde.
      avoir faim | tener hambre | Si tu as faim, mange.
      à condition que | con la condición de que | À condition que tu viennes.
      sinon | si no / de lo contrario | Dépêche-toi, sinon on rate le train.
      au cas où | por si acaso | Prends ta veste, au cas où.
      imaginer | imaginar | Imagine que tu es président.
      le pouvoir | el poder | Si j'avais le pouvoir…
      changer | cambiar | Je changerais beaucoup de choses.
      quitter | dejar, irse de | Je quitterais mon travail.
    `),
    practice: [
      mc("S'il ___ beau, on ira à la plage.", ['fait', 'fera', 'ferait', 'faisait']),
      mc("Si j'___ le temps, je lirais plus.", ['avais', 'aurais', 'ai', 'aurai']),
      mc("Si j'étais riche, j'___ une maison.", ['achèterais', 'achèterai', 'achetais', 'achète']),
      fill("___ il pleut, je reste ici. (si + il)", "S'"),
      fill('Si tu ___ toi, tu comprendrais. (être, imperfecto)', 'étais'),
      fill("Si tu finis tôt, on ___ au cinéma. (aller, futuro)", 'ira'),
      fill('Dépêche-toi, ___ on rate le bus. (si no)', 'sinon'),
      match([
        ['gagner', 'ganar'],
        ['sinon', 'de lo contrario'],
        ['au cas où', 'por si acaso'],
        ['quitter', 'dejar'],
      ]),
      order("Si j'étais toi, je l'appellerais.", 'Si yo fuera tú, lo llamaría.'),
      listen('Que ferais-tu si tu gagnais au loto?'),
    ],
    exam: [
      mc('¿Cuál es correcta?', ["Si j'avais une voiture, je partirais.", "Si j'aurais une voiture, je partirais.", "Si j'avais une voiture, je partirai.", "Si j'aurai une voiture, je partirais."]),
      mc('Si tu as soif, ___ de l\'eau.', ['bois', 'boirais', 'buvais', 'boirait']),
      mc('¿Y si vamos al cine? =', ['Si on allait au cinéma?', 'Si on irait au cinéma?', 'Si on va aller au cinéma?', 'Si on ira au cinéma?']),
      mc("Si elle ___, elle viendrait.", ['pouvait', 'pourrait', 'peut', 'pourra']),
      fill('Si nous ___ plus jeunes, nous voyagerions. (être)', 'étions'),
      fill("Si tu m'aides, je t'___ un café. (offrir, futuro)", 'offrirai'),
      fill('Si je gagnais au loto, je ___ le tour du monde. (faire)', 'ferais'),
      fill('Prends ta veste, au ___ où.', 'cas'),
      fill('Vous seriez content si vous ___ ce poste? (avoir)', 'aviez'),
      order('Si tu as faim, mange quelque chose.', 'Si tienes hambre, come algo.'),
      match([
        ['si + presente', 'futuro'],
        ['si + imperfecto', 'condicional'],
        ['le loto', 'la lotería'],
        ['imaginer', 'imaginar'],
      ]),
      listen("S'il fait beau demain, on ira à la plage."),
    ],
  },
  {
    id: 'fr-b1-subjonctif',
    level: 'B1',
    title: 'Le subjonctif présent',
    titleEs: 'El subjuntivo presente (il faut que je parte)',
    category: 'grammar',
    summary: 'Formación desde "ils", los irregulares y cuándo se usa: obligación, deseo, emoción, duda',
    goal: 'Usar el subjuntivo después de il faut que, vouloir que, les sentiments y algunas conjunciones.',
    keywords: ['subjuntivo', 'il faut que', 'que', 'deseo', 'emoción', 'duda', 'obligación', 'quiero que'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'Toma la forma **ils** del presente, quita *-ent* y añade *-e, -es, -e, -ions, -iez, -ent*. Para *nous* y *vous* se usa la raíz de *nous* (son iguales al imperfecto).',
        table: {
          head: ['', 'parler (ils parlent)', 'finir (ils finissent)', 'prendre (ils prennent)'],
          rows: [
            ['que je', 'parle', 'finisse', 'prenne'],
            ['que tu', 'parles', 'finisses', 'prennes'],
            ["qu'il / elle", 'parle', 'finisse', 'prenne'],
            ['que nous', 'parlions', 'finissions', 'prenions'],
            ['que vous', 'parliez', 'finissiez', 'preniez'],
            ["qu'ils / elles", 'parlent', 'finissent', 'prennent'],
          ],
        },
      },
      {
        title: 'Los irregulares',
        table: {
          head: ['Verbo', 'que je…', 'que nous…'],
          rows: [
            ['être', 'sois', 'soyons'],
            ['avoir', 'aie', 'ayons'],
            ['aller', 'aille', 'allions'],
            ['faire', 'fasse', 'fassions'],
            ['pouvoir', 'puisse', 'puissions'],
            ['savoir', 'sache', 'sachions'],
            ['vouloir', 'veuille', 'voulions'],
          ],
        },
      },
      {
        title: 'Cuándo se usa',
        points: [
          '**Obligación:** *Il faut que tu partes.* (Tienes que irte.)',
          '**Deseo y voluntad**: *Je veux que tu viennes. J\'aimerais que vous restiez.*',
          '**Emoción:** *Je suis content que tu sois là. J\'ai peur qu\'il pleuve.*',
          '**Duda:** *Je ne pense pas qu\'il ait raison.* (Pero *Je pense qu\'il **a** raison*, con indicativo.)',
          '**Conjunciones:** *pour que* (para que), *bien que* (aunque), *avant que* (antes de que), *à condition que*.',
        ],
        tip: 'Si el sujeto es el mismo, no hay subjuntivo, se usa el infinitivo: *Je veux **partir*** (yo), pero *Je veux **que tu partes*** (tú). Igual que en español.',
        examples: [
          ex('Il faut que je fasse mes devoirs.', 'Tengo que hacer mis tareas.'),
          ex("Je suis content que tu sois venu.", 'Me alegra que hayas venido.'),
          ex("Je parle lentement pour que tu comprennes.", 'Hablo despacio para que entiendas.'),
        ],
      },
    ],
    vocab: vocab(`
      il faut que | es necesario que | Il faut que tu viennes.
      vouloir que | querer que | Je veux que tu restes.
      souhaiter | desear | Je souhaite que tout aille bien.
      avoir peur que | tener miedo de que | J'ai peur qu'il soit tard.
      content que | contento de que | Je suis content que tu sois là.
      dommage que | lástima que | C'est dommage que tu partes.
      douter que | dudar que | Je doute qu'il vienne.
      pour que | para que | Pour que tu comprennes.
      bien que | aunque | Bien qu'il pleuve, je sors.
      avant que | antes de que | Avant qu'il soit trop tard.
      jusqu'à ce que | hasta que | Attends jusqu'à ce que je revienne.
      important | importante | Il est important que tu dormes.
      avoir raison | tener razón | Tu as raison.
      nécessaire | necesario | Il est nécessaire que vous signiez.
    `),
    practice: [
      mc('Il faut que tu ___ . (partir)', ['partes', 'pars', 'partiras', 'partais']),
      mc("Je veux que vous ___ là. (être)", ['soyez', 'êtes', 'serez', 'soyiez']),
      mc('Subjuntivo de *faire*, je:', ['fasse', 'fais', 'faise', 'ferais']),
      fill("Il faut que j'___ à la banque. (aller)", 'aille'),
      fill("Je suis contente que tu ___ venu. (être)", 'sois'),
      fill("Je parle lentement pour que tu ___. (comprendre)", 'comprennes'),
      fill("C'est dommage qu'il ne ___ pas venir. (pouvoir)", 'puisse'),
      match([
        ['pour que', 'para que'],
        ['bien que', 'aunque'],
        ['avant que', 'antes de que'],
        ["jusqu'à ce que", 'hasta que'],
      ]),
      order('Il faut que je fasse mes devoirs.', 'Tengo que hacer mis tareas.'),
      listen("C'est dommage que tu partes."),
    ],
    exam: [
      mc('Je pense qu\'il ___ raison.', ['a', 'ait', 'aie', 'aura']),
      mc('Je ne pense pas qu\'il ___ raison.', ['ait', 'a', 'aura', 'avait']),
      mc('Quiero ir =', ['Je veux aller.', 'Je veux que j\'aille.', 'Je veux que je vais.', 'Je veux que aller.']),
      mc("Bien qu'il ___, nous sortons.", ['pleuve', 'pleut', 'pleuvra', 'pleuvait']),
      fill("Il est important que vous ___ bien. (dormir)", 'dormiez'),
      fill("J'ai peur qu'il ___ trop tard. (être)", 'soit'),
      fill("Il faut que nous ___ ce travail. (finir)", 'finissions'),
      fill("Je veux que tu ___ la vérité. (savoir)", 'saches'),
      fill("Attends jusqu'à ce que je ___. (revenir)", 'revienne'),
      order("Je suis content que tu sois là.", 'Me alegra que estés aquí.'),
      match([
        ['être', 'que je sois'],
        ['avoir', "que j'aie"],
        ['aller', "que j'aille"],
        ['pouvoir', 'que je puisse'],
      ]),
      listen('Il faut que tu viennes avec moi.'),
    ],
  },
  {
    id: 'fr-b1-plus-que-parfait',
    level: 'B1',
    title: 'Le plus-que-parfait',
    titleEs: 'El pluscuamperfecto (j\'avais fini, j\'étais parti)',
    category: 'grammar',
    summary: 'El pasado anterior a otro pasado, y su uso en arrepentimientos y en el estilo indirecto',
    goal: 'Contar qué había pasado antes de otro momento del pasado.',
    keywords: ['pluscuamperfecto', 'había', 'pasado', 'antes', 'narración', 'arrepentimiento'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'Como el *passé composé*, pero con el auxiliar en **imperfecto**: *avais / étais* + participio. Las reglas de *être* y de la concordancia son las mismas.',
        table: {
          head: ['Passé composé', 'Plus-que-parfait', 'Español'],
          rows: [
            ["j'ai mangé", "j'avais mangé", 'había comido'],
            ['elle est partie', 'elle était partie', 'se había ido'],
            ['nous nous sommes levés', 'nous nous étions levés', 'nos habíamos levantado'],
          ],
        },
      },
      {
        title: 'Para qué sirve',
        points: [
          'Una acción **anterior** a otra acción pasada: *Quand je suis arrivé, le film **avait** déjà **commencé**.*',
          'Explicar la causa de algo pasado: *Il était fatigué parce qu\'il **n\'avait pas dormi**.*',
          'Arrepentimiento con *si*: *Si seulement j\'**avais su**!* (¡Si lo hubiera sabido!)',
        ],
        examples: [
          ex('Quand je suis arrivé à la gare, le train était déjà parti.', 'Cuando llegué a la estación, el tren ya se había ido.'),
          ex("Elle m'a dit qu'elle avait perdu ses clés.", 'Me dijo que había perdido sus llaves.'),
          ex("Je n'avais jamais vu la mer avant.", 'Nunca había visto el mar antes.'),
        ],
        tip: 'Palabras pista: *déjà* (ya), *jamais… avant* (nunca antes), *parce que*, *la veille* (el día anterior).',
      },
    ],
    vocab: vocab(`
      déjà | ya | Il était déjà parti.
      la veille | el día anterior | La veille, il avait plu.
      auparavant | antes, previamente | Je l'avais vu auparavant.
      si seulement | si tan solo | Si seulement j'avais su!
      regretter | arrepentirse, lamentar | Je regrette.
      rater | perder (un tren) / fallar | J'ai raté le bus.
      commencer | empezar | Le film avait commencé.
      oublier | olvidar | J'avais oublié son nom.
      prévenir | avisar | Tu ne m'avais pas prévenu!
      se rendre compte | darse cuenta | Je me suis rendu compte de l'erreur.
      la clé | la llave | Il avait perdu sa clé.
      l'erreur | el error | C'était une erreur.
      à temps | a tiempo | Je ne suis pas arrivé à temps.
      jamais | nunca | Je n'avais jamais vu ça.
    `),
    practice: [
      mc("Quand je suis arrivé, il ___ déjà parti.", ['était', 'avait', 'est', 'a']),
      mc("Elle ___ oublié son nom.", ['avait', 'était', 'ait', 'aurait']),
      mc('Si tan solo lo hubiera sabido =', ["Si seulement j'avais su!", "Si seulement j'aurais su!", 'Si seulement je savais!', "Si seulement j'ai su!"]),
      fill("Nous ___ déjà mangé. (avoir, imperfecto)", 'avions'),
      fill("Ils étaient ___ avant nous. (arriver)", 'arrivés'),
      fill("Il était fatigué parce qu'il n'avait pas ___. (dormir)", 'dormi'),
      fill("Je n'avais ___ vu la mer.", 'jamais'),
      match([
        ['la veille', 'el día anterior'],
        ['regretter', 'lamentar'],
        ['rater', 'perder (el tren)'],
        ['prévenir', 'avisar'],
      ]),
      order('Le film avait déjà commencé.', 'La película ya había empezado.'),
      listen("Tu ne m'avais pas prévenu!"),
    ],
    exam: [
      mc("Elles s'___ levées tôt.", ['étaient', 'avaient', 'étaient été', 'sont']),
      mc('Me dijo que había perdido las llaves =', ["Il m'a dit qu'il avait perdu les clés.", "Il m'a dit qu'il a perdu les clés.", "Il m'a dit qu'il perdait les clés.", "Il m'a dit qu'il était perdu les clés."]),
      mc('¿Qué tiempo se usa para la acción **anterior**?', ['plus-que-parfait', 'imparfait', 'futur', 'présent']),
      mc('La veille, il ___ beaucoup. (había llovido)', ['avait plu', 'était plu', 'a plu', 'pleuvait']),
      fill("Quand tu as appelé, j'___ déjà parti. (être)", 'étais'),
      fill("Vous ___ fini avant midi? (avoir)", 'aviez'),
      fill("Elle était ___ en retard. (arriver)", 'arrivée'),
      fill("Je ne suis pas arrivé à ___.", 'temps'),
      fill("Ils avaient ___ le train. (rater)", 'raté'),
      order("Je n'avais jamais vu la mer avant.", 'Nunca había visto el mar antes.'),
      match([
        ["j'ai mangé", "j'avais mangé"],
        ['elle est partie', 'elle était partie'],
        ['tu as vu', 'tu avais vu'],
        ['ils sont venus', 'ils étaient venus'],
      ], 'Une cada passé composé con su plus-que-parfait.'),
      listen('Le train était déjà parti.'),
    ],
  },
];
