import type { Unit } from '../../types';
import { ex, fill, listen, match, mc, order, vocab } from '../../helpers';

export const part1: Unit[] = [
  {
    id: 'fr-b2-subjonctif-avance',
    level: 'B2',
    title: 'Le subjonctif: usages avancés',
    titleEs: 'El subjuntivo avanzado: conjunciones, superlativos y relativas',
    category: 'grammar',
    summary: 'avant que, sans que, à moins que (con ne expletivo); le seul qui, le meilleur que; je cherche quelqu\'un qui…',
    goal: 'Dominar los usos del subjuntivo que distinguen a un hablante avanzado.',
    keywords: ['subjuntivo', 'conjunciones', 'ne expletivo', 'superlativo', 'relativas', 'avant que', 'à moins que'],
    lesson: [
      {
        title: 'Conjunciones que piden subjuntivo',
        table: {
          head: ['Conjunción', 'Español', 'Ejemplo'],
          rows: [
            ['`avant que`', 'antes de que', 'Pars avant qu\'il (ne) pleuve.'],
            ['`à moins que`', 'a menos que', 'Je viendrai, à moins que tu (ne) refuses.'],
            ['`de peur que / de crainte que`', 'por miedo a que', 'Je parle bas de peur qu\'il (ne) se réveille.'],
            ['`sans que`', 'sin que', 'Il est parti sans que je le sache.'],
            ['`pour que / afin que`', 'para que', 'Je répète afin que tout soit clair.'],
            ['`bien que / quoique`', 'aunque', 'Bien qu\'il soit tard, je continue.'],
            ['`pourvu que`', 'con tal de que / ojalá', 'Pourvu qu\'il fasse beau!'],
          ],
        },
        tip: 'El ***ne* expletivo** después de *avant que, à moins que, de peur que* **no niega nada**: es un rasgo del registro cuidado. *Avant qu\'il ne parte* = antes de que se vaya.',
      },
      {
        title: 'Después de un superlativo y en relativas',
        points: [
          'Tras un superlativo o *le seul, l\'unique, le premier, le dernier*, el subjuntivo marca opinión: *C\'est le meilleur film que j\'**aie** vu.*',
          'En relativas que describen algo **buscado o que quizá no existe**: *Je cherche un appartement qui **soit** calme.* (Pero: *J\'ai un appartement qui **est** calme.*)',
          'Con *il n\'y a personne qui / rien que*: *Il n\'y a personne qui **sache** la réponse.*',
        ],
        examples: [
          ex("C'est la seule personne qui puisse m'aider.", 'Es la única persona que puede ayudarme.'),
          ex('Je cherche quelqu\'un qui parle chinois.', 'Busco a alguien que hable chino.'),
        ],
      },
      {
        title: 'Expresiones que dudan con el subjuntivo',
        points: [
          '*Il est possible que* + subjuntivo, pero *il est probable que* + **indicativo**.',
          '*Je ne suis pas sûr que* + subjuntivo; *je suis sûr que* + indicativo.',
          '*Le fait que* suele llevar subjuntivo: *Le fait qu\'il **soit** absent m\'inquiète.*',
        ],
      },
    ],
    vocab: vocab(`
      à moins que | a menos que | À moins qu'il ne pleuve.
      de peur que | por miedo a que | De peur qu'il ne tombe.
      sans que | sin que | Sans que personne le sache.
      afin que | a fin de que | Afin que tout soit clair.
      quoique | aunque | Quoiqu'il soit riche…
      pourvu que | ojalá / con tal que | Pourvu qu'il vienne!
      le seul | el único | Le seul qui comprenne.
      le fait que | el hecho de que | Le fait qu'il mente.
      il est possible que | es posible que | Il est possible qu'il pleuve.
      il est probable que | es probable que | Il est probable qu'il viendra.
      s'inquiéter | preocuparse | Ne t'inquiète pas.
      se réveiller | despertarse | Avant qu'il ne se réveille.
      exiger | exigir | J'exige que vous partiez.
      douter | dudar | Je doute qu'il ait fini.
    `),
    practice: [
      mc("Pars avant qu'il ne ___ trop tard.", ['soit', 'est', 'sera', 'serait']),
      mc("C'est le meilleur livre que j'___ lu.", ['aie', 'ai', 'avais', 'aurai']),
      mc("Je cherche un appartement qui ___ calme.", ['soit', 'est', 'sera', 'était']),
      fill("Il est parti sans que je le ___. (savoir)", 'sache'),
      fill("___ qu'il fasse beau demain! (ojalá)", 'Pourvu'),
      fill("Il est possible qu'il ___ en retard. (être)", 'soit'),
      fill("Je viendrai, à moins que tu ne ___. (refuser)", 'refuses'),
      match([
        ['à moins que', 'a menos que'],
        ['sans que', 'sin que'],
        ['de peur que', 'por miedo a que'],
        ['quoique', 'aunque'],
      ]),
      order("C'est la seule personne qui puisse m'aider.", 'Es la única persona que puede ayudarme.'),
      listen("Pourvu qu'il fasse beau demain!"),
    ],
    exam: [
      mc("Il est probable qu'il ___ demain.", ['viendra', 'vienne', 'viendrait', 'venait']),
      mc('El *ne* en *avant qu\'il ne parte*…', ['no niega nada', 'niega el verbo', 'es un error', 'significa "nunca"']),
      mc("J'ai un ami qui ___ chinois.", ['parle', 'parlerait', 'parles', 'ait parlé']),
      mc("Il n'y a personne qui ___ la réponse.", ['sache', 'sait', 'saura', 'savait']),
      fill("Le fait qu'il ___ absent m'inquiète. (être)", 'soit'),
      fill("Je répète afin que tout ___ clair. (être)", 'soit'),
      fill("Je doute qu'il ___ fini. (avoir)", 'ait'),
      fill("C'est le plus beau pays que je ___. (connaître)", 'connaisse'),
      fill("J'exige que vous ___ tout de suite. (partir)", 'partiez'),
      order("Je cherche quelqu'un qui parle chinois.", 'Busco a alguien que hable chino.'),
      match([
        ['afin que', 'a fin de que'],
        ['pourvu que', 'ojalá'],
        ['le seul', 'el único'],
        ["s'inquiéter", 'preocuparse'],
      ]),
      listen("Il est parti sans que personne le sache."),
    ],
  },
  {
    id: 'fr-b2-conditionnel-passe',
    level: 'B2',
    title: 'Le conditionnel passé',
    titleEs: 'El condicional compuesto (j\'aurais aimé) y el "si" del pasado',
    category: 'grammar',
    summary: 'aurais / serais + participio: arrepentimientos, reproches e hipótesis sobre el pasado',
    goal: 'Hablar de lo que habría pasado y expresar arrepentimientos o reproches.',
    keywords: ['condicional compuesto', 'habría', 'hubiera', 'arrepentimiento', 'reproche', 'si hubiera'],
    lesson: [
      {
        title: 'Cómo se forma',
        body: 'Auxiliar *avoir* o *être* en **condicional** + participio: *j\'aurais mangé* (habría comido), *elle serait venue* (habría venido).',
        table: {
          head: ['Uso', 'Ejemplo', 'Español'],
          rows: [
            ['arrepentimiento', "J'aurais dû étudier.", 'Debería haber estudiado.'],
            ['reproche', "Tu aurais pu m'appeler!", '¡Podrías haberme llamado!'],
            ['deseo no cumplido', "J'aurais aimé te voir.", 'Me habría gustado verte.'],
            ['noticia no confirmada', "L'accident aurait fait trois blessés.", 'El accidente habría dejado tres heridos.'],
          ],
        },
      },
      {
        title: 'El "si" del pasado (irreal)',
        body: '**Si + plus-que-parfait**, **condicional pasado**. Como en español: "Si hubiera sabido, habría venido".',
        examples: [
          ex("Si j'avais su, je serais venu.", 'Si lo hubiera sabido, habría venido.'),
          ex("Si tu m'avais écouté, tu n'aurais pas eu de problèmes.", 'Si me hubieras escuchado, no habrías tenido problemas.'),
          ex("Si elle était partie plus tôt, elle aurait eu le train.", 'Si hubiera salido antes, habría alcanzado el tren.'),
        ],
        tip: 'Mezcla de tiempos: *Si j\'avais étudié* (pasado), *je **serais** médecin aujourd\'hui* (presente).',
      },
    ],
    vocab: vocab(`
      j'aurais dû | debería haber | J'aurais dû partir.
      tu aurais pu | podrías haber | Tu aurais pu me prévenir.
      j'aurais aimé | me habría gustado | J'aurais aimé être là.
      le regret | el arrepentimiento | Je n'ai aucun regret.
      le reproche | el reproche | Faire des reproches.
      si j'avais su | si lo hubiera sabido | Si j'avais su, je serais resté.
      rater | perder / fallar | J'aurais raté le train.
      la chance | la suerte | Tu aurais eu de la chance.
      l'occasion | la oportunidad | J'ai raté une belle occasion.
      autrement | de otro modo | J'aurais fait autrement.
      le blessé | el herido | Il y aurait trois blessés.
      prévenir | avisar | Tu aurais dû me prévenir.
      écouter | escuchar | Si tu m'avais écouté…
      tant pis | ni modo / qué le vamos a hacer | Tant pis, c'est trop tard.
    `),
    practice: [
      mc("J'___ dû étudier plus.", ['aurais', 'aurai', 'avais', 'ai']),
      mc("Si j'avais su, je ___ venu.", ['serais', 'aurais', 'étais', 'serai']),
      mc('¡Podrías haberme avisado! =', ["Tu aurais pu me prévenir!", 'Tu pourrais me prévenir!', 'Tu as pu me prévenir!', 'Tu aurais dû prévenir moi!']),
      fill("Si tu m'avais ___, tu aurais réussi. (écouter)", 'écouté'),
      fill("Elle ___ aimé te voir. (avoir, condicional)", 'aurait'),
      fill("Si nous ___ parti plus tôt… (être, imperfecto)", 'étions'),
      fill("___ pis, c'est trop tard.", 'Tant'),
      match([
        ['le regret', 'el arrepentimiento'],
        ["l'occasion", 'la oportunidad'],
        ['autrement', 'de otro modo'],
        ['la chance', 'la suerte'],
      ]),
      order("Si j'avais su, je serais venu.", 'Si lo hubiera sabido, habría venido.'),
      listen("J'aurais aimé être là."),
    ],
    exam: [
      mc("S'il avait plu, nous ___ restés à la maison.", ['serions', 'aurions', 'étions', 'serons']),
      mc("Si tu ___ plus tôt, tu aurais eu le train.", ['étais parti', 'serais parti', 'es parti', 'partirais']),
      mc("*L'incendie aurait détruit dix maisons* (noticia) significa…", ['Al parecer el incendio destruyó diez casas.', 'El incendio destruirá diez casas.', 'El incendio debería destruir diez casas.', 'El incendio destruía diez casas.']),
      mc("Si j'avais étudié, je ___ médecin aujourd'hui.", ['serais', 'aurais été', 'étais', 'serai']),
      fill("Vous ___ dû me le dire. (avoir)", 'auriez'),
      fill("Ils seraient ___ si tu les avais invités. (venir)", 'venus'),
      fill("Si j'___ eu le temps, je t'aurais aidé. (avoir)", 'avais'),
      fill("Tu aurais ___ me prévenir! (pouvoir)", 'pu'),
      fill("À ta place, j'aurais fait ___. (de otro modo)", 'autrement'),
      order("Tu aurais dû me prévenir.", 'Deberías haberme avisado.'),
      match([
        ["j'aurais dû", 'debería haber'],
        ['tu aurais pu', 'podrías haber'],
        ["j'aurais aimé", 'me habría gustado'],
        ['tant pis', 'ni modo'],
      ]),
      listen("Si tu m'avais écouté, tu aurais réussi."),
    ],
  },
  {
    id: 'fr-b2-futur-anterieur',
    level: 'B2',
    title: 'Le futur antérieur',
    titleEs: 'El futuro compuesto (j\'aurai fini): lo que habrá pasado',
    category: 'grammar',
    summary: 'aurai / serai + participio: anterioridad en el futuro, plazos y suposiciones',
    goal: 'Decir qué habrás hecho antes de un momento futuro y hacer suposiciones sobre el pasado.',
    keywords: ['futuro compuesto', 'futuro anterior', 'habrá', 'habré terminado', 'cuando haya', 'suposición'],
    lesson: [
      {
        title: 'Cómo se forma y para qué',
        body: 'Auxiliar en **futuro** + participio: *j\'aurai fini* (habré terminado), *ils seront partis* (se habrán ido).',
        points: [
          '**Una acción terminada antes de otra futura:** *Quand tu **auras fini**, tu pourras sortir.* (Cuando hayas terminado…)',
          '**Un plazo:** *D\'ici lundi, j\'**aurai lu** le livre.* (Para el lunes habré leído el libro.)',
          '**Una suposición sobre el pasado:** *Il n\'est pas là? Il **aura oublié**.* (Se le habrá olvidado.)',
        ],
        tip: 'En español decimos "cuando **hayas** terminado" (subjuntivo), pero en francés va **futuro antérieur** después de *quand, lorsque, dès que, une fois que, après que*.',
      },
      {
        title: 'Ejemplos',
        examples: [
          ex('Dès que j\'aurai reçu ta lettre, je te répondrai.', 'En cuanto haya recibido tu carta, te responderé.'),
          ex('Dans dix ans, nous aurons construit la maison.', 'En diez años habremos construido la casa.'),
          ex('Une fois que tu seras arrivé, appelle-moi.', 'Una vez que hayas llegado, llámame.'),
          ex("Elle n'est pas venue? Elle se sera trompée de jour.", '¿No vino? Se habrá equivocado de día.'),
        ],
      },
    ],
    vocab: vocab(`
      dès que | en cuanto | Dès que j'aurai fini.
      lorsque | cuando | Lorsque tu seras prêt.
      une fois que | una vez que | Une fois que tu seras arrivé.
      après que | después de que | Après qu'il sera parti.
      d'ici | para (un plazo) | D'ici demain.
      d'ici là | para entonces | D'ici là, j'aurai fini.
      terminer | terminar | J'aurai terminé à midi.
      recevoir | recibir | Dès que j'aurai reçu le colis.
      se tromper | equivocarse | Il se sera trompé.
      le délai | el plazo | Dans les délais.
      prêt | listo | Je serai prêt.
      la date limite | la fecha límite | La date limite est vendredi.
      rendre | entregar | J'aurai rendu le projet.
      sans doute | sin duda / seguramente | Il aura sans doute oublié.
    `),
    practice: [
      mc('Quand tu ___ fini, tu pourras sortir.', ['auras', 'as', 'aies', 'aurais']),
      mc("Dès qu'il ___ arrivé, on mangera.", ['sera', 'est', 'soit', 'serait']),
      mc('Se le habrá olvidado =', ['Il aura oublié.', 'Il a oublié.', 'Il aurait oublié.', 'Il oubliera.']),
      fill("D'ici lundi, j'aurai ___ le livre. (lire)", 'lu'),
      fill("Une fois que vous ___ prêts, appelez-moi. (être)", 'serez'),
      fill("Dans dix ans, nous ___ construit la maison. (avoir)", 'aurons'),
      fill("Elle se sera ___ de jour. (tromper)", 'trompée'),
      match([
        ['dès que', 'en cuanto'],
        ['lorsque', 'cuando'],
        ["d'ici là", 'para entonces'],
        ['la date limite', 'la fecha límite'],
      ]),
      order("Quand tu auras fini, tu pourras sortir.", 'Cuando hayas terminado, podrás salir.'),
      listen("D'ici là, j'aurai fini."),
    ],
    exam: [
      mc('Cuando hayas llegado, llámame =', ['Quand tu seras arrivé, appelle-moi.', "Quand tu sois arrivé, appelle-moi.", 'Quand tu es arrivé, appelle-moi.', 'Quand tu serais arrivé, appelle-moi.']),
      mc('El futur antérieur se forma con…', ['auxiliar en futuro + participio', 'auxiliar en condicional + participio', 'auxiliar en imperfecto + participio', 'futuro + infinitivo']),
      mc("Il n'est pas là? Il ___ le bus.", ['aura raté', 'raterait', 'a raté sûrement', 'ratera']),
      mc("Après qu'elle ___ partie, nous rangerons.", ['sera', 'soit', 'est', 'serait']),
      fill("Dès que j'aurai ___ le colis, je te préviendrai. (recevoir)", 'reçu'),
      fill("Ils ___ rendu le projet avant vendredi. (avoir, futuro)", 'auront'),
      fill("Lorsque tu ___ terminé, range tes affaires. (avoir)", 'auras'),
      fill("Il aura sans ___ oublié.", 'doute'),
      fill("___ demain, j'aurai tout lu. (para)", "D'ici"),
      order('Dans dix ans, nous aurons construit la maison.', 'En diez años habremos construido la casa.'),
      match([
        ['une fois que', 'una vez que'],
        ['le délai', 'el plazo'],
        ['se tromper', 'equivocarse'],
        ['sans doute', 'seguramente'],
      ]),
      listen("Dès que j'aurai fini, je t'appellerai."),
    ],
  },
  {
    id: 'fr-b2-concession',
    level: 'B2',
    title: "L'opposition et la concession",
    titleEs: 'Oponer y conceder: aunque, a pesar de, por mucho que',
    category: 'grammar',
    summary: 'bien que, même si, malgré, pourtant, avoir beau, quel que soit',
    goal: 'Matizar argumentos reconociendo una idea contraria.',
    keywords: ['concesión', 'oposición', 'aunque', 'a pesar de', 'sin embargo', 'por mucho que', 'malgré'],
    lesson: [
      {
        title: 'Las estructuras',
        table: {
          head: ['Estructura', 'Construcción', 'Ejemplo'],
          rows: [
            ['bien que / quoique', '+ subjuntivo', "Bien qu'il soit fatigué, il travaille."],
            ['même si', '+ indicativo', 'Même s\'il pleut, je sors.'],
            ['malgré / en dépit de', '+ sustantivo', 'Malgré la pluie, je sors.'],
            ['pourtant / cependant / néanmoins', 'adverbio', 'Il est riche. Pourtant, il est malheureux.'],
            ['alors que / tandis que', '+ indicativo (contraste)', 'Il travaille alors que moi, je dors.'],
            ['avoir beau', '+ infinitivo', "J'ai beau chercher, je ne trouve pas."],
          ],
        },
        tip: '*Avoir beau* = "por mucho que": *Il a beau étudier, il n\'y arrive pas* = Por mucho que estudia, no lo logra. ¡Muy francés!',
      },
      {
        title: 'Quel que soit, quoi que, où que',
        points: [
          '*quel que soit* + sustantivo (concuerda): *Quel que soit le prix, je l\'achète.* *Quelle que soit la réponse…*',
          '*quoi que* + subjuntivo = sea lo que sea que: *Quoi que tu dises, je ne changerai pas d\'avis.*',
          '*où que* + subjuntivo = dondequiera que: *Où que tu ailles, je te suivrai.*',
          'Cuidado: *quoique* (aunque) se escribe junto; *quoi que* (lo que sea que) va separado.',
        ],
        examples: [
          ex("Malgré ses efforts, il a échoué.", 'A pesar de sus esfuerzos, fracasó.'),
          ex("Même si tu insistes, je ne viendrai pas.", 'Aunque insistas, no iré.'),
        ],
      },
    ],
    vocab: vocab(`
      malgré | a pesar de | Malgré le froid.
      en dépit de | a pesar de | En dépit des difficultés.
      même si | aunque, incluso si | Même si c'est difficile.
      néanmoins | no obstante | Néanmoins, il a raison.
      alors que | mientras que | Il sort alors qu'il pleut.
      tandis que | mientras que | Lui travaille, tandis que moi…
      avoir beau | por mucho que | J'ai beau essayer.
      quel que soit | sea cual sea | Quel que soit le résultat.
      quoi que | lo que sea que | Quoi que tu fasses.
      l'effort | el esfuerzo | Malgré ses efforts.
      échouer | fracasar | Il a échoué à l'examen.
      insister | insistir | N'insiste pas.
      changer d'avis | cambiar de opinión | Je ne changerai pas d'avis.
      y arriver | lograrlo | Je n'y arrive pas.
    `),
    practice: [
      mc("Bien qu'il ___ tard, je continue.", ['soit', 'est', 'sera', 'était']),
      mc("Même s'il ___, je sors.", ['pleut', 'pleuve', 'pleuvrait', 'pleuvra']),
      mc('___ la pluie, nous sommes sortis.', ['Malgré', 'Bien que', 'Même si', 'Pourtant']),
      fill("J'ai ___ chercher, je ne trouve pas. (por mucho que)", 'beau'),
      fill("___ que soit le prix, je l'achète.", 'Quel'),
      fill("Quoi que tu ___, je t'aime. (faire)", 'fasses'),
      fill("Il est riche. ___, il est malheureux. (y sin embargo)", 'Pourtant'),
      match([
        ['malgré', 'a pesar de'],
        ['néanmoins', 'no obstante'],
        ['échouer', 'fracasar'],
        ['y arriver', 'lograrlo'],
      ]),
      order("Malgré ses efforts, il a échoué.", 'A pesar de sus esfuerzos, fracasó.'),
      listen("Même si tu insistes, je ne viendrai pas."),
    ],
    exam: [
      mc('___ la réponse, dis-la-moi. (sea cual sea, fem.)', ['Quelle que soit', 'Quel que soit', 'Quoi que soit', 'Quelque soit']),
      mc('*quoique* y *quoi que*…', ['significan cosas distintas', 'son lo mismo', 'son errores de ortografía', 'solo cambian en el registro']),
      mc("Il a beau ___, il n'y arrive pas.", ['étudier', 'étudie', 'étudié', 'étudiant']),
      mc("Elle travaille ___ moi, je me repose.", ['alors que', 'malgré', 'bien que', 'avoir beau']),
      fill("En ___ des difficultés, le projet continue.", 'dépit'),
      fill("Où que tu ___, je te suivrai. (aller)", 'ailles'),
      fill("Quoiqu'il ___ raison, personne ne l'écoute. (avoir)", 'ait'),
      fill("Je ne changerai pas d'___.", 'avis'),
      fill("Même ___ c'est difficile, j'essaie.", 'si'),
      order("J'ai beau essayer, je n'y arrive pas.", 'Por mucho que lo intento, no lo logro.'),
      match([
        ['bien que', '+ subjuntivo'],
        ['même si', '+ indicativo'],
        ['malgré', '+ sustantivo'],
        ['avoir beau', '+ infinitivo'],
      ]),
      listen("Quoi que tu dises, je ne changerai pas d'avis."),
    ],
  },
];
