'use strict';
/* Draw & Guess — original vanilla JS + Canvas + PeerJS WebRTC. No framework. */
const $=id=>document.getElementById(id);
/* Medium difficulty only: specific enough to be interesting, still drawable. */
const WORDS=["telescope", "waterfall", "skateboard", "lighthouse", "penguin", "helicopter", "volcano", "treasure", "castle", "rainbow", "astronaut", "basketball", "butterfly", "campfire", "chocolate", "dinosaur", "elephant", "firetruck", "giraffe", "hamburger", "iceberg", "jellyfish", "kangaroo", "keyboard", "mermaid", "mountain", "necklace", "notebook", "octopus", "pirate", "rocket", "sandwich", "snowman", "spider", "submarine", "toothbrush", "umbrella", "unicorn", "vampire", "wizard", "yacht", "avocado", "backpack", "baseball", "birthday cake", "blender", "bridge", "cactus", "camera", "candle", "carousel", "caterpillar", "chessboard", "chimney", "circus", "coconut", "compass", "computer", "cookie jar", "cowboy", "crocodile", "crown", "cupcake", "curtain", "desert island", "diamond", "dolphin", "donut", "dragon", "drum set", "eagle", "earring", "elevator", "escalator", "factory", "fairy", "feather", "ferris wheel", "firefly", "fireworks", "fish tank", "fishing rod", "flamingo", "flashlight", "flower pot", "football", "forest", "fountain", "fruit basket", "galaxy", "garden gnome", "ghost ship", "gingerbread", "glacier", "goldfish", "golf cart", "gorilla", "guitar", "hammock", "handbag", "hang glider", "harmonica", "headphones", "helmet", "hippopotamus", "honeycomb", "hospital", "hot air balloon", "ice cream cone", "igloo", "island", "jet ski", "jigsaw puzzle", "juice box", "jungle", "koala", "ladybug", "laptop", "laundry", "lightning", "lollipop", "mailbox", "microscope", "monkey bars", "moon landing", "motorcycle", "mountain cabin", "mushroom", "onion rings", "ostrich", "palace", "pancake", "parachute", "parrot", "party hat", "passport", "peacock", "peanut", "picnic basket", "piggy bank", "pilot", "pirate ship", "pizza slice", "playground", "popcorn", "postman", "pumpkin", "puppet", "pyramid", "queen bee", "rabbit hole", "raincoat", "refrigerator", "reindeer", "restaurant", "rhinoceros", "robot", "rocket ship", "roller coaster", "rowboat", "safari", "satellite", "scarecrow", "school bus", "scorpion", "seashell", "shark", "shipwreck", "shopping cart", "skeleton", "sled dog", "snow globe", "snowboard", "soccer ball", "space station", "spider web", "squirrel", "stadium", "starfish", "suitcase", "sunflower", "sunglasses", "superhero", "surfboard", "sushi roll", "swimming pool", "swordfish", "television", "thermometer", "thunderstorm", "tiger", "toaster", "toilet paper", "tornado", "tortoise", "traffic light", "train station", "treasure chest", "treehouse", "tricycle", "trombone", "trophy", "trumpet", "turtle", "underwater", "vacuum cleaner", "vegetable garden", "violin", "volcano eruption", "waffle", "washing machine", "watermelon", "wedding cake", "whale shark", "wheelbarrow", "windmill", "winter coat", "witch hat", "wooden bridge", "xylophone", "yard sale", "zebra crossing", "zombie", "anchor", "balloon", "bicycle", "binoculars", "birthday", "blanket", "bracelet", "broomstick", "bucket", "campfire tent", "canoe", "carrot cake", "cartoon", "catapult", "chainsaw", "champagne", "chandelier", "cheeseburger", "chicken coop", "chocolate cake", "christmas tree", "climbing wall", "clock tower", "cloud", "coffee cup", "comet", "cookie", "cornfield", "costume", "crane", "crayons", "cricket", "cupboard", "curtain rod", "dandelion", "dartboard", "detective", "dinner table", "disco ball", "dog house", "dollhouse", "doorbell", "drumstick", "duck pond", "dumbbell", "earphones", "earthquake", "easel", "egg carton", "electric guitar", "elephant trunk", "elevator door", "emerald", "envelope", "exercise bike", "eyeglasses", "fairground", "feather duster", "fence", "ferry boat", "fire alarm", "fireplace", "fire station", "fish bowl", "fishing boat", "flag pole", "flower garden", "football goal", "forest path", "fortune cookie", "fountain pen", "freezer", "fridge magnet", "frog pond", "fruit salad", "garbage truck", "garden hose", "gas station", "gemstone", "ghost", "gift box", "giraffe neck", "globe", "gloves", "goalkeeper", "gold medal", "golf club", "gorilla mask", "grand piano", "grape vine", "grasshopper", "greenhouse", "guitar pick", "hair dryer", "halloween mask", "hamster wheel", "handcuffs", "hanging plant", "harbor", "hat rack", "headband", "helicopter pad", "helmet visor", "hiking trail", "hippo", "homework", "honey jar", "hospital bed", "hot chocolate", "houseboat", "ice cube tray", "ice rink", "ice skater", "igloo door", "ink bottle", "insect net", "island beach", "jacket pocket", "jam jar", "jet plane", "jewelry box", "jigsaw", "jogging shoes", "jukebox", "jungle gym", "kangaroo pouch", "ketchup bottle", "kettle", "keychain", "kite string", "kitchen sink", "koala bear", "ladder rung", "lamp shade", "lantern", "laundry basket", "lawn mower", "lemonade stand", "library card", "life jacket", "light bulb", "lighthouse beam", "limousine", "lion mane", "lipstick", "lobster", "locker", "luggage", "magic wand", "magnet", "magnifying glass", "mailbox flag", "makeup brush", "mango tree", "maple leaf", "marble run", "march band", "mattress", "measuring tape", "medicine bottle", "megaphone", "melon slice", "mermaid tail", "microwave", "milkshake", "mirror", "mobile phone", "monkey", "mop bucket", "motorbike", "mountain bike", "movie camera", "muffin tray", "museum", "mushroom soup", "music box", "mustache", "necklace chain", "needle", "netball", "night sky", "ninja star", "noodle bowl", "notebook page", "nutcracker", "ocean wave", "office chair", "oil painting", "olive branch", "onion", "open book", "orange juice", "orchard", "ostrich egg", "oven mitt", "owl eyes", "oyster shell", "paddle boat", "paint brush", "pajamas", "palm tree", "pancake stack", "paper plane", "parachute jump", "parking meter", "parrot feather", "party balloon", "passport stamp", "pasta bowl", "peach tree", "peacock feather", "peanut butter", "pearl necklace", "pedal boat", "pelican", "pencil case", "penguin chick", "pepper mill", "perfume bottle", "pet shop", "phone booth", "photo album", "piano keys", "picnic blanket", "piggy bank coin", "pilot hat", "pineapple", "pine cone", "ping pong", "pink flamingo", "pirate flag", "pizza oven", "planet", "plant pot", "playground slide", "pliers", "plum tree", "pocket watch", "polar bear", "police car", "popcorn bucket", "post office", "potato chips", "power drill", "present box", "pretzel", "princess crown", "printer", "propeller", "pudding cup", "pumpkin pie", "puppet show", "purple grape", "puzzle piece", "pyramid top", "queen crown", "quilt blanket", "rabbit ears", "race car", "radio tower", "railway track", "rain boots", "rainbow fish", "raincoat hood", "raisin box", "ramen bowl", "raspberry", "ratatouille", "reading lamp", "record player", "red panda", "referee whistle", "refrigerator door", "remote control", "restaurant menu", "rhino horn", "ribbon", "rice bowl", "river boat", "road sign", "robot arm", "rock climbing", "rocket launch", "roller skates", "roof tiles", "rope ladder", "rose garden", "rowing boat", "rubber duck", "rugby ball", "saddle", "safari hat", "sailboat", "salad bowl", "sand castle", "sandwich shop", "satellite dish", "sausage roll", "saxophone", "scarecrow hat", "school bag", "school bus stop", "science lab", "scissors", "scorpion tail", "scuba diver", "seagull", "seashell necklace", "sea turtle", "secret door", "seed packet", "seesaw", "shampoo bottle", "shark fin", "sheep farm", "shell", "ship anchor", "shopping bag", "shovel", "silver coin", "singing bird", "sink faucet", "skate park", "skateboard ramp", "skeleton key", "ski lift", "skipping rope", "skydiver", "sleeping bag", "slice of cake", "sliding door", "slippers", "small boat", "snail shell", "snake charmer", "snow angel", "snowball fight", "snowboard boots", "snowflake", "snow globe base", "snowman hat", "soap bubbles", "soccer goal", "sock puppet", "soda can", "sofa cushion", "solar panel", "soldier", "sombrero", "songbook", "soup bowl", "space helmet", "space rocket", "spaghetti", "spatula", "speed boat", "spider web corner", "spinach leaf", "spinning top", "sponge cake", "sports car", "spotlight", "spring flower", "sprinkler", "square dance", "squirrel tail", "stadium lights", "stage curtain", "staircase", "stamp collection", "starfish arm", "statue", "steam train", "steering wheel", "stethoscope", "sticker book", "stone bridge", "stop sign", "storm cloud", "straw hat", "strawberry cake", "street lamp", "string lights", "striped shirt", "student desk", "submarine window", "suitcase handle", "summer hat", "sun hat", "sunflower field", "sunglasses case", "sunrise", "sunset beach", "superhero cape", "surfboard fin", "sushi plate", "swan lake", "sweater", "sweet corn", "swimming cap", "swimming goggles", "swing set", "sword shield", "syringe", "table lamp", "table tennis", "taco truck", "tailor shop", "tambourine", "tank top", "tap dancer", "tea cup", "teacher desk", "teapot", "teddy bear", "telephone booth", "telescope lens", "television remote", "tennis racket", "tent peg", "test tube", "thanksgiving dinner", "theater mask", "thermometer tube", "thinking cap", "thunder cloud", "ticket booth", "tidal wave", "tie dye shirt", "tiger stripes", "time machine", "tin can telephone", "tiny house", "tissue box", "toaster oven", "today newspaper", "toilet brush", "tomato soup", "tool box", "tooth fairy", "toothpaste tube", "top hat", "tornado cloud", "tortoise shell", "totem pole", "tour bus", "towel rack", "toy train", "tractor wheel", "traffic cone", "traffic light pole", "train carriage", "train track", "tram car", "trash can", "travel bag", "treasure map", "tree branch", "tree house ladder", "triangle ruler", "tricycle wheel", "trolley cart", "trombone slide", "trophy cup", "tropical island", "truck driver", "trumpet horn", "tug boat", "tulip flower", "tunnel", "turkey dinner", "turtle shell", "tv antenna", "twin beds", "typewriter", "umbrella stand", "underwater cave", "unicorn horn", "uniform cap", "upside down cake", "vacuum hose", "valentine card", "valley", "vanilla ice cream", "vase flowers", "vegetable basket", "velvet curtain", "vending machine", "vent fan", "violin bow", "volcano ash", "volleyball net", "voting booth", "waffle iron", "wagon wheel", "walking stick", "wall clock", "walnut tree", "wardrobe", "warship", "washing line", "watch strap", "water bottle", "waterfall pool", "water gun", "watering can", "watermelon slice", "wave pool", "wax candle", "weather vane", "wedding dress", "wedding ring", "weight lifting", "wheelbarrow wheel", "whistle", "whiteboard", "wildflower", "wind chime", "window box", "window curtain", "windmill blades", "wind sock", "wine glass", "winter boots", "winter gloves", "wire fence", "wishbone", "witch broom", "wizard hat", "wolf howl", "wooden chair", "wooden spoon", "wool scarf", "work bench", "world globe", "worm farm", "wrapping paper", "wreath", "wrench", "yacht sail", "yarn ball", "yellow taxi", "yoga mat", "yogurt cup", "yoyo string", "zebra stripes", "zipper jacket", "zoo gate"];
const EASY_WORDS=["cat","dog","sun","moon","star","fish","bird","tree","flower","house","car","bus","train","boat","ball","book","cup","hat","shoe","sock","egg","milk","cake","apple","banana","orange","mango","grapes","lemon","carrot","potato","tomato","onion","bread","pizza","burger","ice cream","candy","cookie","chair","table","bed","door","window","key","clock","phone","bag","box","pen","pencil","kite","balloon","umbrella","glasses","watch","ring","crown","heart","smile","hand","eye","nose","ear","foot","hair","baby","king","queen","ghost","robot","tiger","lion","bear","frog","snake","duck","pig","cow","horse","sheep","goat","monkey","elephant","rabbit","turtle","butterfly","bee","ant","spider","cloud","rain","snow","fire","water","river","sea","mountain","beach","island","bridge","road","park","school","hospital","shop","farm","garden","rainbow","rocket","plane","cycle","guitar","drum","piano","camera","tv","lamp","fan","fridge","spoon","plate","bottle","toothbrush","soap","towel","shirt","pants","dress","jacket","gloves","scarf"];
const WORDS_BY_LANGUAGE={
English:WORDS,
Hindi:["doorbeen", "jharna", "skateboard", "prakash stambh", "penguin", "helicopter", "jwala mukhi", "khazana", "kila", "indradhanush", "antariksh yatri", "basketball", "titli", "shivir aag", "chocolate", "dinosaur", "haathi", "aag bujhane wali gaadi", "jiraf", "hamburger", "him shila", "jelly machli", "kangaroo", "keyboard", "jalpari", "pahad", "haar", "notebook", "octopus", "samudri daku", "rocket", "sandwich", "barf ka putla", "makdi", "pandonbi", "toothbrush", "chhata", "unicorn", "pishach", "jadugar", "naav", "avocado", "basta", "baseball", "janamdin cake", "mixer", "pul", "nagfani", "camera", "mombatti", "mela jhula", "illi", "shatranj", "chimni", "sarkas", "nariyal", "compass", "computer", "biskut ka dibba", "charwaha", "magarmachh", "mukut", "cupcake", "parda", "registan dweep", "heera", "dolphin", "donut", "ajgar", "dhol", "baaz", "kaan ki baali", "lift", "seedhi chalne wali", "karkhana", "pari", "pankh", "bada jhula", "jugnu", "aatishbazi", "machli ghar", "machli pakadne ki chhad", "rajhans", "torch", "phool ka gamla", "football", "jangal", "fawwara"],
Spanish:["telescopio", "cascada", "monopatin", "faro", "pinguino", "helicoptero", "volcan", "tesoro", "castillo", "arcoiris", "astronauta", "baloncesto", "mariposa", "fogata", "chocolate", "dinosaurio", "elefante", "camion de bomberos", "jirafa", "hamburguesa", "iceberg", "medusa", "canguro", "teclado", "sirena", "montana", "collar", "cuaderno", "pulpo", "pirata", "cohete", "sandwich", "muneco de nieve", "arana", "submarino", "cepillo de dientes", "paraguas", "unicornio", "vampiro", "mago", "yate", "aguacate", "mochila", "beisbol", "pastel de cumpleanos", "licuadora", "puente", "cactus", "camara", "vela", "carrusel", "oruga", "tablero de ajedrez", "chimenea", "circo", "coco", "brujula", "computadora", "vaquero", "cocodrilo", "corona", "magdalena", "cortina", "isla desierta", "diamante", "delfin", "donut", "dragon"],
French:["telescope", "cascade", "skateboard", "phare", "pingouin", "helicoptere", "volcan", "tresor", "chateau", "arc-en-ciel", "astronaute", "basketball", "papillon", "feu de camp", "chocolat", "dinosaure", "elephant", "camion de pompiers", "girafe", "hamburger", "iceberg", "meduse", "kangourou", "clavier", "sirene", "montagne", "collier", "cahier", "pieuvre", "pirate", "fusee", "sandwich", "bonhomme de neige", "araignee", "sous-marin", "brosse a dents", "parapluie", "licorne", "vampire", "magicien", "yacht", "avocat", "sac a dos", "baseball", "gateau anniversaire", "mixeur", "pont", "cactus", "camera", "bougie", "manege", "chenille", "echiquier", "cheminee", "cirque", "noix de coco", "boussole", "ordinateur", "cowboy", "crocodile", "couronne", "cupcake", "rideau", "ile deserte", "diamant", "dauphin", "beignet", "dragon"],
German:["teleskop", "wasserfall", "skateboard", "leuchtturm", "pinguin", "hubschrauber", "vulkan", "schatz", "schloss", "regenbogen", "astronaut", "basketball", "schmetterling", "lagerfeuer", "schokolade", "dinosaurier", "elefant", "feuerwehrauto", "giraffe", "hamburger", "eisberg", "qualle", "kaenguru", "tastatur", "meerjungfrau", "berg", "halskette", "notizbuch", "oktopus", "pirat", "rakete", "sandwich", "schneemann", "spinne", "u-boot", "zahnbuerste", "regenschirm", "einhorn", "vampir", "zauberer", "yacht", "avocado", "rucksack", "baseball", "geburtstagskuchen", "mixer", "bruecke", "kaktus", "kamera", "kerze", "karussell", "raupe", "schachbrett", "schornstein", "zirkus", "kokosnuss", "kompass", "computer", "cowboy", "krokodil", "krone", "cupcake", "vorhang", "einsame insel", "diamant", "delfin", "donut", "drache"],
Portuguese:["telescopio", "cachoeira", "skate", "farol", "pinguim", "helicoptero", "vulcao", "tesouro", "castelo", "arco-iris", "astronauta", "basquete", "borboleta", "fogueira", "chocolate", "dinossauro", "elefante", "caminhao de bombeiros", "girafa", "hamburguer", "iceberg", "agua-viva", "canguru", "teclado", "sereia", "montanha", "colar", "caderno", "polvo", "pirata", "foguete", "sanduiche", "boneco de neve", "aranha", "submarino", "escova de dentes", "guarda-chuva", "unicornio", "vampiro", "mago", "iate", "abacate", "mochila", "beisebol", "bolo de aniversario", "liquidificador", "ponte", "cacto", "camera", "vela", "carrossel", "lagarta", "tabuleiro de xadrez", "chamine", "circo", "coco", "bussola", "computador", "cowboy", "crocodilo", "coroa", "cupcake", "cortina", "ilha deserta", "diamante", "golfinho", "donut", "dragao"],
Italian:["telescopio", "cascata", "skateboard", "faro", "pinguino", "elicottero", "vulcano", "tesoro", "castello", "arcobaleno", "astronauta", "basket", "farfalla", "falo", "cioccolato", "dinosauro", "elefante", "camion dei pompieri", "giraffa", "hamburger", "iceberg", "medusa", "canguro", "tastiera", "sirena", "montagna", "collana", "quaderno", "polpo", "pirata", "razzo", "panino", "pupazzo di neve", "ragno", "sottomarino", "spazzolino", "ombrello", "unicorno", "vampiro", "mago", "yacht", "avocado", "zaino", "baseball", "torta di compleanno", "frullatore", "ponte", "cactus", "macchina fotografica", "candela", "giostra", "bruco", "scacchiera", "camino", "circo", "cocco", "bussola", "computer", "cowboy", "coccodrillo", "corona", "cupcake", "tenda", "isola deserta", "diamante", "delfino", "ciambella", "drago"],
};
const COLOURS=['#ffffff','#c0c0c0','#808080','#000000','#ff0000','#ff7f00','#ffff00','#00c000','#00b0f0','#0040ff','#8000ff','#ff00bf','#a0522d','#ffe0bd','#f4c2c2','#ffb347','#fffacd','#90ee90','#add8e6','#b19cd9','#ffc0cb','#8b4513','#006400','#000080','#4b0082','#ffd700'];
const FACE=['#ffd9a0','#f1c27d','#e0ac69','#c68642','#8d5524','#ffe0bd'];
const AVBG=['#dff1ff','#ffe3ec','#e6ffe3','#fff3c4','#eadcff','#d9f7f2'];
const store={
  get(k,d){try{const v=localStorage.getItem('dg2_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('dg2_'+k,JSON.stringify(v))}catch(e){}}
};
function randCode(n){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<n;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
/* All user-visible codes are short: 5 characters, no prefix, no dash.
   Old long codes normalise to the same short code (first 5 of the old suffix),
   so a code shared before this update still maps to that player. */
function normalizeShortCode(input){
  let c=String(input||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(c.length>5&&c.startsWith('DG'))c=c.slice(2);
  if(c.length>5)c=c.slice(0,5);
  return c;
}
function legacySuffix(input){
  const c=String(input||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(c.length===8&&c.startsWith('DG'))return c.slice(2);
  if(c.length===6)return c;
  return '';
}
function isShortCode(c){return /^[A-Z0-9]{5}$/.test(String(c||''))}
/* UID is NUMBERS ONLY: 5 digits, displayed as digits only.
   (Room code is separate and unchanged.) */
function isNumericUid(c){return /^[0-9]{5}$/.test(String(c||''))}
function randNumericUid(){return String(10000+Math.floor(Math.random()*90000))}
let myName=String(store.get('name','')||'').trim();
/* Identity popup shows ONLY until username/avatar are set once.
   Existing users with a saved username count as already set. */
let identitySet=!!store.get('identitySet',false)||!!myName;
if(identitySet)store.set('identitySet',true);
let avatar=store.get('avatar',{face:0,eyes:0,mouth:0,hat:0,bg:0});
let friendCode=store.get('friendCode','');
let legacyFriendCode=store.get('legacyFriendCode','');
if(!isNumericUid(friendCode)){
  // Migrate any old letter UID to a new numeric UID. Keep the old code as a
  // hidden presence alias so invites sent to the old UID still reach us.
  const old=normalizeShortCode(friendCode);
  if(isShortCode(old))legacyFriendCode=old;
  else legacyFriendCode=legacySuffix(friendCode)||legacyFriendCode;
  friendCode=randNumericUid();
  store.set('friendCode',friendCode);
  if(legacyFriendCode)store.set('legacyFriendCode',legacyFriendCode);
}
let friends=store.get('friends',[]); // {code,name,legacyCode?}
{ // migrate saved friends to short codes, de-dupe
  const seen=new Set(),migrated=[];
  (Array.isArray(friends)?friends:[]).forEach(f=>{
    if(!f)return;
    const code=normalizeShortCode(f.code);
    if(!isShortCode(code)||seen.has(code))return;
    seen.add(code);
    const legacy=f.legacyCode||legacySuffix(f.code);
    const entry={code:code,name:f.name||'Friend'};
    if(f.avatar)entry.avatar=f.avatar;
    if(legacy&&legacy!==code)entry.legacyCode=legacy;
    migrated.push(entry);
  });
  friends=migrated;store.set('friends',friends);
}
let volume=store.get('volume',100), muted=store.get('muted',false);
if(volume<50){volume=100;store.set('volume',100)} /* purana dheema volume reset: sound sunai de */
let voiceAnnouncements=store.get('voiceAnnouncements',true);
let musicVolume=store.get('musicVolume',0), aiDifficulty=store.get('aiDifficulty','medium');
let mutedPlayers=new Set(store.get('mutedPlayers',[]));
let mySessionId=store.get('sessionId','');
if(!mySessionId){mySessionId='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);store.set('sessionId',mySessionId)}
/* Refresh auto-rejoin: remember the active room for this tab session. */
function saveActiveRoomSession(host){try{sessionStorage.setItem('dg2_activeRoom',JSON.stringify({code:roomCode,host:!!host,ts:Date.now()}))}catch(e){}}
function clearActiveRoomSession(){try{sessionStorage.removeItem('dg2_activeRoom')}catch(e){}}
function loadActiveRoomSession(){try{const v=JSON.parse(sessionStorage.getItem('dg2_activeRoom')||'null');
  if(v&&isShortCode(normalizeShortCode(v.code))&&Date.now()-v.ts<2*60*60*1000)return v}catch(e){}return null}

function avatarSVG(a,size){
  a=a||avatar;const face=FACE[a.face%FACE.length],bg=AVBG[a.bg%AVBG.length];
  const eyes=[`<circle cx="38" cy="46" r="5" fill="#222"/><circle cx="62" cy="46" r="5" fill="#222"/>`,
    `<circle cx="38" cy="46" r="7" fill="#fff"/><circle cx="38" cy="46" r="3" fill="#222"/><circle cx="62" cy="46" r="7" fill="#fff"/><circle cx="62" cy="46" r="3" fill="#222"/>`,
    `<path d="M30 46q8-8 16 0M54 46q8-8 16 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    `<text x="30" y="54" font-size="17">★</text><text x="54" y="54" font-size="17">★</text>`][a.eyes%4];
  const mouth=[`<path d="M38 66q12 10 24 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    `<ellipse cx="50" cy="68" rx="9" ry="7" fill="#7c2d12"/>`,
    `<path d="M40 70h20" stroke="#222" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M36 64q14 14 28 0z" fill="#fff" stroke="#222" stroke-width="3"/>`][a.mouth%4];
  const hat=[``,`<path d="M28 30h44l-6-18H34z" fill="#ef4444"/><rect x="24" y="28" width="52" height="7" rx="3" fill="#b91c1c"/>`,
    `<path d="M30 28a20 16 0 0 1 40 0z" fill="#2563eb"/><rect x="26" y="27" width="48" height="6" rx="3" fill="#1e40af"/>`,
    `<path d="M50 4l7 16 17 2-12 12 3 17-15-8-15 8 3-17L26 22l17-2z" fill="#facc15"/>`,
    `<circle cx="34" cy="20" r="9" fill="#ec4899"/><circle cx="66" cy="20" r="9" fill="#ec4899"/><path d="M34 20q16-12 32 0" stroke="#ec4899" stroke-width="6" fill="none"/>`][a.hat%5];
  return `<svg viewBox="0 0 100 100" ${size?`width="${size}" height="${size}"`:''} aria-hidden="true"><rect width="100" height="100" fill="${bg}"/><circle cx="50" cy="54" r="34" fill="${face}"/>${eyes}${mouth}<circle cx="28" cy="60" r="6" fill="#ffb3ba" opacity=".7"/><circle cx="72" cy="60" r="6" fill="#ffb3ba" opacity=".7"/>${hat}</svg>`;
}
function renderAvatar(){ const p1=$('avatarPreview'),p2=$('avatarPreview2');
  if(p1)p1.innerHTML=avatarSVG(); if(p2)p2.innerHTML=avatarSVG();
  const _ha=$('homeAvatarSelf');if(_ha)_ha.innerHTML=avatarSVG();const _hg=$('homeAvatarGuest');if(_hg)_hg.innerHTML=avatarSVG({face:2,eyes:1,mouth:1,hat:2,bg:3});const hn=$('hostNameLabel');if(hn)hn.textContent=myName||'Guest'; }
function guestName(){return 'Guest'+String(friendCode||'').slice(-4)}
function renderIdentity(){
  const st=$('usernameStatus');
  if(st)st.textContent='This is saved on this device — you will not be asked again.';
  renderAvatar();
}
function setUsername(name,announce){
  myName=String(name||'').trim().slice(0,16);
  identitySet=!!myName;store.set('identitySet',identitySet);saveProfile();
  $('nameInput').value=myName;$('settingsNameInput').value=myName;renderIdentity();
  if(announce){if(myName){toast('Username saved: '+myName);}else{toast('Set your username first 🙂');openIdentityPopup()}}
}
function saveProfile(){ store.set('name',myName); store.set('avatar',avatar); store.set('friendCode',friendCode); }
/* One-time identity popup: opened only when an action needs an identity
   and none is set yet. After Save it never shows again. */
let pendingIdentityAction=null;
function openIdentityPopup(action){
  pendingIdentityAction=typeof action==='function'?action:null;
  // First run is pre-filled with a guest name/avatar: Play needs zero typing.
  $('nameInput').value=myName||guestName();
  $('identityTitle').textContent=identitySet&&myName?'Edit Profile':'Set your username';
  renderIdentity();
  $('identityModal').classList.remove('hidden');
  setTimeout(()=>{try{$('nameInput').focus()}catch(e){}},60);
}
function closeIdentityPopup(){
  pendingIdentityAction=null;
  $('identityModal').classList.add('hidden');
}
function requireIdentity(action){
  if(identitySet&&myName){if(action)action();return true}
  openIdentityPopup(action);return false;
}
function saveIdentityFromPopup(){
  const name=String($('nameInput').value||'').trim().slice(0,16);
  if(!name){toast('Set your username first 🙂');$('nameInput').focus();return}
  myName=name;identitySet=true;store.set('identitySet',true);saveProfile();
  $('settingsNameInput').value=myName;renderIdentity();
  const action=pendingIdentityAction;pendingIdentityAction=null;
  $('identityModal').classList.add('hidden');
  toast('Username saved: '+myName);
  if(action)action();
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let toastTimer=null;
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.add('hidden'),3200)}
async function copyText(text,msg){
  try{await navigator.clipboard.writeText(text);toast(msg||'Copied!')}
  catch(e){const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast(msg||'Copied!')}catch(_){toast(text)}ta.remove()}
}
/* sounds — original WebAudio beeps */
let audioCtx=null,audioUnlocked=false,masterGain=null;
function ensureMasterGain(){if(!audioCtx)return null;if(!masterGain){masterGain=audioCtx.createGain();masterGain.gain.value=0.9;const comp=audioCtx.createDynamicsCompressor();masterGain.connect(comp);comp.connect(audioCtx.destination)}return masterGain}
function unlockAudio(){
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    ensureMasterGain();if(audioCtx.state==='suspended')audioCtx.resume().then(()=>{audioUnlocked=audioCtx.state==='running'}).catch(()=>{});
    if(!audioUnlocked){const b=audioCtx.createBuffer(1,1,22050),src=audioCtx.createBufferSource();
      src.buffer=b;src.connect(ensureMasterGain()||audioCtx.destination);src.start(0);}
    audioUnlocked=audioCtx.state==='running';
  }catch(e){}
}
document.addEventListener('pointerdown',unlockAudio,{capture:true});
document.addEventListener('touchstart',unlockAudio,{capture:true,passive:true});
document.addEventListener('keydown',unlockAudio);
document.addEventListener('click',unlockAudio,{capture:true});
window.__dgAudioState=()=>({unlocked:audioUnlocked,state:audioCtx?audioCtx.state:'none',volume:volume,muted:muted,masterGain:masterGain?masterGain.gain.value:0});
function beep(freq,dur,type,delay,gainScale){
  if(muted||volume<=0)return;
  try{
    unlockAudio();
    if(!audioCtx)return;
    const schedule=()=>{
      try{
        const t=audioCtx.currentTime+(delay||0),o=audioCtx.createOscillator(),g=audioCtx.createGain();
        o.type=type||'sine';o.frequency.value=freq;
        g.gain.setValueAtTime(Math.min(.95,volume/100*0.65*(gainScale||1)),t);
        g.gain.exponentialRampToValueAtTime(0.001,t+dur);o.connect(g);g.connect(ensureMasterGain()||audioCtx.destination);
        o.start(t);o.stop(t+dur+0.02);
      }catch(e){}
    };
    if(audioCtx.state==='suspended')audioCtx.resume().then(schedule).catch(schedule);
    else schedule();
  }catch(e){}
}
/* Original WebAudio sounds (skribbl-like feel, no copied assets).
   De-duplicated so host+chat triggers never double-play. */
const lastSfxAt={};
function playSfx(name,fn){
  const now=Date.now();
  if(lastSfxAt[name]&&now-lastSfxAt[name]<350)return;
  lastSfxAt[name]=now;fn();
}
const sfx={
  join:()=>playSfx('join',()=>{beep(660,.09,'sine',0,.7);beep(880,.11,'sine',.08,.7)}),
  correct:()=>playSfx('correct',()=>{[659,880,1047,1319].forEach((f,i)=>beep(f,.15,'triangle',i*.08,.8))}),
  close:()=>playSfx('close',()=>{beep(880,.07,'triangle',0,.6);beep(880,.07,'triangle',.1,.6)}),
  turn:()=>playSfx('turn',()=>{beep(587,.09,'triangle',0,.65);beep(740,.11,'triangle',.08,.65)}),
  choose:()=>playSfx('choose',()=>{beep(700,.07,'triangle',0,.65);beep(933,.09,'triangle',.06,.65)}),
  round:()=>playSfx('round',()=>{beep(659,.1,'triangle',0,.7);beep(784,.13,'triangle',.09,.7)}),
  end:()=>playSfx('end',()=>{beep(659,.12,'triangle',0,.7);beep(523,.16,'triangle',.11,.7)}),
  tick:()=>beep(980,.06,'sine',0,.8),
  timeUp:()=>playSfx('timeUp',()=>{beep(880,.14,'triangle',0,.85);beep(659,.16,'triangle',.13,.85);beep(440,.24,'triangle',.28,.85)}),
  win:()=>playSfx('win',()=>{[523,659,784,1047,1319].forEach((f,i)=>beep(f,.2,'triangle',i*.13,.85))}),
  click:()=>playSfx('click',()=>{beep(620,.07,'triangle',0,.9);beep(930,.06,'sine',.03,.6)}),
  chat:()=>playSfx('chat',()=>beep(740,.06,'sine',0,.4)),
  wrong:()=>playSfx('wrong',()=>{beep(330,.12,'sawtooth',0,.35);beep(220,.16,'sawtooth',.1,.35)}),
  like:()=>playSfx('like',()=>{[587,880,1175].forEach((f,i)=>beep(f,.11,'sine',i*.06,.6))}),
  dislike:()=>playSfx('dislike',()=>{beep(440,.13,'triangle',0,.55);beep(349,.15,'triangle',.11,.55);beep(262,.2,'triangle',.22,.55)}),
  leave:()=>playSfx('leave',()=>{beep(587,.09,'sine',0,.55);beep(440,.12,'sine',.08,.55)}),
  settings:()=>playSfx('settings',()=>beep(880,.06,'triangle',0,.4)),
  start:()=>playSfx('start',()=>{[523,659,784,1047].forEach((f,i)=>beep(f,.13,'triangle',i*.09,.7))}),
  gameStart:()=>playSfx('gameStart',()=>{[392,523,659,784,1047,1319].forEach((f,i)=>beep(f,.17,'triangle',i*.085,.95));beep(1568,.3,'sine',.55,.8)}),
  draw:()=>{}, /* no drawing scratch sound */
  winner:()=>playSfx('winner',()=>{[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>beep(f,.24,'triangle',i*.14,.85))})
};
/* Sab me sounds: har button/menu click aur settings change par halka sound. */
document.addEventListener('click',e=>{
  if(e.target.closest&&e.target.closest('button,a,[role="button"],.menu-btn,.big-btn'))sfx.click();
});
document.addEventListener('change',e=>{
  if(e.target.matches&&e.target.matches('select,input[type="checkbox"],input[type="range"]'))sfx.settings();
});
/* BUILD 30: hover pop (only after audio unlocked), hamburger fan-out, peek tools */
let lastHoverAt=0,lastHoverEl=null;
document.addEventListener('pointerover',e=>{
  if(!audioUnlocked||e.pointerType==='touch')return;
  const b=e.target.closest&&e.target.closest('button,.swatch,.fan-item,.peek-tool');
  if(!b||b===lastHoverEl)return;
  const now=Date.now(); if(now-lastHoverAt<90)return;
  lastHoverAt=now;lastHoverEl=b;beep(760,.05,'sine',0,.55);
});
document.addEventListener('pointerout',e=>{if(e.target===lastHoverEl)lastHoverEl=null});
(function(){
  const fanBtn=$('fanBtn'),fanMenu=$('fanMenu');
  if(fanBtn&&fanMenu){
    fanBtn.onclick=e=>{e.stopPropagation();
      const open=fanMenu.classList.toggle('open');
      fanBtn.setAttribute('aria-expanded',open?'true':'false');
      fanMenu.setAttribute('aria-hidden',open?'false':'true');};
    fanMenu.addEventListener('click',e=>{
      const item=e.target.closest('[data-fan]'); if(!item)return;
      fanMenu.classList.remove('open');fanBtn.setAttribute('aria-expanded','false');
      if(item.dataset.fan==='help')toggleHowto();
      else if(item.dataset.fan==='volume')showScreen('settings');
      else if(item.dataset.fan==='settings')showScreen('settings');
    });
    document.addEventListener('click',e=>{
      if(!fanMenu.contains(e.target)&&e.target!==fanBtn)fanMenu.classList.remove('open');
    });
  }
  document.querySelectorAll('.peek-tool').forEach(b=>{
    b.onclick=()=>{
      if(b.dataset.peek==='clear'){$('clearBtn').click();return}
      const t=document.querySelector('.tool-btn[data-tool="'+b.dataset.peek+'"]');
      if(t)t.click();
    };
  });
  const share=$('canvasShareBtn'); if(share)share.onclick=()=>copyText(roomLink(),'Room link copied!');
  const back=$('canvasBackBtn'); if(back)back.onclick=()=>$('backBtn').click();
})();

/* ===== BUILD 34: timer design, game-start scene, writing animation ===== */
function timerTotalFor(s){
  if(!s)return 80;
  if(s.phase==='choosing')return 15;
  if(s.phase==='turnEnd')return 3;
  if(s.phase==='podium')return 15;
  return (s.settings&&s.settings.drawTime)||setupSettings.drawTime||80;
}
function updateTimerUI(left,s){
  const box=$('timerBox'),txt=$('timerText'),fill=$('timerBarFill');
  if(!txt)return;
  const shown=Math.max(0,Math.ceil(left||0));
  txt.textContent=Math.floor(shown/60)+':'+String(shown%60).padStart(2,'0');
}
let startSceneTimer=null,startTypeTimer=null;
function typeWriting(el,text,speed){
  if(!el)return;clearInterval(startTypeTimer);el.textContent='';let i=0;
  startTypeTimer=setInterval(()=>{el.textContent=text.slice(0,++i);if(i>=text.length)clearInterval(startTypeTimer)},speed||45);
}
function showGameStartScene(title,sub){
  const scene=$('gameStartScene');if(!scene)return;
  $('startSceneTitle').textContent=title||'GET READY!';
  $('startSceneSub').textContent=sub||'Draw fast, guess faster!';
  scene.classList.remove('hidden','play');void scene.offsetWidth;scene.classList.add('play');
  typeWriting($('startWritingText'),'Draw fast... guess faster!',42);
  clearTimeout(startSceneTimer);
  startSceneTimer=setTimeout(()=>scene.classList.add('hidden'),2150);
}
/* neeche writing animation: guess box ke neeche text likhta hua aata hai */
(function writingLoop(){
  const phrases=['Type your guess here...','Jaldi guess karo!','Drawing dekho, word socho...','Sahi guess = zyada points!'];
  let pi=0;
  function cycle(){
    const el=$('writingText'),input=$('guessInput');
    if(el&&(!input||!input.value)){
      const text=phrases[pi++%phrases.length];let i=0;el.textContent='';
      const iv=setInterval(()=>{el.textContent=text.slice(0,++i);
        if(i>=text.length){clearInterval(iv);setTimeout(cycle,2600)}},55);
    }else setTimeout(cycle,2600);
  }
  cycle();
})();

let lastTickSecond=null,lastTickPhase='';
function timerTickSound(left,phase){
  left=Math.ceil(left);
  if(phase!=='drawing'||left>10||left<=0)return;
  const key=phase+':'+left+':'+(state&&state.drawerId||'');
  if(lastTickSecond===key)return;
  lastTickSecond=key;sfx.tick();
}
/* Voice announcements spoken aloud on every client via speechSynthesis.
   Guesser ko 'You guessed the word', baaki sab ko
   '<Username> has guessed the word'. Never reveals the word. */
function announceGuess(name,isSelf){
  if(!voiceAnnouncements||muted||volume<=0||(!name&&!isSelf))return;
  try{
    if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined')return;
    window.speechSynthesis.cancel(); // latest announcement wins, no overlap spam
    const u=new SpeechSynthesisUtterance(isSelf||name==='You'?'You guessed the word':name+' has guessed the word');
    u.rate=1;u.volume=Math.max(0,Math.min(1,volume/100));
    window.speechSynthesis.speak(u);
  }catch(e){}
}
/* navigation */
let currentScreen='home',screenStack=[];
function showScreen(name,push){
  if(push!==false&&name!==currentScreen)screenStack.push(currentScreen);
  currentScreen=name;
  document.body.classList.toggle('in-game-screen',name==='game');
  if(name!=='game')document.body.classList.remove('in-lobby');
  document.body.classList.toggle('on-home',name==='home');
  ['home','friends','settings','game'].forEach(s=>$('screen-'+s).classList.toggle('hidden',s!==name));
  $('menuDrawer').classList.add('hidden');
  if(name==='friends')renderFriends();
  if(name==='home'&&typeof renderHomeFriends==='function'){renderHomeFriends();if(friends.length)refreshFriendStatus()}
  window.scrollTo({top:0});
}
$('backBtn').onclick=()=>{const prev=screenStack.pop();showScreen(prev||'home',false)};
$('menuBtn').onclick=e=>{e.stopPropagation();
  if(inRoom||aiMode){$('pauseModal').classList.remove('hidden');$('menuDrawer').classList.add('hidden')}
  else{$('menuDrawer').classList.toggle('hidden')}};
$('pauseClose').onclick=()=>$('pauseModal').classList.add('hidden');
$('pauseResumeBtn').onclick=()=>{$('pauseModal').classList.add('hidden')};
$('pauseOptionsBtn').onclick=()=>{$('pauseModal').classList.add('hidden');showScreen('settings')};
$('pauseQuitBtn').onclick=()=>{$('pauseModal').classList.add('hidden');
  if(aiMode)quitAiMode();else leaveRoom();showScreen('home',false)};
$('pauseModal').addEventListener('click',e=>{if(e.target.id==='pauseModal')e.target.classList.add('hidden')});
document.addEventListener('click',e=>{if(!$('menuDrawer').contains(e.target))$('menuDrawer').classList.add('hidden')});
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{showScreen(b.dataset.nav)});
document.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.av,max={face:FACE.length,eyes:4,mouth:4,hat:5,bg:AVBG.length}[k];
  avatar[k]=(avatar[k]+1)%max;saveProfile();renderAvatar();
});
function randomAvatar(){avatar={face:ri(FACE.length),eyes:ri(4),mouth:ri(4),hat:ri(5),bg:ri(AVBG.length)};saveProfile();renderAvatar();}
function ri(n){return Math.floor(Math.random()*n)}
$('avatarRandom').onclick=randomAvatar;$('avatarRandom2').onclick=randomAvatar;
function bindName(input){
  input.value=myName;
  input.addEventListener('input',()=>{
    if(input===$('nameInput'))return; // popup name is only saved on Save
    myName=input.value.trim().slice(0,16);
    identitySet=!!myName;store.set('identitySet',identitySet);
    saveProfile();renderIdentity();
    $('nameInput').value=myName;
  });
  input.addEventListener('keydown',e=>{
    if(e.key!=='Enter')return;
    if(input===$('nameInput'))saveIdentityFromPopup();
    else setUsername(input.value,true);
  });
}
bindName($('nameInput'));bindName($('settingsNameInput'));
$('saveUsernameBtn').onclick=saveIdentityFromPopup;
$('identityClose').onclick=closeIdentityPopup;
$('identityCancel').onclick=closeIdentityPopup;
$('identityModal').addEventListener('click',e=>{if(e.target.id==='identityModal')closeIdentityPopup()});
renderIdentity();
function renderMyUid(){['myFriendCode2','myFriendCode3','myFriendCodeHome'].forEach(id=>{
  const el=$(id);if(el)el.textContent=friendCode})}
renderMyUid();
['copyFriendCode2','copyFriendCode3','copyFriendCodeHome'].forEach(id=>{
  const el=$(id);if(el)el.onclick=()=>copyText(friendCode,'Your UID copied!')});
/* settings */
$('volumeInput').value=volume;$('muteInput').checked=muted;
function volLabel(){$('volumeLabel').textContent='('+volume+'%)'}
volLabel();
$('volumeInput').oninput=e=>{volume=+e.target.value;store.set('volume',volume);volLabel();unlockAudio();sfx.click()};
$('muteInput').onchange=e=>{muted=e.target.checked;store.set('muted',muted);
  if(muted){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}
  else{unlockAudio();sfx.correct()}};
$('voiceAnnounceInput').checked=voiceAnnouncements;
$('voiceAnnounceInput').onchange=e=>{voiceAnnouncements=e.target.checked;
  store.set('voiceAnnouncements',voiceAnnouncements);
  if(!voiceAnnouncements){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(err){}}
};
/* background music: original WebAudio loop, off by default */
let musicTimer=null,musicStep=0;
function musicLabel(){$('musicLabel').textContent='('+musicVolume+'%)'}
function stopMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}}
function startMusic(){
  stopMusic();if(musicVolume<=0)return;
  const notes=[262,330,392,523,392,330,294,392];
  musicTimer=setInterval(()=>{
    if(musicVolume<=0){stopMusic();return}
    try{
      audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
      ensureMasterGain();if(audioCtx.state==='suspended')audioCtx.resume().then(()=>{audioUnlocked=audioCtx.state==='running'}).catch(()=>{});
      const t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain();
      o.type='triangle';o.frequency.value=notes[musicStep++%notes.length];
      g.gain.setValueAtTime(musicVolume/100*0.05,t);
      g.gain.exponentialRampToValueAtTime(0.001,t+0.42);
      o.connect(g);g.connect(ensureMasterGain()||audioCtx.destination);o.start(t);o.stop(t+0.45);
    }catch(e){}
  },460);
}
$('musicInput').value=musicVolume;musicLabel();
$('musicInput').oninput=e=>{musicVolume=+e.target.value;store.set('musicVolume',musicVolume);musicLabel();startMusic()};
document.addEventListener('pointerdown',()=>{if(musicVolume>0&&!musicTimer)startMusic()},{once:true});
function renderDifficulty(){document.querySelectorAll('#difficultyRow button').forEach(b=>b.classList.toggle('sel',b.dataset.diff===aiDifficulty))}
document.querySelectorAll('#difficultyRow button').forEach(b=>b.onclick=()=>{aiDifficulty=b.dataset.diff;store.set('aiDifficulty',aiDifficulty);renderDifficulty();});
renderDifficulty();
$('optionsClose').onclick=()=>{showScreen(inRoom||aiMode?'game':'home',false)};
renderAvatar();

