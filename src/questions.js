/* Shared by the browser (index.html) and by Node (generate-card-images.js).
   l = label, e = emoji (fallback if the photo is missing), s = small text,
   p = phrase for the husband portrait prompt,
   ip = full prompt subject for the card photo (optional, overrides q.card)
   q.card = template for card photos, {l} = label, {p} = phrase */
const QUESTIONS = [
  { key:"nationality", q:"What nationality would you like your future husband to be?",
    card:"portrait photo of a handsome adult {l} man with a friendly smile, typical features of a man from {l}", opts:[
    {l:"Moroccan",e:"🇲🇦"},{l:"Algerian",e:"🇩🇿"},{l:"Tunisian",e:"🇹🇳"},{l:"Egyptian",e:"🇪🇬"},
    {l:"Lebanese",e:"🇱🇧"},{l:"Turkish",e:"🇹🇷"},{l:"Spanish",e:"🇪🇸"},{l:"French",e:"🇫🇷"},
    {l:"Italian",e:"🇮🇹"},{l:"Saudi",e:"🇸🇦"}]},
  { key:"skin", q:"What skin tone should he have?",
    card:"close-up portrait photo of a handsome adult man with {p} skin tone, neutral background", opts:[
    {l:"Fair",e:"🙂",p:"fair"},{l:"Wheat",e:"🙂",p:"light wheat"},{l:"Olive",e:"🙂",p:"olive"},
    {l:"Tan",e:"🙂",p:"tan"},{l:"Brown",e:"🙂",p:"brown"},{l:"Dark",e:"🙂",p:"dark brown"}]},
  { key:"height", q:"How tall should he be?",
    card:"full-body photo of a {p} adult man standing next to a standard door frame for scale, neutral background", opts:[
    {l:"Short",e:"🧍",s:"under 1.70 m",p:"short"},{l:"Average",e:"🧍‍♂️",s:"1.70 – 1.80 m",p:"average height"},
    {l:"Tall",e:"🏀",s:"1.80 – 1.90 m",p:"tall"},{l:"Very tall",e:"🦒",s:"over 1.90 m",p:"very tall"}]},
  { key:"age", q:"How old should he be?",
    card:"portrait photo of a handsome man aged {p}, friendly smile", opts:[
    {l:"25 – 28",e:"🧑",p:"27"},{l:"29 – 33",e:"👨",p:"31"},{l:"34 – 38",e:"🧔",p:"36"},{l:"39 or more",e:"👴",p:"42"}]},
  { key:"hairstyle", q:"What hairstyle should he have?",
    card:"portrait photo of a handsome adult man with {p} hair", opts:[
    {l:"Short and neat",e:"💇‍♂️",p:"short neat"},{l:"Wavy",e:"🌊",p:"wavy medium-length"},{l:"Curly",e:"🌀",p:"curly"},
    {l:"Slicked back",e:"😎",p:"slicked back"},{l:"Long, tied up",e:"🧑‍🦱",p:"long tied-up"},
    {l:"Bald",e:"🥚",p:"bald",ip:"portrait photo of a handsome adult man with a shaved bald head"}]},
  { key:"haircolor", q:"What hair color?",
    card:"portrait photo of a handsome adult man with {p} hair", opts:[
    {l:"Black",e:"⚫",p:"black"},{l:"Dark brown",e:"🟤",p:"dark brown"},{l:"Light brown",e:"🟫",p:"light brown"},
    {l:"Blond",e:"🟡",p:"blond"},{l:"Salt and pepper",e:"⚪",p:"salt and pepper"}]},
  { key:"eyes", q:"What eye color?",
    card:"extreme close-up photo of a man's eyes, {p} irises, sharp focus", opts:[
    {l:"Black",e:"⚫",p:"dark black"},{l:"Brown",e:"🟤",p:"brown"},{l:"Hazel",e:"🟠",p:"hazel"},
    {l:"Green",e:"🟢",p:"green"},{l:"Blue",e:"🔵",p:"blue"}]},
  { key:"facial", q:"Beard or no beard?",
    card:"portrait photo of a handsome adult man, {p}", opts:[
    {l:"Clean shaven",e:"🙂",p:"clean shaven"},{l:"Light stubble",e:"😏",p:"light stubble"},
    {l:"Short beard",e:"🧔‍♂️",p:"a neatly trimmed short beard"},{l:"Full beard",e:"🧔",p:"a full thick beard"},
    {l:"Mustache",e:"👨‍🦰",p:"a mustache"}]},
  { key:"build", q:"What body type?",
    card:"photo of a handsome adult man with a {p} build, upper body, wearing a fitted t-shirt", opts:[
    {l:"Slim",e:"🕴️",p:"slim"},{l:"Athletic",e:"🏃",p:"athletic"},{l:"Muscular",e:"💪",p:"muscular"},
    {l:"Average",e:"🙋‍♂️",p:"average"},{l:"Cuddly",e:"🧸",p:"slightly stocky, cuddly"}]},
  { key:"style", q:"How should he dress?",
    card:"photo of a handsome adult man wearing {p}, upper body, neutral background", opts:[
    {l:"Classic suit",e:"🤵",p:"a tailored classic suit"},{l:"Smart casual",e:"👔",p:"a smart casual shirt and jacket"},
    {l:"Streetwear",e:"🧢",p:"modern streetwear"},{l:"Sporty",e:"🏅",p:"sportswear"},
    {l:"Traditional outfit",e:"🕌",p:"an elegant traditional outfit from his country"}]},
  { key:"job", q:"What should his job be?",
    card:"photo of a handsome adult man as {p}, at work", opts:[
    {l:"Doctor",e:"🩺",p:"a doctor in a white coat with a stethoscope"},{l:"Engineer",e:"🛠️",p:"an engineer holding blueprints"},
    {l:"Businessman",e:"💼",p:"a businessman with a briefcase"},{l:"Pilot",e:"✈️",p:"an airline pilot in uniform"},
    {l:"Architect",e:"📐",p:"an architect with a model building"},{l:"Chef",e:"👨‍🍳",p:"a chef in a chef jacket"},
    {l:"Teacher",e:"📚",p:"a teacher with books"},{l:"Athlete",e:"⚽",p:"a professional athlete"}]},
  { key:"living", q:"What living standard do you dream of?",
    card:"photo of a happy adult man {p}", opts:[
    {l:"Simple and peaceful",e:"🏡",p:"in front of a cozy modest house with a garden"},
    {l:"Comfortable",e:"🚗",p:"next to a nice modern family car"},
    {l:"Rich",e:"🏖️",p:"in front of a luxury villa with a pool"},
    {l:"Billionaire",e:"🛥️",p:"on the deck of a luxury yacht"}]},
  { key:"personality", q:"What personality should he have?",
    card:"portrait photo of a handsome adult man {p}", opts:[
    {l:"Funny",e:"😂",p:"laughing with a big warm smile"},{l:"Romantic",e:"🌹",p:"with a warm loving gaze and a soft smile"},
    {l:"Calm",e:"🧘",p:"with a calm gentle smile"},{l:"Adventurous",e:"🧗",p:"with an adventurous confident grin"},
    {l:"Ambitious",e:"🚀",p:"with a confident determined look"},{l:"Protective",e:"🛡️",p:"with a strong reassuring expression"}]},
  { key:"love", q:"How should he show his love?", card:"photo of a man", opts:[
    {l:"Sweet words",e:"💌",ip:"photo of a handsome man smiling warmly while handing over a handwritten love letter"},
    {l:"Surprise gifts",e:"🎁",ip:"photo of a handsome man smiling and holding a beautifully wrapped gift with a bow"},
    {l:"Quality time",e:"⏳",ip:"photo of a handsome man and a woman talking and laughing together at a cafe table"},
    {l:"Helping at home",e:"🧹",ip:"photo of a handsome man cheerfully folding laundry at home"},
    {l:"Hugs",e:"🤗",ip:"photo of a handsome man giving a warm hug to a woman, both smiling, family friendly"}]},
  { key:"hobby", q:"What is his favorite hobby?", card:"photo of a man", opts:[
    {l:"Traveling",e:"🧳",ip:"photo of a handsome man with a backpack and suitcase at an airport, smiling"},
    {l:"Football",e:"⚽",ip:"photo of a handsome man playing football on a pitch"},
    {l:"Music",e:"🎸",ip:"photo of a handsome man playing an acoustic guitar"},
    {l:"Gaming",e:"🎮",ip:"photo of a handsome man playing video games with a controller, living room"},
    {l:"Reading",e:"📖",ip:"photo of a handsome man reading a book in an armchair"},
    {l:"Photography",e:"📷",ip:"photo of a handsome man holding a professional camera outdoors"}]},
  { key:"cooking", q:"Can he cook?", card:"photo of a man", opts:[
    {l:"Master chef",e:"🍲",ip:"photo of a handsome man proudly cooking a gourmet dish in a modern kitchen"},
    {l:"Makes a great tea",e:"🍵",ip:"photo of a handsome man pouring traditional mint tea from a silver teapot"},
    {l:"Only eggs",e:"🍳",ip:"photo of a handsome man awkwardly frying eggs in a pan, funny expression"},
    {l:"Orders delivery",e:"🛵",ip:"photo of a handsome man opening his door to a food delivery bag, smiling"}]},
  { key:"kids", q:"How many kids do you both want?", card:"photo", opts:[
    {l:"None",e:"🌴",ip:"photo of a happy couple relaxing on a tropical beach, adults only"},
    {l:"One",e:"👶",ip:"photo of a happy father holding a baby"},
    {l:"Two",e:"👨‍👩‍👧‍👦",ip:"photo of a happy father with two young children playing in a park"},
    {l:"Three or more",e:"🏠",ip:"photo of a happy father with three children laughing together at home"}]},
  { key:"home", q:"Where would you live together?", card:"photo", opts:[
    {l:"Marrakesh",e:"🕌",ip:"photo of a street in the Marrakesh medina with red walls and a couple walking"},
    {l:"A big city abroad",e:"🌆",ip:"photo of a modern big city skyline at sunset with people on a rooftop terrace"},
    {l:"By the sea",e:"🌊",ip:"photo of a white house by the sea with a couple on the terrace"},
    {l:"In the mountains",e:"🏔️",ip:"photo of a cozy wooden chalet in snowy mountains with a couple outside"},
    {l:"Countryside",e:"🌾",ip:"photo of a farmhouse in green countryside with a couple walking"}]},
  { key:"date", q:"What would be your perfect first date?", card:"photo", opts:[
    {l:"Dinner by candlelight",e:"🕯️",ip:"photo of a man and a woman at a romantic candlelit dinner table, smiling"},
    {l:"Coffee and a long walk",e:"☕",ip:"photo of a man and a woman walking with coffee cups in a pretty city street"},
    {l:"Road trip",e:"🛣️",ip:"photo of a man driving a car with a woman laughing next to him on a scenic road"},
    {l:"Beach sunset",e:"🌅",ip:"photo of a man and a woman watching the sunset together on the beach"},
    {l:"Amusement park",e:"🎡",ip:"photo of a man and a woman laughing in front of a ferris wheel at an amusement park"}]},
  { key:"pet", q:"Which pet will join your family?", card:"photo of a man", opts:[
    {l:"A dog",e:"🐶",p:"with a friendly dog beside him",ip:"photo of a handsome man smiling and petting a friendly golden retriever"},
    {l:"A cat",e:"🐱",p:"holding a cat",ip:"photo of a handsome man smiling and holding a cat"},
    {l:"A horse",e:"🐴",p:"next to a beautiful horse",ip:"photo of a handsome man standing next to a beautiful horse in a field"},
    {l:"No pet",e:"🚫",p:"",ip:"photo of a handsome man relaxing on a clean sofa in a tidy living room, no animals"}]}
];
if (typeof module !== 'undefined') module.exports = QUESTIONS;
