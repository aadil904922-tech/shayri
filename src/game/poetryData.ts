import type {
  EndingDefinition,
  EndingId,
  PoetId,
  PoetProfile,
  SceneArtId,
  Sher,
  StoryBeat,
} from './types';

export const ART_ASSETS = {
  titleEyes: '/src/assets/images/title_eyes_art_1797241447875.jpg',
  zoyaEyes: '/src/assets/images/portrait_zoya_eyes_1797241446822.jpg',
  scenes: {
    courtyard: '/src/assets/images/scene_monsoon_courtyard_1797241447260.jpg',
    rooftop: '/src/assets/images/scene_rooftop_moonlight_1797241449939.jpg',
    letters: '/src/assets/images/scene_candlelit_letters_1797241449702.jpg',
    station: '/src/assets/images/scene_rainy_station_1797241450739.jpg',
  } as Record<SceneArtId, string>,
} as const;

export const POETS: Record<PoetId, PoetProfile> = {
  ghalib: {
    id: 'ghalib',
    name: 'Mirza Ghalib',
    urduName: 'مرزا غالبؔ',
    motif: 'Ishq & Philosophy',
    accentHex: '#d8a657',
  },
  faraz: {
    id: 'faraz',
    name: 'Ahmad Faraz',
    urduName: 'احمد فرازؔ',
    motif: 'Wafa & Tenderness',
    accentHex: '#e08e6d',
  },
  parveen: {
    id: 'parveen',
    name: 'Parveen Shakir',
    urduName: 'پروین شاکرؔ',
    motif: 'Khushboo & Monsoon',
    accentHex: '#7da6c8',
  },
  jaun: {
    id: 'jaun',
    name: 'Jaun Elia',
    urduName: 'جون ایلیاؔ',
    motif: 'Dard & Raw Honesty',
    accentHex: '#c45b6e',
  },
};