/* ---------- connection config (stability + speed) ---------- */
const PEER_CONFIG={debug:0,config:{iceServers:[
  {urls:'stun:stun.l.google.com:19302'},
  {urls:'stun:stun1.l.google.com:19302'},
  {urls:'stun:stun2.l.google.com:19302'},
  {urls:'stun:stun3.l.google.com:19302'},
  {urls:'stun:global.stun.twilio.com:3478'}
],iceCandidatePoolSize:10}};
function setConnStatus(text){
  const el=$('connStatus');if(!el)return;
  el.textContent=text||'';el.classList.toggle('hidden',!text);
}

/* ---------- presence + friends + invites ---------- */
/* Primary presence namespace is game-specific (fewer numeric-UID clashes).
   Old namespaces are still tried/listened on for compatibility. */
const presenceId=code=>{
  const c=normalizeShortCode(code);
  return isNumericUid(c)?'dg2-drawguess-uid-'+c:'dg2-drawguess-friend-'+c.toLowerCase();
};
const oldPresenceId=code=>{
  const c=normalizeShortCode(code);
  return isNumericUid(c)?'dg2-uid-'+c:'dg2-friend-'+c.toLowerCase();
};
const legacyPresenceId=suffix=>'dg2-friend-'+String(suffix).toLowerCase();
function presenceIdsFor(friend){
  const code=friend&&friend.code?friend.code:friend;
  const ids=[presenceId(code),oldPresenceId(code)];
  const legacy=friend&&friend.legacyCode;
  if(legacy){const id=legacyPresenceId(legacy);if(!ids.includes(id))ids.push(id)}
  return [...new Set(ids)];
}
function myIdentityPayload(){
  return{fromCode:friendCode,legacyCode:legacyFriendCode||undefined,
    fromName:myName||'Player',avatar:avatar};
}
/* Map an incoming identity to a saved friend/recent entry. If a friend
   migrated from a letter UID to a numeric UID, update their saved code
   (keeping the letter code as legacy alias) instead of treating the
   numeric UID as a stranger — this was breaking online/invite status. */
