import { MojoResponse, OracleCard } from '../types';

export interface ExcuseScenario {
  id: string;
  category: string;
  label: string;
  excuseText: string;
  iconName: string;
  sampleResponse: MojoResponse;
}

export const EXCUSE_SCENARIOS: ExcuseScenario[] = [
  {
    id: 'no-time',
    category: 'Time & Energy',
    label: 'I don\'t have enough time today',
    excuseText: 'I just don\'t have enough hours in the day. Between work, chores, and exhaustion, I\'ll do it when my schedule clears up.',
    iconName: 'Clock',
    sampleResponse: {
      id: 'preset-no-time',
      originalExcuse: 'I just don\'t have enough hours in the day. Between work, chores, and exhaustion, I\'ll do it when my schedule clears up.',
      tone: 'drill-sergeant',
      wittyComeback: 'Your schedule won\'t magically clear up; life doesn\'t hand out 4-hour gift vouchers. You don\'t lack time—you lack 15 minutes of undivided defiance against distraction.',
      realityCheck: 'You spent 47 minutes scrolling short-form videos today analyzing other people\'s lives while claiming your own goals couldn\'t afford 10 minutes.',
      shayari: {
        urduHindi: 'वक्त की शाखों पे फल सब्र का ही पकता है,\nजो बहाने ढूंढे वो बस रंज में ही थकता है।\nउठ के चल दो कदम कि मंजिल पुकारती है,\nवक्त किसी के वास्ते कब भला ठहरता है!',
        transliteration: 'Waqt ki shaakhon pe phal sabr ka hi pakta hai,\nJo bahaane dhoondhe wo bas ranj mein hi thakta hai.\nUth ke chal do qadam ki manzil pukaarti hai,\nWaqt kisi ke waaste kab bhala theharta hai!',
        englishTranslation: 'On the branches of time, only patience bears sweet fruit;\nHe who seeks excuses only exhausts himself in regret.\nRise and take just two steps—your destiny is calling,\nFor when has time ever stopped to wait for anyone?',
        deepMeaning: 'Time is an unyielding river. You do not find time; you claim it with courage.',
        poetStyle: 'Soulful Urdu Rubaiyat'
      },
      speech: {
        headline: 'The Myth of the Open Afternoon',
        monologue: 'Listen to me. The ancient redwoods did not wait for an uninterrupted sunny century to grow; they dug their roots into raw rocky earth through storms and frost. If you wait for the "ideal open afternoon," you will be waiting in the departure lounge of your life forever. Give me 10 minutes of ruthless, messy execution right now. Not tomorrow. Now.',
        punchline: 'Momentum is built in 10-minute guerrilla strikes, not in fantasy holidays.'
      },
      joke: 'You have the exact same 24 hours in a day as Beyonce, Leonardo da Vinci, and the person who decided to put a pineapple on pizza. At least one of them took a massive risk today!',
      lifeLesson: {
        quote: 'You could be good today, but instead you choose tomorrow.',
        author: 'Marcus Aurelius',
        sourceOrTradition: 'Meditations (Stoic Philosophy)',
        actionableInsight: 'Treat your schedule not as a container you fill, but as a territory you defend.'
      },
      actionPlan: {
        microWinTitle: 'The 10-Minute Friction Breaker',
        totalTimeMinutes: 10,
        steps: [
          {
            stepNumber: 1,
            action: 'Set a non-negotiable phone timer for exactly 7 minutes.',
            estimatedMinutes: 1,
            whyItWorks: 'A tiny time constraint disarms your brain\'s panic response.'
          },
          {
            stepNumber: 2,
            action: 'Open only the single document/tool you need, closing all other 12 tabs.',
            estimatedMinutes: 2,
            whyItWorks: 'Eliminates cognitive split and visual clutter.'
          },
          {
            stepNumber: 3,
            action: 'Do the ugliest, roughest first draft of one single sentence or task item.',
            estimatedMinutes: 7,
            whyItWorks: 'Action cures fear and activates dopamine forward-momentum.'
          }
        ]
      },
      powerMantra: 'I do not wait for time. I forge it from the fire of my focus.',
      moodShiftScore: 94,
      natureMetaphor: 'Like a mountain spring carving through granite stone, persistent droplets conquer immovable rock.',
      timestamp: Date.now()
    }
  },
  {
    id: 'perfectionism',
    category: 'Fear & Doubt',
    label: 'I need to research more before starting',
    excuseText: 'I\'m not ready yet. I need to read three more books, watch four tutorials, and get the perfect setup before I can launch.',
    iconName: 'Search',
    sampleResponse: {
      id: 'preset-perfectionism',
      originalExcuse: 'I\'m not ready yet. I need to read three more books, watch four tutorials, and get the perfect setup before I can launch.',
      tone: 'witty-best-friend',
      wittyComeback: 'You aren\'t "researching," my friend—you\'re procrastinating in a fancy tuxedo. Reading about swimming will never teach you what the cold water feels like.',
      realityCheck: 'Preparation without execution is just intellectual entertainment disguised as productivity.',
      shayari: {
        urduHindi: 'किनारे पर बैठकर समंदर का अंदाज़ा नहीं होता,\nबिना डूबे कभी मोती का दरवाज़ा नहीं होता।\nकिताबों से सँवरती है सिर्फ सोच इंसान की,\nअमल के बिन कोई इतिहास ताज़ा नहीं होता!',
        transliteration: 'Kinaare par baithkar samandar ka andaaza nahi hota,\nBina doobe kabhi moti ka darwaaza nahi hota.\nKitaabon se sanwarti hai sirf soch insaan ki,\nAmal ke bin koi itihaas taaza nahi hota!',
        englishTranslation: 'Sitting on the shore gives no measure of the boundless ocean;\nWithout diving, the doorway to the pearl is never unlocked.\nBooks may refine the mind of man,\nYet without raw action, no legend is ever written anew!',
        deepMeaning: 'True wisdom is forged in the furnace of real practice, never in spectatorship.',
        poetStyle: 'Mirza Ghalib Inspired Wisdom'
      },
      speech: {
        headline: 'Ship the Messy Masterpiece',
        monologue: 'The canvas does not require perfection; it requires pigment. The greatest oak tree was once just a little acorn that held its ground. Your obsession with being flawless on day one is your ego protecting itself from judgment. Disappoint your ego. Delight your future self. Throw the paint at the wall.',
        punchline: 'Done with courage is infinitely superior to perfect in silence.'
      },
      joke: 'If Steve Jobs waited until technology was completely flawless before launching the iPhone, you would still be sending your boss carrier pigeons with delivery receipts.',
      lifeLesson: {
        quote: 'Do not wait; the time will never be "just right." Start where you stand, and work with whatever tools you may have at your command.',
        author: 'George Herbert & Napoleon Hill',
        sourceOrTradition: 'Practical Stoicism',
        actionableInsight: 'Clarity does not precede action; clarity is the byproduct of action.'
      },
      actionPlan: {
        microWinTitle: 'The "V1 Garbage Draft" Protocol',
        totalTimeMinutes: 8,
        steps: [
          {
            stepNumber: 1,
            action: 'Write down the single most important hypothesis or task in 1 sentence.',
            estimatedMinutes: 2,
            whyItWorks: 'Forces conceptual crystallisation.'
          },
          {
            stepNumber: 2,
            action: 'Execute a rough prototype without correcting formatting or spelling.',
            estimatedMinutes: 5,
            whyItWorks: 'Bypasses the critical inner editor filter.'
          },
          {
            stepNumber: 3,
            action: 'Save or send it to one trusted peer for raw initial feedback.',
            estimatedMinutes: 1,
            whyItWorks: 'Transforms private anxiety into social commitment.'
          }
        ]
      },
      powerMantra: 'Action over analysis. Momentum over perfection.',
      moodShiftScore: 92,
      natureMetaphor: 'The wild seed doesn\'t calculate wind speed before bursting through soil—it simply rises.',
      timestamp: Date.now()
    }
  },
  {
    id: 'overwhelmed',
    category: 'Mindset',
    label: 'I feel completely overwhelmed and stuck',
    excuseText: 'There is so much to do, my mind is spinning, and I don\'t even know which thread to pull first. I just want to lie down.',
    iconName: 'Flame',
    sampleResponse: {
      id: 'preset-overwhelmed',
      originalExcuse: 'There is so much to do, my mind is spinning, and I don\'t even know which thread to pull first. I just want to lie down.',
      tone: 'zen-sage',
      wittyComeback: 'When a mountain stands before you, you don\'t swallow the mountain in one bite; you step on one pebble. Breathe. The chaos is in your mind, not in the next 60 seconds.',
      realityCheck: 'You are trying to solve tomorrow\'s problems, next week\'s anxiety, and today\'s tasks in the single span of this breath. No wonder you feel crushed.',
      shayari: {
        urduHindi: 'धुंध जितनी भी हो राह में, एक चराग काफी है,\nहौसलों के सफर में बस तेरा दाग काफी है।\nमत सोच कि कैसे कटेगा ये पूरा रेगिस्तान,\nकदमों के नीचे जो है, वही सुराग काफी है!',
        transliteration: 'Dhundh jitni bhi ho raah mein, ek charaagh kaafi hai,\nHauslon ke safar mein bas tera daagh kaafi hai.\nMat soch ki kaise katega ye poora registan,\nQadmon ke neeche jo hai, wahi suraagh kaafi hai!',
        englishTranslation: 'No matter how dense the mist on the trail, a single lantern is enough;\nIn the journey of pure courage, your scars are honor enough.\nDo not fret over how you will cross this vast desert,\nThe single patch of earth beneath your feet is guide enough!',
        deepMeaning: 'You only ever have to navigate the next three feet in front of you.',
        poetStyle: 'Sufi Transcendental Verse'
      },
      speech: {
        headline: 'Drop the Pack, Take One Breath',
        monologue: 'Look at the ancient forest after a torrential thunder storm. The trees do not panic about the million raindrops soaking their bark. They simply ground their roots deeper into the rich, damp earth. The overwhelm you feel is a sign that your ambition is vast, but your scope must become razor-narrow. Pick the single smallest pebble. Move it. That is your whole universe right now.',
        punchline: 'You don\'t need a master plan to take the next honest breath.'
      },
      joke: 'How do you eat an entire giant elephant? One bite at a time. (Though if you\'re vegetarian, substitute a giant roasted sweet potato—the physics remains identical!)',
      lifeLesson: {
        quote: 'A journey of a thousand miles begins with a single step.',
        author: 'Lao Tzu',
        sourceOrTradition: 'Tao Te Ching (Taoist Philosophy)',
        actionableInsight: 'Collapse your temporal horizon from 3 months down to the next 3 minutes.'
      },
      actionPlan: {
        microWinTitle: 'The 3-Minute Cognitive Decompression',
        totalTimeMinutes: 3,
        steps: [
          {
            stepNumber: 1,
            action: 'Inhale for 4 seconds, hold 4 seconds, exhale for 6 seconds (x3 cycles).',
            estimatedMinutes: 1,
            whyItWorks: 'Activates parasympathetic nervous system and lowers cortisol.'
          },
          {
            stepNumber: 2,
            action: 'Jot down top 3 stressors on a scrap paper, circle only #1.',
            estimatedMinutes: 1,
            whyItWorks: 'Transfers cognitive load from working memory to visual paper.'
          },
          {
            stepNumber: 3,
            action: 'Execute just the first 120 seconds of task #1.',
            estimatedMinutes: 1,
            whyItWorks: 'Converts analysis paralysis into instant somatic flow.'
          }
        ]
      },
      powerMantra: 'Quiet the storm. One breath, one step, one pebble at a time.',
      moodShiftScore: 96,
      natureMetaphor: 'The deep pine bends under heavy snow, shedding flakes one by one until the sun returns.',
      timestamp: Date.now()
    }
  },
  {
    id: 'monday-excuse',
    category: 'Procrastination',
    label: 'I\'ll start fresh next Monday',
    excuseText: 'It\'s already Thursday afternoon, the week is basically ruined anyway. I\'ll get fully organized and hit the ground running Monday.',
    iconName: 'Calendar',
    sampleResponse: {
      id: 'preset-monday-excuse',
      originalExcuse: 'It\'s already Thursday afternoon, the week is basically ruined anyway. I\'ll get fully organized and hit the ground running Monday.',
      tone: 'drill-sergeant',
      wittyComeback: 'Next Monday is the graveyard where 99% of human potential goes to decompose. The calendar doesn\'t care about your fresh start—gravity works today.',
      realityCheck: 'If you won\'t spend 5 minutes on your dream on a random Thursday, Monday will arrive with the exact same tired brain and a brand new excuse.',
      shayari: {
        urduHindi: 'कल करे सो आज कर, आज करे सो अब,\nपल में परलय होएगी, बहुरि करेगा कब?\nसोमवार के वादे तो बस ख्वाब के हैं धोखे,\nआज की चिंगारी से ही जलता है गज़ब!',
        transliteration: 'Kal kare so aaj kar, aaj kare so ab,\nPal mein parlay hoyegi, bahuri karega kab?\nSomvaar ke waade to bas khwaab ke hain dhokhe,\nAaj ki chingaari se hi jalta hai gazab!',
        englishTranslation: 'What you would do tomorrow, do today; what you would do today, do now!\nIn a fleeting moment life shifts—when will you ever rise?\nPromises of "next Monday" are illusions of a sleeping mind,\nOnly today\'s burning ember ignites true greatness!',
        deepMeaning: 'The present moment is the only currency accepted in the realm of achievement.',
        poetStyle: 'Sant Kabir Classic Folk Wisdom'
      },
      speech: {
        headline: 'Thursday is the Champion\'s Day',
        monologue: 'Amateurs wait for clean slates, sunny mornings, and the first of the month. Professionals hunt for victories in the messy, unglamorous Thursday twilight. When you conquer a day that nobody expects anything from, you build the kind of bulletproof self-trust that no Monday morning can ever buy.',
        punchline: 'Your future doesn\'t start on a calendar grid; it starts in this exact second.'
      },
      joke: 'Waiting for Monday to start working on yourself is like waiting for your car to hit an even 50,000 miles before deciding to put oil in the engine.',
      lifeLesson: {
        quote: 'Never leave that till tomorrow which you can do today.',
        author: 'Benjamin Franklin & Epictetus',
        sourceOrTradition: 'Stoic Work Ethic',
        actionableInsight: 'Break the psychological barrier of arbitrary start dates.'
      },
      actionPlan: {
        microWinTitle: 'The Thursday Guerrilla Strike',
        totalTimeMinutes: 5,
        steps: [
          {
            stepNumber: 1,
            action: 'Identify the 1 tiny task that would make today a quiet victory.',
            estimatedMinutes: 1,
            whyItWorks: 'Redefines the narrative from "wasted day" to "strategic win."'
          },
          {
            stepNumber: 2,
            action: 'Complete it immediately without checking your email or notifications.',
            estimatedMinutes: 3,
            whyItWorks: 'Builds compound pride before the sun sets.'
          },
          {
            stepNumber: 3,
            action: 'Write tomorrow morning\'s #1 objective on an index card before leaving your desk.',
            estimatedMinutes: 1,
            whyItWorks: 'Seeds unconscious overnight preparedness.'
          }
        ]
      },
      powerMantra: 'Today is my Monday. This moment is my clean slate.',
      moodShiftScore: 95,
      natureMetaphor: 'Sunlight breaks through storm clouds without waiting for the weekend.',
      timestamp: Date.now()
    }
  },
  {
    id: 'imposter-syndrome',
    category: 'Fear & Doubt',
    label: 'Others are way ahead, what if I fail?',
    excuseText: 'Everyone else in this space is so talented and experienced. I feel like a total fraud, so why even try?',
    iconName: 'ShieldAlert',
    sampleResponse: {
      id: 'preset-imposter',
      originalExcuse: 'Everyone else in this space is so talented and experienced. I feel like a total fraud, so why even try?',
      tone: 'empathetic-coach',
      wittyComeback: 'They aren\'t ahead of you because of genius; they are ahead because they started while they were still shaking. Comparison is the thief of joy and the architect of regret.',
      realityCheck: 'You are comparing your unedited behind-the-scenes rehearsal with everyone else\'s polished highlight reel.',
      shayari: {
        urduHindi: 'तू खुद की खोज में निकल, तू किसलिए हताश है,\nतू चल तेरे वजूद की समय को भी तलाश है!\nजो तुझसे लिपटी बेड़ियाँ, समझ न इनको वस्त्र तू,\nये बेड़ियाँ पिघाल के बना ले इनको शस्त्र तू!',
        transliteration: 'Tu khud ki khoj mein nikal, tu kisliye hataash hai,\nTu chal tere wujood ki samay ko bhi talaash hai!\nJo tujhse lipti bediyaan, samajh na inko vastra tu,\nYe bediyaan pighaal ke bana le inko shastra tu!',
        englishTranslation: 'Set forth in quest of your own truth; why remain despondent?\nMarch forward, for Time itself searches for your unique spirit!\nThe chains that cling to your soul—do not mistake them for garments;\nMelt down these very chains and forge them into weapons of destiny!',
        deepMeaning: 'Your perceived flaws and insecurities are raw iron waiting to be forged.',
        poetStyle: 'Inspirational Urdu Epics'
      },
      speech: {
        headline: 'No Two Trees Share the Same Sunbeam',
        monologue: 'Look around this ancient green canopy. The cedar does not apologize for not being a birch; the moss does not despair that it cannot tower like a sequoia. Every element has its sacred frequency. The world does not need another duplicate of someone else; it is starving for your authentic, unvarnished voice. Step into the arena.',
        punchline: 'Failure is not the opposite of success; it is the soil from which success blooms.'
      },
      joke: 'Even the most seasoned CEOs spend at least 15 minutes a day secretly wondering if someone is going to figure out they are just three children in a trench coat pretending to manage spreadsheets.',
      lifeLesson: {
        quote: 'You have a right to your labors, but never to the fruits of labor. Act for the sake of the work, without attachment.',
        author: 'Bhagavad Gita (Chapter 2, Verse 47)',
        sourceOrTradition: 'Vedic Philosophy (Karma Yoga)',
        actionableInsight: 'Detach from social validation; find sacred dignity in pure honest craftsmanship.'
      },
      actionPlan: {
        microWinTitle: 'The Courage Anchor Exercise',
        totalTimeMinutes: 6,
        steps: [
          {
            stepNumber: 1,
            action: 'Write down 3 specific hard challenges you conquered in your past.',
            estimatedMinutes: 2,
            whyItWorks: 'Provides indisputable biographical evidence of your resilience.'
          },
          {
            stepNumber: 2,
            action: 'Mute or unfollow 2 social media accounts triggering toxic comparison.',
            estimatedMinutes: 1,
            whyItWorks: 'Plugs emotional energy leaks instantly.'
          },
          {
            stepNumber: 3,
            action: 'Create one small piece of work solely for your own joy today.',
            estimatedMinutes: 3,
            whyItWorks: 'Reconnects you to intrinsic craftsmanship.'
          }
        ]
      },
      powerMantra: 'I am not here to compete; I am here to create my own irreplaceable path.',
      moodShiftScore: 97,
      natureMetaphor: 'The wild river carves its own unique canyon, indifferent to the mountain ridges beside it.',
      timestamp: Date.now()
    }
  }
];