export const SHAYARI_ANTHOLOGY: Record<string, Sher> = {
  parveen_khushboo: {
    id: 'parveen_khushboo',
    poet: 'parveen',
    urduLine1: 'وہ تو خوشبو ہے ہواؤں میں بکھر جائے گا',
    urduLine2: 'مسئلہ پھول کا ہے، پھول کدھر جائے گا',
    hinglishLine1: 'Wo to khushboo hai, hawaon mein bikhar jayega',
    hinglishLine2: 'Masla phool ka hai, phool kidhar jayega',
    translation:
      'He is fragrance—he will scatter freely upon the wind; the sorrow belongs to the blossom left behind.',
    mood: 'monsoon',
  },
  parveen_hawa: {
    id: 'parveen_hawa',
    poet: 'parveen',
    urduLine1: 'کچھ تو ہوا بھی سرد تھی، کچھ تھا ترا خیال بھی',
    urduLine2: 'دل کو خوشی کے ساتھ ساتھ ہوتا رہا ملال بھی',
    hinglishLine1: 'Kuchh to hawa bhi sard thi, kuchh tha tera khayal bhi',
    hinglishLine2: 'Dil ko khushi ke sath sath hota raha malal bhi',
    translation:
      'Partly the evening breeze was cold, partly it was the thought of you—my heart carried ache alongside every joy.',
    mood: 'monsoon',
  },
  parveen_barish: {
    id: 'parveen_barish',
    poet: 'parveen',
    urduLine1: 'بارش ہوئی تو پھولوں کے تن چاک ہو گئے',
    urduLine2: 'موسم کے ہاتھ بھیگ کے سفاک ہو گئے',
    hinglishLine1: 'Barish hui to phoolon ke tan chaak ho gaye',
    hinglishLine2: 'Mausam ke haath bheeg ke saffaak ho gaye',
    translation:
      'When the rain fell, even the delicate petals tore open—the drenched hands of the season grew merciless.',
    mood: 'heartbreak',
  },
  parveen_chashm: {
    id: 'parveen_chashm',
    poet: 'parveen',
    urduLine1: 'کبھی کہا نہ کسی سے ترے فسانے کو',
    urduLine2: 'نہ جانے کیسے خبر ہو گئی زمانے کو',
    hinglishLine1: 'Kabhi kaha na kisi se tere fasaane ko',
    hinglishLine2: 'Na jaane kaise khabar ho gayi zamaane ko',
    translation:
      'I never spoke your story aloud to a single soul; yet somehow the entire world came to know.',
    mood: 'warmth',
  },
  faraz_aankh: {
    id: 'faraz_aankh',
    poet: 'faraz',
    urduLine1: 'سنا ہے لوگ اسے آنکھ بھر کے دیکھتے ہیں',
    urduLine2: 'سو اس کے شہر میں کچھ دن ٹھہر کے دیکھتے ہیں',
    hinglishLine1: 'Suna hai log use aankh bhar ke dekhte hain',
    hinglishLine2: 'So uske shehar mein kuchh din thehar ke dekhte hain',
    translation:
      'I heard people gaze upon her until their eyes brim over—so let me linger a few days in her city and see for myself.',
    mood: 'warmth',
  },
  faraz_ranjish: {
    id: 'faraz_ranjish',
    poet: 'faraz',
    urduLine1: 'رنجش ہی سہی دل ہی دکھانے کے لیے آ',
    urduLine2: 'آ پھر سے مجھے چھوڑ کے جانے کے لیے آ',
    hinglishLine1: 'Ranjish hi sahi, dil hi dukhane ke liye aa',
    hinglishLine2: 'Aa phir se mujhe chhod ke jaane ke liye aa',
    translation:
      'Even in resentment, come just to break my heart once more—come back, even if only to leave me again.',
    mood: 'longing',
  },
  faraz_bichhde: {
    id: 'faraz_bichhde',
    poet: 'faraz',
    urduLine1: 'اب کے ہم بچھڑے تو شاید کبھی خوابوں میں ملیں',
    urduLine2: 'جس طرح سوکھے ہوئے پھول کتابوں میں ملیں',
    hinglishLine1: 'Ab ke hum bichhde to shayad kabhi khwabon mein milein',
    hinglishLine2: 'Jis tarah sookhe hue phool kitabon mein milein',
    translation:
      'If we part this time, perhaps we shall meet only in dreams—like dried flowers pressed silently inside old books.',
    mood: 'dawn',
  },
  faraz_door: {
    id: 'faraz_door',
    poet: 'faraz',
    urduLine1: 'آنکھ سے دور نہ ہو دل سے اتر جائے گا',
    urduLine2: 'وقت کا کیا ہے گزرتا ہے گزر جائے گا',
    hinglishLine1: 'Aankh se door na ho, dil se utar jayega',
    hinglishLine2: 'Waqt ka kya hai, guzarta hai, guzar jayega',
    translation:
      'Do not vanish from sight, lest you slip quietly out of the heart—time only knows how to pass, and pass it will.',
    mood: 'longing',
  },
  ghalib_aatish: {
    id: 'ghalib_aatish',
    poet: 'ghalib',
    urduLine1: 'عشق پر زور نہیں ہے یہ وہ آتش غالبؔ',
    urduLine2: 'کہ لگائے نہ لگے اور بجھائے نہ بنے',
    hinglishLine1: 'Ishq par zor nahi, hai ye wo aatish Ghalib',
    hinglishLine2: 'Ki lagaye na lage aur bujhaye na bane',
    translation:
      'No one commands love, Ghalib—it is that wild flame which neither ignites at our will nor extinguishes by our plea.',
    mood: 'warmth',
  },
  ghalib_khwahish: {
    id: 'ghalib_khwahish',
    poet: 'ghalib',
    urduLine1: 'ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے',
    urduLine2: 'بہت نکلے مرے ارمان لیکن پھر بھی کم نکلے',
    hinglishLine1: 'Hazaaron khwahishein aisi ki har khwahish pe dam nikle',
    hinglishLine2: 'Bohat nikle mere armaan lekin phir bhi kam nikle',
    translation:
      'A thousand longings so fierce each one could steal my breath—many desires were fulfilled, yet still they felt too few.',
    mood: 'longing',
  },
  ghalib_dil: {
    id: 'ghalib_dil',
    poet: 'ghalib',
    urduLine1: 'دلِ ناداں تجھے ہوا کیا ہے',
    urduLine2: 'آخر اس درد کی دوا کیا ہے',
    hinglishLine1: 'Dil-e-nadaan tujhe hua kya hai',
    hinglishLine2: 'Aakhir is dard ki dawa kya hai',
    translation:
      'O innocent heart, what has come over you? Tell me—what remedy even exists for an ache like this?',
    mood: 'heartbreak',
  },
  ghalib_wisaal: {
    id: 'ghalib_wisaal',
    poet: 'ghalib',
    urduLine1: 'محبت میں نہیں ہے فرق جینے اور مرنے کا',
    urduLine2: 'اسی کو دیکھ کر جیتے ہیں جس کافر پہ دم نکلے',
    hinglishLine1: 'Mohabbat mein nahi hai farq jeene aur marne ka',
    hinglishLine2: 'Usi ko dekh kar jeete hain jis kaafir pe dam nikle',
    translation:
      'In devotion, living and dying lose their boundary—we survive only by gazing upon the very soul who takes our breath away.',
    mood: 'dawn',
  },
  jaun_nazdeek: {
    id: 'jaun_nazdeek',
    poet: 'jaun',
    urduLine1: 'بہت نزدیک آتی جا رہی ہو',
    urduLine2: 'بچھڑنے کا ارادہ کر لیا کیا؟',
    hinglishLine1: 'Bohat nazdeek aati ja rahi ho',
    hinglishLine2: 'Bichhadne ka irada kar liya kya?',
    translation:
      'You keep drawing closer and closer to me—tell me honestly, have you already made up your mind to leave?',
    mood: 'heartbreak',
  },
  jaun_dilkash: {
    id: 'jaun_dilkash',
    poet: 'jaun',
    urduLine1: 'کتنی دلکش ہو تم کتنا دلجو ہوں میں',
    urduLine2: 'کیا ستم ہے کہ ہم لوگ مر جائیں گے',
    hinglishLine1: 'Kitni dilkash ho tum, kitna dil-joo hoon main',
    hinglishLine2: 'Kya sitam hai ki hum log mar jayenge',
    translation:
      'How radiant you are, how tenderly devoted am I—what cruelty that beings like us must one day vanish.',
    mood: 'longing',
  },
  jaun_javedani: {
    id: 'jaun_javedani',
    poet: 'jaun',
    urduLine1: 'کیا کہا عشق جاودانی ہے',
    urduLine2: 'آخری بار مل رہی ہو کیا؟',
    hinglishLine1: 'Kya kaha, ishq javedani hai?',
    hinglishLine2: 'Aakhiri baar mil rahi ho kya?',
    translation:
      'What did you say—that our love is eternal? Are you meeting me for the very last time today?',
    mood: 'heartbreak',
  },
  jaun_rishta: {
    id: 'jaun_rishta',
    poet: 'jaun',
    urduLine1: 'نیا اک رشتہ پیدا کیوں کریں ہم',
    urduLine2: 'بچھڑنا ہے تو جھگڑا کیوں کریں ہم',
    hinglishLine1: 'Naya ek rishta paida kyun karein hum',
    hinglishLine2: 'Bichhadna hai to jhagda kyun karein hum',
    translation:
      'Why invent a new quarrel just to feel alive? If we are destined to part, why leave bitterness between our eyes?',
    mood: 'dawn',
  },
};