function mapIncomingIdentity(data){
  const code=normalizeShortCode(data&&data.fromCode);
  const legacy=normalizeShortCode(data&&data.legacyCode);
  if(!isShortCode(code)||code===friendCode)return code;
  const match=list=>list.find(x=>x.code===code||(legacy&&x.code===legacy)||
    (x.legacyCode&&(x.legacyCode===code||(legacy&&x.legacyCode===legacy))));
  const f=match(friends),r=match(recentPlayers);
  [f,r].forEach(entry=>{
    if(!entry)return;
    const oldCode=entry.code;
    if(oldCode!==code){
      entry.legacyCode=entry.legacyCode||oldCode;
      entry.code=code;
      if(friendStatus[oldCode]!==undefined){friendStatus[code]=friendStatus[oldCode];delete friendStatus[oldCode]}
      if(friendRoomStatus[oldCode]!==undefined){friendRoomStatus[code]=friendRoomStatus[oldCode];delete friendRoomStatus[oldCode]}
      pendingFriendAdds.forEach(x=>{if(x.code===oldCode)x.code=code});
    }
    if(legacy&&legacy!==code&&!entry.legacyCode)entry.legacyCode=legacy;
  });
  if(f){if(data.fromName)f.name=String(data.fromName).slice(0,16);if(data.avatar)f.avatar=data.avatar;saveFriends()}
  if(r)saveRecent();
  if(f||r)savePendingAdds();
  return code;
}
let presencePeer=null,presenceReady=false,pendingInvite=null,legacyPresencePeer=null;
let aliasPresencePeers=[];
const pendingPresenceAttempts=new Map(); // peerId -> Set<failFn>
const friendStatus={}; // code -> true/false/undefined
const friendRoomStatus={}; // code -> {roomCode,phase} | null
function myRoomPresence(){
  return (typeof inRoom!=='undefined'&&inRoom&&roomCode)
    ? {roomCode:roomCode,phase:(state&&state.phase)||'lobby'}
    : null;
}
let lastPresenceSent='',lastPresenceSentAt=0;
function broadcastPresenceUpdate(){
  if(!presencePeer||!presenceReady||!friends.length)return;
  const room=myRoomPresence();
  const sig=JSON.stringify(room);
  const now=Date.now();
  if(sig===lastPresenceSent&&now-lastPresenceSentAt<10000)return;
  lastPresenceSent=sig;lastPresenceSentAt=now;
  friends.forEach(f=>{
    connectPresence(f,conn=>{
      try{conn.send(Object.assign({type:'presence',room:room},myIdentityPayload()))}catch(e){}
      setTimeout(()=>{try{conn.close()}catch(e){}},1200);
    },()=>{},2000);
  });
}
let removedFriendUids=new Set(store.get('removedFriendUids',[]));
let pendingFriendAdds=store.get('pendingFriendAdds',[]); // entries not yet delivered
let recentPlayers=store.get('recentPlayers',[]); // {code,name,avatar,lastPlayed}
function saveRemoved(){store.set('removedFriendUids',[...removedFriendUids])}
function savePendingAdds(){store.set('pendingFriendAdds',pendingFriendAdds)}
function handlePresenceConnection(conn){
  conn.on('data',data=>{
    if(!data)return;
    if(data.type==='ping'){
      try{conn.send(Object.assign({type:'pong',room:myRoomPresence()},myIdentityPayload()))}catch(e){}
    }
    if(data.type==='presence'){
      const code=mapIncomingIdentity(data);
      if(isShortCode(code)&&code!==friendCode){
        friendStatus[code]=true;
        friendRoomStatus[code]=data.room&&data.room.roomCode?data.room:null;
        renderFriends();maybeRenderInviteList();
      }
    }
    if(data.type==='invite'){
      mapIncomingIdentity(data);showInvite(data);
      try{conn.send(Object.assign({type:'invite-ack',roomCode:data.roomCode},myIdentityPayload()))}catch(e){}
    }
    if(data.type==='friend-add'){
      receiveFriendAdd(data);
      try{conn.send(Object.assign({type:'friend-add-ack'},myIdentityPayload()))}catch(e){}
    }
  });
}
/* Try the short-code presence ID first, then the old long-code ID, so
   friends who have not updated yet can still be reached. */
function connectPresence(friend,onOpen,onFail,timeoutMs){
  if(!presencePeer){onFail();return}
  const ids=presenceIdsFor(friend);let idx=0,done=false;
  const attempt=()=>{
    if(done)return;
    if(idx>=ids.length){done=true;onFail();return}
    const targetId=ids[idx++];
    let conn;
    try{conn=presencePeer.connect(targetId,{reliable:true})}catch(e){attempt();return}
    let settled=false;
    const fail=()=>{
      if(settled||done)return;settled=true;
      clearTimeout(timer);
      const set=pendingPresenceAttempts.get(targetId);
      if(set){set.delete(fail);if(!set.size)pendingPresenceAttempts.delete(targetId)}
      try{conn.close()}catch(e){}
      attempt();
    };
    const timer=setTimeout(fail,timeoutMs||2000);
    if(!pendingPresenceAttempts.has(targetId))pendingPresenceAttempts.set(targetId,new Set());
    pendingPresenceAttempts.get(targetId).add(fail);
    conn.on('open',()=>{
      if(settled||done)return;settled=true;done=true;clearTimeout(timer);
      const set=pendingPresenceAttempts.get(targetId);
      if(set){set.delete(fail);if(!set.size)pendingPresenceAttempts.delete(targetId)}
      onOpen(conn);
    });
    conn.on('error',fail);
  };
  attempt();
}
function onPresencePeerError(e){
  /* peer-unavailable just means that friend/alias is offline. It must NOT
     mark our own presence dead (that was breaking every later invite). */
  if(e&&e.type==='peer-unavailable'){
    const m=/peer\s+(\S+)/i.exec(String(e.message||e||''));
    const id=m&&m[1];
    const set=id&&pendingPresenceAttempts.get(id);
    if(set)[...set].forEach(fn=>fn());
    return;
  }
  if(e&&e.type==='unavailable-id'){
    /* Our UID is already registered (stale session or clash). Retry the
       SAME UID a few times instead of silently changing UID and breaking
       every friend's saved code. */
    if(presenceUidAttempts<5){presenceUidAttempts++;schedulePresenceRestart()}
    else{
      const old=friendCode;
      legacyFriendCode=legacyFriendCode||old;
      friendCode=randNumericUid();presenceUidAttempts=0;
      store.set('friendCode',friendCode);store.set('legacyFriendCode',legacyFriendCode);
      renderMyUid();renderHomeFriends();schedulePresenceRestart();
    }
    return;
  }
  if(e&&['network','server-error','socket-error','socket-closed'].includes(e.type)){
    presenceReady=false;schedulePresenceRestart();
  }
}
let presenceRestartTimer=null,presenceUidAttempts=0;
function schedulePresenceRestart(){
  if(presenceRestartTimer)return;
  presenceRestartTimer=setTimeout(()=>{
    presenceRestartTimer=null;
    try{if(presencePeer)presencePeer.destroy()}catch(e){}
    try{if(legacyPresencePeer)legacyPresencePeer.destroy()}catch(e){}
    aliasPresencePeers.forEach(pp=>{try{pp.destroy()}catch(e){}});
    presencePeer=null;legacyPresencePeer=null;aliasPresencePeers=[];presenceReady=false;
    startPresence();
  },3000);
}
let presenceStartedAt=0,peerScriptReloadTried=false;
function ensurePresenceReady(onReady,onFail){
  if(presencePeer&&presenceReady){onReady();return}
  if(typeof Peer==='undefined'){
    if(!peerScriptReloadTried){
      peerScriptReloadTried=true;
      const sc=document.createElement('script');
      sc.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
      sc.onload=()=>{startPresence();ensurePresenceReady(onReady,onFail)};
      sc.onerror=()=>onFail();
      document.head.appendChild(sc);return;
    }
    onFail();return;
  }
  if(!presencePeer||presencePeer.destroyed)startPresence();
  else if(presencePeer.disconnected){try{presencePeer.reconnect()}catch(e){schedulePresenceRestart()}}
  const started=Date.now();
  const iv=setInterval(()=>{
    if(presencePeer&&presenceReady){clearInterval(iv);onReady()}
    else if(Date.now()-started>6000){clearInterval(iv);onFail()}
  },250);
}
function presenceWatchdog(){
  if(typeof Peer==='undefined'){ensurePresenceReady(()=>{},()=>{});return}
  if(!presencePeer||presencePeer.destroyed){startPresence();return}
  if(presencePeer.disconnected){presenceReady=false;try{presencePeer.reconnect()}catch(e){schedulePresenceRestart()}return}
  if(!presenceReady&&presenceStartedAt&&Date.now()-presenceStartedAt>12000)schedulePresenceRestart();
}
function startPresence(){
  if(typeof Peer==='undefined')return;
  try{
    presenceStartedAt=Date.now();
    presencePeer=new Peer(presenceId(friendCode),PEER_CONFIG);
    presencePeer.on('open',()=>{presenceReady=true;presenceUidAttempts=0;refreshFriendStatus();retryPendingFriendAdds()});
    presencePeer.on('connection',handlePresenceConnection);
    presencePeer.on('disconnected',()=>{presenceReady=false;try{presencePeer.reconnect()}catch(e){schedulePresenceRestart()}});
    presencePeer.on('error',onPresencePeerError);
    /* Alias peers: old namespace for current UID + legacy letter UID,
       so friends on older builds / with old saved codes still reach us. */
    const aliasIds=[oldPresenceId(friendCode)];
    if(legacyFriendCode)aliasIds.push(legacyPresenceId(legacyFriendCode));
    [...new Set(aliasIds)].forEach(id=>{
      try{
        const ap=new Peer(id,PEER_CONFIG);
        ap.on('connection',handlePresenceConnection);
        ap.on('error',()=>{}); // alias clash/offline is non-fatal
        ap.on('disconnected',()=>{try{ap.reconnect()}catch(e){}});
        aliasPresencePeers.push(ap);
        if(id===legacyPresenceId(legacyFriendCode||''))legacyPresencePeer=ap;
      }catch(e){}
    });
  }catch(e){}
}
let lastInviteKey='',lastInviteAt=0;
function showInvite(data){
  const key=(data.fromCode||'')+':'+(data.roomCode||'');
  if(key===lastInviteKey&&Date.now()-lastInviteAt<10000)return;
  lastInviteKey=key;lastInviteAt=Date.now();
  try{if(navigator.vibrate)navigator.vibrate(120)}catch(e){}
  let box=$('invitePopup');
  if(!box){
    box=document.createElement('div');box.id='invitePopup';box.className='modal';
    box.innerHTML=`<div class="modal-card glass"><h3>🎮 Game Invite</h3><p id="inviteText" class="sub"></p>
      <button id="inviteJoin" class="big-btn green">Join Room</button>
      <button id="inviteDecline" class="big-btn blue">Later</button></div>`;
    document.body.appendChild(box);
    $('inviteDecline').onclick=()=>box.classList.add('hidden');
  }
  $('inviteText').textContent=`${data.fromName||'A friend'} invited you to room ${data.roomCode||''}`;
  box.classList.remove('hidden');
  $('inviteJoin').onclick=()=>{
    box.classList.add('hidden');
    requireIdentity(()=>joinRoom(data.roomCode));
  };
}
function sendInviteToFriend(friend,btn){
  if(!requireIdentity(()=>sendInviteToFriend(friend,btn)))return;
  const setBtn=text=>{if(btn){btn.disabled=!!text;btn.textContent=text||'🎮 Invite'}};
  const doSend=()=>{
    const link=roomLink();
    setBtn('Sending…');toast('Sending invite to '+friend.name+'…');
    ensurePresenceReady(()=>{
      connectPresence(friend,conn=>{
        let settled=false;
        const delivered=()=>{
          if(settled)return;settled=true;setBtn('');
          friendStatus[friend.code]=true;renderFriends();maybeRenderInviteList();
          toast('✅ Invite delivered to '+friend.name);
          setTimeout(()=>{try{conn.close()}catch(e){}},400);
        };
        const unconfirmed=()=>{
          if(settled)return;settled=true;setBtn('');
          try{conn.close()}catch(e){}
          copyText(link,'⚠️ Invite confirm nahi hua — link copy kar diya, '+friend.name+' ko bhej do');
        };
        conn.on('data',data=>{
          if(data&&data.type==='invite-ack'){mapIncomingIdentity(data);delivered()}
        });
        try{conn.send(Object.assign({type:'invite',roomCode:roomCode,link:link},myIdentityPayload()))}catch(e){unconfirmed();return}
        setTimeout(unconfirmed,3500);
      },()=>{
        setBtn('');friendStatus[friend.code]=false;renderFriends();maybeRenderInviteList();
        copyText(link,'❌ '+friend.name+' offline hai — invite link copy kar diya');
      },2500);
    },()=>{
      setBtn('');
      copyText(link,'❌ Connection fail — invite link copy kar diya, '+friend.name+' ko bhej do');
    });
  };
  if(inRoom&&roomCode)doSend();
  else{pendingInvite=friend;toast('Creating your room, then inviting '+friend.name+'…');createRoom()}
}

/* In-game invite: same friend/recently-played invite flow, reachable
   from inside the game screen after the game has started. */
function inviteRow(entry){
  const li=document.createElement('li');
  const online=friendStatus[entry.code];
  li.innerHTML=`<span class="dot ${online?'online':''}"></span>
    ${entry.avatar?'<span class="friend-avatar">'+avatarSVG(entry.avatar,34)+'</span>':''}
    <span class="friend-name">${esc(entry.name)}<br><small class="sub">UID ${esc(entry.code)} · ${online===undefined?'checking…':online?'online':'offline'}</small></span>`;
  const inv=document.createElement('button');inv.className='small-btn invite-btn';inv.textContent='🎮 Invite';
  inv.onclick=()=>sendInviteToFriend(entry,inv);
  li.appendChild(inv);return li;
}
function renderInviteList(){
  const fl=$('inviteFriendsList'),rl=$('inviteRecentList');
  if(!fl||!rl)return;
  $('inviteRoomCode').textContent=roomCode||'';
  fl.innerHTML='';rl.innerHTML='';
  if(!friends.length)fl.innerHTML='<li class="sub">No friends yet — add one by UID from the Friends page, or copy the room link above.</li>';
  friends.forEach(f=>fl.appendChild(inviteRow(f)));
  const recent=recentPlayers.filter(r=>!isFriend(r.code));
  if(!recent.length)rl.innerHTML='<li class="sub">No recent players yet.</li>';
  recent.forEach(r=>rl.appendChild(inviteRow(r)));
}
function maybeRenderInviteList(){
  const m=$('inviteModal');
  if(m&&!m.classList.contains('hidden'))renderInviteList();
}
function openInviteModal(){
  if(!inRoom||!roomCode){toast('Join or create a room first');return}
  renderInviteList();refreshFriendStatus();
  $('inviteModal').classList.remove('hidden');
}
$('inviteInGameBtn').onclick=openInviteModal;
$('inviteClose').onclick=()=>$('inviteModal').classList.add('hidden');
$('inviteModal').addEventListener('click',e=>{if(e.target===$('inviteModal'))$('inviteModal').classList.add('hidden')});
$('inviteCopyLinkBtn').onclick=()=>copyText(roomLink(),'Invite link copied!');
function saveFriends(){store.set('friends',friends)}
function isFriend(code){const c=normalizeShortCode(code);return friends.some(f=>f.code===c)}
/* Mutual add: when A adds B, B is told over the presence connection and
   adds A back automatically. If B is offline the message stays pending
   and is retried until both pages have been open at the same time. */
