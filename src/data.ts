/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LexiconEntry {
  id: string;
  term: string;
  phonetic: string;
  type: 'NOM' | 'VERBE' | 'ADJECTIF' | 'INTERJECTION' | 'ARGOT_SYSTEME';
  definition: string;
  origin: string;
  usageJournal: {
    user: string;
    time: string;
    context: string;
    response?: string;
  }[];
  viralStatus: 'Saturé' | 'En progression' | 'Stable' | 'Émergent';
  reach: string;
  sentiment: 'Chaotique' | 'Positif' | 'Hostile' | 'Neutre';
  relatedTerms: string[];
  tags: string[];
}

export const LEXICON_DATA: LexiconEntry[] = [
  {
    id: 'RIZZ-01',
    term: 'RIZZ',
    phonetic: '/ʁiz/',
    type: 'NOM',
    definition: 'Capacité innée ou acquise à séduire ou charmer un individu, souvent par la communication verbale et non-verbale. Dérivé du mot "Charisma". Élue mot de l\'année 2023 par Oxford.',
    origin: 'Gaming Streams // 2022',
    usageJournal: [
      { user: 'ARCHIVIST_01', time: '10:00', context: 'Sujet possède un rizz de niveau élite.' }
    ],
    viralStatus: 'Saturé',
    reach: '250M+',
    sentiment: 'Neutre',
    relatedTerms: ['CHARISME', 'RIZZLER', 'AURA'],
    tags: ['#SOCIAL_CAPITAL', '#CHARISMA']
  },
  {
    id: 'GYATT-02',
    term: 'GYATT',
    phonetic: '/ɡjat/',
    type: 'INTERJECTION',
    definition: 'Exclamation de surprise ou d\'admiration intense, généralement provoquée par une forme physique imposante. Contraction de "God Damn".',
    origin: 'Twitch Nexus // 2021',
    usageJournal: [
      { user: 'CURATOR_B', time: '14:20', context: 'Exclamation sonore détectée en réaction à un visuel.' }
    ],
    viralStatus: 'Saturé',
    reach: '150M+',
    sentiment: 'Chaotique',
    relatedTerms: ['RIZZ', 'FANUM_TAX'],
    tags: ['#REACTION', '#TREND']
  },
  {
    id: 'SKIBIDI-03',
    term: 'SKIBIDI',
    phonetic: '/ski.bi.di/',
    type: 'ARGOT_SYSTEME',
    definition: 'Terme utilisé pour signifier "mauvais", "étrange" ou "cool" selon le contexte de l\'interlocuteur. Issu de la série virale "Skibidi Toilet". Souvent utilisé de manière ironique dans la "brainrot culture".',
    origin: 'YouTube Central // 2023',
    usageJournal: [
      { user: 'BRAIN_ROT_OBS', time: '09:12', context: 'Sujet utilise skibidi comme préfixe qualificatif.' }
    ],
    viralStatus: 'Saturé',
    reach: '500M+',
    sentiment: 'Chaotique',
    relatedTerms: ['TOILET', 'BRAINROT', 'RIZZ'],
    tags: ['#ABSURDISM', '#GENERATION_ALPHA']
  },
  {
    id: 'SIGMA-04',
    term: 'SIGMA',
    phonetic: '/siɡ.ma/',
    type: 'ADJECTIF',
    definition: 'Désigne un individu indépendant, stoïque et solitaire qui réussit sans avoir besoin de validation sociale. Souvent associé à une image de supériorité froide.',
    origin: 'Twitter Nexus // 2021',
    usageJournal: [
      { user: 'ALPHA_SCAN', time: '18:45', context: 'Comportement sigma observé en public.' }
    ],
    viralStatus: 'Stable',
    reach: '80M+',
    sentiment: 'Neutre',
    relatedTerms: ['CHAD', 'ALPHA', 'MINDSET'],
    tags: ['#ARCHETYPE', '#MINDSET']
  },
  {
    id: 'YAPPING-05',
    term: 'YAPPING',
    phonetic: '/ja.piŋ/',
    type: 'VERBE',
    definition: 'Action de parler de manière excessive de choses futiles ou ininterrompues. Le "yappeur" est celui qui n\'arrête pas de s\'exprimer sans substance réelle.',
    origin: 'TikTok Labs // 2023',
    usageJournal: [
      { user: 'SILENCE_UNIT', time: '11:00', context: 'Sujet est en plein yapping session.' }
    ],
    viralStatus: 'En progression',
    reach: '45M+',
    sentiment: 'Hostile',
    relatedTerms: ['BABAILLE', 'CHATTING'],
    tags: ['#CONVERSATION', '#NOISE']
  },
  {
    id: 'SLAY-06',
    term: 'SLAY',
    phonetic: '/sle/',
    type: 'INTERJECTION',
    definition: 'Terme de validation extrême signifiant qu\'une personne a accompli quelque chose avec brio ou qu\'elle est particulièrement élégante.',
    origin: 'Ballroom Culture // Post-2010',
    usageJournal: [
      { user: 'STYLE_LOG', time: '19:30', context: 'Slay queen, l\'outfit est parfait.' }
    ],
    viralStatus: 'Stable',
    reach: '300M+',
    sentiment: 'Positif',
    relatedTerms: ['ATE', 'QUEEN', 'SERVING'],
    tags: ['#EXCELLENCE', '#STYLE']
  },
  {
    id: 'GOAT-07',
    term: 'GOAT',
    phonetic: '/ɡot/',
    type: 'NOM',
    definition: 'Acronyme de "Greatest Of All Time" (Le meilleur de tous les temps). Utilisé pour désigner l\'élite absolue dans n\'importe quel domaine.',
    origin: 'Social Index // 2012+',
    usageJournal: [
      { user: 'RANK_MASTER', time: '10:15', context: 'Messi est le GOAT indiscutable.' }
    ],
    viralStatus: 'Stable',
    reach: '750M+',
    sentiment: 'Positif',
    relatedTerms: ['KINO', 'PEAK', 'LEGEND'],
    tags: ['#EXCELLENCE', '#RANKING']
  },
  {
    id: 'RATIO-08',
    term: 'RATIO',
    phonetic: '/ʁa.sjo/',
    type: 'NOM',
    definition: 'Situation sur les réseaux sociaux (notamment Twitter/X) où une réponse obtient plus de likes que le post original, signifiant un désaccord massif de l\'audience.',
    origin: 'Twitter Nexus // 2019',
    usageJournal: [
      { user: 'RATIO_BOT', time: '22:12', context: 'Ratio critique détecté sur le post source.' }
    ],
    viralStatus: 'Stable',
    reach: '120M+',
    sentiment: 'Hostile',
    relatedTerms: ['L', 'COOKED', 'CHEH'],
    tags: ['#TWITTER', '#CONFLICT']
  },
  {
    id: 'DELULU-09',
    term: 'DELULU',
    phonetic: '/de.ly.ly/',
    type: 'ADJECTIF',
    definition: 'Abréviation de "delusional" (délirant). Utilisé pour décrire une personne qui se fait des illusions, souvent de manière romantique ou optimiste.',
    origin: 'K-Pop Fandom // 2022',
    usageJournal: [
      { user: 'ANALYST_Z', time: '09:40', context: 'Elle est totalement delulu à propos de son crush.' }
    ],
    viralStatus: 'En progression',
    reach: '65M+',
    sentiment: 'Neutre',
    relatedTerms: ['SOLULU', 'COPIUM'],
    tags: ['#PSYCHE', '#VIBE']
  },
  {
    id: 'BANGER-10',
    term: 'BANGER',
    phonetic: '/bɑ̃.ɡœʁ/',
    type: 'NOM',
    definition: 'Qualifie un morceau de musique, un film ou un contenu d\'une qualité exceptionnelle et au rythme entraînant.',
    origin: 'Music Stream Labs // 2021',
    usageJournal: [
      { user: 'AUDIOPHILE_X', time: '14:50', context: 'Ce nouveau drop est un banger absolu.' }
    ],
    viralStatus: 'Stable',
    reach: '180M+',
    sentiment: 'Positif',
    relatedTerms: ['PÉPITE', 'MASTERCLASS'],
    tags: ['#PRENIUM', '#MUSIC']
  },
  {
    id: 'SUS-11',
    term: 'SUS',
    phonetic: '/sys/',
    type: 'ADJECTIF',
    definition: 'Abréviation de "Suspicious" (suspect). Désigne un comportement déloyal, étrange ou potentiellement imposteur.',
    origin: 'Among Us Nexus // 2020',
    usageJournal: [
      { user: 'SEC_UNIT', time: '21:05', context: 'Comportement sus détecté dans l\'aile ouest.' }
    ],
    viralStatus: 'Stable',
    reach: '400M+',
    sentiment: 'Neutre',
    relatedTerms: ['IMPOSTEUR', 'MYSTÈRE'],
    tags: ['#GAMING', '#TRUST']
  },
  {
    id: 'NPC-12',
    term: 'NPC',
    phonetic: '/ɛn.pi.si/',
    type: 'NOM',
    definition: 'Acronyme de "Non-Player Character". Désigne une personne qui semble dépourvue de pensée originale ou qui suit des scripts sociaux sans réfléchir.',
    origin: 'Gaming Metaphors // 2022',
    usageJournal: [
      { user: 'HUMAN_VAL', time: '15:20', context: 'Dialogue de NPC détecté en zone urbaine.' }
    ],
    viralStatus: 'Stable',
    reach: '95M+',
    sentiment: 'Hostile',
    relatedTerms: ['BOT', 'CLONE'],
    tags: ['#CRITIQUE', '#INDIVIDUALITY']
  },
  {
    id: 'MEWING-13',
    term: 'MEWING',
    phonetic: '/mju.wiŋ/',
    type: 'VERBE',
    definition: 'Technique de positionnement de la langue pour sculpter les traits du visage. Utilisé dans la culture mème pour signifier que l\'on est en plein "travail sur soi" et que l\'on ne peut pas parler.',
    origin: 'Looksmaxxing Forums // 2018',
    usageJournal: [
      { user: 'SHARP_JAW', time: '12:00', context: 'Sujet refuse de parler. Il fait du mewing.' }
    ],
    viralStatus: 'En progression',
    reach: '55M+',
    sentiment: 'Neutre',
    relatedTerms: ['LOOKSMAX', 'MOG'],
    tags: ['#AESTHETIC', '#FOCUS']
  },
  {
    id: 'AURA-14',
    term: 'AURA',
    phonetic: '/o.ʁa/',
    type: 'NOM',
    definition: 'Mesure invisible du charisme et de la présence de quelqu\'un. On peut gagner ou perdre des "points d\'aura" selon ses actions sociales.',
    origin: 'Digital Argot // 2023',
    usageJournal: [
      { user: 'AURA_WATCH', time: '17:40', context: 'Perte de -100 aura après une chute en public.' }
    ],
    viralStatus: 'En progression',
    reach: '35M+',
    sentiment: 'Neutre',
    relatedTerms: ['PRESENCE', 'RIZZ'],
    tags: ['#METRIC', '#VIBE']
  },
  {
    id: 'ATE-15',
    term: 'ATE',
    phonetic: '/et/',
    type: 'VERBE',
    definition: 'Signifie avoir réussi quelque chose de manière impeccable. Souvent utilisé pour les performances artistiques ou les choix de mode.',
    origin: 'Stan Twitter // 2022',
    usageJournal: [
      { user: 'VIBE_CHECKER', time: '20:10', context: 'She ate that performance. Pas de notes.' }
    ],
    viralStatus: 'Stable',
    reach: '85M+',
    sentiment: 'Positif',
    relatedTerms: ['DEVOURED', 'SLAY'],
    tags: ['#PEAK', '#STYLE']
  },
  {
    id: 'QUOICOUBEH-16',
    term: 'QUOICOUBEH',
    phonetic: '/kwa.ku.be/',
    type: 'INTERJECTION',
    definition: 'Expression sans sens utilisée comme piège conversationnel après une question se terminant par "quoi".',
    origin: 'TikTok Archive // 2023',
    usageJournal: [
      { user: 'JOKER_S', time: '14:02', context: '— "Quoi ?" — "Quoicoubeh !"' }
    ],
    viralStatus: 'Saturé',
    reach: '15M+',
    sentiment: 'Chaotique',
    relatedTerms: ['APAGNAN', 'CHEH'],
    tags: ['#SUB_CULTURE', '#ABSURDISM']
  },
  {
    id: 'MOULA-17',
    term: 'MOULA',
    phonetic: '/mu.la/',
    type: 'NOM',
    definition: 'Terme polycémique désignant l\'argent, ou une personne de valeur, ou encore un produit de qualité.',
    origin: 'Urban Sector // 2018',
    usageJournal: [
      { user: 'STREET_OBS', time: '08:00', context: 'On est là pour la moula.' }
    ],
    viralStatus: 'Stable',
    reach: '45M+',
    sentiment: 'Neutre',
    relatedTerms: ['LIASSE', 'BILTON'],
    tags: ['#CAPITAL', '#STREET']
  },
  {
    id: 'COOKING-18',
    term: 'COOKING',
    phonetic: '/ku.kiŋ/',
    type: 'VERBE',
    definition: 'Signifie que quelqu\'un est en train de préparer quelque chose de génial ou d\'élaborer une théorie/stratégie impressionnante. "Let him cook" signifie "laissez-le faire, il sait ce qu\'il fait".',
    origin: 'Gaming/Meme Culture // 2022',
    usageJournal: [
      { user: 'STOVE_MASTER', time: '11:30', context: 'Hold on, let him cook.' }
    ],
    viralStatus: 'En progression',
    reach: '110M+',
    sentiment: 'Positif',
    relatedTerms: ['BAKING', 'PEAK'],
    tags: ['#CREATION', '#GENIUS']
  },
  {
    id: 'MOG-19',
    term: 'MOG',
    phonetic: '/mɔɡ/',
    type: 'VERBE',
    definition: 'Action de dominer physiquement ou esthétiquement quelqu\'un d\'autre par sa présence ou sa carrure.',
    origin: 'Bodybuilding Forums // 2021',
    usageJournal: [
      { user: 'GYM_RAT', time: '18:00', context: 'He just mogged the entire room.' }
    ],
    viralStatus: 'En progression',
    reach: '30M+',
    sentiment: 'Neutre',
    relatedTerms: ['LOOKSMAX', 'MEWING'],
    tags: ['#PHYSICAL', '#DOMINANCE']
  },
  {
    id: 'FR-20',
    term: 'FR',
    phonetic: '/ɛf.ɛʁ/',
    type: 'ADJECTIF',
    definition: 'Abréviation de "For Real". Utilisé pour confirmer la véracité ou la sincérité d\'une émotion ou d\'une situation.',
    origin: 'Text Slang // Pre-2010',
    usageJournal: [
      { user: 'TRUTH_B', time: '22:15', context: 'This burger is so good fr.' }
    ],
    viralStatus: 'Stable',
    reach: '900M+',
    sentiment: 'Neutre',
    relatedTerms: ['NO_CAP', 'REEL'],
    tags: ['#CONFIRMATION', '#REALITY']
  },
  {
    id: 'W-21',
    term: 'W',
    phonetic: '/du.blə.ve/',
    type: 'NOM',
    definition: 'Symbole de victoire ("Win"). Utilisé pour célébrer un succès ou valider une excellente opinion.',
    origin: 'Sports/Gaming // 2010+',
    usageJournal: [
      { user: 'CHAMP_UNIT', time: '07:20', context: 'Common W opinion right there.' }
    ],
    viralStatus: 'Stable',
    reach: '1B+',
    sentiment: 'Positif',
    relatedTerms: ['WIN', 'VICTOIRE'],
    tags: ['#VICTORY', '#VALOR']
  },
  {
    id: 'L-22',
    term: 'L',
    phonetic: '/ɛl/',
    type: 'NOM',
    definition: 'Symbole de défaite ("Loss"). Utilisé pour souligner un échec, une mauvaise opinion ou une situation embarrassante.',
    origin: 'Sports/Gaming // 2010+',
    usageJournal: [
      { user: 'RATIO_MASTER', time: '23:55', context: 'Take this L and go.' }
    ],
    viralStatus: 'Stable',
    reach: '1B+',
    sentiment: 'Hostile',
    relatedTerms: ['LOSS', 'RATIO'],
    tags: ['#DEFEAT', '#FAILURE']
  },
  {
    id: 'SIMP-23',
    term: 'SIMP',
    phonetic: '/sɛ̃p/',
    type: 'NOM',
    definition: 'Désigne une personne qui en fait trop pour plaire à quelqu\'un d\'autre, souvent au détriment de sa propre dignité.',
    origin: 'Twitch Nexus // 2020',
    usageJournal: [
      { user: 'DIGNITY_GUARD', time: '16:40', context: 'Arrête de simper pour elle.' }
    ],
    viralStatus: 'Stable',
    reach: '200M+',
    sentiment: 'Neutre',
    relatedTerms: ['STAN', 'FAN'],
    tags: ['#SOCIAL', '#BEHAVIOR']
  },
  {
    id: 'GATEKEEP-24',
    term: 'GATEKEEP',
    phonetic: '/ɡet.kip/',
    type: 'VERBE',
    definition: 'Action de cacher ou de restreindre l\'accès à une information, un lieu ou un produit pour en garder l\'exclusivité.',
    origin: 'Social Media // 2021',
    usageJournal: [
      { user: 'INFO_SEC', time: '09:00', context: 'Don\'t gatekeep the sauce, tell us where you got it.' }
    ],
    viralStatus: 'Stable',
    reach: '60M+',
    sentiment: 'Neutre',
    relatedTerms: ['GASLIGHT', 'GIRLBOSS'],
    tags: ['#CONTROL', '#EXCLUSIVE']
  },
  {
    id: 'CHEH-25',
    term: 'CHEH',
    phonetic: '/ʃɛ/',
    type: 'INTERJECTION',
    definition: 'Exclamation d\'origine arabe marquant une satisfaction face au malheur mérité de quelqu\'un d\'autre.',
    origin: 'Urban Culture // 2010',
    usageJournal: [
      { user: 'KARMA_B', time: '13:00', context: 'Il a raté son bus ? Cheh.' }
    ],
    viralStatus: 'Stable',
    reach: '15M+',
    sentiment: 'Hostile',
    relatedTerms: ['RATIO', 'L'],
    tags: ['#REACTION', '#KARMA']
  },
  {
    id: 'BRUH-26',
    term: 'BRUH',
    phonetic: '/bʁy/',
    type: 'INTERJECTION',
    definition: 'Exclamation de lassitude, d\'incrédulité ou de déception face à une situation absurde ou une déclaration stupide.',
    origin: 'Vine Archive // 2014',
    usageJournal: [
      { user: 'DISBELIEF', time: '11:15', context: 'Bruh, t\'as vraiment fait ça ?' }
    ],
    viralStatus: 'Stable',
    reach: '800M+',
    sentiment: 'Neutre',
    relatedTerms: ['MDR', 'SÉRIEUX'],
    tags: ['#REACTION', '#VIBE']
  },
  {
    id: 'COPIUM-27',
    term: 'COPIUM',
    phonetic: '/ko.pjɔm/',
    type: 'NOM',
    definition: 'Substance métaphorique utilisée pour "faire face" (cope) à une réalité déplaisante ou une défaite en se créant des excuses irrationnelles.',
    origin: 'Twitch Nexus // 2020',
    usageJournal: [
      { user: 'ANALYSIS_COP', time: '22:45', context: 'Inspiration massive de copium après le match.' }
    ],
    viralStatus: 'Stable',
    reach: '120M+',
    sentiment: 'Neutre',
    relatedTerms: ['HOPIUM', 'DELULU'],
    tags: ['#REACTION', '#LOGIC']
  },
  {
    id: 'BET-28',
    term: 'BET',
    phonetic: '/bɛt/',
    type: 'INTERJECTION',
    definition: 'Signifie "D\'accord", "C\'est parti" ou "C\'est un défi". Utilisé pour valider un plan ou une proposition.',
    origin: 'Urban Slang // 2015',
    usageJournal: [
      { user: 'PLANNER_A', time: '16:00', context: 'On se voit à 20h ? — Bet.' }
    ],
    viralStatus: 'Stable',
    reach: '300M+',
    sentiment: 'Positif',
    relatedTerms: ['OK', 'VASY'],
    tags: ['#AGREEMENT', '#ACTION']
  },
  {
    id: 'RENT-FREE-29',
    term: 'RENT FREE',
    phonetic: '/ʁɛnt fʁi/',
    type: 'ADJECTIF',
    definition: 'Se dit d\'une personne ou d\'une idée qui occupe l\'esprit de quelqu\'un de manière obsessionnelle sans aucun effort.',
    origin: 'Twitter Nexus // 2021',
    usageJournal: [
      { user: 'MIND_SCAN', time: '10:30', context: 'Je vis rent free dans ta tête.' }
    ],
    viralStatus: 'Stable',
    reach: '85M+',
    sentiment: 'Neutre',
    relatedTerms: ['OBSESSION', 'RATIO'],
    tags: ['#REACTION', '#SOCIAL']
  },
  {
    id: 'TWEAKING-30',
    term: 'TWEAKING',
    phonetic: '/twi.kiŋ/',
    type: 'VERBE',
    definition: 'Action de se comporter de manière bizarre, erratique ou excessive, comme si l\'on était sous l\'influence d\'une substance ou d\'un stress extrême.',
    origin: 'Digital Argot // 2022',
    usageJournal: [
      { user: 'OBSERVER_X', time: '01:00', context: 'He\'s tweaking on main rn.' }
    ],
    viralStatus: 'Stable',
    reach: '40M+',
    sentiment: 'Chaotique',
    relatedTerms: ['CRAZY', 'CRABBY'],
    tags: ['#BEHAVIOR', '#ENERGY']
  },
  {
    id: 'PICK-ME-31',
    term: 'PICK ME',
    phonetic: '/pik mi/',
    type: 'NOM',
    definition: 'Désigne une personne qui cherche désespérément la validation du sexe opposé en dénigrant son propre groupe social.',
    origin: 'Social Media // 2021',
    usageJournal: [
      { user: 'SOCIAL_CRITIC', time: '13:12', context: 'Grosse énergie pick me détectée.' }
    ],
    viralStatus: 'Stable',
    reach: '110M+',
    sentiment: 'Hostile',
    relatedTerms: ['SIMP', 'VALIDATION'],
    tags: ['#CRITIQUE', '#SOCIAL']
  },
  {
    id: 'PERIODT-32',
    term: 'PERIODT',
    phonetic: '/pi.ʁjɔdt/',
    type: 'INTERJECTION',
    definition: 'Utilisé pour souligner la fin d\'une déclaration et l\'impossibilité de discuter davantage l\'argument. Un point final accentué.',
    origin: 'Stan Twitter // 2019',
    usageJournal: [
      { user: 'ARGUMENT_END', time: '18:50', context: 'C\'est le meilleur album, periodt.' }
    ],
    viralStatus: 'Stable',
    reach: '150M+',
    sentiment: 'Positif',
    relatedTerms: ['POINT', 'FACTS'],
    tags: ['#EMPHASIS', '#TRUTH']
  },
  {
    id: 'GAGGED-33',
    term: 'GAGGED',
    phonetic: '/ɡaɡd/',
    type: 'ADJECTIF',
    definition: 'Être réduit au silence par le choc, l\'étonnement ou l\'admiration face à une performance ou une révélation.',
    origin: 'Ballroom Culture // Post-2010',
    usageJournal: [
      { user: 'SHOCK_LOG', time: '21:10', context: 'I AM GAGGED. Elle a vraiment fait ça.' }
    ],
    viralStatus: 'Stable',
    reach: '75M+',
    sentiment: 'Positif',
    relatedTerms: ['SHOCKED', 'ATE'],
    tags: ['#REACTION', '#IMPACT']
  },
  {
    id: 'WEAK-34',
    term: 'WEAK',
    phonetic: '/wik/',
    type: 'ADJECTIF',
    definition: 'Signifie que quelque chose est si drôle que l\'on en perd ses forces physiques.',
    origin: 'Text Slang // 2015',
    usageJournal: [
      { user: 'LAUGH_UNIT', time: '14:00', context: 'The video had me weak fr.' }
    ],
    viralStatus: 'Stable',
    reach: '200M+',
    sentiment: 'Positif',
    relatedTerms: ['MDR', 'DEAD'],
    tags: ['#HUMOR', '#REACTION']
  },
  {
    id: 'STREAK-35',
    term: 'STREAK',
    phonetic: '/stʁik/',
    type: 'NOM',
    definition: 'Série ininterrompue d\'actions quotidiennes sur une plateforme (souvent Snapchat ou Duolingo). Représente l\'engagement social ou personnel.',
    origin: 'Snapchat Nexus // 2016',
    usageJournal: [
      { user: 'ENGAGEMENT_BOT', time: '08:00', context: 'Don\'t break the streak.' }
    ],
    viralStatus: 'Stable',
    reach: '400M+',
    sentiment: 'Neutre',
    relatedTerms: ['FLAMMES', 'ROUTINE'],
    tags: ['#PLATFORM', '#ENGAGEMENT']
  },
  {
    id: 'NO-CAP-36',
    term: 'NO CAP',
    phonetic: '/no kap/',
    type: 'INTERJECTION',
    definition: 'Signifie "sans mentir" ou "sérieusement". Utilisé pour garantir la véracité totale d\'une affirmation.',
    origin: 'Hip-Hop Slang // 2017',
    usageJournal: [
      { user: 'TRUTH_SEEKER', time: '12:00', context: 'Ce banger est dans mon top 3, no cap.' }
    ],
    viralStatus: 'Stable',
    reach: '850M+',
    sentiment: 'Neutre',
    relatedTerms: ['FR', 'REEEL'],
    tags: ['#TRUTH', '#CONFIRMATION']
  },
  {
    id: 'BUSSIN-37',
    term: 'BUSSIN\'',
    phonetic: '/bʌ.sɪn/',
    type: 'ADJECTIF',
    definition: 'Terme utilisé exclusivement pour décrire une nourriture ou une expérience sensorielle d\'une qualité exceptionnelle.',
    origin: 'TikTok Food // 2021',
    usageJournal: [
      { user: 'FOOD_CRITIC', time: '13:30', context: 'Respectfully, this burger is bussin\'.' }
    ],
    viralStatus: 'Stable',
    reach: '150M+',
    sentiment: 'Positif',
    relatedTerms: ['BANGER', 'PEAK'],
    tags: ['#SENSORY', '#QUALITY']
  },
  {
    id: 'GASLIGHT-38',
    term: 'GASLIGHT',
    phonetic: '/ɡas.lajt/',
    type: 'VERBE',
    definition: 'Technique de manipulation visant à faire douter une personne de sa propre réalité, de sa mémoire ou de sa santé mentale.',
    origin: 'Cinematic Terms // 1944 (Revival 2020)',
    usageJournal: [
      { user: 'SEC_ANALYSIS', time: '15:45', context: 'Il essaie de me gaslight sur ce qu\'il a dit hier.' }
    ],
    viralStatus: 'Stable',
    reach: '200M+',
    sentiment: 'Hostile',
    relatedTerms: ['MANIPULATION', 'GATEKEEP'],
    tags: ['#PSYCHE', '#CONTROL']
  },
  {
    id: 'MAIN-CHARACTER-39',
    term: 'MAIN CHARACTER',
    phonetic: '/men ka.ʁak.tɛʁ/',
    type: 'NOM',
    definition: 'Désigne une personne qui agit comme si elle était le protagoniste central d\'un film, souvent avec une confiance en soi exubérante.',
    origin: 'TikTok Lifestyle // 2020',
    usageJournal: [
      { user: 'VIBE_MONITOR', time: '18:00', context: 'Elle a une énergie de main character incroyable.' }
    ],
    viralStatus: 'Stable',
    reach: '90M+',
    sentiment: 'Positif',
    relatedTerms: ['AURA', 'ENERGY'],
    tags: ['#IDENTITY', '#VIBE']
  },
  {
    id: 'SIDE-EYE-40',
    term: 'SIDE EYE',
    phonetic: '/sajd aj/',
    type: 'INTERJECTION',
    definition: 'Regard en coin exprimant le jugement, le mépris ou la suspicion. Souvent accompagné de l\'adjectif "Bombastic".',
    origin: 'Meme Central // 2023',
    usageJournal: [
      { user: 'JUDGE_UNIT', time: '11:20', context: 'Bombastic side eye... Criminal offensive side eye.' }
    ],
    viralStatus: 'Saturé',
    reach: '300M+',
    sentiment: 'Hostile',
    relatedTerms: ['SUS', 'RATIO'],
    tags: ['#REACTION', '#JUDGMENT']
  },
  {
    id: 'SITUATIONSIP-41',
    term: 'SITUATIONSIP',
    phonetic: '/si.tɥe.ʃən.ʃip/',
    type: 'NOM',
    definition: 'Relation romantique ou sexuelle qui n\'est pas clairement définie, manquant d\'engagement formel ou de labels.',
    origin: 'Dating Labs // 2022',
    usageJournal: [
      { user: 'HEART_OBS', time: '22:00', context: 'On est dans une situationship depuis 6 mois.' }
    ],
    viralStatus: 'Stable',
    reach: '75M+',
    sentiment: 'Neutre',
    relatedTerms: ['DELULU', 'GHOSTING'],
    tags: ['#RELATIONSHIP', '#SOCIAL']
  },
  {
    id: 'GHOSTING-42',
    term: 'GHOSTING',
    phonetic: '/ɡos.tiŋ/',
    type: 'VERBE',
    definition: 'Action de couper brutalement tout contact avec quelqu\'un sans explication préalable, devenant invisible comme un fantôme.',
    origin: 'Digital Relations // 2015',
    usageJournal: [
      { user: 'CONN_LOST', time: '09:00', context: 'Il m\'a ghosté après le deuxième date.' }
    ],
    viralStatus: 'Stable',
    reach: '500M+',
    sentiment: 'Hostile',
    relatedTerms: ['BREADCRUMBING', 'L'],
    tags: ['#BEHAVIOR', '#SOCIAL']
  },
  {
    id: 'TEA-43',
    term: 'TEA',
    phonetic: '/ti/',
    type: 'NOM',
    definition: 'Terme désignant les commérages ou les potins. "Spill the tea" signifie raconter des secrets croustillants.',
    origin: 'Drag Culture // Post-2010',
    usageJournal: [
      { user: 'GOSSIP_LOG', time: '16:30', context: 'What\'s the tea today?' }
    ],
    viralStatus: 'Stable',
    reach: '400M+',
    sentiment: 'Neutre',
    relatedTerms: ['YAPPING', 'FACTS'],
    tags: ['#INFO', '#SOCIAL']
  },
  {
    id: 'FINNA-44',
    term: 'FINNA',
    phonetic: '/fi.na/',
    type: 'VERBE',
    definition: 'Contraction de "Fixing to". Indique une intention immédiate de faire quelque chose.',
    origin: 'AAVE // Pre-2000',
    usageJournal: [
      { user: 'ACTION_UNIT', time: '10:00', context: 'I\'m finna go to the gym.' }
    ],
    viralStatus: 'Stable',
    reach: '1B+',
    sentiment: 'Neutre',
    relatedTerms: ['BET', 'GOING_TO'],
    tags: ['#FUTURE', '#INTENTION']
  },
  {
    id: 'HELLA-45',
    term: 'HELLA',
    phonetic: '/hɛ.la/',
    type: 'ADJECTIF',
    definition: 'Adverbe de quantité signifiant "très", "beaucoup" ou "vraiment".',
    origin: 'Bay Area Slang // Pre-2000',
    usageJournal: [
      { user: 'QUANT_SCAN', time: '19:45', context: 'This party is hella lit.' }
    ],
    viralStatus: 'Stable',
    reach: '600M+',
    sentiment: 'Positif',
    relatedTerms: ['VERY', 'BANGER'],
    tags: ['#QUANTITY', '#EMPHASIS']
  },
  {
    id: 'SOFT-LAUNCH-46',
    term: 'SOFT LAUNCH',
    phonetic: '/sɔft lɔntʃ/',
    type: 'VERBE',
    definition: 'Action d\'introduire discrètement une nouvelle relation sur les réseaux sociaux via des indices subtils plutôt qu\'une annonce officielle.',
    origin: 'Marketing/Dating // 2021',
    usageJournal: [
      { user: 'PR_MANAGER', time: '21:00', context: 'She just soft launched her boyfriend on IG.' }
    ],
    viralStatus: 'Stable',
    reach: '40M+',
    sentiment: 'Neutre',
    relatedTerms: ['HARD_LAUNCH', 'DELULU'],
    tags: ['#STRATEGY', '#SOCIAL']
  },
  {
    id: 'HARD-LAUNCH-47',
    term: 'HARD LAUNCH',
    phonetic: '/haʁd lɔntʃ/',
    type: 'VERBE',
    definition: 'Annonce soudaine et explicite d\'une nouvelle relation ou d\'un changement majeur, sans préavis.',
    origin: 'Marketing/Dating // 2021',
    usageJournal: [
      { user: 'PR_MANAGER', time: '21:15', context: 'That hard launch was unexpected.' }
    ],
    viralStatus: 'Stable',
    reach: '35M+',
    sentiment: 'Neutral',
    relatedTerms: ['SOFT_LAUNCH', 'FACTS'],
    tags: ['#STRATEGY', '#SOCIAL']
  },
  {
    id: 'OUTPOCKET-48',
    term: 'OUT OF POCKET',
    phonetic: '/awt ɔv pɔ.kɛt/',
    type: 'ADJECTIF',
    definition: 'Désigne un comportement inapproprié, sauvage ou totalement inattendu.',
    origin: 'Office/Urban Slang // 2010s',
    usageJournal: [
      { user: 'BEHAVIOR_UNIT', time: '23:00', context: 'You\'re being out of pocket right now.' }
    ],
    viralStatus: 'Stable',
    reach: '80M+',
    sentiment: 'Hostile',
    relatedTerms: ['TWEAKING', 'SUS'],
    tags: ['#BEHAVIOR', '#CRITIQUE']
  },
  {
    id: 'BEIGE-FLAG-49',
    term: 'BEIGE FLAG',
    phonetic: '/beʒ flaɡ/',
    type: 'NOM',
    definition: 'Caractéristique d\'une personne qui n\'est ni bonne ni mauvaise, mais simplement étrange ou ennuyeuse.',
    origin: 'TikTok Lifestyle // 2023',
    usageJournal: [
      { user: 'FLAG_SCANNER', time: '14:20', context: 'His beige flag is that he only eats plain pasta.' }
    ],
    viralStatus: 'En progression',
    reach: '45M+',
    sentiment: 'Neutre',
    relatedTerms: ['RED_FLAG', 'GREEN_FLAG'],
    tags: ['#TRAIT', '#SOCIAL']
  },
  {
    id: 'RED-FLAG-50',
    term: 'RED FLAG',
    phonetic: '/ʁɛd flaɡ/',
    type: 'NOM',
    definition: 'Signe avant-coureur d\'un comportement toxique ou d\'un danger potentiel dans une relation ou une situation.',
    origin: 'Safety Industry // Pre-2000',
    usageJournal: [
      { user: 'DANGER_ANALYSIS', time: '10:05', context: 'Huge red flag detected in the first message.' }
    ],
    viralStatus: 'Stable',
    reach: '1B+',
    sentiment: 'Hostile',
    relatedTerms: ['SUS', 'BEIGE_FLAG'],
    tags: ['#WARNING', '#SAFETY']
  }
];