export const ALL_SHER_IDS = Object.keys(SHAYARI_ANTHOLOGY);

export const STORY_BEATS: StoryBeat[] = [
  // CHAPTER 1 — Parveen Shakir
  {
    id: 'ch1_intro',
    chapterNumber: 1,
    chapterTitle: 'Pehli Nazar, Pehli Baarish',
    chapterUrdu: 'پہلی نظر، پہلی بارش',
    sceneArt: 'courtyard',
    eyeMood: 'monsoon',
    featuredPoet: 'parveen',
    eyeSherId: 'parveen_hawa',
    speaker: 'Narrator',
    prose:
      'Purani Dilli ki haveli mein July ki pehli baarish gir rahi hai. Bheege mogre ki khushboo ke beech, jharokhe ke neeche Zoya apni kajal bhari aankhein uthati hai—aur waqt wahin thehar jaata hai.',
    subProse:
      'Look closely into her gaze. Every raindrop carries an unspoken couplet waiting for you to hear it.',
    kind: 'dialogue',
  },
  {
    id: 'ch1_puzzle',
    chapterNumber: 1,
    chapterTitle: 'Pehli Nazar, Pehli Baarish',
    chapterUrdu: 'پہلی نظر، پہلی بارش',
    sceneArt: 'courtyard',
    eyeMood: 'monsoon',
    featuredPoet: 'parveen',
    eyeSherId: 'parveen_khushboo',
    speaker: 'Zoya',
    prose:
      '“Baarish mein har lafz bheeg kar sach ho jaata hai,” Zoya dheere se muskurati hai. “Parveen Shakir ka ye sher mujhe hamesha yaad aata hai… kya tum iska adhoora lafz poora karoge?”',
    kind: 'verse_puzzle',
    versePuzzle: {
      sherId: 'parveen_khushboo',
      promptLine1: 'Wo to _____ hai, hawaon mein bikhar jayega',
      promptLine2WithBlank: 'Masla phool ka hai, phool kidhar jayega',
      urduPromptWithBlank: 'وہ تو ______ ہے ہواؤں میں بکھر جائے گا',
      missingWord: 'khushboo',
      missingWordUrdu: 'خوشبو',
      options: [
        { word: 'chaandni', urdu: 'چاندنی', hint: 'Moonlight' },
        { word: 'khushboo', urdu: 'خوشبو', hint: 'Fragrance on the wind' },
        { word: 'baarish', urdu: 'بارش', hint: 'Monsoon rain' },
        { word: 'khamoshi', urdu: 'خاموشی', hint: 'Quiet stillness' },
      ],
      successNote:
        'Zoya’s kohl-lined eyes soften with wonder. “Khushboo… you heard the exact beat of her heart.”',
      fallbackNote:
        'Zoya smiles gently and whispers “Khushboo…”—tracing the word in the rainwater beside the brass diya.',
      deltaOnMastery: { ishq: 14, sukoon: 12 },
      deltaOnRetry: { ishq: 6, sukoon: 5 },
    },
  },
  {
    id: 'ch1_choice',
    chapterNumber: 1,
    chapterTitle: 'Pehli Nazar, Pehli Baarish',
    chapterUrdu: 'پہلی نظر، پہلی بارش',
    sceneArt: 'courtyard',
    eyeMood: 'warmth',
    featuredPoet: 'parveen',
    eyeSherId: 'parveen_chashm',
    speaker: 'Zoya',
    prose:
      'Woh apni bheegi diary mein ek mogre ka phool dabati hai aur tumhari aankhon mein jhaankti hai. “Log kehte hain baarish mein kiye waade dhul jaate hain… tum kya maante ho?”',
    kind: 'choice',
    choices: [
      {
        id: 'ch1_devotion',
        label: '“Kuchh waade lafzon mein nahi, aankhon mein likhe jaate hain.”',
        poetInspiration: 'faraz',
        toneTag: 'Tender Wafa · +Ishq +Sukoon',
        responseText:
          'You hold her gaze without blinking, letting the quiet brass diyas mirror the warmth between you.',
        zoyaReaction:
          'A faint blush rises beneath her kajal lashes. “Agar aankhein sach bolti hain, to aaj main sab padh rahi hoon.”',
        eyeMoodAfter: 'warmth',
        delta: { ishq: 14, sukoon: 10 },
        unlockSherId: 'parveen_chashm',
      },
      {
        id: 'ch1_honest_ache',
        label: '“Waade to toot jaate hain Zoya, par ye pal umr bhar saath rahega.”',
        poetInspiration: 'jaun',
        toneTag: 'Raw Honesty · +Dard +Ishq',
        responseText:
          'You speak with Jaun Elia’s fearless vulnerability—refusing empty promises while offering total truth.',
        zoyaReaction:
          'Her gaze deepens, surprised by your candor. “Itni sachai se koi pehli baar bola hai…”',
        eyeMoodAfter: 'longing',
        delta: { ishq: 10, dard: 12 },
        unlockSherId: 'jaun_dilkash',
      },
      {
        id: 'ch1_fire',
        label: '“Ye baarish kya bujhayegi, jo aag dil mein lag chuki hai.”',
        poetInspiration: 'ghalib',
        toneTag: 'Ghalib’s Fire · +Ishq',
        responseText:
          'Your voice carries Ghalib’s bold conviction—smiling at the rain as if love could outlast every monsoon.',
        zoyaReaction:
          'Zoya laughs softly, tilting her chin toward the sky. “Ghalib ke shahri lagte ho… sambhal ke rehna.”',
        eyeMoodAfter: 'warmth',
        delta: { ishq: 16, dard: 4 },
        unlockSherId: 'ghalib_khwahish',
      },
    ],
  },

  // CHAPTER 2 — Ahmad Faraz
  {
    id: 'ch2_intro',
    chapterNumber: 2,
    chapterTitle: 'Chandni Chhat aur Do Kulhad Chai',
    chapterUrdu: 'چاندنی چھت اور دو کلہڑ چائے',
    sceneArt: 'rooftop',
    eyeMood: 'warmth',
    featuredPoet: 'faraz',
    eyeSherId: 'faraz_aankh',
    speaker: 'Narrator',
    prose:
      'Hafton baad, Lucknow ki ek khamosh chhat par patla chaand nikla hai. Munder par laal dupatta hawa mein lehra raha hai, aur do garam kulhad chai ke paas Ahmad Faraz ki kitaab khuli padi hai.',
    subProse:
      'Candlelight flickers inside Zoya’s dark irises like a lantern lit solely for tonight.',
    kind: 'dialogue',
  },
  {
    id: 'ch2_puzzle',
    chapterNumber: 2,
    chapterTitle: 'Chandni Chhat aur Do Kulhad Chai',
    chapterUrdu: 'چاندنی چھت اور دو کلہڑ چائے',
    sceneArt: 'rooftop',
    eyeMood: 'warmth',
    featuredPoet: 'faraz',
    eyeSherId: 'faraz_aankh',
    speaker: 'Zoya',
    prose:
      'Zoya kulhad se bhaap udate hue dheeme se poochhti hai, “Tum itni der se mujhe kyun dekh rahe ho? Faraz ka wo mashhoor sher yaad hai na?”',
    kind: 'verse_puzzle',
    versePuzzle: {
      sherId: 'faraz_aankh',
      promptLine1: 'Suna hai log use _____ bhar ke dekhte hain',
      promptLine2WithBlank: 'So uske shehar mein kuchh din thehar ke dekhte hain',
      urduPromptWithBlank: 'سنا ہے لوگ اسے ______ بھر کے دیکھتے ہیں',
      missingWord: 'aankh',
      missingWordUrdu: 'آنکھ',
      options: [
        { word: 'saans', urdu: 'سانس', hint: 'A drawn breath' },
        { word: 'shab', urdu: 'شب', hint: 'Deep night' },
        { word: 'aankh', urdu: 'آنکھ', hint: 'To gaze with full eyes' },
        { word: 'jaam', urdu: 'جام', hint: 'A brimming cup' },
      ],
      successNote:
        'A lantern-gold glow warms her eyes. “Aankh bhar ke… aur tumne sach mein is shehar mein thehar kar dikha diya.”',
      fallbackNote:
        'She leans closer to the candle flame and completes it softly: “Aankh bhar ke dekhte hain…”',
      deltaOnMastery: { ishq: 15, sukoon: 14 },
      deltaOnRetry: { ishq: 7, sukoon: 6 },
    },
  },
  {
    id: 'ch2_interlude',
    chapterNumber: 2,
    chapterTitle: 'Jugnu aur Chandni Ke Alfaaz',
    chapterUrdu: 'جگنو اور چاندنی کے الفاظ',
    sceneArt: 'rooftop',
    eyeMood: 'warmth',
    featuredPoet: 'faraz',
    eyeSherId: 'faraz_door',
    speaker: 'Whispers',
    prose:
      'Chhat par sunehre jugnu (fireflies) udne lage hain—har jugnu mein ek khamosh sher chamak raha hai. Unhein pakad kar Zoya ke liye is raat ko hamesha ke liye qaid kar lo.',
    kind: 'rain_interlude',
    rainInterlude: {
      title: 'Jugnuon Mein Chhupe Alfaaz',
      subtitle: 'Tap or click the glowing poetic fireflies before the breeze carries them away',
      theme: 'fireflies',
      durationSec: 15,
      targetCount: 6,
      words: [
        { hinglish: 'Wafa', urdu: 'وفا', poet: 'faraz' },
        { hinglish: 'Khushboo', urdu: 'خوشبو', poet: 'parveen' },
        { hinglish: 'Ishq', urdu: 'عشق', poet: 'ghalib' },
        { hinglish: 'Sukoon', urdu: 'سکون', poet: 'faraz' },
        { hinglish: 'Aankhein', urdu: 'آنکھیں', poet: 'parveen' },
        { hinglish: 'Junoon', urdu: 'جنون', poet: 'ghalib' },
        { hinglish: 'Yaad', urdu: 'یاد', poet: 'jaun' },
      ],
      bonusSherId: 'faraz_door',
    },
  },
  {
    id: 'ch2_choice',
    chapterNumber: 2,
    chapterTitle: 'Chandni Chhat aur Do Kulhad Chai',
    chapterUrdu: 'چاندنی چھت اور دو کلہڑ چائے',
    sceneArt: 'rooftop',
    eyeMood: 'longing',
    featuredPoet: 'faraz',
    eyeSherId: 'faraz_ranjish',
    speaker: 'Zoya',
    prose:
      'Chaand baadalon ke peeche chhupne lagta hai. Zoya ki aawaz thodi kaamp jaati hai: “Agle mahine ghar wale mera safar doosre shehar tay kar rahe hain… agar hum door ho gaye to?”',
    kind: 'choice',
    choices: [
      {
        id: 'ch2_stay',
        label: '“Main har sham khat likhunga—doori sirf meelon ki hogi, dilon ki nahi.”',
        poetInspiration: 'faraz',
        toneTag: 'Steadfast Devotion · +Sukoon +Ishq',
        responseText:
          'You take the crimson ribbon from her diary and promise that distance will never dim what burns here.',
        zoyaReaction:
          'Her eyes glisten with quiet relief. “Phir main har khat apni kitaab ke beech rakhungi.”',
        eyeMoodAfter: 'warmth',
        delta: { ishq: 14, sukoon: 14 },
        unlockSherId: 'faraz_ranjish',
      },
      {
        id: 'ch2_fear',
        label: '“Mujhe darr hai Zoya… jo aankh se door ho, waqt use chheen leta hai.”',
        poetInspiration: 'jaun',
        toneTag: 'Aching Fear · +Dard',
        responseText:
          'Your voice breaks slightly—speaking the quiet dread both of you tried to hide beneath the stars.',
        zoyaReaction:
          'A single silver shimmer catches her lower lash line. “Chheen nahi sakta… jab tak tum yaad rakhoge.”',
        eyeMoodAfter: 'heartbreak',
        delta: { dard: 16, ishq: 8 },
        unlockSherId: 'jaun_javedani',
      },
      {
        id: 'ch2_rebel',
        label: '“Shehar badal sakte hain, qismat ki lakeerein hum khud likhenge.”',
        poetInspiration: 'ghalib',
        toneTag: 'Defiant Ishq · +Ishq +Dard',
        responseText:
          'You meet her eyes with quiet defiance—refusing to surrender this story to silence.',
        zoyaReaction:
          'Her breath catches; candlelight dances across her irises. “Tumhari zid se hi mujhe himmat milti hai.”',
        eyeMoodAfter: 'longing',
        delta: { ishq: 16, dard: 6, sukoon: 4 },
        unlockSherId: 'ghalib_dil',
      },
    ],
  },

  // CHAPTER 3 — Mirza Ghalib
  {
    id: 'ch3_intro',
    chapterNumber: 3,
    chapterTitle: 'Ankahe Khat aur Adhoori Shayari',
    chapterUrdu: 'ان کہے خط اور ادھوری شاعری',
    sceneArt: 'letters',
    eyeMood: 'longing',
    featuredPoet: 'ghalib',
    eyeSherId: 'ghalib_aatish',
    speaker: 'Narrator',
    prose:
      'Aadhi raat guzar chuki hai. Khidki ke sheeshe par baarish ki boondein phisal rahi hain. Mez par peetal ke diye ki roshni mein khaton ka dher pada hai—har panne par Zoya ki aankhon ka zikr hai.',
    subProse:
      'Ghalib’s words echo through the lamp-lit room: love is never a polite visitor.',
    kind: 'dialogue',
  },
  {
    id: 'ch3_puzzle',
    chapterNumber: 3,
    chapterTitle: 'Ankahe Khat aur Adhoori Shayari',
    chapterUrdu: 'ان کہے خط اور ادھوری شاعری',
    sceneArt: 'letters',
    eyeMood: 'longing',
    featuredPoet: 'ghalib',
    eyeSherId: 'ghalib_aatish',
    speaker: 'You',
    prose:
      'Qalam ruk jaata hai. Zoya ke liye aakhiri khat mein tum Mirza Ghalib ka sabse sacha sher likhna chahte ho—wo aag jise koi rok nahi sakta.',
    kind: 'verse_puzzle',
    versePuzzle: {
      sherId: 'ghalib_aatish',
      promptLine1: 'Ishq par zor nahi, hai ye wo _____ Ghalib',
      promptLine2WithBlank: 'Ki lagaye na lage aur bujhaye na bane',
      urduPromptWithBlank: 'عشق پر زور نہیں ہے یہ وہ ______ غالبؔ',
      missingWord: 'aatish',
      missingWordUrdu: 'آتش',
      options: [
        { word: 'aatish', urdu: 'آتش', hint: 'Unquenchable fire' },
        { word: 'dariya', urdu: 'دریا', hint: 'A restless river' },
        { word: 'manzar', urdu: 'منظر', hint: 'A passing sight' },
        { word: 'waada', urdu: 'وعدہ', hint: 'A spoken vow' },
      ],
      successNote:
        'Gold ink catches the diya flame. “Aatish…”—neither kindled by choice nor put out by tears.',
      fallbackNote:
        'You dip the reed pen once more and write “Aatish”—the fire no rain can silence.',
      deltaOnMastery: { ishq: 16, sukoon: 10 },
      deltaOnRetry: { ishq: 8, dard: 4 },
    },
  },
  {
    id: 'ch3_choice',
    chapterNumber: 3,
    chapterTitle: 'Ankahe Khat aur Adhoori Shayari',
    chapterUrdu: 'ان کہے خط اور ادھوری شاعری',
    sceneArt: 'letters',
    eyeMood: 'longing',
    featuredPoet: 'ghalib',
    eyeSherId: 'ghalib_dil',
    speaker: 'Narrator',
    prose:
      'Subah Zoya ki train hai. Khat taiyaar hai, sookhe gulaab ki pattiyaan mez par bikhri hain. Tum is aakhiri khat ke saath kya karoge?',
    kind: 'choice',
    choices: [
      {
        id: 'ch3_deliver_now',
        label: 'Station par khud jaakar uske haath mein khat rakhna.',
        poetInspiration: 'ghalib',
        toneTag: 'Fearless Devotion · +Ishq +Sukoon',
        responseText:
          'You fold the letter with a dried rose petal and step out into the pouring midnight rain.',
        zoyaReaction:
          'In your mind, her eyes already wait beneath the amber station lamp—hoping you will arrive.',
        eyeMoodAfter: 'warmth',
        delta: { ishq: 15, sukoon: 10 },
        unlockSherId: 'ghalib_wisaal',
      },
      {
        id: 'ch3_leave_door',
        label: 'Uske darwaze par khamoshi se khat chhod aana, bina aawaz diye.',
        poetInspiration: 'parveen',
        toneTag: 'Silent Sacrifice · +Dard +Sukoon',
        responseText:
          'Like fragrance left in an empty courtyard, you leave your heart on her doorstep so she will not see you break.',
        zoyaReaction:
          'Yet at the station, she still searches the crowd for your silhouette with wet eyes.',
        eyeMoodAfter: 'longing',
        delta: { dard: 12, sukoon: 10, ishq: 6 },
        unlockSherId: 'parveen_barish',
      },
      {
        id: 'ch3_keep_unsent',
        label: 'Khat apne paas rakhna—kuchh ishq adhoora reh kar amar hota hai.',
        poetInspiration: 'jaun',
        toneTag: 'Poetic Heartbreak · +Dard',
        responseText:
          'You tie the crimson ribbon tighter. Some confessions ache too deeply to hand over in the dark.',
        zoyaReaction:
          'Still, your footsteps carry you toward the railway platform—pulled by her unspoken gaze.',
        eyeMoodAfter: 'heartbreak',
        delta: { dard: 18, ishq: 5 },
        unlockSherId: 'jaun_rishta',
      },
    ],
  },

  // CHAPTER 4 — Jaun Elia
  {
    id: 'ch4_intro',
    chapterNumber: 4,
    chapterTitle: 'Aakhiri Train, Bheega Platform',
    chapterUrdu: 'آخری ٹرین، بھیگا پلیٹ فارم',
    sceneArt: 'station',
    eyeMood: 'heartbreak',
    featuredPoet: 'jaun',
    eyeSherId: 'jaun_nazdeek',
    speaker: 'Narrator',
    prose:
      'Dhund mein dooba purana railway platform. Ek akela peela lamp bheege pattharon par roshni gira raha hai. Train ki seeti goonjti hai—aur Zoya bheed se nikal kar tumhare bilkul paas aa khadi hoti hai.',
    subProse:
      'Her kohl is smudged faintly by rain and unshed tears. Jaun Elia’s sharp, tender ache fills the silence.',
    kind: 'dialogue',
  },
  {
    id: 'ch4_puzzle',
    chapterNumber: 4,
    chapterTitle: 'Aakhiri Train, Bheega Platform',
    chapterUrdu: 'آخری ٹرین، بھیگا پلیٹ فارم',
    sceneArt: 'station',
    eyeMood: 'heartbreak',
    featuredPoet: 'jaun',
    eyeSherId: 'jaun_nazdeek',
    speaker: 'Zoya',
    prose:
      'Zoya tumhara haath pakad kar bilkul qareeb aa jaati hai, jaise aakhiri baar har lamha mehsoos karna chahti ho. Tumhare honthon par Jaun Elia ka dard bhar aata hai…',
    kind: 'verse_puzzle',
    versePuzzle: {
      sherId: 'jaun_nazdeek',
      promptLine1: 'Bohat nazdeek aati ja rahi ho',
      promptLine2WithBlank: '_____ ka irada kar liya kya?',
      urduPromptWithBlank: '______ کا ارادہ کر لیا کیا؟',
      missingWord: 'Bichhadne',
      missingWordUrdu: 'بچھڑنے',
      options: [
        { word: 'Theharne', urdu: 'ٹھہرنے', hint: 'Staying forever' },
        { word: 'Roothne', urdu: 'روٹھنے', hint: 'Turning away in anger' },
        { word: 'Hansne', urdu: 'ہنسنے', hint: 'Smiling softly' },
        { word: 'Bichhadne', urdu: 'بچھڑنے', hint: 'Parting ways' },
      ],
      successNote:
        'A tear slips past her dark lashes. “Bichhadne ka irada nahi tha… par waqt itna bedard kyun hota hai?”',
      fallbackNote:
        'She whispers “Bichhadne…” and rests her forehead softly against your shoulder while the rain pours.',
      deltaOnMastery: { dard: 14, ishq: 14, sukoon: 8 },
      deltaOnRetry: { dard: 10, ishq: 6 },
    },
  },
  {
    id: 'ch4_interlude',
    chapterNumber: 4,
    chapterTitle: 'Baarish Ke Qatre — Dil Ki Sadaa',
    chapterUrdu: 'بارش کے قطرے، دل کی صدا',
    sceneArt: 'station',
    eyeMood: 'heartbreak',
    featuredPoet: 'jaun',
    eyeSherId: 'jaun_javedani',
    speaker: 'Whispers',
    prose:
      'Platform par tez baarish baras rahi hai. Har girti boond mein tumhari yaadon ke lafz chamak rahe hain—unhein thaam lo taaki ye kahani andhere mein na kho jaye.',
    kind: 'rain_interlude',
    rainInterlude: {
      title: 'Baarish Ke Qatre',
      subtitle: 'Catch the falling silver-gold raindrop whispers before the train departs',
      theme: 'raindrops',
      durationSec: 15,
      targetCount: 6,
      words: [
        { hinglish: 'Dard', urdu: 'درد', poet: 'jaun' },
        { hinglish: 'Ranjish', urdu: 'رنجش', poet: 'faraz' },
        { hinglish: 'Aatish', urdu: 'آتش', poet: 'ghalib' },
        { hinglish: 'Malal', urdu: 'ملال', poet: 'parveen' },
        { hinglish: 'Hijr', urdu: 'ہجر', poet: 'jaun' },
        { hinglish: 'Wisaal', urdu: 'وصال', poet: 'ghalib' },
        { hinglish: 'Khwaab', urdu: 'خواب', poet: 'faraz' },
      ],
      bonusSherId: 'jaun_dilkash',
    },
  },

  // CHAPTER 5 — Dawn & Culmination
  {
    id: 'ch5_puzzle',
    chapterNumber: 5,
    chapterTitle: 'Subah Ka Ujala — Aankhon Ka Faisla',
    chapterUrdu: 'صبح کا اجالا، آنکھوں کا فیصلہ',
    sceneArt: 'station',
    eyeMood: 'dawn',
    featuredPoet: 'faraz',
    eyeSherId: 'faraz_bichhde',
    speaker: 'Zoya',
    prose:
      'Engine ki aawaz tez hoti hai. Zoya darwaze par mud kar dekhti hai—uske haath mein tumhari di hui kitaab hai. Ahmad Faraz ka sabse dil ko chhu jaane wala sher hawaaon mein goonjta hai…',
    kind: 'verse_puzzle',
    versePuzzle: {
      sherId: 'faraz_bichhde',
      promptLine1: 'Ab ke hum bichhde to shayad kabhi _____ mein milein',
      promptLine2WithBlank: 'Jis tarah sookhe hue phool kitabon mein milein',
      urduPromptWithBlank: 'اب کے ہم بچھڑے تو شاید کبھی ______ میں ملیں',
      missingWord: 'khwabon',
      missingWordUrdu: 'خوابوں',
      options: [
        { word: 'shehron', urdu: 'شہروں', hint: 'Distant cities' },
        { word: 'khwabon', urdu: 'خوابوں', hint: 'Inside dreams' },
        { word: 'raaston', urdu: 'راستوں', hint: 'Winding roads' },
        { word: 'saayon', urdu: 'سایوں', hint: 'Fading shadows' },
      ],
      successNote:
        'A sunrise glow breaks through the storm clouds in her eyes. “Khwabon mein nahi… haqeeqat mein bhi milenge.”',
      fallbackNote:
        'She presses the book to her heart—“Khwabon mein milein…”—her eyes shining through the mist.',
      deltaOnMastery: { ishq: 16, sukoon: 16 },
      deltaOnRetry: { ishq: 8, sukoon: 8 },
    },
  },
  {
    id: 'ch5_final_choice',
    chapterNumber: 5,
    chapterTitle: 'Subah Ka Ujala — Aankhon Ka Faisla',
    chapterUrdu: 'صبح کا اجالا، آنکھوں کا فیصلہ',
    sceneArt: 'station',
    eyeMood: 'dawn',
    featuredPoet: 'ghalib',
    eyeSherId: 'ghalib_wisaal',
    speaker: 'Narrator',
    prose:
      'Aakhiri pal aa gaya hai. Train dheere se chalne lagi hai. Zoya ki aankhein tumse aakhiri sawaal poochh rahi hain—is mohabbat ka anjaam tumhare is ek faisle par tika hai.',
    kind: 'choice',
    choices: [
      {
        id: 'ch5_run_to_her',
        label: 'Train ke saath daud kar uska haath thaamna: “Main isi safar mein tumhare saath hoon.”',
        poetInspiration: 'ghalib',
        toneTag: 'Eternal Union · +Ishq +Sukoon',
        responseText:
          'You leap forward through the silver rain and catch her outstretched fingers—choosing devotion over every fear.',
        zoyaReaction:
          'Tears turn into radiant laughter in her eyes as she pulls you aboard into the golden dawn.',
        eyeMoodAfter: 'dawn',
        delta: { ishq: 20, sukoon: 20 },
        unlockSherId: 'ghalib_wisaal',
      },
      {
        id: 'ch5_promise_return',
        label: '“Agli baarish tak intezaar karna—main tumhare shehar aaunga, hamesha ke liye.”',
        poetInspiration: 'parveen',
        toneTag: 'Fragrant Devotion · +Sukoon +Ishq',
        responseText:
          'You press a fresh jasmine bud into her palm—a quiet promise that every monsoon will bring you home to her.',
        zoyaReaction:
          'She holds the flower near her kohl-lined eyes, smiling softly as dawn paints the sky amber.',
        eyeMoodAfter: 'warmth',
        delta: { sukoon: 18, ishq: 12, dard: 4 },
        unlockSherId: 'parveen_hawa',
      },
      {
        id: 'ch5_let_go_poetically',
        label: 'Muskurakar alvida kehna: “Kuchh kahaniyan adhoori reh kar shayari ban jaati hain.”',
        poetInspiration: 'jaun',
        toneTag: 'Timeless Heartbreak · +Dard',
        responseText:
          'You stand beneath the lone amber lamp with a gentle smile—letting her go without a single bitter word.',
        zoyaReaction:
          'She watches you until the mist claims the tracks, keeping your gaze alive inside every couplet she will ever read.',
        eyeMoodAfter: 'heartbreak',
        delta: { dard: 24, ishq: 8 },
        unlockSherId: 'jaun_rishta',
      },
    ],
  },
];