function queueFriendAdd(entry){
  if(!pendingFriendAdds.some(x=>x.code===entry.code))pendingFriendAdds.push(entry);
  savePendingAdds();deliverFriendAdd(entry);
}
function deliverFriendAdd(entry){
  if(!presencePeer||!presenceReady)return; // retried on presence open / interval
  connectPresence(entry,conn=>{
    let done=false;
    const finish=()=>{
      if(done)return;done=true;
      pendingFriendAdds=pendingFriendAdds.filter(x=>x.code!==entry.code);savePendingAdds();
      setTimeout(()=>{try{conn.close()}catch(e){}},400);
    };
    conn.on('data',data=>{
      if(data&&data.type==='friend-add-ack'){mapIncomingIdentity(data);finish()}
    });
    try{conn.send(Object.assign({type:'friend-add'},myIdentityPayload()))}catch(e){}
    setTimeout(()=>{try{conn.close()}catch(e){}},3000); // no ack: stays pending, retried
  },()=>{/* still offline — stays pending, retried later */},2500);
}
function retryPendingFriendAdds(){
  if(!presencePeer||!presenceReady)return;
  pendingFriendAdds.slice().forEach(entry=>deliverFriendAdd(entry));
}
function receiveFriendAdd(data){
  const code=mapIncomingIdentity(data);
  if(!isShortCode(code)||code===friendCode)return;
  if(removedFriendUids.has(code))return; // deliberately removed — do not re-add
  const name=String(data.fromName||'Friend').slice(0,16);
  const existing=friends.find(f=>f.code===code||(data.legacyCode&&f.code===normalizeShortCode(data.legacyCode)));
  if(existing){
    existing.name=name;if(data.avatar)existing.avatar=data.avatar;
    saveFriends();renderFriends();return;
  }
  const entry={code:code,name:name};
  if(data.legacyCode&&normalizeShortCode(data.legacyCode)!==code)entry.legacyCode=normalizeShortCode(data.legacyCode);
  if(data.avatar)entry.avatar=data.avatar;
  friends.push(entry);saveFriends();renderFriends();checkFriendOnline(entry);
  toast(name+' added you as a friend 👥');
}
function addFriend(input,name,options){
  const raw=String(input||'').trim();
  const allowLegacy=!!(options&&options.allowLegacy);
  if(!allowLegacy&&!/^[0-9]{5}$/.test(raw.replace(/\s+/g,''))&&
     !/^[A-Za-z0-9]{5}$/.test(raw.replace(/\s+/g,''))){
    toast('Enter their 5-digit UID like 48291');return false;
  }
  const code=normalizeShortCode(input);
  if(!isShortCode(code)){toast('UID is numbers only — enter 5 digits like 48291');return false}
  if(code===friendCode){toast('That is your own UID 🙂');return false}
  if(isFriend(code)){toast('Already in your friend list');return false}
  removedFriendUids.delete(code);saveRemoved(); // manual re-add clears removal
  const legacy=legacySuffix(input)||(!isNumericUid(code)?code:'');
  const entry={code:code,name:(name||'Friend').slice(0,16)};
  if(legacy&&legacy!==code)entry.legacyCode=legacy;
  friends.push(entry);saveFriends();renderFriends();checkFriendOnline(entry);
  if(!options||!options.remote)queueFriendAdd(entry); // mutual: tell them too
  toast('Friend added 👥');return true;
}
function saveRecent(){store.set('recentPlayers',recentPlayers)}
function recordRecentPlayers(players){
  if(!Array.isArray(players))return;
  const now=Date.now();let changed=false;
  players.forEach(p=>{
    const code=normalizeShortCode(p&&p.friendCode);
    if(!isShortCode(code)||code===friendCode)return;
    const legacy=normalizeShortCode(p&&p.legacyCode);
    const existing=recentPlayers.find(x=>x.code===code||(legacy&&x.code===legacy)||(x.legacyCode&&x.legacyCode===code));
    if(existing){
      if(existing.code!==code){existing.legacyCode=existing.legacyCode||existing.code;existing.code=code;changed=true}
      if(legacy&&legacy!==code&&!existing.legacyCode){existing.legacyCode=legacy;changed=true}
      if(existing.name!==p.name||JSON.stringify(existing.avatar)!==JSON.stringify(p.avatar)){
        existing.name=String(p.name||'Player').slice(0,16);existing.avatar=p.avatar;changed=true;
      }
      if(now-(existing.lastPlayed||0)>60000){existing.lastPlayed=now;changed=true}
    }else{
      recentPlayers.unshift({code:code,legacyCode:(legacy&&legacy!==code)?legacy:undefined,name:String(p.name||'Player').slice(0,16),avatar:p.avatar,lastPlayed:now});
      changed=true;
    }
  });
  if(changed){
    recentPlayers.sort((a,b)=>(b.lastPlayed||0)-(a.lastPlayed||0));
    recentPlayers=recentPlayers.slice(0,20);saveRecent();
    if(currentScreen==='friends')renderRecent();
  }
}
function timeAgo(ts){
  const mins=Math.floor((Date.now()-(ts||0))/60000);
  if(mins<1)return 'just now';
  if(mins<60)return mins+'m ago';
  const hrs=Math.floor(mins/60);
  if(hrs<24)return hrs+'h ago';
  return Math.floor(hrs/24)+'d ago';
}
function renderRecent(){
  const ul=$('recentList');if(!ul)return;
  $('recentCount').textContent=recentPlayers.length?'Players you recently played with':'No recent players yet — play a game together first.';
  ul.innerHTML='';
  recentPlayers.forEach(r=>{
    const li=document.createElement('li');
    const online=friendStatus[r.code],already=isFriend(r.code);
    li.innerHTML=`<span class="dot ${online?'online':''}"></span>
      ${r.avatar?'<span class="friend-avatar">'+avatarSVG(r.avatar,34)+'</span>':''}
      <span class="friend-name">${esc(r.name)}${already?' ✓':''}<br><small class="sub">UID ${esc(r.code)} · ${timeAgo(r.lastPlayed)} · ${online===undefined?'checking…':online?'online':'offline'}</small></span>`;
    const add=document.createElement('button');add.className='small-btn';
    add.textContent=already?'✓ Friend':'＋ Add Friend';add.disabled=already;
    add.onclick=()=>{if(addFriend(r.code,r.name,{allowLegacy:true}))renderRecent()};
    const inv=document.createElement('button');inv.className='small-btn';inv.textContent='🎮 Invite';
    inv.onclick=()=>sendInviteToFriend(r,inv);
    li.appendChild(add);li.appendChild(inv);ul.appendChild(li);
  });
}
function friendStatusText(f){
  const online=friendStatus[f.code],room=friendRoomStatus[f.code];
  if(online===undefined)return 'checking…';
  if(!online)return 'offline';
  if(room&&room.roomCode)return (room.phase&&room.phase!=='lobby'?'🎮 In game':'In lobby')+' · Room '+room.roomCode;
  return 'online';
}
function renderHomeFriends(){
  const ul=$('homeFriendsList');if(!ul)return;
  ul.innerHTML='';
  if(!friends.length){
    ul.innerHTML='<li class="sub">No friends yet — add one by UID from Manage Friends below.</li>';
    return;
  }
  // Online / in-room friends first
  const sorted=friends.slice().sort((x,y)=>
    ((friendRoomStatus[y.code]?2:friendStatus[y.code]?1:0)-
     (friendRoomStatus[x.code]?2:friendStatus[x.code]?1:0)));
  sorted.forEach(f=>{
    const online=friendStatus[f.code],room=friendRoomStatus[f.code];
    const li=document.createElement('li');
    li.innerHTML=`<span class="dot ${online?'online':''}"></span>
      ${f.avatar?'<span class="friend-avatar">'+avatarSVG(f.avatar,34)+'</span>':''}
      <span class="friend-name">${esc(f.name)}<br><small class="sub">UID ${esc(f.code)} · ${esc(friendStatusText(f))}</small></span>`;
    if(online&&room&&room.roomCode&&room.roomCode!==roomCode){
      const join=document.createElement('button');join.className='small-btn invite-btn';
      join.textContent='🎮 Join Game';
      join.onclick=()=>{requireIdentity(()=>joinRoom(room.roomCode))};
      li.appendChild(join);
    }
    const inv=document.createElement('button');inv.className='small-btn';inv.textContent='🎮 Invite';
    inv.onclick=()=>sendInviteToFriend(f,inv);
    li.appendChild(inv);ul.appendChild(li);
  });
}
function toggleHomeFriends(){
  const panel=$('homeFriendsPanel'),open=panel.classList.toggle('hidden')===false;
  if(open){closeHomePopups('homeFriendsPanel');renderHomeFriends();refreshFriendStatus()}
}
function renderFriends(){
  renderHomeFriends();
  renderMyUid();
  $('friendsCount').textContent=friends.length?friends.length+' friend(s)':'No friends yet — add one with their UID.';
  renderRecent();
  const ul=$('friendsList');ul.innerHTML='';
  friends.forEach(f=>{
    const li=document.createElement('li');
    const online=friendStatus[f.code];
    const room=friendRoomStatus[f.code];
    li.innerHTML=`<span class="dot ${online?'online':''}"></span>
      ${f.avatar?'<span class="friend-avatar">'+avatarSVG(f.avatar,34)+'</span>':''}
      <span class="friend-name">${esc(f.name)}<br><small class="sub">UID ${esc(f.code)} · ${esc(friendStatusText(f))}</small></span>`;
    if(online&&room&&room.roomCode&&room.roomCode!==roomCode){
      const join=document.createElement('button');join.className='small-btn invite-btn';
      join.textContent='🎮 Join Game';join.onclick=()=>{requireIdentity(()=>joinRoom(room.roomCode))};
      li.appendChild(join);
    }
    const inv=document.createElement('button');inv.className='small-btn';inv.textContent='🎮 Invite';
    inv.onclick=()=>sendInviteToFriend(f,inv);
    const rem=document.createElement('button');rem.className='small-btn danger';rem.textContent='Remove';
    rem.onclick=()=>{friends=friends.filter(x=>x.code!==f.code);removedFriendUids.add(f.code);saveRemoved();pendingFriendAdds=pendingFriendAdds.filter(x=>x.code!==f.code);savePendingAdds();saveFriends();renderFriends()};
    li.appendChild(inv);li.appendChild(rem);ul.appendChild(li);
  });
}
function checkFriendOnline(friend){
  const code=normalizeShortCode(friend&&friend.code?friend.code:friend);
  const done=()=>{renderFriends();maybeRenderInviteList()};
  if(!presencePeer||!presenceReady){
    friendStatus[code]=undefined;done();
    ensurePresenceReady(()=>checkFriendOnline(friend),()=>{friendStatus[code]=false;done()});
    return;
  }
  connectPresence(friend,conn=>{
    let settled=false;
    const finish=room=>{
      if(settled)return;settled=true;
      friendStatus[code]=true;friendRoomStatus[code]=room||null;
      try{conn.close()}catch(e){}
      done();
    };
    conn.on('data',data=>{
      if(data&&data.type==='pong'){
        mapIncomingIdentity(data);
        finish(data.room&&data.room.roomCode?data.room:null);
      }
    });
    try{conn.send(Object.assign({type:'ping'},myIdentityPayload()))}catch(e){}
    // Old builds reply with a bare pong / no room info — still online.
    setTimeout(()=>finish(friendRoomStatus[code]||null),1500);
  },()=>{
    friendStatus[code]=false;friendRoomStatus[code]=null;done();
  },2500);
}
function refreshFriendStatus(){friends.forEach(f=>checkFriendOnline(f));recentPlayers.forEach(r=>{if(!isFriend(r.code))checkFriendOnline(r)});retryPendingFriendAdds()}
$('addFriendBtn').onclick=()=>{
  if(addFriend($('addFriendCode').value,$('addFriendName').value.trim())){
    $('addFriendCode').value='';$('addFriendName').value='';
  }
};
$('refreshFriendsBtn').onclick=()=>{refreshFriendStatus();toast('Checking who is online…')};
setInterval(()=>{
  presenceWatchdog();
  if(friends.length||recentPlayers.length||pendingFriendAdds.length){
    refreshFriendStatus();
    lastPresenceSent='';broadcastPresenceUpdate(); // heartbeat to friends
  }
},20000);
startPresence();

/* ---------- game state / networking ---------- */
let peer=null,hostConn=null,guestConns={}; // host: peerId->conn
let intentionalLeave=false,reconnectTimer=null,reconnectAttempts=0,lastHostPong=0;
let graceTimers={},lastSeenAt={}; // host: playerId -> timers / last heartbeat
let isHost=false,inRoom=false,roomCode='',myId='';
let state=null; // authoritative on host, mirrored on guests
let actions=[],redoStack=[]; // drawing actions for redraw/undo/redo (mirrored on every client)
let localStream=null,micOn=false,voiceCalls={};
let ratedThisTurn=false;
const roomPeerId=code=>'dg2-room-'+String(code).toLowerCase();
function roomLink(){return location.origin+location.pathname+'?room='+roomCode}
function defaultSettings(){const base={maxPlayers:8,language:'English',drawTime:80,rounds:3,gameMode:'Normal',wordCount:3,hints:2,theme:'General',difficulty:'medium',customWords:'',customOnly:false};const saved=store.get('roomSettings_'+friendCode,null);const fromSetup=(typeof setupSettings!=='undefined'&&setupSettings)?{maxPlayers:setupSettings.maxPlayers,language:setupSettings.language,drawTime:setupSettings.drawTime,rounds:setupSettings.rounds,gameMode:setupSettings.gameMode,wordCount:setupSettings.wordCount,hints:setupSettings.hints,theme:setupSettings.theme,difficulty:setupSettings.difficulty}:{};return Object.assign(base,saved||{},fromSetup)}
function saveRoomSettings(){if(state&&state.settings)store.set('roomSettings_'+friendCode,state.settings)}
function mePlayer(){return{id:myId,name:myName||'Player',avatar:avatar,friendCode:friendCode,legacyCode:legacyFriendCode||undefined,score:0,wins:0,likes:0,dislikes:0,host:isHost,mic:micOn,connected:true}}
function newState(){
  return{phase:'lobby',players:[mePlayer()],settings:defaultSettings(),round:0,order:[],turnIdx:0,
    drawerId:null,word:null,choices:[],usedWords:[],endsAt:0,timeLeft:0,revealed:[],guessed:[],turnPoints:{},lastWord:null,rated:{}};
}
function ensureName(){
  if(!identitySet||!myName){openIdentityPopup();return false}
  return true;
}
/* Recent join code: ONLY the most recently entered/joined code is kept.
   Every join attempt and every ?room= link overwrites it; stale/old-format
   saved codes are cleared so an old code can never resurrect. */
let recentJoinCode='';
function renderRecentJoinCode(){
  const chip=$('recentJoinChip');if(!chip)return;
  const input=$('setupJoinCode');
  const inputCode=input?normalizeShortCode(input.value):'';
  /* Never duplicate: if the input already shows the recent code, hide chip. */
  if(recentJoinCode&&inputCode!==recentJoinCode){
    chip.textContent='🕐 Recent: '+recentJoinCode;
    chip.title='Tap to fill, long-press/right-click to clear';
    chip.classList.remove('hidden');
  }else chip.classList.add('hidden');
}
function saveRecentJoinCode(code){
  /* Only called after a room is successfully created/joined.
     Does NOT pre-fill the Join input. */
  code=normalizeShortCode(code);
  if(!isShortCode(code))return;
  recentJoinCode=code;store.set('recentJoinCode',code);
  renderRecentJoinCode();
}
function clearRecentJoinCode(){
  recentJoinCode='';store.set('recentJoinCode','');
  renderRecentJoinCode();
}
(function loadRecentJoinCode(){
  try{ // clear any legacy saved room/join codes from older builds
    Object.keys(localStorage).forEach(k=>{
      if(k!=='dg2_recentJoinCode'&&/room|join/i.test(k))localStorage.removeItem(k);
    });
  }catch(e){}
  const saved=normalizeShortCode(store.get('recentJoinCode',''));
  recentJoinCode=isShortCode(saved)?saved:'';
  if(!recentJoinCode)store.set('recentJoinCode','');
  $('setupJoinCode').value=''; // Join input always opens empty
  renderRecentJoinCode();
})();
$('setupJoinCode').addEventListener('input',renderRecentJoinCode);
$('recentJoinChip').onclick=()=>{$('setupJoinCode').value=recentJoinCode;renderRecentJoinCode();$('setupJoinCode').focus()};
$('recentJoinChip').addEventListener('contextmenu',e=>{e.preventDefault();clearRecentJoinCode();toast('Recent room cleared')});
let recentChipPressTimer=null;
$('recentJoinChip').addEventListener('pointerdown',()=>{
  recentChipPressTimer=setTimeout(()=>{clearRecentJoinCode();toast('Recent room cleared')},700);
});
['pointerup','pointerleave','pointercancel'].forEach(ev=>
  $('recentJoinChip').addEventListener(ev,()=>clearTimeout(recentChipPressTimer)));
function createRoom(codeOverride){
  if(!ensureName())return;
  if(typeof Peer==='undefined'){toast('Connection library failed to load — check internet');return}
  leaveRoom(true);intentionalLeave=false;
  roomCode=isShortCode(normalizeShortCode(codeOverride))?normalizeShortCode(codeOverride):friendCode;isHost=true;inRoom=true;
  peer=new Peer(roomPeerId(roomCode),PEER_CONFIG);
  peer.on('open',id=>{
    myId=id;state=newState();actions=[];redoStack=[];clearCanvasLocal();saveActiveRoomSession(true);
    saveRecentJoinCode(roomCode);
    enterGameUI();broadcastState();sysMsg('Room created! Share the link with friends.','join');
    if(pendingInvite){const f=pendingInvite;pendingInvite=null;setTimeout(()=>sendInviteToFriend(f),400)}
  });
  peer.on('connection',conn=>hostOnConnection(conn));
  peer.on('call',call=>answerVoice(call));
  peer.on('disconnected',()=>{if(inRoom&&!intentionalLeave){setConnStatus('🔄 Reconnecting…');try{peer.reconnect()}catch(e){}}});
  peer.on('open',()=>setConnStatus(''));
  peer.on('error',e=>{
    if(e&&e.type==='unavailable-id'){toast('Your room is reconnecting…');setTimeout(createRoomRetry,1500)}
    else if(e&&['network','server-error','socket-error','socket-closed'].includes(e.type)){
      setConnStatus('🔄 Reconnecting…');
      setTimeout(()=>{try{if(peer&&peer.disconnected)peer.reconnect()}catch(_){}},2000);
    }
    else toast('Connection problem: '+((e&&e.type)||'unknown'));
  });
}
function createRoomRetry(){const keep=roomCode;leaveRoom(true);intentionalLeave=false;roomCode=keep;isHost=true;inRoom=true;
  peer=new Peer(roomPeerId(roomCode),PEER_CONFIG);
  peer.on('open',id=>{myId=id;state=newState();actions=[];redoStack=[];saveRecentJoinCode(roomCode);enterGameUI();broadcastState()});
  peer.on('connection',conn=>hostOnConnection(conn));peer.on('call',call=>answerVoice(call));
  peer.on('disconnected',()=>{if(inRoom&&!intentionalLeave){setConnStatus('🔄 Reconnecting…');try{peer.reconnect()}catch(e){}}});
  peer.on('error',e=>{
    if(e&&['network','server-error','socket-error','socket-closed'].includes(e.type)){
      setConnStatus('🔄 Reconnecting…');
      setTimeout(()=>{try{if(peer&&peer.disconnected)peer.reconnect()}catch(_){}},2000);
    }else toast('Could not create room — try again');
  });
}
function joinRoom(code){
  if(!ensureName())return;
  code=normalizeShortCode(code);
  if(!isShortCode(code)){toast('Enter the 5-character room code');return}
  if(typeof Peer==='undefined'){toast('Connection library failed to load — check internet');return}
  leaveRoom(true);intentionalLeave=false;
  roomCode=code;isHost=false;inRoom=true;reconnectAttempts=0;
  peer=new Peer(PEER_CONFIG);
  peer.on('open',id=>{myId=id;connectToHost(true)});
  peer.on('disconnected',()=>{
    if(inRoom&&!intentionalLeave){setConnStatus('🔄 Reconnecting…');try{peer.reconnect()}catch(e){scheduleGuestReconnect()}}
  });
  peer.on('call',call=>answerVoice(call));
  peer.on('error',e=>{
    if(e&&['network','server-error','socket-error','socket-closed'].includes(e.type)){
      if(inRoom&&!intentionalLeave){setConnStatus('🔄 Reconnecting…');scheduleGuestReconnect()}
    }else if(e&&e.type==='peer-unavailable'){
      if(reconnectAttempts>0)scheduleGuestReconnect();
      else toast('Room not found — check the code');
    }else toast('Connection problem: '+((e&&e.type)||'unknown'));
  });
}
function connectToHost(first){
  if(!peer||!inRoom||intentionalLeave)return;
  if(peer.disconnected){try{peer.reconnect()}catch(e){}}
  try{hostConn=peer.connect(roomPeerId(roomCode),{reliable:true})}catch(e){scheduleGuestReconnect();return}
  let opened=false;
  const timer=setTimeout(()=>{
    if(!opened){
      if(first&&reconnectAttempts===0){toast('Room not found — check the code');leaveRoom();showScreen('home')}
      else scheduleGuestReconnect();
    }
  },8000);
  hostConn.on('open',()=>{
    opened=true;clearTimeout(timer);reconnectAttempts=0;lastHostPong=Date.now();setConnStatus('');
    hostConn.send({type:'join',name:myName,avatar:avatar,friendCode:friendCode,legacyCode:legacyFriendCode||undefined,sessionId:mySessionId,mic:micOn,reconnect:!first});
    saveRecentJoinCode(roomCode);saveActiveRoomSession(false);
    enterGameUI();
    if(first)$('lobbyStatus').textContent='Joining room…';
  });
  hostConn.on('data',data=>{lastHostPong=Date.now();guestOnData(data)});
  hostConn.on('close',()=>{
    clearTimeout(timer);
    if(inRoom&&!intentionalLeave){setConnStatus('🔄 Reconnecting…');scheduleGuestReconnect()}
  });
  hostConn.on('error',()=>{
    clearTimeout(timer);
    if(inRoom&&!intentionalLeave&&!opened)scheduleGuestReconnect();
  });
}
function scheduleGuestReconnect(){
  if(!inRoom||intentionalLeave||isHost||reconnectTimer)return;
  if(reconnectAttempts>=12){
    setConnStatus('');
    toast('Could not reconnect — host may have left. Tap Join to try again.');
    return;
  }
  reconnectAttempts++;
  const delay=Math.min(15000,1000*Math.pow(2,reconnectAttempts-1));
  setConnStatus('🔄 Reconnecting…');
  reconnectTimer=setTimeout(()=>{reconnectTimer=null;connectToHost(false)},delay);
}
function leaveRoom(silent){
  if(!silent){clearRecentJoinCode();const ji=$('setupJoinCode');if(ji)ji.value=''}
  intentionalLeave=true;
  if(!silent)clearActiveRoomSession();
  if(reconnectTimer){clearTimeout(reconnectTimer);reconnectTimer=null}
  Object.values(graceTimers).forEach(t=>clearTimeout(t));graceTimers={};lastSeenAt={};
  setConnStatus('');
  Object.values(voiceCalls).forEach(c=>{try{c.close()}catch(e){}});voiceCalls={};
  Object.values(guestConns).forEach(c=>{try{c.close()}catch(e){}});guestConns={};
  if(hostConn){try{hostConn.close()}catch(e){}hostConn=null}
  if(peer){try{peer.destroy()}catch(e){}peer=null}
  const was=inRoom;inRoom=false;isHost=false;state=null;actions=[];redoStack=[];
  if(was)setTimeout(broadcastPresenceUpdate,300);
  if(was&&!silent)toast('Left the room');
}
$('leaveRoomBtn').onclick=()=>{if(aiMode)quitAiMode();else leaveRoom();showScreen('home')};

