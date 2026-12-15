import {
  AcademicSource,
  PoliceRank,
  TopicStep,
  UniformItem,
} from '../types/curriculum';

export const POLICE_RANKS: PoliceRank[] = [
  {
    id: 'private',
    order: 1,
    englishTitle: 'Private (Patrol Officer)',
    uzbekTitle: 'Safdor',
    tier: 'enlisted',
    tierLabel: 'Enlisted Personnel',
    starsCount: 0,
    starSize: 'none',
    stripesCount: 0,
    chevronBars: 0,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈpraɪvɪt/',
    commandScope:
      'Frontline patrol duty, checkpoint observation, and public order assistance under sergeant supervision.',
    b1Sentence:
      'The private wears a clean dark-navy shoulder board with no bars or stars.',
    uniformNote:
      'Standard dark-navy patrol tunic with crimson piping and Ministry sleeve emblem.',
  },
  {
    id: 'junior-sergeant',
    order: 2,
    englishTitle: 'Junior Sergeant',
    uzbekTitle: 'Kichik serjant',
    tier: 'sergeant',
    tierLabel: 'Sergeant Corps',
    starsCount: 0,
    starSize: 'none',
    stripesCount: 0,
    chevronBars: 2,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈdʒuːniə ˈsɑːdʒənt/',
    commandScope:
      'Squad-level coordination, shift briefings, and mentoring first-year patrol officers.',
    b1Sentence:
      'Two golden transverse bars across the shoulder board identify a junior sergeant.',
    uniformNote:
      'Two transverse golden bars mounted across dark-navy epaulets with crimson piping.',
  },
  {
    id: 'sergeant',
    order: 3,
    englishTitle: 'Sergeant',
    uzbekTitle: 'Serjant',
    tier: 'sergeant',
    tierLabel: 'Sergeant Corps',
    starsCount: 0,
    starSize: 'none',
    stripesCount: 0,
    chevronBars: 3,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈsɑːdʒənt/',
    commandScope:
      'Patrol team leadership, incident scene preservation, and daily uniform inspections.',
    b1Sentence:
      'Before every shift, the sergeant inspects each cadet’s uniform and chest badge placement.',
    uniformNote:
      'Three parallel golden transverse bars positioned on the shoulder board.',
  },
  {
    id: 'senior-sergeant',
    order: 4,
    englishTitle: 'Senior Sergeant',
    uzbekTitle: 'Katta serjant',
    tier: 'sergeant',
    tierLabel: 'Sergeant Corps',
    starsCount: 0,
    starSize: 'none',
    stripesCount: 0,
    chevronBars: 4,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈsiːniə ˈsɑːdʒənt/',
    commandScope:
      'Senior non-commissioned supervision, platoon discipline, and tactical drill instruction.',
    b1Sentence:
      'A single broad golden band across the board distinguishes the senior sergeant.',
    uniformNote:
      'One wide transverse golden band signifying senior non-commissioned authority.',
  },
  {
    id: 'lieutenant',
    order: 5,
    englishTitle: 'Lieutenant',
    uzbekTitle: 'Leytenant',
    tier: 'junior_officer',
    tierLabel: 'Junior Officer Corps',
    starsCount: 2,
    starSize: 'small',
    stripesCount: 1,
    chevronBars: 0,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/lefˈtenənt/',
    commandScope:
      'Entry commissioned officer rank for Academy graduates; leads neighborhood prevention (profilaktika), traffic, or investigative units.',
    b1Sentence:
      'Upon graduating from the Academy, cadets receive the rank of lieutenant with two small stars on one stripe.',
    uniformNote:
      'One central longitudinal crimson stripe flanked by two 13 mm golden stars.',
  },
  {
    id: 'senior-lieutenant',
    order: 6,
    englishTitle: 'Senior Lieutenant',
    uzbekTitle: 'Katta leytenant',
    tier: 'junior_officer',
    tierLabel: 'Junior Officer Corps',
    starsCount: 3,
    starSize: 'small',
    stripesCount: 1,
    chevronBars: 0,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈsiːniə lefˈtenənt/',
    commandScope:
      'Experienced unit leader, procedural investigator, and duty station supervisor.',
    b1Sentence:
      'The senior lieutenant wears three small stars arranged in a balanced triangle on one stripe.',
    uniformNote:
      'One longitudinal stripe with three 13 mm golden stars (two lower, one upper).',
  },
  {
    id: 'captain',
    order: 7,
    englishTitle: 'Captain',
    uzbekTitle: 'Kapitan',
    tier: 'junior_officer',
    tierLabel: 'Junior Officer Corps',
    starsCount: 4,
    starSize: 'small',
    stripesCount: 1,
    chevronBars: 0,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈkæptɪn/',
    commandScope:
      'Highest junior officer rank; commands district departments, tactical units, or senior investigative desks.',
    b1Sentence:
      'Four small stars along a single longitudinal stripe mark the rank of captain.',
    uniformNote:
      'One longitudinal stripe carrying four 13 mm golden stars.',
  },
  {
    id: 'major',
    order: 8,
    englishTitle: 'Major',
    uzbekTitle: 'Mayor',
    tier: 'senior_officer',
    tierLabel: 'Senior Officer Corps',
    starsCount: 1,
    starSize: 'medium',
    stripesCount: 2,
    chevronBars: 0,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈmeɪdʒə/',
    commandScope:
      'First senior officer rank; oversees regional divisions, Academy faculty instruction, and operational planning.',
    b1Sentence:
      'Two parallel longitudinal stripes with one medium star signal entry into the senior officer corps.',
    uniformNote:
      'Two longitudinal crimson stripes with one centered 20 mm golden star.',
  },
  {
    id: 'lieutenant-colonel',
    order: 9,
    englishTitle: 'Lieutenant Colonel',
    uzbekTitle: 'Podpolkovnik',
    tier: 'senior_officer',
    tierLabel: 'Senior Officer Corps',
    starsCount: 2,
    starSize: 'medium',
    stripesCount: 2,
    chevronBars: 0,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/lefˈtenənt ˈkɜːnl/',
    commandScope:
      'Deputy head of district or regional directorates and battalion command.',
    b1Sentence:
      'A lieutenant colonel wears two medium stars positioned on two parallel stripes.',
    uniformNote:
      'Two longitudinal stripes with two 20 mm metallic stars placed symmetrically.',
  },
  {
    id: 'colonel',
    order: 10,
    englishTitle: 'Colonel',
    uzbekTitle: 'Polkovnik',
    tier: 'senior_officer',
    tierLabel: 'Senior Officer Corps',
    starsCount: 3,
    starSize: 'medium',
    stripesCount: 2,
    chevronBars: 0,
    boardBaseColor: 'navy',
    pipingColor: 'crimson',
    phonetic: '/ˈkɜːnl/',
    commandScope:
      'Highest senior officer rank; commands regional departments, specialized directorates, or Academy faculties.',
    b1Sentence:
      'Three medium stars arranged in a triangle on two stripes represent the rank of colonel.',
    uniformNote:
      'Two longitudinal stripes with three 20 mm stars in a triangular formation.',
  },
  {
    id: 'major-general',
    order: 11,
    englishTitle: 'Major General',
    uzbekTitle: 'General-mayor',
    tier: 'general',
    tierLabel: 'General Officer Corps',
    starsCount: 1,
    starSize: 'large',
    stripesCount: 0,
    chevronBars: 0,
    boardBaseColor: 'ceremonial',
    pipingColor: 'gold',
    phonetic: '/ˈmeɪdʒə ˈdʒenərəl/',
    commandScope:
      'Strategic leadership of ministerial directorates, regional administrations, and national law enforcement institutions.',
    b1Sentence:
      'A major general wears a golden braided shoulder board featuring one large embroidered star.',
    uniformNote:
      'Woven gold-thread field without stripes, gold piping, and one 22 mm embroidered star.',
  },
  {
    id: 'lieutenant-general',
    order: 12,
    englishTitle: 'Lieutenant General',
    uzbekTitle: 'General-leytenant',
    tier: 'general',
    tierLabel: 'General Officer Corps',
    starsCount: 2,
    starSize: 'large',
    stripesCount: 0,
    chevronBars: 0,
    boardBaseColor: 'ceremonial',
    pipingColor: 'gold',
    phonetic: '/lefˈtenənt ˈdʒenərəl/',
    commandScope:
      'Senior ministerial command, national security coordination, and inter-agency policy leadership.',
    b1Sentence:
      'Two large embroidered stars aligned vertically along a braided gold board identify a lieutenant general.',
    uniformNote:
      'Woven gold-thread shoulder board with two vertically aligned 22 mm embroidered stars.',
  },
  {
    id: 'colonel-general',
    order: 13,
    englishTitle: 'Colonel General',
    uzbekTitle: 'General-polkovnik',
    tier: 'general',
    tierLabel: 'General Officer Corps',
    starsCount: 3,
    starSize: 'large',
    stripesCount: 0,
    chevronBars: 0,
    boardBaseColor: 'ceremonial',
    pipingColor: 'gold',
    phonetic: '/ˈkɜːnl ˈdʒenərəl/',
    commandScope:
      'Highest special rank in Internal Affairs bodies under Law O‘RQ-407; top ministerial leadership.',
    b1Sentence:
      'Colonel general is the highest special rank in Uzbekistan’s Internal Affairs system, marked by three large stars.',
    uniformNote:
      'Woven gold-thread shoulder board with three vertically aligned 22 mm embroidered stars.',
  },
];