export const ENDINGS: Record<EndingId, EndingDefinition> = {
  wisaal: {
    id: 'wisaal',
    title: 'Wisaal — Dawn of Devotion',
    urduTitle: 'وصالِ یار — صبحِ محبت',
    subtitle: 'When devotion refuses to let distance write the final verse',
    poet: 'ghalib',
    sherId: 'ghalib_wisaal',
    epilogue:
      'Rain clears over the railway tracks as warm gold light spills across Zoya’s eyes. Two kulhad cups, a crimson-tied diary, and every sher of Ghalib and Faraz finally belong to a shared tomorrow.',
    eyeMood: 'dawn',
    sceneArt: 'rooftop',
  },
  rooh: {
    id: 'rooh',
    title: 'Mushaira-e-Rooh — Soulmate Resonance',
    urduTitle: 'مشاعرۂ روح — ہم نوا',
    subtitle: 'Every rhyme completed, every heartbeat understood without words',
    poet: 'faraz',
    sherId: 'faraz_aankh',
    epilogue:
      'Rarely do two souls listen so deeply that unfinished verses complete themselves between a glance and a breath. Zoya keeps your letters and her kohl-lined gaze forever lit with the poetry you wove together.',
    eyeMood: 'warmth',
    sceneArt: 'courtyard',
  },
  khushboo: {
    id: 'khushboo',
    title: 'Yaadon Ki Khushboo — Scent of Monsoon',
    urduTitle: 'یادوں کی خوشبو',
    subtitle: 'Tender longing that blooms anew with every first rain',
    poet: 'parveen',
    sherId: 'parveen_khushboo',
    epilogue:
      'Cities may stretch between you, yet whenever July clouds gather over old sandstone arches, the scent of mogra jasmine returns—and inside every dried flower pressed in her book, your story breathes on.',
    eyeMood: 'monsoon',
    sceneArt: 'letters',
  },
  hijr: {
    id: 'hijr',
    title: 'Hijr Ka Dard — The Immortal Heartbreak',
    urduTitle: 'ہجر کا درد',
    subtitle: 'Some loves are too vast for happy endings—so they become eternal shayari',
    poet: 'jaun',
    sherId: 'jaun_nazdeek',
    epilogue:
      'The train fades into silver mist beneath the lone station lamp. You walk home carrying the quiet ache that turned Jaun Elia and Ghalib’s sorrow into immortality—knowing her eyes will shine in every verse you ever write.',
    eyeMood: 'heartbreak',
    sceneArt: 'station',
  },
};