/* ===== BUILD 33: GAME SETUP card (rounds/theme/time/difficulty/...) ===== */
const THEME_WORDS={
  Animals:["cat","dog","elephant","penguin","giraffe","kangaroo","octopus","butterfly","dinosaur","turtle","rabbit","monkey","tiger","lion","frog","duck","horse","snake","spider","jellyfish","zebra","panda","owl","fox","bear","shark","whale","snail","bee","ant"],
  Food:["pizza","burger","ice cream","cake","banana","apple","mango","grapes","carrot","chocolate","cookie","sandwich","popcorn","pineapple","strawberry","cheese","egg","bread","lemon","orange","cupcake","donut","spaghetti","watermelon","peach","potato","tomato","candy","hamburger","avocado"],
  Objects:["umbrella","bicycle","camera","guitar","keyboard","toothbrush","balloon","kite","clock","phone","chair","table","lamp","key","book","shoe","hat","glasses","watch","bag","crown","rocket","train","boat","car","plane","drum","piano","scissors","candle"],
  Places:["castle","beach","mountain","island","bridge","school","hospital","farm","garden","park","lighthouse","volcano","waterfall","desert","forest","city","village","market","station","airport","library","museum","temple","palace","cave","river","lake","snowman","igloo","tent"]
};
let setupSettings=Object.assign({rounds:3,theme:'General',drawTime:80,maxPlayers:8,hints:2,wordCount:3,language:'English',gameMode:'Normal',difficulty:aiDifficulty||'medium'},store.get('setupSettings',{}));
let setupMode='play';
function saveSetupSettings(){store.set('setupSettings',setupSettings);aiDifficulty=setupSettings.difficulty;store.set('aiDifficulty',aiDifficulty);if(typeof renderDifficulty==='function')renderDifficulty()}
function renderSetupCard(){
  document.querySelectorAll('#setupCard .seg-row').forEach(row=>{
    const key=row.dataset.setup;
    row.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',String(setupSettings[key])===b.dataset.val));
  });
  const _nav=document.querySelector('.menu-buttons');if(_nav)_nav.classList.toggle('setup-open',!$('setupCard').classList.contains('hidden'));
  const room=setupMode==='room';
  $('setupTitle').textContent=room?'BLITZ SETUP':'CLASSIC SETUP';
  $('setupDesc').textContent=room?'Settings pick karo, START se room lobby banega — dost join karenge!':'Settings pick karo, START se AI game shuru hoga!';
  $('setupStartBtn').textContent=room?'CREATE ROOM LOBBY':'START AI GAME';
}
function openSetupCard(mode){
  setupMode=mode;closeHomePopups('setupCard');
  const card=$('setupCard');card.classList.remove('hidden','setup-unified');
  card.classList.toggle('setup-left',mode!=='room');
  card.classList.toggle('setup-right',mode==='room');
  const _n=document.querySelector('.menu-buttons');
  if(_n){_n.classList.add('setup-open');_n.classList.toggle('setup-open-left',mode!=='room');_n.classList.toggle('setup-open-right',mode==='room')}
  renderSetupCard();
}
document.querySelectorAll('#setupCard .seg-row button').forEach(b=>b.onclick=()=>{
  const key=b.parentElement.dataset.setup;
  setupSettings[key]=['rounds','drawTime','maxPlayers','hints','wordCount'].includes(key)?+b.dataset.val:b.dataset.val;
  if(key==='difficulty'){ // difficulty preset time/hints, user can still change after
    const preset={easy:{drawTime:120,hints:3},medium:{drawTime:80,hints:2},hard:{drawTime:45,hints:1}}[setupSettings.difficulty];
    if(preset)Object.assign(setupSettings,preset);
  }
  saveSetupSettings();renderSetupCard();
});
$('setupClose').onclick=closeSetupCard;
function closeSetupCard(){$('setupCard').classList.add('hidden');const n=document.querySelector('.menu-buttons');if(n)n.classList.remove('setup-open','setup-open-left','setup-open-right')}
$('setupJoinBtn').onclick=()=>{requireIdentity(()=>{if(aiMode)quitAiMode();closeSetupCard();joinRoom($('setupJoinCode').value)})};
const _hfb=$('homeFriendsBtn');if(_hfb)_hfb.onclick=()=>toggleHomeFriends();
const _fdb=$('freeDrawBtn');if(_fdb)_fdb.onclick=()=>requireIdentity(()=>startAiMode());
$('setupStartBtn').onclick=()=>{
  saveSetupSettings();
  closeSetupCard();
  if(setupMode==='room')requireIdentity(()=>{if(aiMode)quitAiMode();createRoom()});
  else requireIdentity(()=>startAiMode());
};

/* home menu: PLAY submenu / OPTIONS / HOW TO PLAY */
function closeHomePopups(exceptId){
  ['homeFriendsPanel','howtoCard','setupCard','homeBoardsPanel'].forEach(id=>{
    if(id!==exceptId)$(id).classList.add('hidden')});
  const _nav=document.querySelector('.menu-buttons');
  if(_nav){const so=exceptId==='setupCard'&&!$('setupCard').classList.contains('hidden');_nav.classList.toggle('setup-open',so);if(!so)_nav.classList.remove('setup-open-left','setup-open-right')}
}
$('playBtn').onclick=()=>{
  // Mode click -> GAME SETUP card first (rounds/theme/time/...), START opens Play options.
  if(!$('setupCard').classList.contains('hidden')&&setupMode==='play'){closeSetupCard();return}
  requireIdentity(()=>openSetupCard('play'));
};
$('createRoomHomeBtn').onclick=()=>{
  if(!$('setupCard').classList.contains('hidden')&&setupMode==='room'){closeSetupCard();return}
  requireIdentity(()=>openSetupCard('room'))};
function toggleHowto(){
  const card=$('howtoCard'),open=card.classList.toggle('hidden')===false;
  if(open)closeHomePopups('howtoCard');
}
$('howtoClose').onclick=()=>{$('howtoCard').classList.add('hidden')};
$('homeFriendsClose').onclick=()=>{$('homeFriendsPanel').classList.add('hidden')};
$('copyInviteBtn').onclick=()=>copyText(roomLink(),'Invite link copied!');

/* ---------- host authoritative logic ---------- */
function hostOnConnection(conn){
  conn.on('data',data=>hostOnData(conn,data));
  conn.on('close',()=>hostOnLeave(conn.peer));
  conn.on('error',()=>hostOnLeave(conn.peer));
}
function playerById(id){return state?state.players.find(p=>p.id===id):null}
function hostOnData(conn,data){
  if(!state||!data)return;
  if(data.type==='ping'){try{conn.send({type:'pong'})}catch(e){}return}
  if(data.type==='pong'){lastSeenAt[conn.peer]=Date.now();return}
  if(data.type==='join'){
    const code=normalizeShortCode(data.friendCode);
    const validCode=isShortCode(code)?code:'';
    /* DEDUPE by UID + session identity: a refresh/rejoin must reclaim the
       ONE existing row — never leave a ghost duplicate behind. */
    const matches=state.players.filter(p=>!p.host&&(
      p.id===conn.peer||
      (validCode&&normalizeShortCode(p.friendCode)===validCode)||
      (data.sessionId&&p.sessionId&&p.sessionId===data.sessionId)));
    if(matches.length){
      // Keep the best row: same session first, then highest score.
      matches.sort((a,b)=>((b.sessionId===data.sessionId)-(a.sessionId===data.sessionId))||(b.score-a.score));
      const existing=matches[0];
      // Remove every other duplicate ghost row + close its old connection.
      matches.slice(1).forEach(ghost=>{
        if(graceTimers[ghost.id]){clearTimeout(graceTimers[ghost.id]);delete graceTimers[ghost.id]}
        if(graceTimers[ghost.id+'-drawer']){clearTimeout(graceTimers[ghost.id+'-drawer']);delete graceTimers[ghost.id+'-drawer']}
        const gc=guestConns[ghost.id];if(gc&&gc!==conn){try{gc.close()}catch(e){}}
        delete guestConns[ghost.id];delete lastSeenAt[ghost.id];
        state.players=state.players.filter(x=>x.id!==ghost.id);
        state.order=state.order.filter(id=>id!==ghost.id);
        state.guessed=state.guessed.filter(id=>id!==ghost.id);
        if(state.drawerId===ghost.id)state.drawerId=conn.peer;
      });
      const oldId=existing.id;
      if(graceTimers[oldId]){clearTimeout(graceTimers[oldId]);delete graceTimers[oldId]}
      if(graceTimers[oldId+'-drawer']){clearTimeout(graceTimers[oldId+'-drawer']);delete graceTimers[oldId+'-drawer']}
      if(oldId!==conn.peer){
        const oc=guestConns[oldId];if(oc&&oc!==conn){try{oc.close()}catch(e){}} // close stale connection
        delete guestConns[oldId];delete lastSeenAt[oldId];
        state.order=state.order.map(id=>id===oldId?conn.peer:id);
        if(state.drawerId===oldId)state.drawerId=conn.peer;
        state.guessed=state.guessed.map(id=>id===oldId?conn.peer:id);
        if(state.turnPoints[oldId]!=null){state.turnPoints[conn.peer]=state.turnPoints[oldId];delete state.turnPoints[oldId]}
        if(state.rated[oldId]){state.rated[conn.peer]=state.rated[oldId];delete state.rated[oldId]}
        existing.id=conn.peer;
      }
      existing.name=String(data.name||existing.name).slice(0,16);
      if(data.avatar)existing.avatar=data.avatar;
      if(validCode)existing.friendCode=validCode;
      if(data.legacyCode)existing.legacyCode=normalizeShortCode(data.legacyCode);
      if(data.sessionId)existing.sessionId=data.sessionId;
      existing.mic=!!data.mic;existing.connected=true;
      guestConns[conn.peer]=conn;lastSeenAt[conn.peer]=Date.now();
      broadcastChat({kind:'join',fromId:conn.peer,text:existing.name+' reconnected!'});
      broadcastState();
      try{conn.send({type:'actions',actions:actions})}catch(e){}
      return;
    }
    if(state.players.length>=state.settings.maxPlayers){conn.send({type:'rejected',reason:'Room is full'});setTimeout(()=>conn.close(),300);return}
    guestConns[conn.peer]=conn;lastSeenAt[conn.peer]=Date.now();
    state.players.push({id:conn.peer,name:String(data.name||'Player').slice(0,16),avatar:data.avatar||avatar,
      friendCode:validCode,legacyCode:data.legacyCode?normalizeShortCode(data.legacyCode):undefined,
      sessionId:data.sessionId||'',score:0,wins:0,likes:0,dislikes:0,host:false,mic:!!data.mic,connected:true});
    broadcastChat({kind:'join',fromId:conn.peer,text:data.name+' joined the room!'});
    broadcastState();
    conn.send({type:'actions',actions:actions});
    return;
  }
  const p=playerById(conn.peer);if(!p)return;
  if(data.type==='guess')handleGuess(p,data.text);
  else if(data.type==='choose')chooseWord(p,data.word);
  else if(data.type==='refreshWords')refreshWords(p);
  else if(data.type==='skipWord')skipWordHost(p);
  else if(data.type==='action'&&state.drawerId===p.id)applyAction(data.action,true);
  else if(data.type==='mic'){p.mic=!!data.on;broadcastState()}
  else if(data.type==='rate')handleRate(p,data.up);
  else if(data.type==='votekick')handleVoteKick(p,data.targetId);
}
function hostOnLeave(id,immediate){
  if(!state||!playerById(id))return;
  const p=playerById(id);
  delete guestConns[id];
  if(!immediate&&!p.host){
    // Grace period: keep their score/place while they auto-reconnect.
    if(p.connected===false)return;
    p.connected=false;
    broadcastChat({kind:'leave',text:p.name+' disconnected — reconnecting…'});
    broadcastState();
    if(state.drawerId===id&&(state.phase==='drawing'||state.phase==='choosing')){
      graceTimers[id+'-drawer']=setTimeout(()=>{
        const cur=playerById(id);
        if(cur&&cur.connected===false&&state.drawerId===id&&
           (state.phase==='drawing'||state.phase==='choosing')){
          broadcastChat({kind:'system',text:'The drawer disconnected!'});endTurn();
        }
      },10000);
    }
    graceTimers[id]=setTimeout(()=>hostOnLeave(id,true),15000); // short grace, then ghost removed
    return;
  }
  if(graceTimers[id]){clearTimeout(graceTimers[id]);delete graceTimers[id]}
  if(graceTimers[id+'-drawer']){clearTimeout(graceTimers[id+'-drawer']);delete graceTimers[id+'-drawer']}
  state.players=state.players.filter(x=>x.id!==id);
  broadcastChat({kind:'leave',text:p.name+' left the room!'});
  if(state.phase==='drawing'||state.phase==='choosing'){
    if(state.drawerId===id){broadcastChat({kind:'system',text:'The drawer left the game!'});endTurn()}
    else if(allGuessed())endTurn();
  }
  broadcastState();
}
function sanitizedState(forId){
  const s=JSON.parse(JSON.stringify(state));
  const canSeeWord=forId===state.drawerId||state.guessed.includes(forId)||
    state.phase==='turnEnd'||state.phase==='podium';
  if(state.word){
    let idx=0;
    s.hintParts=state.word.split(' ').map(w=>{
      const chars=[...w].map(ch=>state.revealed.includes(idx++)?ch:'_');
      idx++; // skip the space between words
      return{count:w.length,chars:chars};
    });
    s.hintDisplay=s.hintParts.map(x=>x.chars.join(' ')).join('   ')+'  '+s.hintParts.map(x=>x.count).join(' ');
  }
  s.players.forEach(p=>{delete p.sessionId});
  if(!canSeeWord)s.word=null;
  if(forId!==state.drawerId)s.choices=[];
  s.youId=forId;
  return s;
}
function broadcastState(){
  if(!isHost||!state)return;
  Object.entries(guestConns).forEach(([id,conn])=>{try{conn.send({type:'state',state:sanitizedState(id)})}catch(e){}});
  renderState(sanitizedState(myId));
}
function broadcastChat(msg){
  Object.values(guestConns).forEach(c=>{try{c.send({type:'chat',msg:msg})}catch(e){}});
  addChat(msg);
}
function sendTo(id,msg){const c=guestConns[id];if(c){try{c.send(msg)}catch(e){}}else if(id===myId)guestOnData(msg)}
function validateCustomWords(raw,customOnly){
  raw=String(raw||'');
  if(raw.length>20000)return{words:[],error:'Custom words are too long: 20000 characters maximum.'};
  if(!raw.trim())return customOnly?{words:[],error:'Add at least 10 custom words, or untick "Use custom words only".'}:{words:[],error:''};
  const words=raw.split(',').map(w=>w.trim()).filter(Boolean);
  const bad=words.find(w=>w.length<1||w.length>32);
  if(bad)return{words:[],error:'Each custom word must be 1-32 characters: "'+bad.slice(0,40)+'" is '+bad.length+' characters.'};
  if(words.length<10)return{words:[],error:'Minimum of 10 custom words needed (you have '+words.length+'). Separate words by a , (comma).'};
  return{words:words.map(w=>w.toLowerCase()),error:''};
}
function showCustomWordsError(err){
  const el=$('customWordsError');if(!el)return;
  el.textContent=err||'';el.classList.toggle('hidden',!err);
}
function readSettingsFromUI(){
  return{maxPlayers:+$('setMaxPlayers').value,language:$('setLanguage').value,drawTime:+$('setDrawTime').value,rounds:+$('setRounds').value,
    gameMode:$('setGameMode').value,wordCount:+$('setWordCount').value,hints:+$('setHints').value,
    theme:(state&&state.settings&&state.settings.theme)||setupSettings.theme,
    difficulty:(state&&state.settings&&state.settings.difficulty)||setupSettings.difficulty,
    customWords:$('setCustomWords').value,customOnly:$('setCustomOnly').checked};
}
function applySettingsToUI(s){
  s=Object.assign(defaultSettings(),s||{});
  $('setMaxPlayers').value=String(s.maxPlayers);$('setLanguage').value=s.language;
  $('setDrawTime').value=String(s.drawTime);$('setRounds').value=String(s.rounds);
  $('setGameMode').value=s.gameMode;$('setWordCount').value=String(s.wordCount);
  $('setHints').value=String(s.hints);$('setCustomWords').value=s.customWords||'';
  $('setCustomOnly').checked=!!s.customOnly;
}
['setMaxPlayers','setLanguage','setDrawTime','setRounds','setGameMode','setWordCount','setHints','setCustomWords','setCustomOnly']
.forEach(id=>$(id).addEventListener('change',()=>{
  if(isHost&&state&&state.phase==='lobby'){
    state.settings=readSettingsFromUI();saveRoomSettings();
    showCustomWordsError(validateCustomWords(state.settings.customWords,state.settings.customOnly).error);
    broadcastState();
  }
}));
$('setCustomWords').addEventListener('input',()=>{
  showCustomWordsError(validateCustomWords($('setCustomWords').value,$('setCustomOnly').checked).error);
});
$('startGameBtn').onclick=()=>{
  sfx.gameStart();
  if(!isHost||!state)return;
  if(state.players.length<2){toast('At least 2 players needed — share the link!');return}
  state.settings=readSettingsFromUI();saveRoomSettings();
  const customCheck=validateCustomWords(state.settings.customWords,state.settings.customOnly);
  showCustomWordsError(customCheck.error);
  if(customCheck.error){toast(customCheck.error);$('lobbyStatus').textContent=customCheck.error;broadcastState();return}
  if(state.players.length>state.settings.maxPlayers){toast('Players setting is '+state.settings.maxPlayers+' but '+state.players.length+' players are in the room');return}
  state.players.forEach(p=>{p.score=0;p.wins=0;p.likes=0;p.dislikes=0});
  state.order=state.players.map(p=>p.id);
  // shuffle first drawer order, then it repeats each round
  for(let i=state.order.length-1;i>0;i--){const j=ri(i+1);[state.order[i],state.order[j]]=[state.order[j],state.order[i]]}
  state.round=1;state.turnIdx=0;
  broadcastChat({kind:'system',text:'Game started! Round 1 of '+state.settings.rounds});
  startChoosing();
};
function wordPool(){
  const custom=validateCustomWords(state.settings.customWords,state.settings.customOnly).words;
  if(state.settings.customOnly&&custom.length>=10)return custom;
  let base;
  if(state.settings.theme==='Easy Mix')base=EASY_WORDS;
  else if(THEME_WORDS[state.settings.theme])base=THEME_WORDS[state.settings.theme];
  else if(state.settings.difficulty==='easy')base=EASY_WORDS;
  else if(state.settings.difficulty==='hard')base=(WORDS_BY_LANGUAGE[state.settings.language]||WORDS).filter(w=>w.replace(/ /g,'').length>=8);
  else base=WORDS_BY_LANGUAGE[state.settings.language]||WORDS;
  return custom.length>=10?base.concat(custom):base;
}
function pickWordChoices(exclude){
  const count=state.settings.wordCount;
  const banned=new Set([...(state.usedWords||[]),...(exclude||[])]);
  let pool=[...new Set(wordPool())].filter(w=>!banned.has(w));
  if(pool.length<count){
    // Pool exhausted: allow words from earlier turns again, but never
    // repeat the options currently being replaced.
    pool=[...new Set(wordPool())].filter(w=>!(exclude||[]).includes(w));
    state.usedWords=(state.usedWords||[]).filter(w=>(exclude||[]).includes(w));
  }
  const choices=[];
  const customOnly=state.settings.customOnly&&validateCustomWords(state.settings.customWords,true).words.length>=10;
  if(!customOnly&&count>=2&&state.settings.difficulty==='medium'&&(!state.settings.theme||state.settings.theme==='General')){
    const easyPool=EASY_WORDS.filter(w=>!banned.has(w)&&!(exclude||[]).includes(w));
    const easyCount=count>=3?(Math.random()<0.5?1:2):1;
    for(let i=0;i<easyCount&&easyPool.length;i++)choices.push(easyPool.splice(ri(easyPool.length),1)[0]);
  }
  while(choices.length<count&&pool.length){const w=pool.splice(ri(pool.length),1)[0];if(!choices.includes(w))choices.push(w)}
  for(let i=choices.length-1;i>0;i--){const j=ri(i+1);[choices[i],choices[j]]=[choices[j],choices[i]]}
  return choices;
}
function refreshWords(p){
  if(!isHost||!state||state.phase!=='choosing'||state.drawerId!==p.id||state.wordRefreshUsed)return;
  const oldChoices=state.choices||[];
  const fresh=pickWordChoices(oldChoices);
  if(!fresh.length)return;
  // Retire the replaced options so they do not repeat later this game.
  state.usedWords=state.usedWords||[];
  oldChoices.forEach(w=>{if(!state.usedWords.includes(w))state.usedWords.push(w)});
  state.choices=fresh;
  state.wordRefreshUsed=true;
  broadcastState();
}
function startChoosing(){
  // skip players who left
  while(state.turnIdx<state.order.length&&(!playerById(state.order[state.turnIdx])||playerById(state.order[state.turnIdx]).connected===false))state.turnIdx++;
  if(state.turnIdx>=state.order.length){nextRoundOrPodium();return}
  state.drawerId=state.order[state.turnIdx];
  state.phase='choosing';state.word=null;state.guessed=[];state.turnPoints={};state.revealed=[];state.rated={};
  actions=[];redoStack=[];broadcastActions();
  state.usedWords=state.usedWords||[];
  state.wordRefreshUsed=false;
  state.choices=pickWordChoices([]);
  state.endsAt=Date.now()+15000;state.timeLeft=15;
  const drawer=playerById(state.drawerId);
  broadcastChat({kind:'system',text:(drawer?drawer.name:'Someone')+' is choosing a word!'});
  broadcastState();
}
function chooseWord(p,word){
  if(!isHost||state.phase!=='choosing'||state.drawerId!==p.id)return;
  if(!state.choices.includes(word))return;
  state.word=word;state.phase='drawing';state.usedWords=state.usedWords||[];if(!state.usedWords.includes(word))state.usedWords.push(word);
  state.endsAt=Date.now()+state.settings.drawTime*1000;state.timeLeft=state.settings.drawTime;
  broadcastChat({kind:'system',text:p.name+' is drawing now!'});
  broadcastState();
}
function hintSchedule(){
  // Normal: reveal up to Hints letters at even fractions of draw time.
  // Hidden: reveal none. Combination: fewer hints, only in the second half.
  const total=state.settings.drawTime,elapsed=total-state.timeLeft;
  let hints=state.settings.hints;
  if(!state.word||hints<=0||state.settings.gameMode==='Hidden')return;
  let should;
  if(state.settings.gameMode==='Combination'){
    hints=Math.max(1,Math.ceil(hints/2));
    const late=Math.max(0,elapsed-total/2);
    should=Math.min(hints,Math.floor(late/((total/2)/(hints+1))));
  }else{
    should=elapsed<total*0.05?0:Math.min(hints,1+Math.floor((elapsed-total*0.05)/((total*0.8)/hints)));
  }
  const letterIdx=[];[...state.word].forEach((ch,i)=>{if(ch!==' ')letterIdx.push(i)});
  while(state.revealed.length<Math.min(should,letterIdx.length-1)){
    const cand=letterIdx.filter(i=>!state.revealed.includes(i));
    if(!cand.length)break;
    state.revealed.push(cand[ri(cand.length)]);
  }
}
function editDistance(a,b){
  const m=a.length,n=b.length;if(Math.abs(m-n)>1)return 99;
  const dp=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=0;j<=n;j++)dp[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return dp[m][n];
}
function handleGuess(p,text){
  text=String(text||'').trim().slice(0,60);if(!text)return;
  const inGame=state.phase==='drawing';
  const isDrawer=p.id===state.drawerId;
  if(inGame&&!isDrawer&&!state.guessed.includes(p.id)&&text.toLowerCase()===String(state.word).toLowerCase()){
    state.guessed.push(p.id);p.wins=(p.wins||0)+1;
    const pts=100+Math.round(200*Math.max(0,state.timeLeft)/state.settings.drawTime);
    state.turnPoints[p.id]=(state.turnPoints[p.id]||0)+pts;
    state.endsAt+=5000;state.timeLeft+=5; /* +5 second bonus */
    broadcastChat({kind:'correct',text:p.name+' has guessed the word!',announceName:p.name,guesserId:p.id,pointsSuffix:'! +'+pts+' points'});
    broadcastState();
    if(allGuessed())endTurn();
    return;
  }
  broadcastChat({kind:'guess',name:p.name,text:text,fromId:p.id});
  if(inGame&&!isDrawer&&!state.guessed.includes(p.id)&&state.word&&
     editDistance(text.toLowerCase(),String(state.word).toLowerCase())===1){
    sendTo(p.id,{type:'chat',msg:{kind:'close',text:'"'+text+'" is close!'}});
  }
}
function allGuessed(){
  const guessers=state.players.filter(p=>p.id!==state.drawerId&&p.connected!==false);
  return guessers.length>0&&guessers.every(p=>state.guessed.includes(p.id));
}
function endTurn(reason){
  if(state.phase==='turnEnd'||state.phase==='podium')return;
  const timedOut=reason==='timeout'&&state.phase==='drawing';
  // drawer bonus
  const drawer=playerById(state.drawerId);
  if(drawer&&state.guessed.length)
    state.turnPoints[drawer.id]=(state.turnPoints[drawer.id]||0)+50*state.guessed.length;
  Object.entries(state.turnPoints).forEach(([id,pts])=>{const p=playerById(id);if(p)p.score+=pts});
  state.lastWord=state.word;state.phase='turnEnd';
  state.endsAt=Date.now()+3500;state.timeLeft=3;
  if(timedOut)broadcastChat({kind:'system',text:"⏰ Time up! The word was '"+state.word+"'"});
  else if(state.word)broadcastChat({kind:'system',text:"The word was '"+state.word+"'"});
  if(!timedOut)sfx.end();
  broadcastState();
}
function nextTurn(){
  state.turnIdx++;
  if(state.turnIdx>=state.order.length){nextRoundOrPodium();return}
  startChoosing();
}
function nextRoundOrPodium(){
  if(state.round>=state.settings.rounds){showPodium();return}
  state.round++;state.turnIdx=0;
  state.order=state.order.filter(id=>playerById(id));
  // include anyone who joined mid-game at the end of order
  state.players.forEach(p=>{if(!state.order.includes(p.id))state.order.push(p.id)});
  broadcastChat({kind:'system',text:'Round '+state.round+' of '+state.settings.rounds});
  startChoosing();
}
function showPodium(){
  state.phase='podium';state.endsAt=Date.now()+15000;state.timeLeft=15;
  const sorted=state.players.slice().sort((a,b)=>b.score-a.score);
  if(sorted[0])broadcastChat({kind:'winner',text:sorted[0].name+' won with a score of '+sorted[0].score+'!'});
  broadcastState();
}
function backToLobby(){
  state.phase='lobby';state.round=0;state.drawerId=null;state.word=null;state.guessed=[];state.turnPoints={};
  state.players.forEach(p=>{p.score=0;p.wins=0;p.likes=0;p.dislikes=0});actions=[];redoStack=[];broadcastActions();broadcastState();
}
/* heartbeat: detect drops fast, auto-reconnect instead of kicking */
setInterval(()=>{
  if(!inRoom||intentionalLeave)return;
  if(isHost){
    Object.entries(guestConns).forEach(([id,conn])=>{
      try{conn.send({type:'ping'})}catch(e){}
      const p=playerById(id);
      if(p&&p.connected!==false&&lastSeenAt[id]&&Date.now()-lastSeenAt[id]>12000)hostOnLeave(id);
    });
  }else if(hostConn&&hostConn.open){
    try{hostConn.send({type:'ping'})}catch(e){}
    if(lastHostPong&&Date.now()-lastHostPong>20000){
      setConnStatus('🔄 Reconnecting…');
      try{hostConn.close()}catch(e){}
      scheduleGuestReconnect();
    }
  }
},5000);
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState!=='visible')return;
  presenceWatchdog();
  if(!inRoom||intentionalLeave)return;
  if(peer&&peer.disconnected)try{peer.reconnect()}catch(e){}
  if(!isHost&&(!hostConn||!hostConn.open)){reconnectAttempts=0;scheduleGuestReconnect()}
});
window.addEventListener('online',()=>{
  presenceWatchdog();
  if(!inRoom||intentionalLeave)return;
  if(peer&&peer.disconnected)try{peer.reconnect()}catch(e){}
  if(!isHost&&(!hostConn||!hostConn.open)){reconnectAttempts=0;scheduleGuestReconnect()}
});
/* host clock */
setInterval(()=>{
  if(!isHost||!state||!inRoom)return;
  if(['choosing','drawing','turnEnd','podium'].includes(state.phase)){
    const left=Math.max(0,Math.ceil((state.endsAt-Date.now())/1000));
    if(left!==state.timeLeft){
      state.timeLeft=left;
      const revealedBefore=state.revealed.length;
      if(state.phase==='drawing'){hintSchedule();timerTickSound(left,state.phase)}
      if(state.revealed.length!==revealedBefore)broadcastState();
      else{
        // Lightweight tick instead of full state every second.
        Object.values(guestConns).forEach(c=>{try{c.send({type:'tick',timeLeft:left})}catch(e){}});
        updateTimerUI(left,state);
      }
    }
    if(Date.now()>=state.endsAt){
      if(state.phase==='choosing'){
        const drawer=playerById(state.drawerId);
        if(drawer&&state.choices.length)chooseWord(drawer,state.choices[0]);else endTurn();
      }
      else if(state.phase==='drawing')endTurn('timeout');
      else if(state.phase==='turnEnd')nextTurn();
      else if(state.phase==='podium')backToLobby();
    }
  }
},250);
function handleRate(p,up){
  if(state.phase!=='drawing'||p.id===state.drawerId||state.rated[p.id])return;
  state.rated[p.id]=up?'up':'down';
  const drawer=playerById(state.drawerId);
  if(drawer){if(up)drawer.likes=(drawer.likes||0)+1;else drawer.dislikes=(drawer.dislikes||0)+1}
  broadcastState();
  sendTo(state.drawerId,{type:'chat',msg:{kind:'system',text:p.name+(up?' liked 👍':' disliked 👎')+' the drawing'}});
}
let kickVotes={};
function handleVoteKick(voter,targetId){
  const target=playerById(targetId);
  if(!target||target.host||voter.id===targetId)return;
  kickVotes[targetId]=kickVotes[targetId]||new Set();
  kickVotes[targetId].add(voter.id);
  const need=Math.floor(state.players.length/2)+1;
  broadcastChat({kind:'system',text:voter.name+' is voting to kick '+target.name+' ('+kickVotes[targetId].size+'/'+need+')'});
  if(kickVotes[targetId].size>=need){
    sendTo(targetId,{type:'kicked'});
    const conn=guestConns[targetId];
    setTimeout(()=>{if(conn)try{conn.close()}catch(e){}hostOnLeave(targetId,true)},300);
    delete kickVotes[targetId];
  }
}