export const UNIFORM_ITEMS: UniformItem[] = [
  {
    id: 'peaked-cap',
    name: 'Service Peaked Cap & Cockade',
    uzbekTerm: 'Furajka va kokarda',
    category: 'Headgear',
    description:
      'Dark-navy service cap featuring a crimson band, golden braided chinstrap for officers, and the central national emblem cockade.',
    inspectionRule:
      'Must sit level on the head, approximately two fingers above the eyebrows, with the visor clean and uncreased.',
    b1Collocation: 'wear a peaked cap / adjust the golden chinstrap',
    hotspotX: 50,
    hotspotY: 11,
  },
  {
    id: 'epaulets',
    name: 'Shoulder Boards (Epaulets)',
    uzbekTerm: 'Yelka nishonlari (pogonlar)',
    category: 'Insignia',
    description:
      'Detachable or sewn shoulder straps displaying rank stars, transverse bars, or longitudinal stripes anchored by a brass button.',
    inspectionRule:
      'Stars and bars must align accurately along the centerline or stripe axis without tilting or tarnish.',
    b1Collocation: 'identify rank insignia / align shoulder boards',
    hotspotX: 30,
    hotspotY: 28,
  },
  {
    id: 'sleeve-chevron',
    name: 'Ministry Sleeve Emblem',
    uzbekTerm: 'Yeng shevroni (IIV belgisi)',
    category: 'Insignia',
    description:
      'Shield-shaped embroidered patch worn on the upper left sleeve showing the official Ministry of Internal Affairs emblem (octogram and crossed swords, PF-5602).',
    inspectionRule:
      'Stitched cleanly 6–8 cm below the upper left shoulder seam according to garment tailoring standards.',
    b1Collocation: 'sew a sleeve patch / display departmental insignia',
    hotspotX: 76,
    hotspotY: 36,
  },
  {
    id: 'tunic-collar',
    name: 'Service Tunic & Collar Tabs',
    uzbekTerm: 'Kitel va yoqa belgilari',
    category: 'Torso & Coat',
    description:
      'Tailored dark-navy service jacket with brass buttons, breast pockets, and branch emblems mounted on the lapel corners.',
    inspectionRule:
      'All front brass buttons must be fastened; shirt collar and tie must sit neatly under the lapel opening.',
    b1Collocation: 'fasten the tunic / press the uniform collar',
    hotspotX: 50,
    hotspotY: 38,
  },
  {
    id: 'nameplate-badge',
    name: 'Identification Badge & Nameplate',
    uzbekTerm: 'Xizmat jetoni va ism belgisi',
    category: 'Insignia',
    description:
      'Official metallic chest token with unique registration number and clear surname plate for public accountability.',
    inspectionRule:
      'Centered cleanly above the right breast pocket flap during duty hours.',
    b1Collocation: 'present identification / wear a chest badge',
    hotspotX: 60,
    hotspotY: 42,
  },
  {
    id: 'duty-belt',
    name: 'Tactical Service Belt',
    uzbekTerm: 'Xizmat kamari',
    category: 'Equipment',
    description:
      'Reinforced black leather or polymer belt supporting radio pouch, handcuff case, and secured holster.',
    inspectionRule:
      'Buckle centered vertically with the tunic button line; equipment kept clean and secured.',
    b1Collocation: 'secure the duty belt / carry standard equipment',
    hotspotX: 50,
    hotspotY: 57,
  },
];