export const ORACLE_CARDS: OracleCard[] = [
  {
    id: 'oak-strength',
    title: 'The Ancient Oak',
    natureElement: 'Earth & Deep Roots',
    elementIcon: 'Trees',
    mantra: 'Roots deep in stillness, branches bold in storm.',
    insight: 'True power does not shout. It anchors itself deep below the surface of fleeting chaos.',
    microQuest: 'Stand tall for 60 seconds with shoulders back, breathing deeply from your belly.',
    stoicQuote: 'The soul becomes dyed with the color of its thoughts.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-emerald-950/80 to-[#1b3d2b]'
  },
  {
    id: 'amber-flame',
    title: 'The Hearth Fire',
    natureElement: 'Fire & Pure Momentum',
    elementIcon: 'Flame',
    mantra: 'One spark is all the darkness fears.',
    insight: 'You don\'t need a bonfire of motivation to begin; you only need a single glowing ember of curiosity.',
    microQuest: 'Take one 120-second action on your hardest task before drinking your next sip of water.',
    stoicQuote: 'First say to yourself what you would be; and then do what you have to do.',
    author: 'Epictetus',
    colorScheme: 'from-amber-950/80 to-[#3b2314]'
  },
  {
    id: 'mountain-creek',
    title: 'The Glacial Creek',
    natureElement: 'Water & Relentless Flow',
    elementIcon: 'Waves',
    mantra: 'Water shapes stone not by force, but by persistence.',
    insight: 'Do not fight the obstacle directly. Flow smoothly around it with light, consistent action.',
    microQuest: 'Write down the easiest micro-step you can finish in under 180 seconds.',
    stoicQuote: 'The impediment to action advances action. What stands in the way becomes the way.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-teal-950/80 to-[#143236]'
  },
  {
    id: 'cedar-wind',
    title: 'The Mountain Breeze',
    natureElement: 'Air & Mental Clarity',
    elementIcon: 'Wind',
    mantra: 'Let the heavy fog dissolve; hold only what is true.',
    insight: 'Most of your exhaustion is mental friction from overthinking, not physical fatigue.',
    microQuest: 'Close your eyes, exhale slowly for 8 counts, and release the need to know the entire future.',
    stoicQuote: 'He who fears death will never do anything worthy of a man who is alive.',
    author: 'Seneca',
    colorScheme: 'from-stone-900/80 to-[#222b24]'
  },
  {
    id: 'golden-dawn',
    title: 'The Canopy Sunrise',
    natureElement: 'Light & Fresh Renewal',
    elementIcon: 'Sun',
    mantra: 'Every morning, the entire universe starts afresh.',
    insight: 'Yesterday has zero power over this exact breath. Your past mistakes are compost for your next bloom.',
    microQuest: 'Forgive yourself for past procrastination and commit to one honest effort right now.',
    stoicQuote: 'When you arise in the morning think of what a privilege it is to be alive, to think, to enjoy, to love.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-amber-900/80 to-[#2e2617]'
  },
  {
    id: 'obsidian-monolith',
    title: 'The Obsidian Monolith',
    natureElement: 'Earth & Unyielding Resolve',
    elementIcon: 'Trees',
    mantra: 'I am the mountain; the storms pass over me.',
    insight: 'Opinion and external turbulence cannot chip away at your center unless you surrender your peace.',
    microQuest: 'Write down one criticism that bothered you, then crumple and shred it.',
    stoicQuote: 'He who has a why to live can bear almost any how.',
    author: 'Friedrich Nietzsche',
    colorScheme: 'from-zinc-950/90 to-[#1e2420]'
  },
  {
    id: 'bamboo-flex',
    title: 'The Hollow Bamboo',
    natureElement: 'Wood & Adaptability',
    elementIcon: 'Trees',
    mantra: 'Bend with the fierce gale; never break.',
    insight: 'Rigid branches snap under snow; the flexible bamboo yields, sheds the weight, and springs upright.',
    microQuest: 'Pivot your plan on a stuck task: find an alternative simpler route instead of forcing it.',
    stoicQuote: 'Yield and overcome; bend and be straight.',
    author: 'Lao Tzu',
    colorScheme: 'from-emerald-900/80 to-[#12281b]'
  },
  {
    id: 'polar-star',
    title: 'The North Star',
    natureElement: 'Cosmos & Internal Compass',
    elementIcon: 'Sun',
    mantra: 'Follow your beacon, ignore the wandering shadows.',
    insight: 'When you know your core principle, 10,000 trivial distractions lose their gravitational pull.',
    microQuest: 'Name your single most important project for this month in exactly 5 words.',
    stoicQuote: 'Do not go where the path may lead, go instead where there is no path and leave a trail.',
    author: 'Ralph Waldo Emerson',
    colorScheme: 'from-indigo-950/80 to-[#1a2530]'
  },
  {
    id: 'phoenix-ember',
    title: 'The Phoenix Ember',
    natureElement: 'Fire & Metamorphosis',
    elementIcon: 'Flame',
    mantra: 'From the ashes of stagnation, I rise anew.',
    insight: 'Your past slumps and low points are not verdicts; they are the fuel for your transformation.',
    microQuest: 'Take one bold action on a goal you had previously abandoned.',
    stoicQuote: 'The wound is the place where the Light enters you.',
    author: 'Rumi',
    colorScheme: 'from-orange-950/80 to-[#381a10]'
  },
  {
    id: 'river-torrent',
    title: 'The River Torrent',
    natureElement: 'Water & Fluid Mastery',
    elementIcon: 'Waves',
    mantra: 'Be shapeless, formless, like water.',
    insight: 'Put water into a cup, it becomes the cup. Adapt instantly to the terrain before you.',
    microQuest: 'Eliminate one unnecessary step from your workflow today.',
    stoicQuote: 'Empty your mind, be formless, shapeless, like water.',
    author: 'Bruce Lee',
    colorScheme: 'from-cyan-950/80 to-[#132c38]'
  },
  {
    id: 'iron-anvil',
    title: 'The Iron Anvil',
    natureElement: 'Metal & Tempered Character',
    elementIcon: 'Trees',
    mantra: 'Hammered by adversity, forged into steel.',
    insight: 'Difficulty is not a signal to quit; it is the craftsman shaping your inner resilience.',
    microQuest: 'Do 15 pushups or a 60-second wall-sit to reinforce mental endurance right now.',
    stoicQuote: 'What is to give light must endure burning.',
    author: 'Viktor Frankl',
    colorScheme: 'from-slate-900/90 to-[#222b27]'
  },
  {
    id: 'desert-blossom',
    title: 'The Desert Bloom',
    natureElement: 'Earth & Patient Emergence',
    elementIcon: 'Sun',
    mantra: 'Even in arid silence, life finds a way.',
    insight: 'Do not measure progress only by visible leaves; roots grow silently in the darkest soil.',
    microQuest: 'Acknowledge one invisible habit you are building that will pay off months from now.',
    stoicQuote: 'Out of suffering have emerged the strongest souls; the massive characters are seared with scars.',
    author: 'Khalil Gibran',
    colorScheme: 'from-amber-950/70 to-[#302115]'
  },
  {
    id: 'midnight-tide',
    title: 'The Midnight Tide',
    natureElement: 'Water & Rhythmic Cycles',
    elementIcon: 'Waves',
    mantra: 'Honor the ebb and trust the incoming surge.',
    insight: 'Low-energy moments are natural recedings of the tide. Rest deliberately, then surge forward.',
    microQuest: 'Give yourself 5 minutes of total stillness with zero screens to reset your nervous system.',
    stoicQuote: 'Muddy water is best cleared by leaving it alone.',
    author: 'Alan Watts',
    colorScheme: 'from-blue-950/80 to-[#101b2b]'
  },
  {
    id: 'silent-canyon',
    title: 'The Silent Canyon',
    natureElement: 'Air & Spatial Perspective',
    elementIcon: 'Wind',
    mantra: 'In boundless space, petty anxieties fade.',
    insight: 'Zoom out to geological time: in 100 years, your current hesitation will be nothing. Act freely.',
    microQuest: 'Look up at the sky or out the window for 30 seconds and zoom out your perspective.',
    stoicQuote: 'To a mind that is still, the whole universe surrenders.',
    author: 'Zhuangzi',
    colorScheme: 'from-stone-900/80 to-[#202722]'
  },
  {
    id: 'lightning-spark',
    title: 'The Lightning Spark',
    natureElement: 'Storm & Immediate Electric Action',
    elementIcon: 'Flame',
    mantra: 'Decide in an instant; execute without second-guessing.',
    insight: 'Hesitation is the friction where doubts breed. Strike with swift, clear decisiveness.',
    microQuest: 'Send that email or make that decision you have been deliberating for over 2 days.',
    stoicQuote: 'The present is theirs; the future, for which I really worked, is mine.',
    author: 'Nikola Tesla',
    colorScheme: 'from-yellow-950/80 to-[#382d10]'
  },
  {
    id: 'mountain-summit',
    title: 'The Mountain Summit',
    natureElement: 'Earth & Elevated Vision',
    elementIcon: 'Trees',
    mantra: 'Climb through the clouds to witness the sunrise.',
    insight: 'You cannot see the panoramic valley until you endure the steep incline.',
    microQuest: 'Break down your steep milestone into 3 digestible base camps.',
    stoicQuote: 'It is not the mountain we conquer, but ourselves.',
    author: 'Sir Edmund Hillary',
    colorScheme: 'from-emerald-950/80 to-[#152e22]'
  },
  {
    id: 'golden-kintsugi',
    title: 'The Golden Seam',
    natureElement: 'Alchemy & Honored Fractures',
    elementIcon: 'Sun',
    mantra: 'My scars are gilded with newfound wisdom.',
    insight: 'Do not hide past failures. They are the golden seams that make your story invaluable.',
    microQuest: 'Share one lesson learned from a past mistake with a peer or write it in your journal.',
    stoicQuote: 'Better a diamond with a flaw than a pebble without.',
    author: 'Confucius',
    colorScheme: 'from-amber-900/80 to-[#332512]'
  },
  {
    id: 'wild-falcon',
    title: 'The Soaring Falcon',
    natureElement: 'Air & Fearless Focus',
    elementIcon: 'Wind',
    mantra: 'Keep your eyes fixed solely on the prize.',
    insight: 'The falcon does not look sideways at other birds; it locks onto its objective with absolute precision.',
    microQuest: 'Turn off notifications for the next 45 minutes of deep focus work.',
    stoicQuote: 'Your wings already exist, all you have to do is fly.',
    author: 'Rumi',
    colorScheme: 'from-slate-900/80 to-[#18231d]'
  },
  {
    id: 'lighthouse-beacon',
    title: 'The Granite Beacon',
    natureElement: 'Light & Unshakable Duty',
    elementIcon: 'Sun',
    mantra: 'Shine without condition across the stormy sea.',
    insight: 'A lighthouse does not run all over an island looking for boats to save; it just stands there shining.',
    microQuest: 'Deliver one piece of exceptional work today without expecting applause.',
    stoicQuote: 'If a man knows not to which port he sails, no wind is favorable.',
    author: 'Seneca',
    colorScheme: 'from-amber-950/80 to-[#2c2214]'
  },
  {
    id: 'unbroken-blade',
    title: 'The Master Blade',
    natureElement: 'Metal & Disciplined Clarity',
    elementIcon: 'Trees',
    mantra: 'One strike with full presence is worth a thousand rushed cuts.',
    insight: 'Cut away every superfluous thought. Do what must be done with undivided devotion.',
    microQuest: 'Pick the single most impactful task on your list and work only on it for 25 minutes.',
    stoicQuote: 'Do nothing that is of no use.',
    author: 'Miyamoto Musashi',
    colorScheme: 'from-zinc-900/90 to-[#1f2823]'
  },
  {
    id: 'deep-mycelium',
    title: 'The Forest Network',
    natureElement: 'Earth & Synergistic Flow',
    elementIcon: 'Trees',
    mantra: 'Everything is connected in the quiet deep.',
    insight: 'Your small habit today feeds the greater forest of your future life in unseen ways.',
    microQuest: 'Help or encourage someone else today with a quick message of gratitude.',
    stoicQuote: 'We are made for cooperation, like feet, like hands, like the rows of the upper and lower teeth.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-emerald-950/90 to-[#102419]'
  },
  {
    id: 'winter-solstice',
    title: 'The Winter Frost',
    natureElement: 'Ice & Inner Fire',
    elementIcon: 'Waves',
    mantra: 'In the depth of winter, I found an invincible summer.',
    insight: 'External cold cannot freeze the warm combustion of purpose burning in your chest.',
    microQuest: 'Wash your face with cold water and step back to your workstation energized.',
    stoicQuote: 'In the midst of winter, I found there was, within me, an invincible summer.',
    author: 'Albert Camus',
    colorScheme: 'from-cyan-950/80 to-[#142630]'
  },
  {
    id: 'sunlit-clearing',
    title: 'The Sunlit Glade',
    natureElement: 'Light & Open Abundance',
    elementIcon: 'Sun',
    mantra: 'Step out of the dense thicket into the open sun.',
    insight: 'You have spent too long hidden in self-doubt. Step forward and claim your rightful ground.',
    microQuest: 'Publish, post, or share your progress publicly without apologizing for it.',
    stoicQuote: 'All know that the drop merges into the ocean, but few know that the ocean merges into the drop.',
    author: 'Kabir',
    colorScheme: 'from-amber-900/70 to-[#292215]'
  },
  {
    id: 'sovereign-will',
    title: 'The Sovereign Archer',
    natureElement: 'Air & Pure Intention',
    elementIcon: 'Wind',
    mantra: 'Draw the bow with calm; release with certainty.',
    insight: 'You control the drawing of the string; once released, the arrow is in the hands of the wind.',
    microQuest: 'Focus 100% on your preparation and let go of anxiety over the final outcome.',
    stoicQuote: 'Opportunities multiply as they are seized.',
    author: 'Sun Tzu',
    colorScheme: 'from-stone-900/80 to-[#222923]'
  },
  {
    id: 'sacred-forge',
    title: 'The Master Forge',
    natureElement: 'Fire & Transmutation',
    elementIcon: 'Flame',
    mantra: 'Feed the flames with whatever is thrown into them.',
    insight: 'A blazing fire consumes obstacles and turns them into brilliant heat and luminosity.',
    microQuest: 'Transform your current irritation into fuel for a vigorous burst of output.',
    stoicQuote: 'A blazing fire makes flame and brightness out of everything that is thrown into it.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-orange-950/80 to-[#3a1c0d]'
  },
  {
    id: 'tranquil-spring',
    title: 'The Lotus Spring',
    natureElement: 'Water & Quiet Presence',
    elementIcon: 'Waves',
    mantra: 'No mud, no lotus.',
    insight: 'The pure blossom requires the nutrient-rich mud below. Embrace the gritty work.',
    microQuest: 'Find beauty and joy in the messy, unglamorous part of your craft today.',
    stoicQuote: 'Smile, breathe and go slowly.',
    author: 'Thich Nhat Hanh',
    colorScheme: 'from-teal-950/80 to-[#122e2a]'
  },
  {
    id: 'uncarved-wood',
    title: 'The Uncarved Block',
    natureElement: 'Wood & Primal Simplicity',
    elementIcon: 'Trees',
    mantra: 'Strip away the complex; return to the essential.',
    insight: 'Mastery is not about adding more; it is about subtracting everything non-essential.',
    microQuest: 'Remove 2 non-critical items from your to-do list forever.',
    stoicQuote: 'Simplicity, patience, compassion. These three are your greatest treasures.',
    author: 'Lao Tzu',
    colorScheme: 'from-emerald-950/80 to-[#192b1f]'
  },
  {
    id: 'cosmic-loom',
    title: 'The Weaver of Fate',
    natureElement: 'Cosmos & Master Destiny',
    elementIcon: 'Sun',
    mantra: 'Every thread has its place in the grand tapestry.',
    insight: 'You cannot see the whole design while weaving the underside. Keep tying the knots with pride.',
    microQuest: 'Trust your trajectory: log 1 small victory in your notes to mark today\'s thread.',
    stoicQuote: 'Life is a journey from myself to Myself.',
    author: 'Mirza Ghalib',
    colorScheme: 'from-indigo-950/80 to-[#1e1b2e]'
  },
  {
    id: 'solitary-pine',
    title: 'The Clifftop Pine',
    natureElement: 'Wood & Defiant Endurance',
    elementIcon: 'Trees',
    mantra: 'Thrive where ordinary trees fear to grow.',
    insight: 'Your unusual constraints are forcing you to develop unmatched strength and character.',
    microQuest: 'Identify one limitation you have and reframe it as your unique competitive edge.',
    stoicQuote: 'Do not seek to follow in the footsteps of the wise; seek what they sought.',
    author: 'Matsuo Basho',
    colorScheme: 'from-emerald-950/90 to-[#172e21]'
  },
  {
    id: 'molten-magma',
    title: 'The Earth Core',
    natureElement: 'Fire & Constant Evolution',
    elementIcon: 'Flame',
    mantra: 'Nothing is permanent except continuous change.',
    insight: 'Do not mourn old habits or outdated routines. Molten rock cools into fertile volcanic islands.',
    microQuest: 'Try a fresh new approach or workspace setup to break habitual autopilot.',
    stoicQuote: 'There is nothing permanent except change.',
    author: 'Heraclitus',
    colorScheme: 'from-rose-950/80 to-[#381617]'
  },
  {
    id: 'diamond-core',
    title: 'The Diamond Core',
    natureElement: 'Earth & Supreme Pressure',
    elementIcon: 'Sun',
    mantra: 'Pressure is the mother of brilliance.',
    insight: 'The weight you feel is carbon undergoing crystallizing pressure. You are becoming unbreakable.',
    microQuest: 'Lean into the hardest part of your task first thing in the morning.',
    stoicQuote: 'The gem cannot be polished without friction, nor man perfected without trials.',
    author: 'Seneca',
    colorScheme: 'from-amber-950/80 to-[#2c2014]'
  },
  {
    id: 'zen-bow',
    title: 'The Arch of Mastery',
    natureElement: 'Air & Effortless Flow',
    elementIcon: 'Wind',
    mantra: 'The archer ceases to aim; the target meets the arrow.',
    insight: 'When skill merges with complete concentration, effort dissolves into pure flow state.',
    microQuest: 'Enter a 15-minute uninterrupted sprint with zero self-judgment.',
    stoicQuote: 'He who conquers himself is the mightiest warrior.',
    author: 'Confucius',
    colorScheme: 'from-stone-900/80 to-[#1d2720]'
  },
  {
    id: 'aurora-borealis',
    title: 'The Northern Lights',
    natureElement: 'Cosmos & Ethereal Wonder',
    elementIcon: 'Sun',
    mantra: 'Paint the dark sky with luminous purpose.',
    insight: 'In the coldest, darkest winter of your journey, your inner luminescence shines the brightest.',
    microQuest: 'Write down one bold, visionary aspiration you have kept secret out of modesty.',
    stoicQuote: 'Dwell on the beauty of life. Watch the stars, and see yourself running with them.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-emerald-950/90 via-teal-950/80 to-[#0d2218]'
  },
  {
    id: 'deep-ocean-abyss',
    title: 'The Oceanic Deep',
    natureElement: 'Water & Unfathomable Calm',
    elementIcon: 'Waves',
    mantra: 'Surface waves rage; the ocean depths remain tranquil.',
    insight: 'Do not let trivial daily turbulence disturb the profound stillness at your core.',
    microQuest: 'Practice 60 seconds of box breathing: 4s inhale, 4s hold, 4s exhale, 4s hold.',
    stoicQuote: 'Tranquility is nothing else than the good ordering of the mind.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-blue-950/90 to-[#0a1628]'
  },
  {
    id: 'volcanic-obsidian',
    title: 'The Volcanic Forge',
    natureElement: 'Fire & Primal Creation',
    elementIcon: 'Flame',
    mantra: 'The hottest inferno cools into immovable rock.',
    insight: 'Channel your raw frustration into productive labor. Rage without direction is ash; channeled rage is obsidian.',
    microQuest: 'Take your most irritating pending chore and complete it in a 5-minute frenzy.',
    stoicQuote: 'Fire tests gold, suffering tests brave men.',
    author: 'Seneca',
    colorScheme: 'from-red-950/90 to-[#2e1014]'
  },
  {
    id: 'ancient-sequoia',
    title: 'The Giant Sequoia',
    natureElement: 'Earth & Millennial Patience',
    elementIcon: 'Trees',
    mantra: 'Endure centuries of storms by standing shoulder to shoulder.',
    insight: 'Great achievements take time. You are building something designed to outlast the season.',
    microQuest: 'Reflect on where you want your craft to stand 5 years from today.',
    stoicQuote: 'No great thing is created suddenly.',
    author: 'Epictetus',
    colorScheme: 'from-amber-950/80 to-[#261c10]'
  },
  {
    id: 'desert-mirage',
    title: 'The Desert Mirage',
    natureElement: 'Air & Unmasking Illusion',
    elementIcon: 'Wind',
    mantra: 'See through the shimmer of false fears.',
    insight: 'Most obstacles you dread exist solely in your head. When approached, they dissolve into thin air.',
    microQuest: 'Directly confront the 1 task you have been avoiding out of imaginary dread.',
    stoicQuote: 'We suffer more often in imagination than in reality.',
    author: 'Seneca',
    colorScheme: 'from-yellow-950/80 to-[#28220f]'
  },
  {
    id: 'mountain-glacier',
    title: 'The Glacial Sculptor',
    natureElement: 'Water & Inevitable Might',
    elementIcon: 'Waves',
    mantra: 'Inches per day, yet carving continents.',
    insight: 'You do not need colossal overnight leaps. Inevitable daily momentum reshapes your entire life.',
    microQuest: 'Log just 1 solid paragraph or 5 lines of code or 1 outreach email right now.',
    stoicQuote: 'Step by step, one goes far.',
    author: 'Japanese Proverb',
    colorScheme: 'from-cyan-950/90 to-[#0e222a]'
  },
  {
    id: 'solar-eclipse',
    title: 'The Solar Eclipse',
    natureElement: 'Cosmos & Temporary Shadow',
    elementIcon: 'Sun',
    mantra: 'Even the darkest shadow is only fleeting alignment.',
    insight: 'Your current setback is not a sunset; it is merely an eclipse. The light returns inevitably.',
    microQuest: 'Acknowledge that this rough hour is temporary and recommit with a clean mind.',
    stoicQuote: 'Even this will pass away.',
    author: 'Persian Adage',
    colorScheme: 'from-purple-950/90 to-[#1b1028]'
  },
  {
    id: 'rainforest-canopy',
    title: 'The Emerald Cathedral',
    natureElement: 'Earth & Boundless Vitality',
    elementIcon: 'Trees',
    mantra: 'Abundance flows wherever life seeks the light.',
    insight: 'Every leaf strives for its beam of sun. Do not apologize for stretching toward your potential.',
    microQuest: 'Clear your desk space of all non-essential items to let mental sunlight in.',
    stoicQuote: 'Nature does not hurry, yet everything is accomplished.',
    author: 'Lao Tzu',
    colorScheme: 'from-emerald-950/90 to-[#0c2415]'
  },
  {
    id: 'hawk-thermal',
    title: 'The Skyward Spiral',
    natureElement: 'Air & Rising on Headwinds',
    elementIcon: 'Wind',
    mantra: 'Use the very storm winds that oppose you to climb higher.',
    insight: 'Adversity creates the thermal lift you need to rise above the common plane.',
    microQuest: 'Identify what went wrong recently and find the hidden tactical lesson in it.',
    stoicQuote: 'The oak fought the wind and was broken, the willow bent when it must and survived.',
    author: 'Robert Jordan',
    colorScheme: 'from-stone-900/90 to-[#1f2621]'
  },
  {
    id: 'bamboo-grove-mist',
    title: 'The Whispering Bamboo',
    natureElement: 'Wood & Resilient Simplicity',
    elementIcon: 'Trees',
    mantra: 'Empty inside, flexible outside, rooted below.',
    insight: 'When your ego is empty of self-importance, nothing can insult or knock you down.',
    microQuest: 'Let go of a grudge or minor irritation that wasted your mental bandwidth today.',
    stoicQuote: 'He who is content with what has been done is rich.',
    author: 'Lao Tzu',
    colorScheme: 'from-emerald-950/80 to-[#162e1d]'
  },
  {
    id: 'night-blossom',
    title: 'The Queen of the Night',
    natureElement: 'Earth & Secret Bloom',
    elementIcon: 'Sun',
    mantra: 'Bloom in solitude when no one is watching.',
    insight: 'The work you do in total obscurity is what qualifies you for the public stage.',
    microQuest: 'Put in 20 minutes of silent, uncelebrated deep practice without sharing it online.',
    stoicQuote: 'Work in silence, let success be your noise.',
    author: 'Frank Ocean',
    colorScheme: 'from-indigo-950/90 to-[#121226]'
  },
  {
    id: 'meteor-trail',
    title: 'The Shooting Star',
    natureElement: 'Cosmos & Bold Breakthrough',
    elementIcon: 'Sun',
    mantra: 'Ignite with fearless intensity.',
    insight: 'A moment of bold courage can shatter months of lingering indecision.',
    microQuest: 'Make the call, post the work, or press send on the draft you have held back.',
    stoicQuote: 'Fortune favors the bold.',
    author: 'Virgil',
    colorScheme: 'from-amber-950/90 to-[#321c0e]'
  },
  {
    id: 'wild-mustang',
    title: 'The Wild Gallop',
    natureElement: 'Fire & Unbridled Spirit',
    elementIcon: 'Flame',
    mantra: 'Run free across the open prairie of possibility.',
    insight: 'Do not cage your creativity in rigid, over-engineered frameworks. Let inspiration run wild.',
    microQuest: 'Brainstorm 5 crazy, unconventional ideas for your project with zero censorship.',
    stoicQuote: 'Every artist was first an amateur.',
    author: 'Ralph Waldo Emerson',
    colorScheme: 'from-orange-950/90 to-[#2c180e]'
  },
  {
    id: 'alpine-meadow',
    title: 'The High Alpine Meadow',
    natureElement: 'Earth & Joyful Emergence',
    elementIcon: 'Trees',
    mantra: 'Wildflowers carpet the steepest slopes.',
    insight: 'Joy and beauty are not rewards reserved for the finish line; they are nourishment for the climb.',
    microQuest: 'Play an uplifting piece of acoustic music while doing your next sprint.',
    stoicQuote: 'The fullness of joy is to behold God in everything.',
    author: 'Julian of Norwich',
    colorScheme: 'from-emerald-950/80 to-[#1b3420]'
  },
  {
    id: 'sacred-river-delta',
    title: 'The Great Delta',
    natureElement: 'Water & Grand Synthesis',
    elementIcon: 'Waves',
    mantra: 'Many small streams converge into one vast sea.',
    insight: 'Every disparate skill, failure, and hobby you have cultivated is converging toward your masterwork.',
    microQuest: 'Combine two unrelated interests of yours into a unique approach for your current project.',
    stoicQuote: 'All things are parts of one single system.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-teal-950/90 to-[#0f282b]'
  },
  {
    id: 'granite-crag',
    title: 'The High Crag',
    natureElement: 'Earth & Granite Fortitude',
    elementIcon: 'Trees',
    mantra: 'Grip the rock and pull yourself upward.',
    insight: 'When handholds are sparse, rely on your leg drive and core balance. Trust your foundation.',
    microQuest: 'Re-read your primary goal and reaffirm your commitment with a quiet nod.',
    stoicQuote: 'Difficulties strengthen the mind, as labor does the body.',
    author: 'Seneca',
    colorScheme: 'from-stone-900/90 to-[#1b221c]'
  },
  {
    id: 'solar-flare',
    title: 'The Solar Flare',
    natureElement: 'Light & Irresistible Radiance',
    elementIcon: 'Sun',
    mantra: 'Radiate with the power of ten thousand suns.',
    insight: 'Do not dim your enthusiasm to make sluggish peers feel comfortable. Shine at full voltage.',
    microQuest: 'Inject 10% more energy, enthusiasm, and conviction into your next conversation.',
    stoicQuote: 'Nothing is noble that is done reluctantly.',
    author: 'Seneca',
    colorScheme: 'from-amber-950/90 to-[#3e240a]'
  },
  {
    id: 'autumn-harvest',
    title: 'The Golden Harvest',
    natureElement: 'Earth & Reaped Rewards',
    elementIcon: 'Trees',
    mantra: 'You reap exactly what you patiently sowed.',
    insight: 'The seeds you planted during the silent winter are ripening. Trust the harvest cycle.',
    microQuest: 'Celebrate one small win you achieved this week with genuine gratitude.',
    stoicQuote: 'He who sows courtesy reaps friendship, and he who plants kindness gathers love.',
    author: 'Saint Basil',
    colorScheme: 'from-amber-950/80 to-[#301c0c]'
  },
  {
    id: 'thunderhead-storm',
    title: 'The Rolling Thunder',
    natureElement: 'Storm & Cleansing Rain',
    elementIcon: 'Flame',
    mantra: 'After the roar of thunder comes fertile rain.',
    insight: 'Crisis is merely the clearing of stagnant air so fresh growth can burst forth.',
    microQuest: 'Clean up your physical workspace right now to clear mental air.',
    stoicQuote: 'The gem cannot be polished without friction.',
    author: 'Chinese Proverb',
    colorScheme: 'from-zinc-950/90 to-[#181d22]'
  },
  {
    id: 'starlit-nebula',
    title: 'The Cosmic Forge',
    natureElement: 'Cosmos & Infinite Potential',
    elementIcon: 'Sun',
    mantra: 'You are composed of stardust and boundless will.',
    insight: 'Look up into the deep night sky: you are a conscious witness to infinity. Your potential is vast.',
    microQuest: 'Step outside or look at the sky for 60 seconds and feel the grand scale of existence.',
    stoicQuote: 'Look back over the past, with its changing empires that rose and fell, and you can foresee the future too.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-indigo-950/95 to-[#16122b]'
  }
];