/* ---------- guest ---------- */
function guestOnData(data){
  if(!data)return;
  if(data.type==='ping'){if(hostConn&&hostConn.open)try{hostConn.send({type:'pong'})}catch(e){}return}
  if(data.type==='pong'){lastHostPong=Date.now();return}
  if(data.type==='tick'){
    if(state){state.timeLeft=data.timeLeft;updateTimerUI(data.timeLeft,state);
      timerTickSound(data.timeLeft,state.phase)}
    return;
  }
  if(data.type==='state'){state=data.state;renderState(state)}
  else if(data.type==='chat')addChat(data.msg);
  else if(data.type==='action'){if(!(state&&state.drawerId===myId))applyAction(data.action,false)}
  else if(data.type==='actions'){actions=data.actions||[];redoStack=[];redrawAll();updateUndoRedoBtns()}
  else if(data.type==='sfx'&&sfx[data.name])sfx[data.name]();
  else if(data.type==='rejected'){toast(data.reason||'Could not join');leaveRoom();showScreen('home')}
  else if(data.type==='kicked'){toast('You were voted out of the room');leaveRoom();showScreen('home')}
}
function sendToHost(msg){
  if(aiMode){aiHandleAction(msg);return}
  if(isHost){ // host acts locally through same handlers
    const me=playerById(myId);if(!me)return;
    if(msg.type==='guess')handleGuess(me,msg.text);
    else if(msg.type==='choose')chooseWord(me,msg.word);
    else if(msg.type==='skipWord')skipWordHost(me);
    else if(msg.type==='refreshWords')refreshWords(me);
    else if(msg.type==='rate')handleRate(me,msg.up);
    else if(msg.type==='votekick')handleVoteKick(me,msg.targetId);
  }else if(hostConn&&hostConn.open)hostConn.send(msg);
}
/* ---------- canvas ---------- */
const board=$('board'),ctx=board.getContext('2d');
let tool='brush',colour='#000000',brushSize=6,drawing=false,lastPt=null,curStrokeId=null,pendingPts=[],flushTimer=null;
function clearCanvasLocal(){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,board.width,board.height)}
clearCanvasLocal();
function buildPalette(){
  const pal=$('palette');pal.innerHTML='';
  COLOURS.forEach(c=>{
    const b=document.createElement('button');b.className='swatch'+(c===colour?' sel':'');
    b.style.background=c;b.title=c;
    b.onclick=()=>{colour=c;$('currentColour').style.background=c;
      pal.querySelectorAll('.swatch').forEach(x=>x.classList.toggle('sel',x.title===c));};
    pal.appendChild(b);
  });
  $('currentColour').style.background=colour;
  const sizes=[2,4,6,12,24],box=$('brushSizes');box.innerHTML='';
  sizes.forEach(s=>{
    const b=document.createElement('button');b.className='brush-dot'+(s===brushSize?' sel':'');
    b.innerHTML=`<i style="width:${Math.min(24,s+3)}px;height:${Math.min(24,s+3)}px"></i>`;b.title='Brush '+s;
    b.onclick=()=>{brushSize=s;box.querySelectorAll('.brush-dot').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');};
    box.appendChild(b);
  });
}
buildPalette();
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{
  tool=b.dataset.tool;
  document.querySelectorAll('[data-tool]').forEach(x=>x.classList.toggle('active',x===b));
});
function canDraw(){return state&&state.phase==='drawing'&&state.drawerId===myId}
function ptFromEvent(e){
  const r=board.getBoundingClientRect();
  const rx=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),ry=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));
  return{x:Math.round(rx*10000)/10000,y:Math.round(ry*10000)/10000};
}
function drawSegment(a,b,col,size){
  ctx.strokeStyle=col;ctx.lineWidth=size;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(a.x*board.width,a.y*board.height);
  ctx.lineTo(b.x*board.width,b.y*board.height);ctx.stroke();
}
function floodFill(pt,col){
  const sx=Math.floor(pt.x*board.width),sy=Math.floor(pt.y*board.height);
  const img=ctx.getImageData(0,0,board.width,board.height),d=img.data,W=board.width,H=board.height;
  const idx=(x,y)=>(y*W+x)*4,si=idx(sx,sy);
  const target=[d[si],d[si+1],d[si+2],d[si+3]];
  const tmp=document.createElement('canvas');tmp.width=tmp.height=1;
  const tctx=tmp.getContext('2d');tctx.fillStyle=col;tctx.fillRect(0,0,1,1);
  const fc=tctx.getImageData(0,0,1,1).data;
  if(target[0]===fc[0]&&target[1]===fc[1]&&target[2]===fc[2])return;
  const match=i=>Math.abs(d[i]-target[0])<24&&Math.abs(d[i+1]-target[1])<24&&Math.abs(d[i+2]-target[2])<24;
  const stack=[[sx,sy]],seen=new Uint8Array(W*H);
  while(stack.length){
    const[x,y]=stack.pop();if(x<0||y<0||x>=W||y>=H)continue;
    const p=y*W+x;if(seen[p])continue;seen[p]=1;
    const i=idx(x,y);if(!match(i))continue;
    d[i]=fc[0];d[i+1]=fc[1];d[i+2]=fc[2];d[i+3]=255;
    stack.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);
  }
  ctx.putImageData(img,0,0);
}
function renderAction(a){
  if(a.kind==='segs'&&Array.isArray(a.pts)){
    for(let i=1;i<a.pts.length;i++)
      drawSegment({x:a.pts[i-1][0],y:a.pts[i-1][1]},{x:a.pts[i][0],y:a.pts[i][1]},a.colour,a.size);
    if(a.pts.length===1)drawSegment({x:a.pts[0][0],y:a.pts[0][1]},{x:a.pts[0][0],y:a.pts[0][1]},a.colour,a.size);
  }
  else if(a.kind==='seg')drawSegment(a.a,a.b,a.colour,a.size);
  else if(a.kind==='fill')floodFill(a.pt,a.colour);
  else if(a.kind==='clear')clearCanvasLocal();
}
function redrawAll(){clearCanvasLocal();actions.forEach(renderAction)}
function broadcastActions(){
  Object.values(guestConns).forEach(c=>{try{c.send({type:'actions',actions:actions})}catch(e){}});
  redrawAll();
}
function updateUndoRedoBtns(){
  const u=$('undoBtn'),r=$('redoBtn');if(!u||!r)return;
  const can=typeof canDraw==='function'&&canDraw();
  u.disabled=!can||!actions.length;
  r.disabled=!can||!redoStack.length;
}
function applyAction(action,fromGuest){
  // host receives drawer actions; guests receive relayed actions.
  // Undo/redo are relayed like any action, so every canvas stays in sync.
  if(action.kind==='undo'){
    // remove last stroke group / fill / clear, keep it for redo
    if(actions.length){
      const last=actions[actions.length-1];
      if((last.kind==='seg'||last.kind==='segs')&&last.strokeId){
        const removed=actions.filter(x=>x.strokeId===last.strokeId);
        actions=actions.filter(x=>x.strokeId!==last.strokeId);
        redoStack.push(removed);
      }else redoStack.push([actions.pop()]);
    }
    redrawAll();
  }else if(action.kind==='redo'){
    const group=redoStack.pop();
    if(group&&group.length){actions.push(...group);redrawAll()}
  }else{
    redoStack=[]; // a new stroke/fill/clear clears the redo stack
    actions.push(action);
    // Drawer already drew these points locally — don't draw twice.
    if(!(action.kind==='segs'&&state&&state.drawerId===myId))renderAction(action);
  }
  updateUndoRedoBtns();
  if(isHost){
    Object.entries(guestConns).forEach(([id,c])=>{
      try{c.send({type:'action',action:action})}catch(e){}
    });
  }
}
function emitAction(action){
  if(isHost)applyAction(action,false);
  else{ // guest drawer: draw locally now, host relays (host echo would double-draw segments harmlessly; skip echo by stroke id check not needed for lines)
    if(action.kind==='undo'||action.kind==='redo'){applyAction(action,false)}
    else{redoStack=[];actions.push(action);if(action.kind!=='segs')renderAction(action);updateUndoRedoBtns()}
    if(hostConn&&hostConn.open)hostConn.send({type:'action',action:action});
  }
}
function flushPts(){
  if(!pendingPts.length)return;
  const pts=pendingPts;pendingPts=[];
  if(pts.length<2){pendingPts=pts;return}
  // One compact message per batch: [x,y] pairs, ~16ms cadence.
  emitAction({kind:'segs',strokeId:curStrokeId,pts:pts.map(p=>[p.x,p.y]),
    colour:tool==='eraser'?'#ffffff':colour,size:tool==='eraser'?brushSize*2:brushSize});
  // Keep the last point as the start of the next batch so lines join up.
  pendingPts=[pts[pts.length-1]];
}
board.addEventListener('pointerdown',e=>{
  if(!canDraw())return;
  e.preventDefault();board.setPointerCapture(e.pointerId);
  const pt=ptFromEvent(e);
  if(tool==='fill'){emitAction({kind:'fill',pt:pt,colour:colour});return}
  drawing=true;lastPt=pt;curStrokeId=Date.now()+'-'+Math.random().toString(36).slice(2,7);
  pendingPts=[pt];
  drawSegment(pt,pt,tool==='eraser'?'#ffffff':colour,tool==='eraser'?brushSize*2:brushSize);
});
board.addEventListener('pointermove',e=>{
  if(!drawing||!canDraw())return;
  const pt=ptFromEvent(e);pendingPts.push(pt);
  drawSegment(lastPt,pt,tool==='eraser'?'#ffffff':colour,tool==='eraser'?brushSize*2:brushSize);sfx.draw();
  lastPt=pt;
  if(!flushTimer)flushTimer=setTimeout(()=>{flushTimer=null;flushPts()},16);
});
function endStroke(){if(drawing){flushPts();pendingPts=[];drawing=false}}
board.addEventListener('pointerup',endStroke);
board.addEventListener('pointercancel',endStroke);
$('undoBtn').onclick=()=>{if(canDraw()&&actions.length)emitAction({kind:'undo'})};
$('redoBtn').onclick=()=>{if(canDraw()&&redoStack.length)emitAction({kind:'redo'})};
updateUndoRedoBtns();
$('clearBtn').onclick=()=>{if(canDraw())emitAction({kind:'clear'})};
document.addEventListener('keydown',e=>{
  if(!canDraw()||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  const k=e.key.toLowerCase();
  if(k==='b')document.querySelector('[data-tool=brush]').click();
  else if(k==='f')document.querySelector('[data-tool=fill]').click();
  else if(k==='e')document.querySelector('[data-tool=eraser]').click();
  else if(k==='u')$('undoBtn').click();
  else if(k==='r')$('redoBtn').click();
  else if(k==='c')$('clearBtn').click();
});
function rateDrawing(up){
  if(!state||state.phase!=='drawing'){toast('Drawing shuru hone do');return}
  if(state.drawerId===myId){toast('Apni drawing ko rate nahi kar sakte');return}
  const myKey=aiMode?'ai-me':myId;
  if(state.rated&&state.rated[myKey]){toast('Is drawing ko pehle hi rate kar diya');return}
  sendToHost({type:'rate',up:up});
}
$('rateUpBtn').onclick=()=>rateDrawing(true);
$('rateDownBtn').onclick=()=>rateDrawing(false);

/* ---------- rendering ---------- */
function enterGameUI(){
  showScreen('game');
  setTimeout(broadcastPresenceUpdate,600);
  $('roomCodeText').textContent='Room '+roomCode;
  $('lobbyRoomCode').textContent=roomCode?'Room '+roomCode:'';
  $('inviteLinkInput').value=roomLink();
  $('chatBox').innerHTML='';
  chatPinnedToBottom=true;unreadChatCount=0;updateChatNewBtn();
}
function sysMsg(text,kind){addChat({kind:kind||'system',text:text})}
/* Chat scroll: auto-scroll to newest only when already near the bottom.
   If the user scrolled up to read old messages, show a jump button instead. */
let chatPinnedToBottom=true,unreadChatCount=0;
function chatNearBottom(box){return box.scrollHeight-box.scrollTop-box.clientHeight<60}
function updateChatNewBtn(){
  const b=$('chatNewBtn');if(!b)return;
  if(unreadChatCount>0&&!chatPinnedToBottom){
    b.textContent='↓ '+unreadChatCount+' new message'+(unreadChatCount===1?'':'s');
    b.classList.remove('hidden');
  }else b.classList.add('hidden');
}
function scrollChatToBottom(){
  const box=$('chatBox');box.scrollTop=box.scrollHeight;
  chatPinnedToBottom=true;unreadChatCount=0;updateChatNewBtn();
}
$('chatBox').addEventListener('scroll',()=>{
  const box=$('chatBox');
  chatPinnedToBottom=chatNearBottom(box);
  if(chatPinnedToBottom)unreadChatCount=0;
  updateChatNewBtn();
});
$('chatNewBtn').onclick=scrollChatToBottom;
function addChat(msg){
  if(msg.fromId&&mutedPlayers.has(msg.fromId)&&msg.kind==='guess')return;
  const box=$('chatBox'),div=document.createElement('div');
  div.className='msg '+(msg.kind==='guess'?'':msg.kind);
  let displayText=msg.text;
  if(msg.kind==='correct'&&msg.guesserId){
    const isSelf=msg.guesserId===myId;
    const prefix=/^(\p{Extended_Pictographic}\s*)/u.exec(msg.text||'');
    displayText=(prefix?prefix[1]:'')+(isSelf?'You guessed the word':(msg.announceName||'Player')+' has guessed the word')+(msg.pointsSuffix||'!');
  }
  if(msg.kind==='guess')div.innerHTML='<b>'+esc(msg.name)+':</b> '+esc(msg.text);
  else div.textContent=displayText;
  const wasNearBottom=chatNearBottom(box);
  box.appendChild(div);
  while(box.children.length>200)box.removeChild(box.firstChild);
  if(wasNearBottom||chatPinnedToBottom||msg.fromId===myId)scrollChatToBottom();
  else{unreadChatCount++;updateChatNewBtn()}
  if(msg.kind==='guess'&&msg.fromId)showBubble(msg.fromId,msg.text);
  if(msg.kind==='guess')showLatestGuess(msg.name,msg.text,null);
  if(msg.kind==='correct'){
    const _pts=(msg.pointsSuffix||'').match(/\+(\d+)/);
    showLatestGuess(msg.announceName||'Player','guessed the word!','+5 second!');
    if(_pts)showScorePop('+'+_pts[1]);
  }
  // Sab me sounds (Mohit): har mode, har event.
  if(msg.kind==='join')sfx.join();
  else if(msg.kind==='leave')sfx.leave();
  else if(msg.kind==='guess')sfx.chat();
  else if(msg.kind==='close')sfx.close();
  else if(msg.kind==='winner')sfx.win();
  else if(msg.kind==='system'){
    const t=msg.text||'';
    if(/liked 👍/.test(t))sfx.like();
    else if(/disliked 👎/.test(t))sfx.dislike();
    if(/Game started/.test(t)){sfx.gameStart();const m=t.match(/Round (\d+) of (\d+)/);showGameStartScene(m?'ROUND '+m[1]:'GET READY!',m?'Round '+m[1]+' of '+m[2]+' — get ready!':'Get ready!')}
    else if(/Play with AI/.test(t))sfx.gameStart();
    else if(/^Round \d+ of/.test(t)){sfx.round();const m=t.match(/Round (\d+) of (\d+)/);if(m)showGameStartScene('ROUND '+m[1],'Round '+m[1]+' of '+m[2]+' — get ready!')}
    else if(/is choosing a word|is drawing now|AI is drawing|Your turn to draw|^✏️ Draw /.test(t))sfx.turn();
    else if(/^⏰ Time up/.test(t))sfx.timeUp();
    else if(/^The word was/.test(t))sfx.end();
    else sfx.chat();
  }
  if(msg.kind==='correct'){sfx.correct();
    const m=/^(.+?) (?:has )?guessed the word/.exec(msg.text||'');
    announceGuess(msg.announceName||(m&&m[1]),!!msg.guesserId&&msg.guesserId===myId);}
}
function showBubble(playerId,text){
  const row=document.querySelector(`[data-player="${CSS.escape(playerId)}"]`);
  if(!row)return;
  row.querySelectorAll('.speech').forEach(x=>x.remove());
  const b=document.createElement('div');b.className='speech';b.textContent=text;
  row.appendChild(b);setTimeout(()=>b.remove(),3000);
}
function hintHTML(s){
  if(s.phase==='choosing'){const d=s.players.find(p=>p.id===s.drawerId);return esc(s.drawerId===myId?'Choose a word':((d?d.name:'Someone')+' is choosing a word'))}
  const group=(chars,count)=>'<span class="hint-word">'+chars.map(c=>'<span class="hint-letter'+(c.revealed?' revealed':'')+'">'+esc(c.ch)+'</span>').join('')+'</span>';
  if(s.word){
    let idx=0;
    const showAll=s.guessed.includes(myId)||s.drawerId===myId||s.phase==='turnEnd'||s.phase==='podium';
    return s.word.split(' ').map(w=>{
      const chars=[...w].map(ch=>{const i=idx++;const rev=s.revealed.includes(i);
        return{ch:(showAll||rev)?ch.toUpperCase():'',revealed:rev&&!showAll}});
      idx++; // skip the space between words
      return group(chars,w.length);
    }).join('<span class="hint-gap"></span>');
  }
  if(s.hintParts&&s.hintParts.length)
    return s.hintParts.map(x=>group(x.chars.map(c=>typeof c==='string'?{ch:c==='_'?'':c.toUpperCase(),revealed:c!=='_'}:c),x.count)).join('<span class="hint-gap"></span>');
  const hd=String(s.hintDisplay||'').replace(/_/g,'').trim();return hd?esc(hd):group([{ch:'',revealed:false},{ch:'A',revealed:true},{ch:'',revealed:false}],3);
}
function renderState(s){
  if(!s)return;
  if(renderState._phase!==s.phase){renderState._phase=s.phase;setTimeout(broadcastPresenceUpdate,300)}
  recordRecentPlayers(s.players);
  // host must include hint display for guessers who cannot see word
  updateTimerUI(s.phase==='lobby'?0:s.timeLeft,s);
  $('roundText').textContent=s.phase==='lobby'?'Waiting':('Round '+s.round+' of '+s.settings.rounds);
  document.body.classList.toggle('in-lobby',s.phase==='lobby');
  $('roomCodeText').textContent='Room '+roomCode;
  $('lobbyRoomCode').textContent=roomCode?'Room '+roomCode:'';
  $('inviteLinkInput').value=roomLink();
  const label=$('hintLabel');
  if(s.phase==='drawing')label.textContent='';
  else if(s.phase==='choosing')label.textContent='TURN';
  else if(s.phase==='turnEnd')label.textContent='THE WORD WAS';
  else if(s.phase==='podium')label.textContent='WINNER';
  else label.textContent='WAITING';
  const hintEl=$('hintText');
  const hintLen=s.phase==='lobby'?0:(s.phase==='choosing'?18:(s.word?s.word.length:(s.hintParts?s.hintParts.reduce((a,x)=>a+x.count+1,0):0)));
  hintEl.classList.toggle('hint-long',hintLen>10);
  hintEl.classList.toggle('hint-xlong',hintLen>16);
  if(hintEl.parentElement){
    hintEl.parentElement.classList.toggle('hint-long',hintLen>10);
    hintEl.parentElement.classList.toggle('hint-xlong',hintLen>16);
  }
  const _hintHtml=s.phase==='lobby'?'Waiting for players':hintHTML(s);
  if(hintEl._lastHtml!==_hintHtml){hintEl._lastHtml=_hintHtml;hintEl.innerHTML=_hintHtml;
    hintEl.classList.remove('hint-write');void hintEl.offsetWidth;hintEl.classList.add('hint-write')}
  const _nb=$('drawingNotebook');
  if(_nb){const _drawing=s.phase==='drawing';const _drawer=s.players.find(p=>p.id===s.drawerId);
    _nb.classList.toggle('hidden',!_drawing);
    if(_drawing){$('notebookLabel').textContent=s.drawerId===myId?'You are drawing':((_drawer?_drawer.name:'Someone')+' is drawing');
      $('notebookSubject').textContent=s.drawerId===myId?(s.word||''):''}}
  const _skip=$('skipWordBtn');
  if(_skip)_skip.classList.toggle('hidden',!(s.phase==='drawing'&&s.drawerId===myId));
  $('playerCount').textContent='('+s.players.length+'/'+s.settings.maxPlayers+')';
  // players
  const sorted=s.players.slice().sort((a,b)=>b.score-a.score);
  const rankOf={};sorted.forEach((p,i)=>{rankOf[p.id]=(i>0&&sorted[i-1].score===p.score)?rankOf[sorted[i-1].id]:i+1});
  const ul=$('playersList');
  const sig=JSON.stringify(s.players.map(p=>[p.id,p.name,p.score,p.host,p.mic,p.connected]))+s.drawerId+s.guessed.join(',')+s.phase;
  if(renderState._psig===sig){/* keep bubbles */}
  else{renderState._psig=sig;ul.innerHTML='';
  s.players.forEach(p=>{
    const li=document.createElement('li');
    li.className='player-row'+(p.id===myId?' me':'')+(s.guessed.includes(p.id)?' guessed':'')+(p.connected===false?' disconnected':'');
    li.dataset.player=p.id;
    li.innerHTML=`<span class="p-rank">#${rankOf[p.id]}${rankOf[p.id]===1&&s.phase!=='lobby'?' 👑':''}</span>
      <span class="p-avatar">${avatarSVG(p.avatar)}</span>
      <span class="p-info"><span class="p-name">${esc(p.name)}${p.id===myId?' (You)':''}</span><br>
      <span class="p-score">${p.score} points</span></span>
      <span class="p-badges">${p.host?'👑':''}${s.drawerId===p.id?'✏️':''}${p.mic?'🎤':''}${p.connected===false?'🔌':''}${s.guessed.includes(p.id)?'✅':''}</span>`;
    li.onclick=()=>openProfile(p);
    ul.appendChild(li);
  });}
  // 3 leaderboards + like/dislike counts for current drawing
  const board=(id,key,unit)=>{const el=$(id);if(!el)return;
    const rows=s.players.slice().sort((a,b)=>((b[key]||0)-(a[key]||0))||(b.score-a.score));
    el.innerHTML=rows.length?rows.map(pl=>'<li>'+esc(pl.name)+(pl.id===myId?' (You)':'')+' — '+(pl[key]||0)+' '+unit+'</li>').join(''):'<li class="empty">Abhi koi nahi</li>'};
  boardStatsSave(s.players);renderHomeBoards();
  const ratedVals=Object.values(s.rated||{});
  if($('likeCount'))$('likeCount').textContent=ratedVals.filter(v=>v==='up').length;
  if($('dislikeCount'))$('dislikeCount').textContent=ratedVals.filter(v=>v==='down').length;
  // lobby vs canvas
  const inLobby=s.phase==='lobby';
  $('lobbyPanel').classList.toggle('hidden',!inLobby);
  $('canvasWrap').classList.toggle('hidden',inLobby);
  $('toolbar').classList.toggle('hidden',!(s.phase==='drawing'&&s.drawerId===myId));
  document.querySelector('.rate-box').style.display=s.phase==='drawing'?'':'none';
  if(inLobby){
    if(!isHost||!$('hostSettings').contains(document.activeElement)&&document.activeElement!==$('setCustomWords'))
      applySettingsToUI(s.settings);
    const dis=!isHost;
    ['setMaxPlayers','setLanguage','setDrawTime','setRounds','setGameMode','setWordCount','setHints','setCustomWords','setCustomOnly']
      .forEach(id=>$(id).disabled=dis);
    $('startGameBtn').disabled=!isHost||s.players.length<2;
    $('startGameBtn').textContent=isHost?(s.players.length<2?'Need 2+ players':'▶ Start Game'):'Waiting for host…';
    $('lobbyStatus').textContent=s.players.length+' player(s) in room'+(isHost?(s.players.length<2?' — invite a friend to start.':' — ready, press Start.'):' — host will start the game.');
  }
  renderOverlay(s);
  updateUndoRedoBtns();
  maybeStartVoiceMesh(s);
}
function renderOverlay(s){
  const ov=$('overlay');
  const osig=s.phase+'|'+s.drawerId+'|'+(s.choices||[]).join(',')+'|'+!!s.wordRefreshUsed+'|'+s.lastWord+'|'+s.guessed.length+'|'+s.players.map(p=>p.score).join(',');
  if(renderOverlay._sig===osig)return;renderOverlay._sig=osig;
  if(s.phase==='choosing'){
    ov.classList.remove('hidden');ov.classList.remove('victory');
    if(s.drawerId===myId){
      ov.innerHTML='<h2>Choose a word</h2>'+
        '<button type="button" class="refresh-words-btn"'+(s.wordRefreshUsed?' disabled':'')+'>'+
        (s.wordRefreshUsed?'Refresh used':'🔄 Refresh words (1 time)')+'</button>'+
        '<div class="word-choices"></div>';
      const box=ov.querySelector('.word-choices');
      (s.choices||[]).forEach(w=>{
        const b=document.createElement('button');b.textContent=w;
        b.onclick=()=>{sfx.choose();sendToHost({type:'choose',word:w})};
        box.appendChild(b);
      });
      const refreshBtn=ov.querySelector('.refresh-words-btn');
      if(refreshBtn)refreshBtn.onclick=()=>{
        if(s.wordRefreshUsed)return;
        refreshBtn.disabled=true;refreshBtn.textContent='Refresh used';
        sfx.click();sendToHost({type:'refreshWords'});
      };
    }else{
      const d=s.players.find(p=>p.id===s.drawerId);
      ov.innerHTML='<h2>'+esc(d?d.name:'Someone')+' is choosing a word!</h2>'+
        (d?'<div class="avatar-preview">'+avatarSVG(d.avatar)+'</div>':'');
    }
  }else if(s.phase==='turnEnd'){
    ov.classList.remove('hidden');ov.classList.remove('victory');
    const rows=s.players.map(p=>{
      const pts=(s.turnPoints&&s.turnPoints[p.id])||0;
      return `<div><span>${esc(p.name)}</span><span class="${pts>0?'plus':'zero'}">${pts>0?'+':''}${pts}</span></div>`;
    }).join('');
    ov.innerHTML='<h2>The word was <span style="color:#fde68a">'+esc(s.lastWord||s.word||'')+'</span></h2>'+
      '<div>'+(s.guessed.length?'🎉 '+s.guessed.length+' player(s) guessed it!':'Nobody guessed it')+'</div>'+
      '<div class="turn-points">'+rows+'</div>';
  }else if(s.phase==='podium'){
    ov.classList.remove('hidden');ov.classList.add('victory');
    sfx.win();
    const sorted=s.players.slice().sort((a,b)=>b.score-a.score);
    const top=sorted[0];
    const confettiColors=['#ffd93d','#ff6b6b','#4ecdc4','#5ec8f2','#b388ff','#7ee08a','#ff9f43'];
    let confetti='';
    for(let i=0;i<36;i++){
      const left=(i*97)%100,delay=((i*37)%20)/10,dur=2.6+((i*13)%14)/10;
      confetti+='<span style="left:'+left+'%;background:'+confettiColors[i%confettiColors.length]+
        ';animation-delay:'+delay+'s;animation-duration:'+dur+'s"></span>';
    }
    const step=(p,rank)=>{
      if(!p)return '<div class="podium-step empty"></div>';
      return '<div class="podium-step rank-'+rank+'">'+
        '<div class="podium-avatar">'+avatarSVG(p.avatar)+'</div>'+
        '<div class="podium-name">'+esc(p.name)+'</div>'+
        '<div class="podium-score">'+p.score+' pts</div>'+
        '<div class="podium-block">'+rank+'</div></div>';
    };
    const rest=sorted.slice(3);
    ov.innerHTML='<div class="confetti" aria-hidden="true">'+confetti+'</div>'+
      '<div class="all-done">All done!</div><div class="victory-trophy">🏆</div>'+
      '<h2 class="victory-title">Victory!</h2>'+
      (top?'<div class="score-banner">'+esc(top.name)+' — '+top.score+' points</div><div class="victory-winner"><span class="victory-crown">👑</span>'+
        '<div class="avatar-preview victory-avatar">'+avatarSVG(top.avatar)+'</div></div>'+
        '<div class="victory-name">'+esc(top.name)+' wins!</div>'+
        '<div class="victory-points">'+top.score+' points</div>':'')+
      '<div class="podium-stand">'+step(sorted[1],2)+step(sorted[0],1)+step(sorted[2],3)+'</div>'+
      (rest.length?'<div class="turn-points victory-rest">'+
        rest.map((p,i)=>`<div><span>#${i+4} ${esc(p.name)}</span><span>${p.score}</span></div>`).join('')+'</div>':'')+
      '<div class="victory-actions">'+
        '<button id="victoryHomeBtn" class="results-main-menu" type="button">MAIN MENU</button>'+
        '<button id="victoryAgainBtn" class="results-play-again" type="button">PLAY AGAIN</button>'+
      '</div>';
    $('victoryAgainBtn').onclick=()=>{

      if(aiMode)startAiMode();
      else if(isHost)backToLobby();
      else toast('Waiting for the host to start again…');
    };
    $('victoryHomeBtn').onclick=()=>{

      if(aiMode)quitAiMode();else leaveRoom();
      ov.classList.add('hidden');ov.classList.remove('victory');
      showScreen('home',false);
    };
  }else{ov.classList.add('hidden');ov.classList.remove('victory')}
}

/* ===== BUILD 35: latest-guess paper, +score pop, Skip Word ===== */
let latestGuessTypeTimer=null;
function showLatestGuess(name,text,bonus){
  const paper=$('latestGuessPaper');if(!paper)return;
  paper.classList.remove('hidden','guess-pop');paper.style.display='block';void paper.offsetWidth;paper.classList.add('guess-pop');
  $('latestGuessName').textContent=name||'';
  const bonusEl=$('latestGuessBonus');
  bonusEl.textContent=bonus||'';bonusEl.classList.toggle('hidden',!bonus);
  const el=$('latestGuessText');clearInterval(latestGuessTypeTimer);el.textContent='';let i=0;
  const full=String(text||'');
  latestGuessTypeTimer=setInterval(()=>{el.textContent=full.slice(0,++i);
    if(i>=full.length)clearInterval(latestGuessTypeTimer)},45);
}
let scorePopTimer=null;
function showScorePop(text){
  const el=$('scorePop');if(!el)return;
  el.textContent=text;el.classList.remove('hidden','pop');void el.offsetWidth;el.classList.add('pop');
  clearTimeout(scorePopTimer);
}
function skipWordHost(p){
  if(!isHost||!state||state.phase!=='drawing'||state.drawerId!==p.id)return;
  const fresh=pickWordChoices([state.word]);
  if(!fresh.length)return;
  state.word=fresh[0];state.usedWords=state.usedWords||[];
  if(!state.usedWords.includes(state.word))state.usedWords.push(state.word);
  state.revealed=[];state.guessed=[];state.rated={};
  state.endsAt=Date.now()+state.settings.drawTime*1000;state.timeLeft=state.settings.drawTime;
  actions=[];redoStack=[];broadcastActions();
  broadcastChat({kind:'system',text:p.name+' skipped the word — new word!'});
  broadcastState();
}
$('skipWordBtn').onclick=()=>{sfx.click();sendToHost({type:'skipWord'})};

/* guess form */
$('guessInput').addEventListener('input',e=>$('guessCounter').textContent=e.target.value.length+'/60');
$('guessForm').addEventListener('submit',e=>{
  e.preventDefault();
  const v=$('guessInput').value.trim();if(!v)return;
  const keepY=window.scrollY,keepX=window.scrollX;
  $('guessInput').value='';$('guessCounter').textContent='0/60';
  showLatestGuess(myName||'You',v,null);
  if((inRoom||aiMode)&&state)sendToHost({type:'guess',text:v});
  else addChat({kind:'guess',name:myName||'You',text:v,fromId:myId});
  // guess submit par page scroll jump na ho: header/timer screen par rahein
  try{$('guessInput').focus({preventScroll:true})}catch(_){}
  requestAnimationFrame(()=>{window.scrollTo(keepX,keepY);
    try{$('guessInput').focus({preventScroll:true})}catch(_){}});
});
/* ---------- profile modal ---------- */
let profilePlayer=null;
function openProfile(p){
  profilePlayer=p;
  $('profileAvatar').innerHTML=avatarSVG(p.avatar);
  $('profileName').textContent=p.name+(p.id===myId?' (You)':'');
  $('profileMeta').textContent=p.score+' points'+(p.host?' · Host 👑':'')+(p.friendCode?' · UID '+normalizeShortCode(p.friendCode):'');
  const add=$('profileAddFriend');
  if(p.id===myId){add.textContent='This is you 🙂';add.disabled=true}
  else if(p.friendCode&&isFriend(p.friendCode)){add.textContent='✓ Already your friend';add.disabled=true}
  else{add.textContent='＋ Add Friend';add.disabled=!p.friendCode}
  $('profileMute').textContent=mutedPlayers.has(p.id)?'🔊 Unmute':'🔇 Mute';
  $('profileMute').style.display=p.id===myId?'none':'';
  $('profileKick').style.display=(p.id===myId||p.host)?'none':'';
  $('profileModal').classList.remove('hidden');

}
$('profileClose').onclick=()=>$('profileModal').classList.add('hidden');
$('profileModal').addEventListener('click',e=>{if(e.target.id==='profileModal')e.target.classList.add('hidden')});
$('profileAddFriend').onclick=()=>{
  if(profilePlayer&&profilePlayer.friendCode&&addFriend(profilePlayer.friendCode,profilePlayer.name,{allowLegacy:true}))
    openProfile(profilePlayer);
};
$('profileMute').onclick=()=>{
  if(!profilePlayer)return;
  if(mutedPlayers.has(profilePlayer.id))mutedPlayers.delete(profilePlayer.id);
  else mutedPlayers.add(profilePlayer.id);
  store.set('mutedPlayers',[...mutedPlayers]);
  // mute their voice audio element
  const el=document.querySelector(`audio[data-peer="${CSS.escape(profilePlayer.id)}"]`);
  if(el)el.muted=mutedPlayers.has(profilePlayer.id);
  openProfile(profilePlayer);
};
$('profileKick').onclick=()=>{
  if(profilePlayer){sendToHost({type:'votekick',targetId:profilePlayer.id});toast('Vote kick sent 🗳️')}
  $('profileModal').classList.add('hidden');
};
/* ---------- voice chat (WebRTC mesh) ---------- */
function updateMicBtn(){
  const b=$('micBtn');b.textContent=micOn?'🎤 Mic On':'🎤 Mic Off';b.classList.toggle('on',micOn);
}
$('micBtn').onclick=async()=>{
  if(micOn){
    micOn=false;
    if(localStream)localStream.getAudioTracks().forEach(t=>t.enabled=false);
  }else{
    try{
      if(!localStream)localStream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
      localStream.getAudioTracks().forEach(t=>t.enabled=true);
      micOn=true;toast('Mic on — friends can hear you 🎤');
    }catch(e){toast('Mic permission denied — game still works without voice');micOn=false}
  }
  updateMicBtn();
  if(isHost&&state){const me=playerById(myId);if(me){me.mic=micOn;broadcastState()}}
  else if(hostConn&&hostConn.open)hostConn.send({type:'mic',on:micOn});
  if(micOn&&state)state.players.forEach(p=>{if(p.id!==myId)callVoice(p.id)});
};
function callVoice(peerId){
  if(!peer||!localStream||voiceCalls[peerId])return;
  try{
    const call=peer.call(peerId,localStream);
    if(call)setupVoiceCall(call);
  }catch(e){}
}
function answerVoice(call){
  try{call.answer(localStream||undefined)}catch(e){try{call.answer()}catch(_){}}
  setupVoiceCall(call);
}
function setupVoiceCall(call){
  voiceCalls[call.peer]=call;
  call.on('stream',stream=>{
    let el=document.querySelector(`audio[data-peer="${CSS.escape(call.peer)}"]`);
    if(!el){el=document.createElement('audio');el.autoplay=true;el.dataset.peer=call.peer;$('voiceAudios').appendChild(el)}
    el.srcObject=stream;el.muted=mutedPlayers.has(call.peer);
    el.play&&el.play().catch(()=>{});
  });
  call.on('close',()=>{delete voiceCalls[call.peer]});
  call.on('error',()=>{delete voiceCalls[call.peer]});
}
function maybeStartVoiceMesh(s){
  if(!micOn||!localStream||!peer)return;
  s.players.forEach(p=>{if(p.id!==myId&&p.mic)callVoice(p.id)});
}
updateMicBtn();

/* ---------- Play with AI (solo, local, no network) ---------- */
let aiMode=false,aiTimer=null,aiDrawTimer=null,aiTimeouts=[],aiTurn=0,aiUsedWords=[],aiSegQueue=[],aiGuessedWords=[];
function aiCircle(cx,cy,r,ry){const pts=[];for(let i=0;i<=28;i++){const a=i/28*Math.PI*2;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*(ry||r)])}return pts}
function aiStroke(c,pts,w){return{c:c,w:w||7,pts:pts}}
const AI_DRAWINGS={
  cottage:[aiStroke('#333',[[.3,.85],[.3,.45],[.7,.45],[.7,.85],[.3,.85]]),aiStroke('#e11d48',[[.24,.46],[.5,.22],[.76,.46]]),aiStroke('#92400e',[[.45,.85],[.45,.62],[.56,.62],[.56,.85]]),aiStroke('#0284c7',aiCircle(.38,.56,.045)),aiStroke('#0284c7',aiCircle(.63,.56,.045))],
  sunrise:[aiStroke('#f59e0b',aiCircle(.5,.5,.17)),aiStroke('#f59e0b',[[.5,.18],[.5,.27]]),aiStroke('#f59e0b',[[.5,.73],[.5,.82]]),aiStroke('#f59e0b',[[.18,.5],[.27,.5]]),aiStroke('#f59e0b',[[.73,.5],[.82,.5]]),aiStroke('#f59e0b',[[.27,.27],[.34,.34]]),aiStroke('#f59e0b',[[.73,.27],[.66,.34]]),aiStroke('#f59e0b',[[.27,.73],[.34,.66]]),aiStroke('#f59e0b',[[.73,.73],[.66,.66]]),aiStroke('#333',aiCircle(.44,.47,.018)),aiStroke('#333',aiCircle(.56,.47,.018)),aiStroke('#333',[[.42,.57],[.5,.62],[.58,.57]])],
  'pine tree':[aiStroke('#92400e',[[.46,.88],[.46,.58],[.54,.58],[.54,.88]]),aiStroke('#16a34a',aiCircle(.5,.38,.2)),aiStroke('#16a34a',aiCircle(.36,.48,.13)),aiStroke('#16a34a',aiCircle(.64,.48,.13)),aiStroke('#e11d48',aiCircle(.44,.36,.025)),aiStroke('#e11d48',aiCircle(.58,.46,.025)),aiStroke('#e11d48',aiCircle(.5,.28,.025))],
  'race car':[aiStroke('#2563eb',[[.18,.68],[.2,.55],[.34,.53],[.42,.38],[.62,.38],[.72,.53],[.84,.56],[.85,.68],[.18,.68]]),aiStroke('#333',aiCircle(.32,.7,.07)),aiStroke('#333',aiCircle(.7,.7,.07)),aiStroke('#7dd3fc',[[.45,.42],[.45,.52],[.58,.52],[.58,.42]]),aiStroke('#facc15',aiCircle(.82,.6,.025))],
  goldfish:[aiStroke('#f97316',[[.2,.5],[.42,.3],[.68,.34],[.8,.5],[.68,.66],[.42,.7],[.2,.5]]),aiStroke('#f97316',[[.2,.5],[.1,.34],[.12,.66],[.2,.5]]),aiStroke('#333',aiCircle(.68,.45,.025)),aiStroke('#0284c7',[[.55,.36],[.5,.5],[.55,.64]])],
  sunflower:[aiStroke('#16a34a',[[.5,.88],[.5,.55]]),aiStroke('#16a34a',[[.5,.72],[.38,.64],[.36,.76],[.5,.72]]),aiStroke('#ec4899',aiCircle(.5,.3,.09)),aiStroke('#ec4899',aiCircle(.38,.4,.09)),aiStroke('#ec4899',aiCircle(.62,.4,.09)),aiStroke('#ec4899',aiCircle(.42,.5,.09)),aiStroke('#ec4899',aiCircle(.58,.5,.09)),aiStroke('#facc15',aiCircle(.5,.42,.07))],
  sailboat:[aiStroke('#92400e',[[.22,.68],[.78,.68],[.68,.84],[.34,.84],[.22,.68]]),aiStroke('#333',[[.5,.68],[.5,.24]]),aiStroke('#e11d48',[[.52,.26],[.52,.6],[.74,.6],[.52,.26]]),aiStroke('#fff',[[.48,.3],[.48,.6],[.3,.6],[.48,.3]]),aiStroke('#0284c7',[[.12,.9],[.26,.86],[.4,.9],[.54,.86],[.68,.9],[.82,.86]])],
  'shooting star':[aiStroke('#f59e0b',[[.5,.14],[.6,.4],[.88,.4],[.66,.57],[.74,.85],[.5,.68],[.26,.85],[.34,.57],[.12,.4],[.4,.4],[.5,.14]],9)],
  'apple tree':[aiStroke('#dc2626',aiCircle(.5,.58,.24,.26)),aiStroke('#92400e',[[.5,.36],[.53,.24]]),aiStroke('#16a34a',[[.53,.26],[.66,.18],[.68,.3],[.53,.26]])],
  kitten:[aiStroke('#333',aiCircle(.5,.54,.26,.24)),aiStroke('#333',[[.32,.38],[.28,.18],[.44,.3]]),aiStroke('#333',[[.68,.38],[.72,.18],[.56,.3]]),aiStroke('#333',aiCircle(.41,.5,.025)),aiStroke('#333',aiCircle(.59,.5,.025)),aiStroke('#ec4899',[[.47,.6],[.53,.6],[.5,.65],[.47,.6]]),aiStroke('#333',[[.2,.58],[.36,.6]]),aiStroke('#333',[[.8,.58],[.64,.6]])],
  umbrella:[aiStroke('#7c3aed',[[.16,.52],[.24,.3],[.4,.2],[.5,.18],[.62,.2],[.76,.3],[.84,.52],[.72,.44],[.6,.52],[.5,.44],[.4,.52],[.28,.44],[.16,.52]]),aiStroke('#333',[[.5,.18],[.5,.78],[.44,.86],[.36,.82]])],
  snowman:[aiStroke('#0284c7',aiCircle(.5,.32,.14)),aiStroke('#0284c7',aiCircle(.5,.62,.21)),aiStroke('#333',aiCircle(.45,.3,.018)),aiStroke('#333',aiCircle(.55,.3,.018)),aiStroke('#f97316',[[.5,.34],[.62,.37],[.5,.39]]),aiStroke('#333',[[.38,.22],[.62,.22]]),aiStroke('#333',[[.42,.22],[.42,.1],[.58,.1],[.58,.22]]),aiStroke('#92400e',[[.32,.58],[.16,.46]]),aiStroke('#92400e',[[.68,.58],[.84,.46]])]
};
const AI_WORDS=Object.keys(AI_DRAWINGS);
function aiSettings(){const preset={easy:{time:75,hints:3},medium:{time:60,hints:2},hard:{time:45,hints:1}}[setupSettings.difficulty]||{time:60,hints:2};return{time:setupSettings.drawTime||preset.time,hints:setupSettings.hints!=null?setupSettings.hints:preset.hints}}
function aiLater(fn,ms){const t=setTimeout(fn,ms);aiTimeouts.push(t);return t}
function aiClearTimers(){if(aiTimer)clearInterval(aiTimer);if(aiDrawTimer)clearInterval(aiDrawTimer);aiTimer=aiDrawTimer=null;aiTimeouts.forEach(clearTimeout);aiTimeouts=[]}
function aiRender(){if(!aiMode||!state)return;renderState(state);
  $('roomCodeText').textContent='🤖 AI Mode';$('inviteLinkInput').value='';}