export const TOPIC_STEPS: TopicStep[] = [
  {
    id: 'step-1-enlisted-sergeants',
    order: 1,
    title: 'Enlisted & Sergeant Ranks',
    shortTitle: 'Enlisted & Sergeants',
    subtitle: 'Foundational hierarchy from Private to Senior Sergeant',
    bloomLevel: 'Remember',
    estimatedMinutes: 15,
    maxXp: 150,
    objectives: [
      'Distinguish between Private (enlisted) and the three Sergeant ranks using transverse bar patterns.',
      'Pronounce B1 English rank titles accurately and match them to Uzbek equivalents.',
      'Describe daily patrol and inspection duties in clear present-simple sentences.',
    ],
    focusRankIds: ['private', 'junior-sergeant', 'sergeant', 'senior-sergeant'],
    vocabulary: [
      {
        term: 'Shoulder board (Epaulet)',
        uzbek: 'Yelka nishoni (pogon)',
        partOfSpeech: 'noun',
        definition:
          'A rigid cloth strap attached to the shoulder of a uniform to display rank insignia.',
        example:
          'Every patrol officer wears a dark-navy shoulder board on both shoulders.',
      },
      {
        term: 'Transverse bar',
        uzbek: 'Ko‘ndalang chiziq (tasma)',
        partOfSpeech: 'noun phrase',
        definition:
          'A horizontal bar running across the width of a sergeant’s shoulder board.',
        example:
          'Three transverse golden bars indicate the rank of Sergeant.',
      },
      {
        term: 'Piping',
        uzbek: 'Hoshiya (kant)',
        partOfSpeech: 'noun',
        definition:
          'A thin colored border trim sewn around the edge of a uniform strap or trouser seam.',
        example:
          'Crimson piping frames the edges of Uzbekistan police epaulets.',
      },
      {
        term: 'Shift briefing',
        uzbek: 'Smena oldi yo‘riqnomasi',
        partOfSpeech: 'noun phrase',
        definition:
          'A short formal meeting before duty begins where officers receive tasks and safety notes.',
        example:
          'The Junior Sergeant leads the morning shift briefing at 07:45.',
      },
    ],
    practiceItems: [
      {
        id: 's1-p1',
        type: 'visual_rank',
        prompt:
          'Inspect the shoulder board below. Which rank does this insignia represent?',
        rankIdForVisual: 'sergeant',
        options: ['Junior Sergeant', 'Sergeant', 'Senior Sergeant', 'Private'],
        correctIndex: 1,
        explanation:
          'Three transverse golden bars across the dark-navy board indicate a Sergeant (Serjant).',
      },
      {
        id: 's1-p2',
        type: 'multiple_choice',
        prompt:
          'How do you visually distinguish a Senior Sergeant from a Sergeant in Uzbekistan?',
        options: [
          'A Senior Sergeant wears one broad golden transverse bar instead of three narrow bars.',
          'A Senior Sergeant wears one small star in the center.',
          'A Senior Sergeant wears a white ceremonial collar only.',
          'A Senior Sergeant has two longitudinal stripes.',
        ],
        correctIndex: 0,
        explanation:
          'Senior Sergeant (Katta serjant) is marked by one wide golden band across the shoulder board.',
      },
      {
        id: 's1-p3',
        type: 'sentence_build',
        prompt:
          'Choose the grammatically accurate B1 sentence for reporting a patrol uniform observation:',
        options: [
          'The private have no stripes in his shoulder.',
          'The private wears a clean shoulder board with no bars or stars.',
          'Private wearing clean shoulder board without no bars.',
          'The private is wear two crimson bars on the cap.',
        ],
        correctIndex: 1,
        explanation:
          'In B1 academic English, use 3rd-person singular "wears" and pair "with no" cleanly ("with no bars or stars").',
      },
    ],
    testQuestions: [
      {
        id: 's1-t1',
        type: 'visual_rank',
        prompt: 'Identify the exact English rank shown on this shoulder board:',
        rankIdForVisual: 'junior-sergeant',
        options: ['Private', 'Junior Sergeant', 'Senior Sergeant', 'Lieutenant'],
        correctIndex: 1,
        explanation:
          'Two narrow transverse golden bars belong to Junior Sergeant (Kichik serjant).',
      },
      {
        id: 's1-t2',
        type: 'visual_rank',
        prompt:
          'Which non-commissioned rank wears this single broad golden stripe?',
        rankIdForVisual: 'senior-sergeant',
        options: ['Sergeant', 'Major', 'Senior Sergeant', 'Private'],
        correctIndex: 2,
        explanation:
          'One broad transverse golden bar represents Senior Sergeant (Katta serjant).',
      },
      {
        id: 's1-t3',
        type: 'multiple_choice',
        prompt:
          'What is the primary duty of a Private (Safdor) during a patrol shift?',
        options: [
          'Signing ministerial decrees',
          'Frontline patrol observation and public order assistance under supervision',
          'Leading regional directorates',
          'Designing academy curricula',
        ],
        correctIndex: 1,
        explanation:
          'Privates perform frontline patrol and observation under sergeant supervision.',
      },
    ],
    pairPrompts: [
      {
        id: 's1-pair-1',
        mode: 'Pair Roleplay',
        bloomLevel: 'Apply',
        title: 'Pre-Shift Uniform Inspection Dialogue',
        scenario:
          'Partner A is a Sergeant conducting a 07:45 morning inspection. Partner B is a newly assigned Private with an unaligned shoulder board.',
        guidingQuestions: [
          'How does Partner A give polite, formal corrective feedback in English?',
          'How does Partner B acknowledge the instruction using proper rank address?',
        ],
        targetVocabulary: [
          'shoulder board',
          'crimson piping',
          'shift briefing',
          'fasten',
        ],
      },
    ],
    caseStudy: {
      title: 'Case 01: Visual Recognition at a Public Event',
      context:
        'During Navruz celebrations in Tashkent, a foreign visitor approaches a three-officer patrol team seeking assistance and asks who is in charge.',
      dilemma:
        'One officer wears a blank dark-navy board, one wears two narrow golden bars, and one wears three narrow golden bars. None is carrying a loudspeaker.',
      bloomTasks: [
        {
          level: 'Analyze',
          question:
            'Identify the chain of command among the three officers solely from their shoulder boards, and explain how you would direct the visitor in B1 English.',
          modelKeyPoints: [
            'The officer with three transverse bars is the Sergeant and leads the patrol team.',
            'The Junior Sergeant (two bars) assists, while the Private (blank board) is frontline.',
            'Polite B1 phrasing: "Please speak with our Sergeant—the officer with three golden bars on his shoulders."',
          ],
        },
      ],
    },
  },
  {
    id: 'step-2-junior-officers',
    order: 2,
    title: 'Junior Officer Corps',
    shortTitle: 'Junior Officers',
    subtitle:
      'Single longitudinal stripe from Lieutenant to Captain (O‘RQ-407)',
    bloomLevel: 'Understand',
    estimatedMinutes: 18,
    maxXp: 180,
    objectives: [
      'Recognize the single longitudinal stripe as the hallmark of Junior Officers in Uzbekistan.',
      'Count and map 2, 3, and 4 small stars (13 mm) accurately to Lieutenant, Senior Lieutenant, and Captain.',
      'Explain graduation pathways for Academy cadets entering commissioned service.',
    ],
    focusRankIds: ['lieutenant', 'senior-lieutenant', 'captain'],
    vocabulary: [
      {
        term: 'Longitudinal stripe',
        uzbek: 'Bo‘ylama chiziq (prosvet)',
        partOfSpeech: 'noun phrase',
        definition:
          'A vertical colored line running down the length of an officer’s shoulder board.',
        example:
          'All three junior officer ranks under Law O‘RQ-407 share one central longitudinal stripe.',
      },
      {
        term: 'Commissioned officer',
        uzbek: 'Zobit (ofitserlik tarkibi)',
        partOfSpeech: 'noun phrase',
        definition:
          'An officer holding a formal state appointment from Lieutenant upward.',
        example:
          'Academy graduates enter service as commissioned officers with the rank of Lieutenant.',
      },
      {
        term: 'Symmetrical placement',
        uzbek: 'Simmetrik joylashuv',
        partOfSpeech: 'noun phrase',
        definition:
          'Balanced positioning of stars on opposite sides of the central stripe.',
        example:
          'A Lieutenant’s two stars require symmetrical placement on the board.',
      },
      {
        term: 'Prevention inspector',
        uzbek: 'Profilaktika inspektori',
        partOfSpeech: 'noun phrase',
        definition:
          'A community-based officer responsible for public safety and crime prevention in a mahalla.',
        example:
          'Many Lieutenants serve as neighborhood prevention inspectors.',
      },
    ],
    practiceItems: [
      {
        id: 's2-p1',
        type: 'visual_rank',
        prompt:
          'Observe the single longitudinal stripe and triangular star arrangement. Which rank is shown?',
        rankIdForVisual: 'senior-lieutenant',
        options: ['Lieutenant', 'Senior Lieutenant', 'Captain', 'Colonel'],
        correctIndex: 1,
        explanation:
          'One longitudinal stripe plus three small stars in a triangle equals Senior Lieutenant (Katta leytenant).',
      },
      {
        id: 's2-p2',
        type: 'visual_rank',
        prompt:
          'Which officer holds four small stars along a single longitudinal stripe?',
        rankIdForVisual: 'captain',
        options: ['Major', 'Captain', 'Senior Lieutenant', 'Lieutenant Colonel'],
        correctIndex: 1,
        explanation:
          'Captain (Kapitan) is the highest junior officer rank, displaying 1 longitudinal stripe and 4 small stars.',
      },
      {
        id: 's2-p3',
        type: 'multiple_choice',
        prompt:
          'Under Law O‘RQ-407 Article 29, which three ranks form the Junior Officer Corps (Kichik ofitserlar tarkibi) of Internal Affairs?',
        options: [
          'Lieutenant, Senior Lieutenant, and Captain',
          'Junior Sergeant, Sergeant, and Senior Sergeant',
          'Major, Lieutenant Colonel, and Colonel',
          'Private, Sergeant, and Major',
        ],
        correctIndex: 0,
        explanation:
          'Article 29 of Law O‘RQ-407 defines the Junior Officer Corps as Lieutenant (Leytenant), Senior Lieutenant (Katta leytenant), and Captain (Kapitan).',
      },
    ],
    testQuestions: [
      {
        id: 's2-t1',
        type: 'visual_rank',
        prompt: 'Identify the officer rank represented here:',
        rankIdForVisual: 'lieutenant',
        options: [
          'Senior Sergeant',
          'Lieutenant',
          'Major',
          'Lieutenant Colonel',
        ],
        correctIndex: 1,
        explanation:
          'Two small stars on one longitudinal stripe signify Lieutenant (Leytenant).',
      },
      {
        id: 's2-t2',
        type: 'multiple_choice',
        prompt:
          'How many longitudinal stripes appear on a Captain’s shoulder board?',
        options: ['Zero', 'One', 'Two', 'Three'],
        correctIndex: 1,
        explanation:
          'Captain belongs to the Junior Officer Corps, which always displays one longitudinal stripe.',
      },
      {
        id: 's2-t3',
        type: 'sentence_build',
        prompt:
          'Select the clearest academic explanation of a Junior Officer’s insignia:',
        options: [
          'Junior officers wear one longitudinal stripe and between two and four small stars.',
          'Junior officers wears two long stripe and big star.',
          'One stripe mean general rank in Uzbekistan.',
          'Captain have five stars on white board.',
        ],
        correctIndex: 0,
        explanation:
          'Correct plural verb agreement ("wear") and accurate range (2, 3, or 4 small stars on 1 stripe for Lieutenant, Senior Lieutenant, and Captain).',
      },
    ],
    pairPrompts: [
      {
        id: 's2-pair-1',
        mode: 'Small Group Debate',
        bloomLevel: 'Evaluate',
        title: 'Why Distinguish Junior vs. Senior Officers by Stripes?',
        scenario:
          'In groups of three, evaluate why Uzbekistan uses both star count AND stripe count (1 vs. 2 longitudinal stripes) rather than stars alone.',
        guidingQuestions: [
          'How does dual coding (stripe count + star size) help instant recognition from 10 meters away?',
          'Compare Lieutenant (2 small stars, 1 stripe) with Lieutenant Colonel (2 medium stars, 2 stripes).',
        ],
        targetVocabulary: [
          'longitudinal stripe',
          'symmetrical',
          'recognition',
          'command level',
        ],
      },
    ],
    caseStudy: {
      title: 'Case 02: International Liaison Briefing',
      context:
        'A Captain and a Lieutenant from the Tashkent City Main Department of Internal Affairs host a visiting delegation of international police advisors.',
      dilemma:
        'As a 1st-year cadet acting as junior interpreter, you must introduce both officers correctly and explain their rank difference in English.',
      bloomTasks: [
        {
          level: 'Evaluate',
          question:
            'Draft a 3-sentence English introduction that clarifies their hierarchy without confusing "Lieutenant" and "Lieutenant Colonel".',
          modelKeyPoints: [
            'Introduce the Captain first as the unit lead (one stripe, four small stars).',
            'Introduce the Lieutenant second (one stripe, two small stars).',
            'Clarify that both belong to the Junior Officer Corps (single longitudinal stripe), distinct from 2-stripe Senior Officers.',
          ],
        },
      ],
    },
  },
  {
    id: 'step-3-senior-generals',
    order: 3,
    title: 'Senior Officers & Generals',
    shortTitle: 'Senior & Generals',
    subtitle:
      'Double stripes (Major–Colonel) and General Officer Corps (Major General–Colonel General)',
    bloomLevel: 'Apply',
    estimatedMinutes: 18,
    maxXp: 200,
    objectives: [
      'Differentiate 2-stripe Senior Officers (Major, Lieutenant Colonel, Colonel) from 1-stripe Junior Officers.',
      'Identify all three General Officer ranks (Major General, Lieutenant General, Colonel General) by their braided gold boards.',
      'Apply correct formal forms of address ("Sir / Ma’am, Colonel...") in Academy protocol.',
    ],
    focusRankIds: [
      'major',
      'lieutenant-colonel',
      'colonel',
      'major-general',
      'lieutenant-general',
      'colonel-general',
    ],
    vocabulary: [
      {
        term: 'Double longitudinal stripes',
        uzbek: 'Ikki bo‘ylama chiziq',
        partOfSpeech: 'noun phrase',
        definition:
          'Two parallel vertical lines marking the Senior Officer Corps (Major to Colonel).',
        example:
          'Double longitudinal stripes immediately signal a senior officer.',
      },
      {
        term: 'Embroidered star',
        uzbek: 'Tikilgan katta yulduz',
        partOfSpeech: 'noun phrase',
        definition:
          'A large golden thread star stitched directly onto a general officer’s braided board.',
        example:
          'A Lieutenant General’s shoulder board features two large embroidered stars.',
      },
      {
        term: 'Chain of command',
        uzbek: 'Bo‘ysunish tartibi (iyerarxiya)',
        partOfSpeech: 'noun phrase',
        definition:
          'The formal line of authority and reporting from junior personnel up to senior leadership.',
        example:
          'Respecting the chain of command ensures disciplined teamwork.',
      },
      {
        term: 'Directorate',
        uzbek: 'Boshqarma',
        partOfSpeech: 'noun',
        definition:
          'A major administrative or operational department within the Ministry of Internal Affairs.',
        example:
          'A Colonel often directs a specialized regional directorate.',
      },
    ],
    practiceItems: [
      {
        id: 's3-p1',
        type: 'visual_rank',
        prompt:
          'Look closely at the two parallel stripes and single medium star. Identify this rank:',
        rankIdForVisual: 'major',
        options: ['Lieutenant', 'Major', 'Captain', 'Major General'],
        correctIndex: 1,
        explanation:
          'Two longitudinal stripes with one 20 mm medium star is Major (Mayor).',
      },
      {
        id: 's3-p2',
        type: 'visual_rank',
        prompt:
          'Which rank wears three medium stars arranged on two longitudinal stripes?',
        rankIdForVisual: 'colonel',
        options: [
          'Senior Lieutenant',
          'Lieutenant Colonel',
          'Colonel',
          'Colonel General',
        ],
        correctIndex: 2,
        explanation:
          'Colonel (Polkovnik) displays two parallel stripes and three medium stars.',
      },
      {
        id: 's3-p3',
        type: 'multiple_choice',
        prompt:
          'Which feature distinguishes General Officers (Major General to Colonel General) from Senior Officers?',
        options: [
          'Woven gold-braided base with gold piping and large 22 mm embroidered stars aligned vertically.',
          'Three crimson longitudinal stripes.',
          'Four small metallic stars.',
          'Two transverse golden chevrons.',
        ],
        correctIndex: 0,
        explanation:
          'General-level boards use woven metallic gold braid without stripes and carry 1, 2, or 3 large embroidered stars.',
      },
    ],
    testQuestions: [
      {
        id: 's3-t1',
        type: 'visual_rank',
        prompt: 'Identify this senior officer rank:',
        rankIdForVisual: 'lieutenant-colonel',
        options: ['Lieutenant', 'Lieutenant Colonel', 'Colonel', 'Major'],
        correctIndex: 1,
        explanation:
          'Two parallel longitudinal stripes with two medium stars denote Lieutenant Colonel (Podpolkovnik).',
      },
      {
        id: 's3-t2',
        type: 'visual_rank',
        prompt: 'Identify this general officer rank:',
        rankIdForVisual: 'lieutenant-general',
        options: [
          'Major General',
          'Lieutenant General',
          'Colonel General',
          'Lieutenant Colonel',
        ],
        correctIndex: 1,
        explanation:
          'A braided gold field with two large vertically aligned stars belongs to Lieutenant General (General-leytenant).',
      },
      {
        id: 's3-t3',
        type: 'multiple_choice',
        prompt:
          'Why is the "Two-Star Comparison" (Lieutenant vs. Lieutenant Colonel vs. Lieutenant General) essential for cadets?',
        options: [
          'Because two stars appear in all three tiers; stripes and board weave (1 stripe vs. 2 stripes vs. braided gold) determine the exact rank.',
          'Because all three ranks receive identical authority.',
          'Because stars are optional on duty uniforms.',
          'Because sergeants also wear two stars.',
        ],
        correctIndex: 0,
        explanation:
          'Two stars appear in Junior, Senior, and General tiers—cadets must inspect longitudinal stripes and board weave before saluting.',
      },
    ],
    pairPrompts: [
      {
        id: 's3-pair-1',
        mode: '30-Second Briefing',
        bloomLevel: 'Analyze',
        title: 'The "Two-Star Comparison" Explained',
        scenario:
          'Each partner gets 30 seconds to explain the visual difference between Lieutenant, Lieutenant Colonel, and Lieutenant General without notes.',
        guidingQuestions: [
          'Mention stripe count / base (1 stripe vs. 2 stripes vs. braided gold).',
          'Mention star size (13 mm vs. 20 mm vs. 22 mm) and alignment (horizontal vs. vertical).',
        ],
        targetVocabulary: [
          'double longitudinal stripes',
          'embroidered star',
          'gold piping',
          'tier',
        ],
      },
    ],
    caseStudy: {
      title: 'Case 03: Academy Parade Protocol',
      context:
        'During an official Academy ceremony, a visiting Colonel and a faculty Lieutenant Colonel stand beside a newly commissioned Lieutenant.',
      dilemma:
        'A 1st-year cadet greets the Lieutenant Colonel as "Lieutenant" because he noticed two stars quickly under bright sunlight.',
      bloomTasks: [
        {
          level: 'Analyze',
          question:
            'Diagnose how the mistake happened visually and outline two rapid visual checks cadets can use before saluting.',
          modelKeyPoints: [
            'Check longitudinal stripe count first (1 = Junior Officer, 2 = Senior Officer).',
            'Check star size: Lieutenant wears 13 mm small stars; Lieutenant Colonel wears 20 mm medium stars.',
            'If mistaken, offer a crisp formal apology and correct address immediately.',
          ],
        },
      ],
    },
  },
  {
    id: 'step-4-uniform-anatomy',
    order: 4,
    title: 'Uniform Anatomy & Dress Code',
    shortTitle: 'Uniform Anatomy',
    subtitle: 'Components, placement standards, and seasonal dress regulations',
    bloomLevel: 'Analyze',
    estimatedMinutes: 16,
    maxXp: 180,
    objectives: [
      'Name six essential components of the Uzbekistan police service uniform in English.',
      'Explain exact placement rules (sleeve emblem on left upper arm, peaked cap level, centered chest ID).',
      'Compare ceremonial, everyday patrol, and tactical field uniforms.',
    ],
    focusRankIds: ['private', 'sergeant', 'lieutenant', 'colonel'],
    vocabulary: [
      {
        term: 'Peaked cap & cockade',
        uzbek: 'Furajka va kokarda',
        partOfSpeech: 'noun phrase',
        definition:
          'Formal headgear with a stiff visor and central state emblem.',
        example:
          'The cadet adjusted his peaked cap before entering the parade ground.',
      },
      {
        term: 'Sleeve chevron',
        uzbek: 'Yeng shevroni',
        partOfSpeech: 'noun phrase',
        definition:
          'An institutional patch sewn onto the upper left sleeve showing the Ministry emblem.',
        example:
          'The Ministry sleeve chevron sits 6–8 cm below the left shoulder seam.',
      },
      {
        term: 'Service tunic',
        uzbek: 'Xizmat kiteli',
        partOfSpeech: 'noun phrase',
        definition:
          'A structured uniform jacket worn with a dress shirt and tie for official duties.',
        example:
          'All brass buttons on the service tunic must remain polished and fastened.',
      },
      {
        term: 'Duty belt',
        uzbek: 'Xizmat kamari',
        partOfSpeech: 'noun phrase',
        definition:
          'A heavy-duty belt carrying essential patrol equipment securely.',
        example:
          'The duty belt buckle aligns vertically with the tunic buttons.',
      },
    ],
    practiceItems: [
      {
        id: 's4-p1',
        type: 'multiple_choice',
        prompt:
          'Where is the Ministry of Internal Affairs sleeve emblem (chevron) sewn on the service tunic?',
        options: [
          '6–8 cm below the upper left shoulder seam',
          'On the right trouser pocket',
          'On the peaked cap chinstrap',
          'Directly on the cuff',
        ],
        correctIndex: 0,
        explanation:
          'Standard uniform tailoring places the Ministry shield chevron 6–8 cm below the left shoulder seam.',
      },
      {
        id: 's4-p2',
        type: 'multiple_choice',
        prompt:
          'Where is the metallic identification chest badge (xizmat jetoni) worn during duty?',
        options: [
          'On the peaked cap visor',
          'Centered above the right breast pocket flap',
          'On the left trouser leg',
          'Inside the tunic lining',
        ],
        correctIndex: 1,
        explanation:
          'The identification badge and nameplate are positioned clearly above the right breast pocket for public visibility.',
      },
      {
        id: 's4-p3',
        type: 'sentence_build',
        prompt:
          'Which B1 instruction correctly guides a cadet on headgear inspection?',
        options: [
          'Keep your peaked cap level, two fingers above your eyebrows.',
          'Put cap tilting back for comfort.',
          'Cockade should stay in pocket during patrol.',
          'Peaked cap wears without visor.',
        ],
        correctIndex: 0,
        explanation:
          'Imperative verb "Keep" + clear spatial standard ("level, two fingers above your eyebrows") is accurate B1 regulatory English.',
      },
    ],
    testQuestions: [
      {
        id: 's4-t1',
        type: 'multiple_choice',
        prompt:
          'Which uniform item supports the radio pouch, handcuff case, and secured holster?',
        options: [
          'Collar tab',
          'Tactical service belt',
          'Peaked cap',
          'Sleeve chevron',
        ],
        correctIndex: 1,
        explanation:
          'The tactical service belt (xizmat kamari) carries operational patrol equipment.',
      },
      {
        id: 's4-t2',
        type: 'multiple_choice',
        prompt:
          'Why is the dark-navy shade chosen for modern Uzbekistan internal affairs service uniforms?',
        options: [
          'It projects authority, stays practical for daily patrol, and offers high contrast for crimson piping and gold insignia.',
          'It is only for winter sports.',
          'It hides rank stars intentionally.',
          'It replaces all identification badges.',
        ],
        correctIndex: 0,
        explanation:
          'Dark navy combines authoritative presence with operational durability and clear visual contrast for crimson/gold insignia.',
      },
      {
        id: 's4-t3',
        type: 'multiple_choice',
        prompt:
          'During an inspection, what indicates proper alignment of the duty belt buckle?',
        options: [
          'Aligned vertically with the front tunic button line',
          'Shifted toward the left hip',
          'Placed behind the back',
          'Covered by the sleeve',
        ],
        correctIndex: 0,
        explanation:
          'Vertical alignment of cap cockade, tie, tunic buttons, and belt buckle defines crisp Academy bearing.',
      },
    ],
    pairPrompts: [
      {
        id: 's4-pair-1',
        mode: 'Pair Roleplay',
        bloomLevel: 'Analyze',
        title: 'Seasonal Uniform Transition Briefing',
        scenario:
          'Partner A explains the switch from summer short-sleeve uniform to autumn/winter service tunic; Partner B asks 3 clarifying B1 questions about insignia transfer.',
        guidingQuestions: [
          'How do detachable shoulder boards transfer between shirts and tunics?',
          'What inspection checks change when wearing an overcoat?',
        ],
        targetVocabulary: [
          'service tunic',
          'detachable',
          'sleeve chevron',
          'inspection',
        ],
      },
    ],
    caseStudy: {
      title: 'Case 04: Public Trust & Uniform Accountability',
      context:
        'A citizen films an interaction with a patrol unit at night and requests the officer’s identification details.',
      dilemma:
        'One cadet forgot to transfer his metallic chest badge after changing into a dry jacket following rain.',
      bloomTasks: [
        {
          level: 'Evaluate',
          question:
            'Evaluate why missing identification badges undermine public accountability and formulate a B1 checklist step to prevent this.',
          modelKeyPoints: [
            'Visible identification badges build transparency and citizen trust.',
            'Always verify badge, nameplate, and shoulder boards whenever changing uniform layers.',
            'If challenged politely, state full rank, surname, and unit clearly per Law on Internal Affairs Bodies (O‘RQ-407).',
          ],
        },
      ],
    },
  },
  {
    id: 'step-5-case-seminar',
    order: 5,
    title: 'Pair & Group Case Seminar',
    shortTitle: 'Case Seminar',
    subtitle:
      'Non-traditional classroom debates & Bloom’s evaluation tasks',
    bloomLevel: 'Evaluate',
    estimatedMinutes: 20,
    maxXp: 220,
    objectives: [
      'Defend reasoning in English during structured pair and small-group discussions.',
      'Apply higher-order Bloom’s Taxonomy (Analyze, Evaluate) to realistic Academy scenarios.',
      'Compare Uzbekistan police insignia logic with international law enforcement standards.',
    ],
    focusRankIds: ['sergeant', 'lieutenant', 'captain', 'colonel'],
    vocabulary: [
      {
        term: 'Public accountability',
        uzbek: 'Jamoatchilik oldidagi hisobdorlik',
        partOfSpeech: 'noun phrase',
        definition:
          'The duty of law enforcement officers to remain identifiable and answerable to citizens.',
        example:
          'Clear rank insignia and chest badges support public accountability.',
      },
      {
        term: 'Protocol compliance',
        uzbek: 'Tartib-qoidaga rioya qilish',
        partOfSpeech: 'noun phrase',
        definition:
          'Strict adherence to official uniform, salute, and communication standards.',
        example: 'Protocol compliance strengthens institutional respect.',
      },
      {
        term: 'De-escalation',
        uzbek: 'Vaziyatni yumshatish',
        partOfSpeech: 'noun',
        definition:
          'Calm communication techniques used to reduce tension during public disputes.',
        example:
          'Professional appearance and calm English assist tourist de-escalation.',
      },
      {
        term: 'Cross-cultural clarity',
        uzbek: 'Madaniyatlararo aniqlik',
        partOfSpeech: 'noun phrase',
        definition:
          'Explaining local rank titles clearly to international partners without confusion.',
        example:
          'Saying "Major (Senior Officer)" provides cross-cultural clarity.',
      },
    ],
    practiceItems: [
      {
        id: 's5-p1',
        type: 'multiple_choice',
        prompt:
          'Which response best demonstrates Bloom’s "Evaluate" level in a seminar?',
        options: [
          'Listing the 13 ranks from memory.',
          'Justifying with evidence why dual-coded stripes and stars reduce recognition errors in low light.',
          'Translating "Serjant" into English.',
          'Drawing a single star.',
        ],
        correctIndex: 1,
        explanation:
          'Evaluating requires making a reasoned judgment supported by criteria and evidence.',
      },
      {
        id: 's5-p2',
        type: 'multiple_choice',
        prompt:
          'When introducing a Podpolkovnik to an English-speaking diplomat, which title is standard?',
        options: [
          'Under-Colonel',
          'Lieutenant Colonel',
          'Sub-Captain',
          'Junior Major',
        ],
        correctIndex: 1,
        explanation:
          '"Lieutenant Colonel" is the universally recognized English equivalent for Podpolkovnik.',
      },
      {
        id: 's5-p3',
        type: 'sentence_build',
        prompt:
          'Select the strongest academic discussion opener for a small-group debate:',
        options: [
          'From a practical perspective, crimson piping improves visibility against dark-navy cloth.',
          'I think red line is pretty good maybe.',
          'Uniforms are uniform because rules say so.',
          'No comment about piping.',
        ],
        correctIndex: 0,
        explanation:
          'Academic B1/B2-bridging discourse uses signposting ("From a practical perspective") and precise justification.',
      },
    ],
    testQuestions: [
      {
        id: 's5-t1',
        type: 'multiple_choice',
        prompt:
          'In Samarkand, a lost tourist mistakes a Senior Sergeant for a Captain because both have golden insignia. How should a cadet clarify?',
        options: [
          'Explain that transverse bars mark sergeants, whereas longitudinal stripes with stars mark officers.',
          'Tell the tourist ranks do not matter.',
          'Say all golden bars mean Captain.',
          'Ignore the question.',
        ],
        correctIndex: 0,
        explanation:
          'Clear visual explanation of transverse bars vs. longitudinal stripes resolves tourist confusion professionally.',
      },
      {
        id: 's5-t2',
        type: 'multiple_choice',
        prompt:
          'Which communication principle is most vital when an officer wears a uniform at international airports or tourist hubs?',
        options: [
          'Consistent posture, visible identification, and courteous B1 English greetings',
          'Speaking only in abbreviations',
          'Removing the shoulder boards',
          'Avoiding eye contact',
        ],
        correctIndex: 0,
        explanation:
          'Professional bearing plus clear, courteous English creates immediate international credibility.',
      },
    ],
    pairPrompts: [
      {
        id: 's5-pair-1',
        mode: 'Small Group Debate',
        bloomLevel: 'Evaluate',
        title: 'Traditional vs. Tactical Field Uniforms',
        scenario:
          'Divide into two teams of 3 cadets. Team A argues for keeping traditional peaked caps in city patrols; Team B argues for practical tactical caps.',
        guidingQuestions: [
          'Compare public authority vs. physical mobility.',
          'Propose a hybrid compromise policy for Tashkent, Samarkand, and Bukhara tourist zones.',
        ],
        targetVocabulary: [
          'authority',
          'mobility',
          'compromise',
          'tourist zone',
        ],
      },
      {
        id: 's5-pair-2',
        mode: 'Pair Roleplay',
        bloomLevel: 'Create',
        title: 'Tourist Assistance at Registan Square',
        scenario:
          'One cadet plays a confused foreign tourist; the other plays an Academy graduate (Lieutenant) explaining who to contact at the Tourist Police desk.',
        guidingQuestions: [
          'Use at least 3 rank titles and 2 uniform terms naturally.',
          'Maintain polite B1 modals ("Could you...", "Would you mind...").',
        ],
        targetVocabulary: ['Lieutenant', 'peaked cap', 'badge', 'escort'],
      },
    ],
    caseStudy: {
      title: 'Case 05: Designing a New Cadet Orientation Poster',
      context:
        'The Academy English Department asks 1st-year cadets to design a bilingual visual guide for international exchange students visiting Tashkent.',
      dilemma:
        'Exchange students frequently confuse Junior Officer (1 stripe) and Senior Officer (2 stripes) shoulder boards.',
      bloomTasks: [
        {
          level: 'Create',
          question:
            'Design a 3-rule "Quick Visual Key" in English that allows any visitor to decode an Uzbekistan police shoulder board in under 5 seconds.',
          modelKeyPoints: [
            'Rule 1: No vertical stripes + transverse bars = Enlisted / Sergeant Corps.',
            'Rule 2: 1 vertical stripe + 2–4 small stars = Junior Officer (Lt, Sr. Lt, Capt).',
            'Rule 3: 2 vertical stripes + 1–3 medium stars = Senior Officer; Braided gold = General.',
          ],
        },
      ],
    },
  },
  {
    id: 'step-6-mastery-assessment',
    order: 6,
    title: 'Academy Command Assessment',
    shortTitle: 'Mastery Test',
    subtitle:
      'Comprehensive rank synthesis, uniform check, and final certification',
    bloomLevel: 'Create',
    estimatedMinutes: 20,
    maxXp: 270,
    objectives: [
      'Demonstrate 90%+ accuracy across all 13 shoulder boards from Private to Colonel General.',
      'Synthesize rank hierarchy, uniform standards, and B1 academic grammar under timed conditions.',
      'Earn the Topic 1 Academy Mastery Credential stored in local results.',
    ],
    focusRankIds: [
      'private',
      'senior-sergeant',
      'lieutenant',
      'captain',
      'major',
      'colonel',
      'major-general',
      'colonel-general',
    ],
    vocabulary: [
      {
        term: 'Commissioning ceremony',
        uzbek: 'Zobitlik unvonini topshirish marosimi',
        partOfSpeech: 'noun phrase',
        definition:
          'Formal graduation event where cadets receive their first officer shoulder boards.',
        example:
          'Families attend the commissioning ceremony at the Academy parade ground.',
      },
      {
        term: 'Exemplary bearing',
        uzbek: 'Namuna bo‘ladigan qad-qomat va intizom',
        partOfSpeech: 'noun phrase',
        definition:
          'Posture, uniform precision, and respectful conduct expected of every cadet.',
        example: 'Exemplary bearing reflects pride in the uniform.',
      },
    ],
    practiceItems: [
      {
        id: 's6-p1',
        type: 'visual_rank',
        prompt: 'Rapid Identification Check: Which rank is displayed here?',
        rankIdForVisual: 'lieutenant',
        options: ['Major', 'Lieutenant', 'Major General', 'Private'],
        correctIndex: 1,
        explanation:
          '1 longitudinal stripe + 2 small stars = Lieutenant (Leytenant).',
      },
      {
        id: 's6-p2',
        type: 'visual_rank',
        prompt: 'Rapid Identification Check: Identify this rank:',
        rankIdForVisual: 'colonel-general',
        options: [
          'Colonel',
          'Lieutenant General',
          'Colonel General',
          'Captain',
        ],
        correctIndex: 2,
        explanation:
          'Braided gold field + 3 large vertically aligned stars = Colonel General (General-polkovnik).',
      },
    ],
    testQuestions: [
      {
        id: 's6-t1',
        type: 'visual_rank',
        prompt: 'Final Board 01: Identify this rank accurately:',
        rankIdForVisual: 'captain',
        options: ['Senior Lieutenant', 'Captain', 'Major', 'Lieutenant Colonel'],
        correctIndex: 1,
        explanation:
          '1 longitudinal stripe with 4 small stars = Captain (Kapitan).',
      },
      {
        id: 's6-t2',
        type: 'visual_rank',
        prompt: 'Final Board 02: Identify this rank accurately:',
        rankIdForVisual: 'major',
        options: ['Lieutenant', 'Major', 'Major General', 'Senior Sergeant'],
        correctIndex: 1,
        explanation:
          '2 longitudinal stripes with 1 medium star = Major (Mayor).',
      },
      {
        id: 's6-t3',
        type: 'visual_rank',
        prompt: 'Final Board 03: Identify this rank accurately:',
        rankIdForVisual: 'major-general',
        options: ['Colonel', 'Major', 'Major General', 'Captain'],
        correctIndex: 2,
        explanation:
          'Braided gold board with 1 large embroidered star = Major General (General-mayor).',
      },
      {
        id: 's6-t4',
        type: 'multiple_choice',
        prompt:
          'Which sequence correctly orders four ranks from lowest to highest under Law O‘RQ-407?',
        options: [
          'Sergeant → Lieutenant → Captain → Major',
          'Junior Sergeant → Major → Captain → Lieutenant',
          'Private → Lieutenant → Senior Sergeant → Colonel',
          'Captain → Senior Lieutenant → Major → Colonel',
        ],
        correctIndex: 0,
        explanation:
          'Sergeant (NCO) < Lieutenant (1-stripe) < Captain (1-stripe) < Major (2-stripe).',
      },
      {
        id: 's6-t5',
        type: 'multiple_choice',
        prompt:
          'Which statement accurately describes the Ministry sleeve emblem placement?',
        options: [
          '6–8 cm below the upper left shoulder seam on the tunic sleeve',
          'Directly on the right collar lapel',
          'Centered on the peaked cap',
          'Below the tactical belt',
        ],
        correctIndex: 0,
        explanation:
          'Uniform tailoring regulations place the Ministry sleeve chevron 6–8 cm below the left shoulder seam.',
      },
    ],
    pairPrompts: [
      {
        id: 's6-pair-1',
        mode: '30-Second Briefing',
        bloomLevel: 'Create',
        title: 'Capstone Oral Summary',
        scenario:
          'Summarize the entire 13-rank Uzbekistan police hierarchy and 4 uniform standards in 45 seconds of fluent B1 English for your partner.',
        guidingQuestions: [
          'Include all 4 main tiers (Enlisted/Sergeants, Junior Officers, Senior Officers, Generals).',
          'Name at least 3 uniform inspection rules.',
        ],
        targetVocabulary: [
          'tier',
          'epaulet',
          'longitudinal',
          'accountability',
        ],
      },
    ],
    caseStudy: {
      title: 'Capstone Case: Academy Exchange Ambassador',
      context:
        'You are selected to welcome a group of international cadets visiting the Academy of the Ministry of Internal Affairs in Tashkent.',
      dilemma:
        'Prepare an organized spoken briefing covering how rank insignia reflect responsibility and discipline in Uzbekistan.',
      bloomTasks: [
        {
          level: 'Create',
          question:
            'Compose a 4-point briefing outline linking uniform standards, rank progression, and ethical public service.',
          modelKeyPoints: [
            'Welcome & institutional mission of the Academy of the Ministry of Internal Affairs.',
            'Clear breakdown of Enlisted/Sergeants vs. 1-stripe Junior vs. 2-stripe Senior Officers vs. Generals.',
            'Uniform discipline (peaked cap, sleeve chevron, visible chest ID) as a symbol of public trust.',
            'Closing Q&A invitation using polite B1 academic expressions.',
          ],
        },
      ],
    },
  },
];

