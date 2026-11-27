// Forme di riferimento copiate dalle tabelle di coniugazione di
// en.wiktionary.org (consultate il 2026-11-27), con i macron tolti.
// Fonti: https://en.wiktionary.org/wiki/amo , /habeo , /rego , /capio ,
// /audio , /facio , /fio , /sum , /absum , /prosum , /possum , /eo , /fero ,
// /volo , /nolo
//
// Dove Wiktionary elenca più grafie per una stessa cella (forme arcaiche o
// poetiche, es. "amarunt", "siem", "volt") si riporta solo la forma
// principale: le varianti accettate dal motore sono solo quelle previste da
// CLAUDE.md (-erunt/-ere, -ris/-re, e il campo "varianti" di
// data/verbi.json), non tutte le grafie storiche di Wiktionary.
// Per "eo" lo "standard" generato dal motore usa il tema del perfetto
// scritto nel paradigma ("ii"); la variante "ivi" (anch'essa da Wiktionary)
// è verificata a parte in generatore.test.ts.

export const wiktionary = {
  amo: {
    indicativoAttivo: {
      presente: ['amo', 'amas', 'amat', 'amamus', 'amatis', 'amant'],
      imperfetto: ['amabam', 'amabas', 'amabat', 'amabamus', 'amabatis', 'amabant'],
      futuro: ['amabo', 'amabis', 'amabit', 'amabimus', 'amabitis', 'amabunt'],
      perfetto: ['amavi', 'amavisti', 'amavit', 'amavimus', 'amavistis', 'amaverunt'],
      piuccheperfetto: ['amaveram', 'amaveras', 'amaverat', 'amaveramus', 'amaveratis', 'amaverant'],
      futuroAnteriore: ['amavero', 'amaveris', 'amaverit', 'amaverimus', 'amaveritis', 'amaverint'],
    },
    congiuntivoAttivo: {
      presente: ['amem', 'ames', 'amet', 'amemus', 'ametis', 'ament'],
      imperfetto: ['amarem', 'amares', 'amaret', 'amaremus', 'amaretis', 'amarent'],
      perfetto: ['amaverim', 'amaveris', 'amaverit', 'amaverimus', 'amaveritis', 'amaverint'],
      piuccheperfetto: ['amavissem', 'amavisses', 'amavisset', 'amavissemus', 'amavissetis', 'amavissent'],
    },
    indicativoPassivo: {
      presente: ['amor', 'amaris', 'amatur', 'amamur', 'amamini', 'amantur'],
      imperfetto: ['amabar', 'amabaris', 'amabatur', 'amabamur', 'amabamini', 'amabantur'],
      futuro: ['amabor', 'amaberis', 'amabitur', 'amabimur', 'amabimini', 'amabuntur'],
      perfetto: ['amatus sum', 'amatus es', 'amatus est', 'amati sumus', 'amati estis', 'amati sunt'],
      piuccheperfetto: ['amatus eram', 'amatus eras', 'amatus erat', 'amati eramus', 'amati eratis', 'amati erant'],
      futuroAnteriore: ['amatus ero', 'amatus eris', 'amatus erit', 'amati erimus', 'amati eritis', 'amati erunt'],
    },
    congiuntivoPassivo: {
      presente: ['amer', 'ameris', 'ametur', 'amemur', 'amemini', 'amentur'],
      imperfetto: ['amarer', 'amareris', 'amaretur', 'amaremur', 'amaremini', 'amarentur'],
      perfetto: ['amatus sim', 'amatus sis', 'amatus sit', 'amati simus', 'amati sitis', 'amati sint'],
      piuccheperfetto: ['amatus essem', 'amatus esses', 'amatus esset', 'amati essemus', 'amati essetis', 'amati essent'],
    },
  },
  habeo: {
    indicativoAttivo: {
      presente: ['habeo', 'habes', 'habet', 'habemus', 'habetis', 'habent'],
      imperfetto: ['habebam', 'habebas', 'habebat', 'habebamus', 'habebatis', 'habebant'],
      futuro: ['habebo', 'habebis', 'habebit', 'habebimus', 'habebitis', 'habebunt'],
      perfetto: ['habui', 'habuisti', 'habuit', 'habuimus', 'habuistis', 'habuerunt'],
      piuccheperfetto: ['habueram', 'habueras', 'habuerat', 'habueramus', 'habueratis', 'habuerant'],
      futuroAnteriore: ['habuero', 'habueris', 'habuerit', 'habuerimus', 'habueritis', 'habuerint'],
    },
    congiuntivoAttivo: {
      presente: ['habeam', 'habeas', 'habeat', 'habeamus', 'habeatis', 'habeant'],
      imperfetto: ['haberem', 'haberes', 'haberet', 'haberemus', 'haberetis', 'haberent'],
      perfetto: ['habuerim', 'habueris', 'habuerit', 'habuerimus', 'habueritis', 'habuerint'],
      piuccheperfetto: ['habuissem', 'habuisses', 'habuisset', 'habuissemus', 'habuissetis', 'habuissent'],
    },
    indicativoPassivo: {
      presente: ['habeor', 'haberis', 'habetur', 'habemur', 'habemini', 'habentur'],
      imperfetto: ['habebar', 'habebaris', 'habebatur', 'habebamur', 'habebamini', 'habebantur'],
      futuro: ['habebor', 'habeberis', 'habebitur', 'habebimur', 'habebimini', 'habebuntur'],
      perfetto: ['habitus sum', 'habitus es', 'habitus est', 'habiti sumus', 'habiti estis', 'habiti sunt'],
      piuccheperfetto: ['habitus eram', 'habitus eras', 'habitus erat', 'habiti eramus', 'habiti eratis', 'habiti erant'],
      futuroAnteriore: ['habitus ero', 'habitus eris', 'habitus erit', 'habiti erimus', 'habiti eritis', 'habiti erunt'],
    },
    congiuntivoPassivo: {
      presente: ['habear', 'habearis', 'habeatur', 'habeamur', 'habeamini', 'habeantur'],
      imperfetto: ['haberer', 'habereris', 'haberetur', 'haberemur', 'haberemini', 'haberentur'],
      perfetto: ['habitus sim', 'habitus sis', 'habitus sit', 'habiti simus', 'habiti sitis', 'habiti sint'],
      piuccheperfetto: ['habitus essem', 'habitus esses', 'habitus esset', 'habiti essemus', 'habiti essetis', 'habiti essent'],
    },
  },
  rego: {
    indicativoAttivo: {
      presente: ['rego', 'regis', 'regit', 'regimus', 'regitis', 'regunt'],
      imperfetto: ['regebam', 'regebas', 'regebat', 'regebamus', 'regebatis', 'regebant'],
      futuro: ['regam', 'reges', 'reget', 'regemus', 'regetis', 'regent'],
      perfetto: ['rexi', 'rexisti', 'rexit', 'reximus', 'rexistis', 'rexerunt'],
      piuccheperfetto: ['rexeram', 'rexeras', 'rexerat', 'rexeramus', 'rexeratis', 'rexerant'],
      futuroAnteriore: ['rexero', 'rexeris', 'rexerit', 'rexerimus', 'rexeritis', 'rexerint'],
    },
    congiuntivoAttivo: {
      presente: ['regam', 'regas', 'regat', 'regamus', 'regatis', 'regant'],
      imperfetto: ['regerem', 'regeres', 'regeret', 'regeremus', 'regeretis', 'regerent'],
      perfetto: ['rexerim', 'rexeris', 'rexerit', 'rexerimus', 'rexeritis', 'rexerint'],
      piuccheperfetto: ['rexissem', 'rexisses', 'rexisset', 'rexissemus', 'rexissetis', 'rexissent'],
    },
    indicativoPassivo: {
      presente: ['regor', 'regeris', 'regitur', 'regimur', 'regimini', 'reguntur'],
      imperfetto: ['regebar', 'regebaris', 'regebatur', 'regebamur', 'regebamini', 'regebantur'],
      futuro: ['regar', 'regeris', 'regetur', 'regemur', 'regemini', 'regentur'],
      perfetto: ['rectus sum', 'rectus es', 'rectus est', 'recti sumus', 'recti estis', 'recti sunt'],
      piuccheperfetto: ['rectus eram', 'rectus eras', 'rectus erat', 'recti eramus', 'recti eratis', 'recti erant'],
      futuroAnteriore: ['rectus ero', 'rectus eris', 'rectus erit', 'recti erimus', 'recti eritis', 'recti erunt'],
    },
    congiuntivoPassivo: {
      presente: ['regar', 'regaris', 'regatur', 'regamur', 'regamini', 'regantur'],
      imperfetto: ['regerer', 'regereris', 'regeretur', 'regeremur', 'regeremini', 'regerentur'],
      perfetto: ['rectus sim', 'rectus sis', 'rectus sit', 'recti simus', 'recti sitis', 'recti sint'],
      piuccheperfetto: ['rectus essem', 'rectus esses', 'rectus esset', 'recti essemus', 'recti essetis', 'recti essent'],
    },
  },
  capio: {
    indicativoAttivo: {
      presente: ['capio', 'capis', 'capit', 'capimus', 'capitis', 'capiunt'],
      imperfetto: ['capiebam', 'capiebas', 'capiebat', 'capiebamus', 'capiebatis', 'capiebant'],
      futuro: ['capiam', 'capies', 'capiet', 'capiemus', 'capietis', 'capient'],
      perfetto: ['cepi', 'cepisti', 'cepit', 'cepimus', 'cepistis', 'ceperunt'],
      piuccheperfetto: ['ceperam', 'ceperas', 'ceperat', 'ceperamus', 'ceperatis', 'ceperant'],
      futuroAnteriore: ['cepero', 'ceperis', 'ceperit', 'ceperimus', 'ceperitis', 'ceperint'],
    },
    congiuntivoAttivo: {
      presente: ['capiam', 'capias', 'capiat', 'capiamus', 'capiatis', 'capiant'],
      imperfetto: ['caperem', 'caperes', 'caperet', 'caperemus', 'caperetis', 'caperent'],
      perfetto: ['ceperim', 'ceperis', 'ceperit', 'ceperimus', 'ceperitis', 'ceperint'],
      piuccheperfetto: ['cepissem', 'cepisses', 'cepisset', 'cepissemus', 'cepissetis', 'cepissent'],
    },
    indicativoPassivo: {
      presente: ['capior', 'caperis', 'capitur', 'capimur', 'capimini', 'capiuntur'],
      imperfetto: ['capiebar', 'capiebaris', 'capiebatur', 'capiebamur', 'capiebamini', 'capiebantur'],
      futuro: ['capiar', 'capieris', 'capietur', 'capiemur', 'capiemini', 'capientur'],
      perfetto: ['captus sum', 'captus es', 'captus est', 'capti sumus', 'capti estis', 'capti sunt'],
      piuccheperfetto: ['captus eram', 'captus eras', 'captus erat', 'capti eramus', 'capti eratis', 'capti erant'],
      futuroAnteriore: ['captus ero', 'captus eris', 'captus erit', 'capti erimus', 'capti eritis', 'capti erunt'],
    },
    congiuntivoPassivo: {
      presente: ['capiar', 'capiaris', 'capiatur', 'capiamur', 'capiamini', 'capiantur'],
      imperfetto: ['caperer', 'capereris', 'caperetur', 'caperemur', 'caperemini', 'caperentur'],
      perfetto: ['captus sim', 'captus sis', 'captus sit', 'capti simus', 'capti sitis', 'capti sint'],
      piuccheperfetto: ['captus essem', 'captus esses', 'captus esset', 'capti essemus', 'capti essetis', 'capti essent'],
    },
  },
  audio: {
    indicativoAttivo: {
      presente: ['audio', 'audis', 'audit', 'audimus', 'auditis', 'audiunt'],
      imperfetto: ['audiebam', 'audiebas', 'audiebat', 'audiebamus', 'audiebatis', 'audiebant'],
      futuro: ['audiam', 'audies', 'audiet', 'audiemus', 'audietis', 'audient'],
      perfetto: ['audivi', 'audivisti', 'audivit', 'audivimus', 'audivistis', 'audiverunt'],
      piuccheperfetto: ['audiveram', 'audiveras', 'audiverat', 'audiveramus', 'audiveratis', 'audiverant'],
      futuroAnteriore: ['audivero', 'audiveris', 'audiverit', 'audiverimus', 'audiveritis', 'audiverint'],
    },
    congiuntivoAttivo: {
      presente: ['audiam', 'audias', 'audiat', 'audiamus', 'audiatis', 'audiant'],
      imperfetto: ['audirem', 'audires', 'audiret', 'audiremus', 'audiretis', 'audirent'],
      perfetto: ['audiverim', 'audiveris', 'audiverit', 'audiverimus', 'audiveritis', 'audiverint'],
      piuccheperfetto: ['audivissem', 'audivisses', 'audivisset', 'audivissemus', 'audivissetis', 'audivissent'],
    },
    indicativoPassivo: {
      presente: ['audior', 'audiris', 'auditur', 'audimur', 'audimini', 'audiuntur'],
      imperfetto: ['audiebar', 'audiebaris', 'audiebatur', 'audiebamur', 'audiebamini', 'audiebantur'],
      futuro: ['audiar', 'audieris', 'audietur', 'audiemur', 'audiemini', 'audientur'],
      perfetto: ['auditus sum', 'auditus es', 'auditus est', 'auditi sumus', 'auditi estis', 'auditi sunt'],
      piuccheperfetto: ['auditus eram', 'auditus eras', 'auditus erat', 'auditi eramus', 'auditi eratis', 'auditi erant'],
      futuroAnteriore: ['auditus ero', 'auditus eris', 'auditus erit', 'auditi erimus', 'auditi eritis', 'auditi erunt'],
    },
    congiuntivoPassivo: {
      presente: ['audiar', 'audiaris', 'audiatur', 'audiamur', 'audiamini', 'audiantur'],
      imperfetto: ['audirer', 'audireris', 'audiretur', 'audiremur', 'audiremini', 'audirentur'],
      perfetto: ['auditus sim', 'auditus sis', 'auditus sit', 'auditi simus', 'auditi sitis', 'auditi sint'],
      piuccheperfetto: ['auditus essem', 'auditus esses', 'auditus esset', 'auditi essemus', 'auditi essetis', 'auditi essent'],
    },
  },
  facio: {
    indicativoAttivo: {
      presente: ['facio', 'facis', 'facit', 'facimus', 'facitis', 'faciunt'],
      imperfetto: ['faciebam', 'faciebas', 'faciebat', 'faciebamus', 'faciebatis', 'faciebant'],
      futuro: ['faciam', 'facies', 'faciet', 'faciemus', 'facietis', 'facient'],
      perfetto: ['feci', 'fecisti', 'fecit', 'fecimus', 'fecistis', 'fecerunt'],
      piuccheperfetto: ['feceram', 'feceras', 'fecerat', 'feceramus', 'feceratis', 'fecerant'],
      futuroAnteriore: ['fecero', 'feceris', 'fecerit', 'fecerimus', 'feceritis', 'fecerint'],
    },
    congiuntivoAttivo: {
      presente: ['faciam', 'facias', 'faciat', 'faciamus', 'faciatis', 'faciant'],
      imperfetto: ['facerem', 'faceres', 'faceret', 'faceremus', 'faceretis', 'facerent'],
      perfetto: ['fecerim', 'feceris', 'fecerit', 'fecerimus', 'feceritis', 'fecerint'],
      piuccheperfetto: ['fecissem', 'fecisses', 'fecisset', 'fecissemus', 'fecissetis', 'fecissent'],
    },
    // Il passivo del sistema del presente è il verbo suppletivo "fio".
    indicativoPassivo: {
      presente: ['fio', 'fis', 'fit', 'fimus', 'fitis', 'fiunt'],
      imperfetto: ['fiebam', 'fiebas', 'fiebat', 'fiebamus', 'fiebatis', 'fiebant'],
      futuro: ['fiam', 'fies', 'fiet', 'fiemus', 'fietis', 'fient'],
      perfetto: ['factus sum', 'factus es', 'factus est', 'facti sumus', 'facti estis', 'facti sunt'],
      piuccheperfetto: ['factus eram', 'factus eras', 'factus erat', 'facti eramus', 'facti eratis', 'facti erant'],
      futuroAnteriore: ['factus ero', 'factus eris', 'factus erit', 'facti erimus', 'facti eritis', 'facti erunt'],
    },
    congiuntivoPassivo: {
      presente: ['fiam', 'fias', 'fiat', 'fiamus', 'fiatis', 'fiant'],
      imperfetto: ['fierem', 'fieres', 'fieret', 'fieremus', 'fieretis', 'fierent'],
      perfetto: ['factus sim', 'factus sis', 'factus sit', 'facti simus', 'facti sitis', 'facti sint'],
      piuccheperfetto: ['factus essem', 'factus esses', 'factus esset', 'facti essemus', 'facti essetis', 'facti essent'],
    },
  },
  sum: {
    indicativoAttivo: {
      presente: ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'],
      imperfetto: ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'],
      futuro: ['ero', 'eris', 'erit', 'erimus', 'eritis', 'erunt'],
      perfetto: ['fui', 'fuisti', 'fuit', 'fuimus', 'fuistis', 'fuerunt'],
      piuccheperfetto: ['fueram', 'fueras', 'fuerat', 'fueramus', 'fueratis', 'fuerant'],
      futuroAnteriore: ['fuero', 'fueris', 'fuerit', 'fuerimus', 'fueritis', 'fuerint'],
    },
    congiuntivoAttivo: {
      presente: ['sim', 'sis', 'sit', 'simus', 'sitis', 'sint'],
      imperfetto: ['essem', 'esses', 'esset', 'essemus', 'essetis', 'essent'],
      perfetto: ['fuerim', 'fueris', 'fuerit', 'fuerimus', 'fueritis', 'fuerint'],
      piuccheperfetto: ['fuissem', 'fuisses', 'fuisset', 'fuissemus', 'fuissetis', 'fuissent'],
    },
  },
  absum: {
    indicativoAttivo: {
      presente: ['absum', 'abes', 'abest', 'absumus', 'abestis', 'absunt'],
      imperfetto: ['aberam', 'aberas', 'aberat', 'aberamus', 'aberatis', 'aberant'],
      futuro: ['abero', 'aberis', 'aberit', 'aberimus', 'aberitis', 'aberunt'],
      perfetto: ['afui', 'afuisti', 'afuit', 'afuimus', 'afuistis', 'afuerunt'],
      piuccheperfetto: ['afueram', 'afueras', 'afuerat', 'afueramus', 'afueratis', 'afuerant'],
      futuroAnteriore: ['afuero', 'afueris', 'afuerit', 'afuerimus', 'afueritis', 'afuerint'],
    },
    congiuntivoAttivo: {
      presente: ['absim', 'absis', 'absit', 'absimus', 'absitis', 'absint'],
      imperfetto: ['abessem', 'abesses', 'abesset', 'abessemus', 'abessetis', 'abessent'],
      perfetto: ['afuerim', 'afueris', 'afuerit', 'afuerimus', 'afueritis', 'afuerint'],
      piuccheperfetto: ['afuissem', 'afuisses', 'afuisset', 'afuissemus', 'afuissetis', 'afuissent'],
    },
  },
  prosum: {
    indicativoAttivo: {
      presente: ['prosum', 'prodes', 'prodest', 'prosumus', 'prodestis', 'prosunt'],
      imperfetto: ['proderam', 'proderas', 'proderat', 'proderamus', 'proderatis', 'proderant'],
      futuro: ['prodero', 'proderis', 'proderit', 'proderimus', 'proderitis', 'proderunt'],
      perfetto: ['profui', 'profuisti', 'profuit', 'profuimus', 'profuistis', 'profuerunt'],
      piuccheperfetto: ['profueram', 'profueras', 'profuerat', 'profueramus', 'profueratis', 'profuerant'],
      futuroAnteriore: ['profuero', 'profueris', 'profuerit', 'profuerimus', 'profueritis', 'profuerint'],
    },
    congiuntivoAttivo: {
      presente: ['prosim', 'prosis', 'prosit', 'prosimus', 'prositis', 'prosint'],
      imperfetto: ['prodessem', 'prodesses', 'prodesset', 'prodessemus', 'prodessetis', 'prodessent'],
      perfetto: ['profuerim', 'profueris', 'profuerit', 'profuerimus', 'profueritis', 'profuerint'],
      piuccheperfetto: ['profuissem', 'profuisses', 'profuisset', 'profuissemus', 'profuissetis', 'profuissent'],
    },
  },
  possum: {
    indicativoAttivo: {
      presente: ['possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'],
      imperfetto: ['poteram', 'poteras', 'poterat', 'poteramus', 'poteratis', 'poterant'],
      futuro: ['potero', 'poteris', 'poterit', 'poterimus', 'poteritis', 'poterunt'],
      perfetto: ['potui', 'potuisti', 'potuit', 'potuimus', 'potuistis', 'potuerunt'],
      piuccheperfetto: ['potueram', 'potueras', 'potuerat', 'potueramus', 'potueratis', 'potuerant'],
      futuroAnteriore: ['potuero', 'potueris', 'potuerit', 'potuerimus', 'potueritis', 'potuerint'],
    },
    congiuntivoAttivo: {
      presente: ['possim', 'possis', 'possit', 'possimus', 'possitis', 'possint'],
      imperfetto: ['possem', 'posses', 'posset', 'possemus', 'possetis', 'possent'],
      perfetto: ['potuerim', 'potueris', 'potuerit', 'potuerimus', 'potueritis', 'potuerint'],
      piuccheperfetto: ['potuissem', 'potuisses', 'potuisset', 'potuissemus', 'potuissetis', 'potuissent'],
    },
  },
  eo: {
    indicativoAttivo: {
      presente: ['eo', 'is', 'it', 'imus', 'itis', 'eunt'],
      imperfetto: ['ibam', 'ibas', 'ibat', 'ibamus', 'ibatis', 'ibant'],
      futuro: ['ibo', 'ibis', 'ibit', 'ibimus', 'ibitis', 'ibunt'],
      // "standard": tema del perfetto scritto nel paradigma ("ii...");
      // la variante "ivi..." è controllata a parte.
      perfetto: ['ii', 'isti', 'iit', 'iimus', 'istis', 'ierunt'],
      piuccheperfetto: ['ieram', 'ieras', 'ierat', 'ieramus', 'ieratis', 'ierant'],
      futuroAnteriore: ['iero', 'ieris', 'ierit', 'ierimus', 'ieritis', 'ierint'],
    },
    congiuntivoAttivo: {
      presente: ['eam', 'eas', 'eat', 'eamus', 'eatis', 'eant'],
      imperfetto: ['irem', 'ires', 'iret', 'iremus', 'iretis', 'irent'],
      perfetto: ['ierim', 'ieris', 'ierit', 'ierimus', 'ieritis', 'ierint'],
      piuccheperfetto: ['issem', 'isses', 'isset', 'issemus', 'issetis', 'issent'],
    },
  },
  fero: {
    indicativoAttivo: {
      presente: ['fero', 'fers', 'fert', 'ferimus', 'fertis', 'ferunt'],
      imperfetto: ['ferebam', 'ferebas', 'ferebat', 'ferebamus', 'ferebatis', 'ferebant'],
      futuro: ['feram', 'feres', 'feret', 'feremus', 'feretis', 'ferent'],
      perfetto: ['tuli', 'tulisti', 'tulit', 'tulimus', 'tulistis', 'tulerunt'],
      piuccheperfetto: ['tuleram', 'tuleras', 'tulerat', 'tuleramus', 'tuleratis', 'tulerant'],
      futuroAnteriore: ['tulero', 'tuleris', 'tulerit', 'tulerimus', 'tuleritis', 'tulerint'],
    },
    congiuntivoAttivo: {
      presente: ['feram', 'feras', 'ferat', 'feramus', 'feratis', 'ferant'],
      imperfetto: ['ferrem', 'ferres', 'ferret', 'ferremus', 'ferretis', 'ferrent'],
      perfetto: ['tulerim', 'tuleris', 'tulerit', 'tulerimus', 'tuleritis', 'tulerint'],
      piuccheperfetto: ['tulissem', 'tulisses', 'tulisset', 'tulissemus', 'tulissetis', 'tulissent'],
    },
    indicativoPassivo: {
      presente: ['feror', 'ferris', 'fertur', 'ferimur', 'ferimini', 'feruntur'],
      imperfetto: ['ferebar', 'ferebaris', 'ferebatur', 'ferebamur', 'ferebamini', 'ferebantur'],
      futuro: ['ferar', 'fereris', 'feretur', 'feremur', 'feremini', 'ferentur'],
      perfetto: ['latus sum', 'latus es', 'latus est', 'lati sumus', 'lati estis', 'lati sunt'],
      piuccheperfetto: ['latus eram', 'latus eras', 'latus erat', 'lati eramus', 'lati eratis', 'lati erant'],
      futuroAnteriore: ['latus ero', 'latus eris', 'latus erit', 'lati erimus', 'lati eritis', 'lati erunt'],
    },
    congiuntivoPassivo: {
      presente: ['ferar', 'feraris', 'feratur', 'feramur', 'feramini', 'ferantur'],
      imperfetto: ['ferrer', 'ferreris', 'ferretur', 'ferremur', 'ferremini', 'ferrentur'],
      perfetto: ['latus sim', 'latus sis', 'latus sit', 'lati simus', 'lati sitis', 'lati sint'],
      piuccheperfetto: ['latus essem', 'latus esses', 'latus esset', 'lati essemus', 'lati essetis', 'lati essent'],
    },
  },
  volo: {
    indicativoAttivo: {
      presente: ['volo', 'vis', 'vult', 'volumus', 'vultis', 'volunt'],
      imperfetto: ['volebam', 'volebas', 'volebat', 'volebamus', 'volebatis', 'volebant'],
      futuro: ['volam', 'voles', 'volet', 'volemus', 'voletis', 'volent'],
      perfetto: ['volui', 'voluisti', 'voluit', 'voluimus', 'voluistis', 'voluerunt'],
      piuccheperfetto: ['volueram', 'volueras', 'voluerat', 'volueramus', 'volueratis', 'voluerant'],
      futuroAnteriore: ['voluero', 'volueris', 'voluerit', 'voluerimus', 'volueritis', 'voluerint'],
    },
    congiuntivoAttivo: {
      presente: ['velim', 'velis', 'velit', 'velimus', 'velitis', 'velint'],
      imperfetto: ['vellem', 'velles', 'vellet', 'vellemus', 'velletis', 'vellent'],
      perfetto: ['voluerim', 'volueris', 'voluerit', 'voluerimus', 'volueritis', 'voluerint'],
      piuccheperfetto: ['voluissem', 'voluisses', 'voluisset', 'voluissemus', 'voluissetis', 'voluissent'],
    },
  },
  nolo: {
    indicativoAttivo: {
      presente: ['nolo', 'non vis', 'non vult', 'nolumus', 'non vultis', 'nolunt'],
      imperfetto: ['nolebam', 'nolebas', 'nolebat', 'nolebamus', 'nolebatis', 'nolebant'],
      futuro: ['nolam', 'noles', 'nolet', 'nolemus', 'noletis', 'nolent'],
      perfetto: ['nolui', 'noluisti', 'noluit', 'noluimus', 'noluistis', 'noluerunt'],
      piuccheperfetto: ['nolueram', 'nolueras', 'noluerat', 'nolueramus', 'nolueratis', 'noluerant'],
      futuroAnteriore: ['noluero', 'nolueris', 'noluerit', 'noluerimus', 'nolueritis', 'noluerint'],
    },
    congiuntivoAttivo: {
      presente: ['nolim', 'nolis', 'nolit', 'nolimus', 'nolitis', 'nolint'],
      imperfetto: ['nollem', 'nolles', 'nollet', 'nollemus', 'nolletis', 'nollent'],
      perfetto: ['noluerim', 'nolueris', 'noluerit', 'noluerimus', 'nolueritis', 'noluerint'],
      piuccheperfetto: ['noluissem', 'noluisses', 'noluisset', 'noluissemus', 'noluissetis', 'noluissent'],
    },
  },
}