function startAiMode(){
  if(!ensureName())return;
  if(inRoom)leaveRoom(true);
  aiClearTimers();aiMode=true;aiTurn=0;aiUsedWords=[];myId='ai-me';actions=[];redoStack=[];
  state={phase:'choosing',round:1,drawerId:'ai-bot',word:null,choices:[],timeLeft:0,revealed:[],guessed:[],
    turnPoints:{},lastWord:null,rated:{},settings:{rounds:setupSettings.rounds||3,maxPlayers:2,theme:setupSettings.theme,difficulty:setupSettings.difficulty},
    players:[{id:'ai-me',name:myName||'You',avatar:avatar,friendCode:friendCode,score:0,wins:0,likes:0,dislikes:0,host:false,mic:false,connected:true},
             {id:'ai-bot',name:'AI 🤖',avatar:{face:1,eyes:3,mouth:3,hat:3,bg:4},friendCode:'',score:0,wins:0,likes:0,dislikes:0,host:false,mic:false,connected:true}]};
  showScreen('game');$('chatBox').innerHTML='';chatPinnedToBottom=true;unreadChatCount=0;updateChatNewBtn();
  $('inviteInGameBtn').style.display='none';
  sfx.gameStart();showGameStartScene('ROUND 1','Play with AI — get ready!');sysMsg('🤖 Play with AI — '+(setupSettings.rounds||3)+' rounds. AI draws, you guess. Then you draw, AI guesses!','join');
  aiNextTurn();
}
function quitAiMode(){
  aiClearTimers();aiMode=false;state=null;actions=[];redoStack=[];aiSegQueue=[];
  $('overlay').classList.add('hidden');
  $('inviteInGameBtn').style.display='';
  if(!inRoom)myId='';
}
function aiPickMediumWords(n){
  const out=[];
  const themed=THEME_WORDS[setupSettings.theme]||(setupSettings.theme==='Easy Mix'?EASY_WORDS:null);
  const easyPool=EASY_WORDS.filter(w=>!aiUsedWords.includes(w));
  const easyCount=(!themed&&setupSettings.difficulty==='medium')?(n>=3?(Math.random()<0.5?1:2):1):0;
  for(let i=0;i<easyCount&&easyPool.length;i++){const w=easyPool.splice(ri(easyPool.length),1)[0];out.push(w);aiUsedWords.push(w)}
  const source=themed||(setupSettings.difficulty==='easy'?EASY_WORDS:setupSettings.difficulty==='hard'?WORDS.filter(w=>w.replace(/ /g,'').length>=8):WORDS);
  const pool=source.filter(w=>!aiUsedWords.includes(w));
  while(out.length<n&&pool.length){const w=pool.splice(ri(pool.length),1)[0];out.push(w);aiUsedWords.push(w)}
  for(let i=out.length-1;i>0;i--){const j=ri(i+1);[out[i],out[j]]=[out[j],out[i]]}
  return out;
}
function aiPickWord(){
  const pool=AI_WORDS.filter(w=>!aiUsedWords.includes(w));
  const w=pool[Math.floor(Math.random()*pool.length)]||AI_WORDS[0];aiUsedWords.push(w);return w;
}
function aiNextTurn(){
  if(!aiMode)return;
  aiClearTimers();
  if(aiTurn>=(setupSettings.rounds||3)*2){aiPodium();return}
  const cfg=aiSettings();
  const _newRound=Math.floor(aiTurn/2)+1;if(_newRound>(state.round||1))sfx.round();state.round=_newRound;state.guessed=[];state.revealed=[];state.turnPoints={};state.rated={};
  state.lastWord=null;actions=[];redoStack=[];clearCanvasLocal();aiGuessedWords=[];
  const aiDraws=aiTurn%2===0;
  state.drawerId=aiDraws?'ai-bot':'ai-me';
  if(aiDraws){
    state.word=aiPickWord();state.phase='drawing';state.timeLeft=cfg.time;
    sysMsg('🤖 AI is drawing — guess the word in chat!','system');aiRender();aiStartDrawing();aiStartTick();
  }else{
    state.word=null;state.phase='choosing';state.timeLeft=15;
    state.wordRefreshUsed=false;
    state.choices=aiPickMediumWords(setupSettings.wordCount||3);
    sysMsg('✏️ Your turn to draw — choose a word!','system');aiRender();aiStartTick();
  }
  aiTurn++;
}
function aiStartDrawing(){
  aiSegQueue=[];
  (AI_DRAWINGS[state.word]||[]).forEach(st=>{
    for(let i=1;i<st.pts.length;i++)
      aiSegQueue.push({a:{x:st.pts[i-1][0],y:st.pts[i-1][1]},b:{x:st.pts[i][0],y:st.pts[i][1]},c:st.c,w:st.w});
  });
  const total=aiSegQueue.length,cfg=aiSettings();
  const perTick=Math.max(1,Math.ceil(total/((cfg.time*0.72)*4))); // drawn over ~72% of the turn
  aiDrawTimer=setInterval(()=>{
    for(let i=0;i<perTick&&aiSegQueue.length;i++){const sg=aiSegQueue.shift();drawSegment(sg.a,sg.b,sg.c,sg.w)}
    if(!aiSegQueue.length&&aiDrawTimer){clearInterval(aiDrawTimer);aiDrawTimer=null}
  },250);
}
function aiStartTick(){
  const cfg=aiSettings();let elapsed=0,aiGuessAt=6+Math.random()*4;
  aiTimer=setInterval(()=>{
    if(!aiMode||!state)return;
    elapsed+=0.25;state.timeLeft=Math.max(0,state.timeLeft-0.25);
    const shown=Math.ceil(state.timeLeft);updateTimerUI(shown,state);
    timerTickSound(shown,state.phase);
    if(state.phase==='drawing'&&state.word){
      const want=elapsed<cfg.time*0.05?0:Math.min(cfg.hints,1+Math.floor((elapsed-cfg.time*0.05)/((cfg.time*0.8)/cfg.hints)));
      while(state.revealed.length<want){
        const hidden=[...state.word].map((c,i)=>i).filter(i=>state.word[i]!==' '&&!state.revealed.includes(i));
        if(!hidden.length)break;
        state.revealed.push(hidden[Math.floor(Math.random()*hidden.length)]);
        aiRender();
      }
      // AI guesses while the player draws
      if(state.drawerId==='ai-me'&&elapsed>=aiGuessAt){
        aiGuessAt=elapsed+6+Math.random()*5;aiMakeGuess(elapsed,cfg);
      }
    }
    if(state.timeLeft<=0){
      if(state.phase==='choosing'){aiChooseWord(state.choices[0])}
      else if(state.phase==='drawing'){aiEndTurn({})}
    }
  },250);
}
function aiMakeGuess(elapsed,cfg){
  if(!aiMode||state.phase!=='drawing')return;
  const drewSomething=actions.length>1;
  const frac=elapsed/cfg.time;
  const correctChance=drewSomething?(frac>0.75?0.75:frac>0.5?0.4:0.08):0;
  if(Math.random()<correctChance){
    addChat({kind:'guess',name:'AI 🤖',text:state.word,fromId:'ai-bot'});
    const pts={};pts['ai-bot']=100+Math.ceil(state.timeLeft)*2;pts['ai-me']=60;
    state.guessed=['ai-bot'];{const _b=state.players.find(x=>x.id==='ai-bot');if(_b)_b.wins=(_b.wins||0)+1}
    addChat({kind:'correct',text:'🤖 AI has guessed the word! +'+pts['ai-bot']+' points (you get +60 for drawing)',announceName:'AI',guesserId:'ai-bot',pointsSuffix:'! +'+pts['ai-bot']+' points (you get +60 for drawing)'});
    aiEndTurn(pts);return;
  }
  const pool=AI_WORDS.concat(WORDS).filter(w=>w.length===state.word.length&&w!==state.word&&!aiGuessedWords.includes(w)
    &&state.revealed.every(i=>w[i]===state.word[i]));
  const guess=pool.length?pool[Math.floor(Math.random()*pool.length)]:'something';
  aiGuessedWords.push(guess);
  addChat({kind:'guess',name:'AI 🤖',text:guess,fromId:'ai-bot'});
}
function aiChooseWord(word){
  if(!aiMode||state.phase!=='choosing')return;
  aiClearTimers();sfx.choose();state.word=word;state.phase='drawing';state.timeLeft=aiSettings().time;state.revealed=[];
  clearCanvasLocal();actions=[];redoStack=[];
  sysMsg('✏️ Draw "'+word+'" — AI will guess in chat!','system');aiRender();aiStartTick();
}
function aiEditDistance1(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  let diff=0;for(let i=0;i<Math.max(a.length,b.length);i++)if(a[i]!==b[i])diff++;
  return diff===1;
}
function aiHandleAction(msg){
  if(!aiMode||!state)return;
  if(msg.type==='choose'){aiChooseWord(msg.word);return}
  if(msg.type==='skipWord'&&state.phase==='drawing'&&state.drawerId==='ai-me'){
    aiClearTimers();state.word=null;state.phase='choosing';state.timeLeft=15;state.revealed=[];state.guessed=[];
    state.choices=aiPickMediumWords(setupSettings.wordCount||3);actions=[];redoStack=[];clearCanvasLocal();
    sysMsg('⏭️ Word skipped — choose a new word!','system');aiRender();aiStartTick();return}
  if(msg.type==='refreshWords'){
    if(state.phase!=='choosing'||state.drawerId!=='ai-me'||state.wordRefreshUsed)return;
    const fresh=aiPickMediumWords(3);
    if(!fresh.length)return;
    state.choices=fresh;state.wordRefreshUsed=true;aiRender();return;
  }
  if(msg.type==='rate'){
    if(state.phase!=='drawing'||state.drawerId==='ai-me'||state.rated['ai-me']){toast('Is drawing ko pehle hi rate kar diya');return}
    state.rated['ai-me']=msg.up?'up':'down';
    const _d=state.players.find(x=>x.id===state.drawerId);
    if(_d){if(msg.up)_d.likes=(_d.likes||0)+1;else _d.dislikes=(_d.dislikes||0)+1}
    boardStatsSave(state.players);aiRender();
    if(msg.up)sfx.like();else sfx.dislike();
    toast(msg.up?'👍 AI says thanks!':'👎 AI will draw better!');return}
  if(msg.type!=='guess')return;
  const text=String(msg.text||'').trim();if(!text)return;
  if(state.phase==='drawing'&&state.drawerId==='ai-bot'){
    if(text.toLowerCase()===state.word.toLowerCase()){
      addChat({kind:'guess',name:myName||'You',text:text,fromId:myId});
      const pts={};pts['ai-me']=100+Math.ceil(state.timeLeft)*2;pts['ai-bot']=60;
      state.guessed=['ai-me'];{const _m=state.players.find(x=>x.id==='ai-me');if(_m)_m.wins=(_m.wins||0)+1}
      state.timeLeft+=5;addChat({kind:'correct',text:'🎉 You guessed the word! +'+pts['ai-me']+' points',announceName:myName||'You',guesserId:'ai-me',pointsSuffix:'! +'+pts['ai-me']+' points'});
      aiEndTurn(pts);
    }else if(aiEditDistance1(text.toLowerCase(),state.word.toLowerCase())){
      addChat({kind:'guess',name:myName||'You',text:text,fromId:myId});
      addChat({kind:'close',text:'🔥 So close! One letter off…'});
    }else{addChat({kind:'guess',name:myName||'You',text:text,fromId:myId});sfx.wrong()}
  }else addChat({kind:'guess',name:myName||'You',text:text,fromId:myId});
}
function aiEndTurn(points){
  if(!aiMode||state.phase==='turnEnd')return;
  aiClearTimers();
  state.turnPoints=points||{};
  state.players.forEach(p=>{p.score+=(state.turnPoints[p.id]||0)});
  state.lastWord=state.word;state.phase='turnEnd';state.timeLeft=0;
  if(!Object.keys(state.turnPoints).length)sysMsg('⏰ Time up! The word was "'+state.lastWord+'"','system');
  else sfx.correct();
  aiRender();
  aiLater(()=>aiNextTurn(),3600);
}
function aiPodium(){
  aiClearTimers();state.phase='podium';state.timeLeft=0;
  const sorted=state.players.slice().sort((a,b)=>b.score-a.score);
  sysMsg('🏆 '+(sorted[0].id==='ai-me'?'You win':'AI wins')+' '+sorted[0].score+' – '+sorted[1].score+'!','winner');
  aiRender();
  aiLater(()=>{quitAiMode();showScreen('home',false);toast('AI game finished 🏆')},20000);
}