export const ACADEMIC_SOURCES: AcademicSource[] = [
  {
    id: 'src-1',
    citation:
      'Law of the Republic of Uzbekistan No. O‘RQ-407 "On Internal Affairs Bodies" (Article 29: Special Ranks)',
    publisher:
      'National Database of Legislation of the Republic of Uzbekistan (lex.uz)',
    year: '2016 (amended)',
    category: 'Legislation',
  },
  {
    id: 'src-2',
    citation:
      'Presidential Resolution PQ-3413 "On Measures to Fundamentally Improve Work with Personnel and Organization of Service of Internal Affairs Bodies"',
    publisher: 'President of the Republic of Uzbekistan (lex.uz)',
    year: '2017',
    category: 'Legislation',
  },
  {
    id: 'src-3',
    citation:
      'Presidential Decree PF-5602 "On Approval of Samples of the Flag and Emblem of the Ministry of Internal Affairs of the Republic of Uzbekistan"',
    publisher: 'President of the Republic of Uzbekistan (lex.uz)',
    year: '2018',
    category: 'Legislation',
  },
  {
    id: 'src-4',
    citation:
      'Common European Framework of Reference for Languages (CEFR): Companion Volume — B1 Descriptors for Spoken Interaction & Mediation',
    publisher: 'Council of Europe Publishing, Strasbourg',
    year: '2020',
    category: 'Methodology',
  },
  {
    id: 'src-5',
    citation:
      'Anderson, L. W., & Krathwohl, D. R. — A Taxonomy for Learning, Teaching, and Assessing: A Revision of Bloom’s Taxonomy',
    publisher: 'Longman / Pearson Academic',
    year: '2001',
    category: 'Methodology',
  },
  {
    id: 'src-6',
    citation:
      'Boyle, C., & Chersan, I. — English for Law Enforcement (Student’s Book & Teacher’s Methodology)',
    publisher: 'Macmillan Education',
    year: '2009',
    category: 'Terminology',
  },
];