/* ---------- init: invite link ?room=K7P2X ---------- */
(function init(){
  renderFriends();renderHomeFriends();
  const params=new URLSearchParams(location.search);
  const room=normalizeShortCode(params.get('room')||'');
  if(room){
    saveRecentJoinCode(room);
    if(identitySet&&myName){toast('Joining room '+room+'…');setTimeout(()=>joinRoom(room),600)}
    else{toast('You were invited to room '+room);
      openIdentityPopup(()=>joinRoom(room))}
  }else if(identitySet&&myName){
    const active=loadActiveRoomSession();
    if(active){ // page was refreshed mid-game: rejoin same room as same player
      toast('Rejoining room '+active.code+'…');
      setTimeout(()=>{if(active.host)createRoom(active.code);else joinRoom(active.code)},600);
    }
  }
})();

/* BUILD 33 entry splash: purple drip -> blue home */
setTimeout(()=>{const s=$('entrySplash');if(s)s.remove()},1900);


/* ===== BUILD 45: leaderboard bahar (home), asal players + saved stats ===== */
function boardStatsLoad(){const v=store.get('boardStats',{});return (v&&typeof v==='object')?v:{}}
function boardStatsSave(players){
  if(!players||!players.length)return;
  const stats=boardStatsLoad();let changed=false;
  players.forEach(p=>{
    if(!p||!p.name)return;
    const cur=stats[p.name]||{wins:0,likes:0,dislikes:0};
    ['wins','likes','dislikes'].forEach(k=>{
      const v=Math.max(cur[k]||0,p[k]||0);
      if(v!==cur[k]){cur[k]=v;changed=true}
    });
    stats[p.name]=cur;
  });
  if(changed)store.set('boardStats',stats);
}
function renderHomeBoards(){
  const stats=boardStatsLoad();
  const byName={};
  Object.keys(stats).forEach(n=>{byName[n]={name:n,wins:stats[n].wins||0,likes:stats[n].likes||0,dislikes:stats[n].dislikes||0}});
  if(state&&state.players)state.players.forEach(p=>{
    const cur=byName[p.name]||{name:p.name,wins:0,likes:0,dislikes:0};
    cur.wins=Math.max(cur.wins,p.wins||0);cur.likes=Math.max(cur.likes,p.likes||0);cur.dislikes=Math.max(cur.dislikes,p.dislikes||0);
    byName[p.name]=cur;
  });
  const me=myName||'You';
  if(!byName[me])byName[me]={name:me,wins:0,likes:0,dislikes:0};
  const rows=Object.values(byName);
  const anyScore=rows.some(r=>r.wins||r.likes||r.dislikes);
  const fill=(id,key,unit)=>{
    const el=$(id);if(!el)return;
    const sorted=rows.slice().sort((a,b)=>(b[key]-a[key])||a.name.localeCompare(b.name));
    el.innerHTML=sorted.map(r=>'<li>'+esc(r.name)+(r.name===me?' (You)':'')+' — '+r[key]+' '+unit+'</li>').join('')
      +(anyScore?'':'<li class="empty">Abhi koi game nahi hua — pehla game khelo, naam yahin aayega!</li>');
  };
  fill('wonBoard','wins','wins');fill('likedBoard','likes','👍');fill('dislikedBoard','dislikes','👎');
}

/* leaderboard sirf home par, game ke andar nahi */
(function(){const b=$('homeBoardsBtn'),p=$('homeBoardsPanel');if(!b||!p)return;
 b.onclick=()=>{renderHomeBoards();const open=p.classList.toggle('hidden')===false;if(open)closeHomePopups('homeBoardsPanel')};renderHomeBoards();
 const c=$('homeBoardsClose');if(c)c.onclick=()=>p.classList.add('hidden');})();
