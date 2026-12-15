'use strict';
/* Draw & Guess — original vanilla JS + Canvas + PeerJS WebRTC. No framework. */
const $=id=>document.getElementById(id)||(window.__removedGlass||(window.__removedGlass={}))[id]||((window.__removedGlass)[id]=document.createElement('div')); /* BUILD843 4 glass permanent removed: logic refs detached dummy par, UI kabhi nahi dikhegi */
/* Medium words (BUILD524 audit): easy-medium concrete drawable only —
   abstract/event/part-phrase/obscure words HARD_WORDS me bhej diye. */
const WORDS=["telescope", "waterfall", "skateboard", "lighthouse", "penguin", "helicopter", "volcano", "treasure", "castle", "rainbow", "astronaut", "basketball", "butterfly", "campfire", "chocolate", "dinosaur", "elephant", "firetruck", "giraffe", "hamburger", "iceberg", "jellyfish", "kangaroo", "keyboard", "mermaid", "mountain", "necklace", "notebook", "octopus", "pirate", "rocket", "sandwich", "snowman", "spider", "submarine", "toothbrush", "umbrella", "unicorn", "vampire", "wizard", "yacht", "avocado", "backpack", "baseball", "birthday cake", "blender", "bridge", "cactus", "camera", "candle", "carousel", "caterpillar", "chessboard", "chimney", "circus", "coconut", "compass", "computer", "cookie jar", "cowboy", "crocodile", "crown", "cupcake", "curtain", "desert island", "diamond", "dolphin", "donut", "dragon", "drum set", "eagle", "earring", "elevator", "escalator", "factory", "fairy", "feather", "ferris wheel", "firefly", "fireworks", "fish tank", "fishing rod", "flamingo", "flashlight", "flower pot", "football", "forest", "fountain", "fruit basket", "ghost ship", "goldfish", "golf cart", "gorilla", "guitar", "hammock", "handbag", "headphones", "helmet", "hippopotamus", "hospital", "hot air balloon", "ice cream cone", "igloo", "island", "jet ski", "jigsaw puzzle", "juice box", "jungle", "koala", "ladybug", "laptop", "lightning", "lollipop", "mailbox", "microscope", "motorcycle", "mountain cabin", "mushroom", "ostrich", "palace", "pancake", "parachute", "parrot", "party hat", "passport", "peacock", "peanut", "picnic basket", "piggy bank", "pilot", "pirate ship", "pizza slice", "playground", "popcorn", "postman", "pumpkin", "puppet", "pyramid", "raincoat", "refrigerator", "reindeer", "restaurant", "rhinoceros", "robot", "rocket ship", "roller coaster", "rowboat", "satellite", "scarecrow", "school bus", "scorpion", "seashell", "shark", "shopping cart", "skeleton", "snow globe", "snowboard", "soccer ball", "space station", "spider web", "squirrel", "stadium", "starfish", "suitcase", "sunflower", "sunglasses", "superhero", "surfboard", "sushi roll", "swimming pool", "television", "thermometer", "thunderstorm", "tiger", "toaster", "toilet paper", "tornado", "tortoise", "traffic light", "train station", "treasure chest", "treehouse", "tricycle", "trophy", "trumpet", "turtle", "vacuum cleaner", "violin", "waffle", "washing machine", "watermelon", "wedding cake", "windmill", "witch hat", "zebra crossing", "zombie", "anchor", "balloon", "bicycle", "binoculars", "blanket", "bracelet", "broomstick", "bucket", "canoe", "chainsaw", "cheeseburger", "chocolate cake", "christmas tree", "clock tower", "cloud", "coffee cup", "comet", "cookie", "cornfield", "crane", "crayons", "cricket", "cupboard", "dartboard", "detective", "dinner table", "disco ball", "dog house", "dollhouse", "doorbell", "dumbbell", "earphones", "electric guitar", "emerald", "envelope", "eyeglasses", "fence", "fire alarm", "fireplace", "fire station", "fish bowl", "flower garden", "freezer", "fruit salad", "garbage truck", "garden hose", "gas station", "ghost", "gift box", "globe", "gloves", "gold medal", "golf club", "grand piano", "grasshopper", "greenhouse", "hair dryer", "handcuffs", "harbor", "headband", "hippo", "hot chocolate", "houseboat", "ice rink", "jet plane", "jigsaw", "ketchup bottle", "kettle", "keychain", "kitchen sink", "lantern", "laundry basket", "lawn mower", "lemonade stand", "life jacket", "light bulb", "lipstick", "lobster", "locker", "luggage", "magic wand", "magnet", "magnifying glass", "mattress", "measuring tape", "megaphone", "microwave", "milkshake", "mirror", "mobile phone", "monkey", "motorbike", "mountain bike", "movie camera", "museum", "mushroom soup", "music box", "mustache", "needle", "ninja star", "noodle bowl", "nutcracker", "ocean wave", "office chair", "onion", "open book", "orange juice", "orchard", "paddle boat", "paint brush", "pajamas", "palm tree", "pancake stack", "paper plane", "pasta bowl", "peacock feather", "peanut butter", "pearl necklace", "pedal boat", "pelican", "pencil case", "perfume bottle", "phone booth", "photo album", "picnic blanket", "pineapple", "pine cone", "ping pong", "pirate flag", "planet", "plant pot", "playground slide", "pliers", "pocket watch", "polar bear", "police car", "popcorn bucket", "post office", "potato chips", "power drill", "pretzel", "printer", "propeller", "puzzle piece", "race car", "radio tower", "railway track", "rain boots", "ramen bowl", "raspberry", "record player", "red panda", "remote control", "ribbon", "rice bowl", "road sign", "roller skates", "rope ladder", "rowing boat", "rubber duck", "rugby ball", "saddle", "sailboat", "salad bowl", "sand castle", "satellite dish", "saxophone", "school bag", "scissors", "scuba diver", "seagull", "sea turtle", "seesaw", "shampoo bottle", "shell", "shopping bag", "shovel", "ski lift", "skipping rope", "skydiver", "sleeping bag", "slippers", "snowflake", "soap bubbles", "soccer goal", "sock puppet", "soda can", "solar panel", "soldier", "songbook", "soup bowl", "space helmet", "spaghetti", "spatula", "speed boat", "spinning top", "sports car", "spotlight", "sprinkler", "staircase", "statue", "steam train", "steering wheel", "stethoscope", "stone bridge", "stop sign", "straw hat", "strawberry cake", "street lamp", "string lights", "sunflower field", "superhero cape", "sweater", "sweet corn", "swimming goggles", "swing set", "syringe", "table lamp", "table tennis", "taco truck", "tea cup", "teapot", "teddy bear", "telephone booth", "tennis racket", "test tube", "theater mask", "tidal wave", "tissue box", "toilet brush", "tomato soup", "tool box", "top hat", "toy train", "traffic cone", "train track", "trash can", "treasure map", "tulip flower", "tunnel", "typewriter", "valentine card", "valley", "vanilla ice cream", "vegetable basket", "vending machine", "volleyball net", "waffle iron", "walking stick", "wall clock", "wardrobe", "warship", "water bottle", "water gun", "watering can", "watermelon slice", "wedding dress", "wedding ring", "whistle", "whiteboard", "wildflower", "wind chime", "wine glass", "wizard hat", "wreath", "wrench", "yarn ball", "yoga mat"];
const HARD_WORDS=["constellation", "archaeologist", "labyrinth", "kaleidoscope", "chameleon", "metamorphosis", "photosynthesis", "telescope observatory", "suspension bridge", "hot air balloon festival", "underwater volcano", "solar eclipse", "lunar eclipse", "aurora borealis", "stalactite cave", "geyser eruption", "avalanche", "quicksand", "whirlpool", "tsunami wave", "earthquake fault", "volcanic island", "coral reef", "rainforest canopy", "desert oasis", "glacier calving", "iceberg collision", "meteor shower", "comet tail", "black hole", "supernova", "galaxy spiral", "astronaut spacewalk", "moon crater", "mars rover", "satellite orbit", "space station module", "rocket launchpad", "submarine periscope", "deep sea diver", "treasure map island", "pirate treasure chest", "haunted mansion", "secret passage", "trap door", "magic potion", "wizard spellbook", "dragon lair", "knight armor", "castle drawbridge", "medieval tournament", "viking ship", "samurai sword", "ninja hideout", "spy gadget", "detective magnifying glass", "fingerprint evidence", "bank vault", "escape room", "maze garden", "mirror maze", "funhouse mirror", "circus tightrope", "trapeze artist", "fire breather", "sword swallower", "ventriloquist dummy", "marionette puppet", "shadow puppetry", "origami crane", "paper lantern festival", "hot spring bath", "waterfall cliff dive", "bungee jumping", "skydiving formation", "hang gliding", "paragliding", "rock climbing wall", "mountain summit flag", "camping under stars", "campfire storytelling", "fishing tournament", "surfing big wave", "skateboard halfpipe", "snowboard jump", "ice skating rink", "figure skating spin", "gymnastics balance beam", "weightlifting champion", "marathon finish line", "triathlon race", "archery target", "fencing duel", "boxing ring", "wrestling match", "karate dojo", "judo throw", "taekwondo kick", "sumo wrestler", "bull riding", "rodeo clown", "horse racing track", "camel caravan", "elephant parade", "penguin colony", "polar bear cub", "kangaroo joey", "koala eucalyptus", "panda bamboo forest", "sloth hanging branch", "chameleon camouflage", "octopus tentacles", "jellyfish sting", "seahorse reef", "starfish tide pool", "hermit crab shell", "butterfly metamorphosis", "bee hive honey", "ant colony tunnel", "spider silk web", "firefly night glow", "owl night hunt", "bat cave colony", "wolf pack howl", "lion pride savanna", "tiger jungle stalk", "cheetah sprint", "giraffe acacia tree", "hippopotamus river", "rhinoceros horn", "crocodile swamp", "alligator bayou", "flamingo lagoon", "peacock feather display", "ostrich egg nest", "penguin iceberg slide", "whale breach", "shark fin surfacing", "dolphin pod jump", "sea turtle nesting", "coral reef fish", "deep ocean trench", "bioluminescent plankton", "volcano lava flow", "lava tube cave", "crystal cave", "diamond mine", "gold rush town", "oil rig platform", "wind turbine farm", "solar panel field", "hydroelectric dam", "nuclear power plant", "factory assembly line", "robot factory arm", "artificial intelligence", "virtual reality headset", "hologram projection", "time machine portal", "alien spaceship", "ufo abduction", "zombie apocalypse", "vampire castle", "werewolf full moon", "ghost haunted house", "witch cauldron brew", "fairy tale forest", "unicorn rainbow meadow", "mermaid lagoon", "griffin mountain nest", "phoenix rising ashes", "sphinx desert riddle", "pyramid secret chamber", "mummy tomb treasure", "ancient temple ruins", "lost city jungle", "atlantis underwater city", "el dorado gold city", "shangri la valley", "camelot round table", "excalibur sword stone", "holy grail quest", "dragon treasure hoard", "wizard tower library", "enchanted forest path", "magic carpet ride", "genie lamp wish", "flying carpet city", "invisible cloak", "shrinking potion", "growing potion", "love potion bottle", "crystal ball fortune", "tarot card reading", "palm reading tent", "hypnosis spiral", "levitation trick", "sawing lady illusion", "card trick shuffle", "coin magic trick", "rabbit hat trick", "escape artist chains", "contortionist pose", "juggling fire torches", "unicycle tightrope", "stilt walker parade", "marching band parade", "orchestra conductor", "opera singer stage", "ballet performance", "breakdance battle", "salsa dance floor", "tango dance pose", "flamenco dancer", "belly dancer costume", "hula dance beach", "samba carnival parade", "masquerade ball mask", "venetian carnival", "mardi gras parade", "halloween costume party", "christmas santa sleigh", "easter egg hunt", "birthday surprise party", "wedding ceremony aisle", "graduation cap toss", "fireworks celebration", "new year countdown", "valentine cupid arrow", "thanksgiving feast table", "picnic blanket park", "barbecue grill party", "food truck festival", "farmers market stall", "bakery display window", "coffee shop barista", "sushi chef counter", "pizza oven flames", "burger joint neon", "ice cream truck", "candy store jars", "chocolate factory river", "cheese wheel cave", "wine vineyard harvest", "tea plantation hills", "rice terrace fields", "wheat field harvest", "sunflower field sunset", "lavender field rows", "tulip garden bloom", "cherry blossom festival", "autumn maple forest", "winter snow village", "spring rain puddle", "summer beach umbrella", "monsoon rain street", "thunderstorm lightning strike", "rainbow waterfall mist", "foggy mountain road", "desert sand dunes", "oasis palm shade", "canyon river bend", "cliff edge lighthouse", "harbor fishing boats", "marina yacht dock", "airport runway takeoff", "train station platform", "subway tunnel station", "bus stop shelter", "taxi city traffic", "traffic jam highway", "road trip map", "camping tent lake", "fishing dock sunrise", "hunting cabin woods", "ski resort lodge", "beach lifeguard tower", "swimming pool dive", "water park slide", "amusement park ferris wheel", "roller coaster loop", "carousel horse ride", "bumper cars arena", "arcade game cabinet", "pinball machine lights", "claw machine prize", "photo booth strip", "movie theater screen", "drive in theater", "concert stage lights", "music festival crowd", "dj turntable party", "karaoke night stage", "comedy club microphone", "magic show stage", "puppet theater stage", "shadow theater screen", "street performer crowd", "busker guitar case", "graffiti wall art", "mural painting scaffold", "sculpture garden statue", "museum dinosaur skeleton", "art gallery painting", "library book shelves", "bookstore reading corner", "classroom chalkboard", "science laboratory flask", "chemistry experiment bubbles", "physics pendulum swing", "astronomy telescope dome", "weather station instruments", "greenhouse plant rows", "botanical garden dome", "zoo animal enclosure", "aquarium tunnel shark", "planetarium star dome", "observatory telescope night", "lighthouse storm waves", "windmill tulip field", "watermill river stream", "stone bridge arch", "suspension cable bridge", "drawbridge castle moat", "tunnel mountain pass", "dam reservoir lake", "canal lock gates", "port cargo crane", "shipyard dry dock", "oil tanker ship", "cargo container ship", "cruise ship deck", "sailboat regatta race", "fishing trawler nets", "submarine sonar room", "aircraft carrier deck", "fighter jet cockpit", "helicopter rescue winch", "hot air balloon basket", "blimp advertising sky", "parachute landing field", "glider mountain ridge", "seaplane lake landing", "vintage steam locomotive", "bullet train station", "cable car mountain", "funicular railway hill", "monorail city loop", "tram street tracks", "rickshaw city street", "camel desert trek", "elephant jungle ride", "horse carriage parade", "dog sled arctic", "reindeer sleigh snow", "galaxy", "garden gnome", "gingerbread", "glacier", "hang glider", "harmonica", "honeycomb", "laundry", "monkey bars", "moon landing", "onion rings", "queen bee", "rabbit hole", "safari", "shipwreck", "sled dog", "swordfish", "trombone", "underwater", "vegetable garden", "volcano eruption", "whale shark", "wheelbarrow", "winter coat", "wooden bridge", "xylophone", "yard sale", "birthday", "campfire tent", "carrot cake", "cartoon", "catapult", "champagne", "chandelier", "chicken coop", "climbing wall", "costume", "curtain rod", "dandelion", "drumstick", "duck pond", "earthquake", "easel", "egg carton", "elephant trunk", "elevator door", "exercise bike", "fairground", "feather duster", "ferry boat", "fishing boat", "flag pole", "football goal", "forest path", "fortune cookie", "fountain pen", "fridge magnet", "frog pond", "gemstone", "giraffe neck", "goalkeeper", "gorilla mask", "grape vine", "guitar pick", "halloween mask", "hamster wheel", "hanging plant", "hat rack", "helicopter pad", "helmet visor", "hiking trail", "homework", "honey jar", "hospital bed", "ice cube tray", "ice skater", "igloo door", "ink bottle", "insect net", "island beach", "jacket pocket", "jam jar", "jewelry box", "jogging shoes", "jukebox", "jungle gym", "kangaroo pouch", "kite string", "koala bear", "ladder rung", "lamp shade", "library card", "lighthouse beam", "limousine", "lion mane", "mailbox flag", "makeup brush", "mango tree", "maple leaf", "marble run", "march band", "medicine bottle", "melon slice", "mermaid tail", "mop bucket", "muffin tray", "necklace chain", "netball", "night sky", "notebook page", "oil painting", "olive branch", "ostrich egg", "oven mitt", "owl eyes", "oyster shell", "parachute jump", "parking meter", "parrot feather", "party balloon", "passport stamp", "peach tree", "penguin chick", "pepper mill", "pet shop", "piano keys", "piggy bank coin", "pilot hat", "pink flamingo", "pizza oven", "plum tree", "present box", "princess crown", "pudding cup", "pumpkin pie", "puppet show", "purple grape", "pyramid top", "queen crown", "quilt blanket", "rabbit ears", "rainbow fish", "raincoat hood", "raisin box", "ratatouille", "reading lamp", "referee whistle", "refrigerator door", "restaurant menu", "rhino horn", "river boat", "robot arm", "rock climbing", "rocket launch", "roof tiles", "rose garden", "safari hat", "sandwich shop", "sausage roll", "scarecrow hat", "school bus stop", "science lab", "scorpion tail", "seashell necklace", "secret door", "seed packet", "shark fin", "sheep farm", "ship anchor", "silver coin", "singing bird", "sink faucet", "skate park", "skateboard ramp", "skeleton key", "slice of cake", "sliding door", "small boat", "snail shell", "snake charmer", "snow angel", "snowball fight", "snowboard boots", "snow globe base", "snowman hat", "sofa cushion", "sombrero", "space rocket", "spider web corner", "spinach leaf", "sponge cake", "spring flower", "square dance", "squirrel tail", "stadium lights", "stage curtain", "stamp collection", "starfish arm", "sticker book", "storm cloud", "striped shirt", "student desk", "submarine window", "suitcase handle", "summer hat", "sun hat", "sunglasses case", "sunrise", "sunset beach", "surfboard fin", "sushi plate", "swan lake", "swimming cap", "sword shield", "tailor shop", "tambourine", "tank top", "tap dancer", "teacher desk", "telescope lens", "television remote", "tent peg", "thanksgiving dinner", "thermometer tube", "thinking cap", "thunder cloud", "ticket booth", "tie dye shirt", "tiger stripes", "time machine", "tin can telephone", "tiny house", "toaster oven", "today newspaper", "tooth fairy", "toothpaste tube", "tornado cloud", "tortoise shell", "totem pole", "tour bus", "towel rack", "tractor wheel", "traffic light pole", "train carriage", "tram car", "travel bag", "tree branch", "tree house ladder", "triangle ruler", "tricycle wheel", "trolley cart", "trombone slide", "trophy cup", "tropical island", "truck driver", "trumpet horn", "tug boat", "turkey dinner", "turtle shell", "tv antenna", "twin beds", "umbrella stand", "underwater cave", "unicorn horn", "uniform cap", "upside down cake", "vacuum hose", "vase flowers", "velvet curtain", "vent fan", "violin bow", "volcano ash", "voting booth", "wagon wheel", "walnut tree", "washing line", "watch strap", "waterfall pool", "wave pool", "wax candle", "weather vane", "weight lifting", "wheelbarrow wheel", "window box", "window curtain", "windmill blades", "wind sock", "winter boots", "winter gloves", "wire fence", "wishbone", "witch broom", "wolf howl", "wooden chair", "wooden spoon", "wool scarf", "work bench", "world globe", "worm farm", "wrapping paper", "yacht sail", "yellow taxi", "yogurt cup", "yoyo string", "zebra stripes", "zipper jacket", "zoo gate"];
const EASY_WORDS=["cat","dog","sun","moon","star","fish","bird","tree","flower","house","car","bus","train","boat","ball","book","cup","hat","shoe","sock","egg","milk","cake","apple","banana","orange","mango","grapes","lemon","carrot","potato","tomato","onion","bread","pizza","burger","ice cream","candy","cookie","chair","table","bed","door","window","key","clock","phone","bag","box","pen","pencil","kite","balloon","umbrella","glasses","watch","ring","crown","heart","smile","hand","eye","nose","ear","foot","hair","baby","king","queen","ghost","robot","tiger","lion","bear","frog","snake","duck","pig","cow","horse","sheep","goat","monkey","elephant","rabbit","turtle","butterfly","bee","ant","spider","cloud","rain","snow","fire","water","river","sea","mountain","beach","island","bridge","road","park","school","hospital","shop","farm","garden","rainbow","rocket","plane","cycle","guitar","drum","piano","camera","tv","lamp","fan","fridge","spoon","plate","bottle","toothbrush","soap","towel","shirt","pants","dress","jacket","gloves","scarf"];
/* BUILD527 Medium audit round 2: uncommon/long-spelling/specialised words
   (iceberg, hammock type) Medium se Hard pool me. WORDS order nahi badla,
   isliye language/artwork index mapping safe hai. */
const MEDIUM_HARD_WORDS=new Set([
"telescope","lighthouse","astronaut","iceberg","jellyfish","mermaid",
"submarine","yacht","carousel","caterpillar","chessboard","desert island",
"escalator","ferris wheel","flamingo","ghost ship","golf cart","hammock",
"hippopotamus","igloo","jet ski","jigsaw puzzle","microscope","mountain cabin",
"ostrich","parachute","pyramid","refrigerator","reindeer","rhinoceros",
"roller coaster","rowboat","satellite","scarecrow","scorpion","seashell",
"skeleton","snow globe","snowboard","space station","squirrel","starfish",
"surfboard","sushi roll","thermometer","thunderstorm","tornado","tortoise",
"tricycle","vacuum cleaner","windmill","zebra crossing","binoculars","bracelet",
"broomstick","canoe","chainsaw","cornfield","dartboard","detective",
"disco ball","dollhouse","dumbbell","emerald","eyeglasses","garbage truck",
"grasshopper","greenhouse","handcuffs","harbor","houseboat","ice rink",
"jigsaw","ketchup bottle","lawn mower","lemonade stand","lobster","luggage",
"magnifying glass","mattress","measuring tape","megaphone","mustache","ninja star",
"nutcracker","orchard","paddle boat","pajamas","peacock feather","pearl necklace",
"pedal boat","pelican","perfume bottle","phone booth","pliers","pocket watch",
"pretzel","propeller","puzzle piece","radio tower","railway track","ramen bowl",
"raspberry","record player","roller skates","rope ladder","rowing boat","rugby ball",
"saddle","sailboat","satellite dish","saxophone","scuba diver","seagull",
"seesaw","ski lift","skydiver","sock puppet","solar panel","songbook",
"spaghetti","spatula","spinning top","sprinkler","staircase","statue",
"stethoscope","string lights","sunflower field","superhero cape","swimming goggles","taco truck",
"telephone booth","test tube","theater mask","tidal wave","traffic cone","tulip flower",
"typewriter","valentine card","vanilla ice cream","vegetable basket","vending machine","volleyball net",
"waffle iron","walking stick","wardrobe","warship","watering can","watermelon slice",
"whiteboard","wildflower","wind chime","wine glass","wreath","wrench",
"yarn ball"]);
const WORDS_BY_LANGUAGE={
English:WORDS,
Spanish:["telescopio", "cascada", "monopatin", "faro", "pinguino", "helicoptero", "volcan", "tesoro", "castillo", "arcoiris", "astronauta", "baloncesto", "mariposa", "fogata", "chocolate", "dinosaurio", "elefante", "camion de bomberos", "jirafa", "hamburguesa", "iceberg", "medusa", "canguro", "teclado", "sirena", "montana", "collar", "cuaderno", "pulpo", "pirata", "cohete", "sandwich", "muneco de nieve", "arana", "submarino", "cepillo de dientes", "paraguas", "unicornio", "vampiro", "mago", "yate", "aguacate", "mochila", "beisbol", "pastel de cumpleanos", "licuadora", "puente", "cactus", "camara", "vela", "carrusel", "oruga", "tablero de ajedrez", "chimenea", "circo", "coco", "brujula", "computadora", "tarro de galletas", "vaquero", "cocodrilo", "corona", "magdalena", "cortina", "isla desierta", "diamante", "delfin", "donut", "dragon"],
French:["telescope", "cascade", "skateboard", "phare", "pingouin", "helicoptere", "volcan", "tresor", "chateau", "arc-en-ciel", "astronaute", "basketball", "papillon", "feu de camp", "chocolat", "dinosaure", "elephant", "camion de pompiers", "girafe", "hamburger", "iceberg", "meduse", "kangourou", "clavier", "sirene", "montagne", "collier", "cahier", "pieuvre", "pirate", "fusee", "sandwich", "bonhomme de neige", "araignee", "sous-marin", "brosse a dents", "parapluie", "licorne", "vampire", "magicien", "yacht", "avocat", "sac a dos", "baseball", "gateau anniversaire", "mixeur", "pont", "cactus", "camera", "bougie", "manege", "chenille", "echiquier", "cheminee", "cirque", "noix de coco", "boussole", "ordinateur", "pot de biscuits", "cowboy", "crocodile", "couronne", "cupcake", "rideau", "ile deserte", "diamant", "dauphin", "beignet", "dragon"],
German:["teleskop", "wasserfall", "skateboard", "leuchtturm", "pinguin", "hubschrauber", "vulkan", "schatz", "schloss", "regenbogen", "astronaut", "basketball", "schmetterling", "lagerfeuer", "schokolade", "dinosaurier", "elefant", "feuerwehrauto", "giraffe", "hamburger", "eisberg", "qualle", "kaenguru", "tastatur", "meerjungfrau", "berg", "halskette", "notizbuch", "oktopus", "pirat", "rakete", "sandwich", "schneemann", "spinne", "u-boot", "zahnbuerste", "regenschirm", "einhorn", "vampir", "zauberer", "yacht", "avocado", "rucksack", "baseball", "geburtstagskuchen", "mixer", "bruecke", "kaktus", "kamera", "kerze", "karussell", "raupe", "schachbrett", "schornstein", "zirkus", "kokosnuss", "kompass", "computer", "keksdose", "cowboy", "krokodil", "krone", "cupcake", "vorhang", "einsame insel", "diamant", "delfin", "donut", "drache"],
Portuguese:["telescopio", "cachoeira", "skate", "farol", "pinguim", "helicoptero", "vulcao", "tesouro", "castelo", "arco-iris", "astronauta", "basquete", "borboleta", "fogueira", "chocolate", "dinossauro", "elefante", "caminhao de bombeiros", "girafa", "hamburguer", "iceberg", "agua-viva", "canguru", "teclado", "sereia", "montanha", "colar", "caderno", "polvo", "pirata", "foguete", "sanduiche", "boneco de neve", "aranha", "submarino", "escova de dentes", "guarda-chuva", "unicornio", "vampiro", "mago", "iate", "abacate", "mochila", "beisebol", "bolo de aniversario", "liquidificador", "ponte", "cacto", "camera", "vela", "carrossel", "lagarta", "tabuleiro de xadrez", "chamine", "circo", "coco", "bussola", "computador", "pote de biscoitos", "cowboy", "crocodilo", "coroa", "cupcake", "cortina", "ilha deserta", "diamante", "golfinho", "donut", "dragao"],
Italian:["telescopio", "cascata", "skateboard", "faro", "pinguino", "elicottero", "vulcano", "tesoro", "castello", "arcobaleno", "astronauta", "basket", "farfalla", "falo", "cioccolato", "dinosauro", "elefante", "camion dei pompieri", "giraffa", "hamburger", "iceberg", "medusa", "canguro", "tastiera", "sirena", "montagna", "collana", "quaderno", "polpo", "pirata", "razzo", "panino", "pupazzo di neve", "ragno", "sottomarino", "spazzolino", "ombrello", "unicorno", "vampiro", "mago", "yacht", "avocado", "zaino", "baseball", "torta di compleanno", "frullatore", "ponte", "cactus", "macchina fotografica", "candela", "giostra", "bruco", "scacchiera", "camino", "circo", "cocco", "bussola", "computer", "barattolo di biscotti", "cowboy", "coccodrillo", "corona", "cupcake", "tenda", "isola deserta", "diamante", "delfino", "ciambella", "drago"]
};
const COLOURS=['#ffffff','#c0c0c0','#808080','#000000','#ff0000','#ff7f00','#ffff00','#00c000','#00b0f0','#0040ff','#8000ff','#ff00bf','#a0522d','#ffe0bd','#f4c2c2','#ffb347','#fffacd','#90ee90','#add8e6','#b19cd9','#ffc0cb','#8b4513','#006400','#000080','#4b0082','#ffd700'];
const FACE=['#ffd9a0','#f1c27d','#e0ac69','#c68642','#8d5524','#ffe0bd'];
const AVBG=['#dff1ff','#ffe3ec','#e6ffe3','#fff3c4','#eadcff','#d9f7f2'];
const store={
  get(k,d){try{const v=localStorage.getItem('dg2_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('dg2_'+k,JSON.stringify(v));return true}catch(e){if(!window._storeFailToast){window._storeFailToast=1;setTimeout(()=>{try{toast('Device storage is full — some settings may not stay after reload')}catch(_){}},600)}return false}} /* BUILD 404 storage full par ek baar batao, silent false-success band */
};
function randCode(n){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<n;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function fmtTimer(sec){const _s=Math.max(0,Math.round(Number(sec)||0));return String(Math.floor(_s/60)).padStart(2,'0')+':'+String(_s%60).padStart(2,'0')} /* BUILD764 photo timer 00:27 format */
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
function strictStoredRoomCode(input){ /* BUILD760 stored garbage ABC1234 truncate hokar galat Recent/active room ABC12 ban jata tha; sirf exact 5 ya purana DG legacy format */
  if(typeof input==='number'&&/^[0-9]{5}$/.test(String(input)))return String(input);
  const raw=String(input||'').trim().toUpperCase();
  if(/^[A-Z0-9]{5}$/.test(raw))return raw;
  if(/^DG[A-Z0-9]{5,6}$/.test(raw))return normalizeShortCode(raw);
  return '';
}
function extractRoomCode(input){ /* BUILD 330 pasted link/text se garbage code (HTTPS/JOINM) join na ho, lamba code truncate hokar galat room na khule */
  const raw=String(input||'').trim();if(!raw)return '';
  const m=/\broom\s*[=:\/]\s*([A-Za-z0-9]{5})(?![A-Za-z0-9])/i.exec(raw)||/\broom\s+([A-Za-z0-9]{5})(?![A-Za-z0-9])/i.exec(raw); /* BUILD 758 bedroom=ABC12 jaisa shabd galat room code na bane */
  if(m)return m[1].toUpperCase();
  if(/:\/\//.test(raw)||/[#?]/.test(raw)||/\s/.test(raw.replace(/[\s-]/g,'')))return '';
  const c=raw.toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(isShortCode(c))return c;
  if(/^DG[A-Z0-9]{5,6}$/.test(c))return normalizeShortCode(c);
  return '';
}
/* UID is NUMBERS ONLY: 5 digits, displayed as digits only.
   (Room code is separate and unchanged.) */
function isNumericUid(c){return /^[0-9]{5}$/.test(String(c||''))}
function randNumericUid(){return String(10000+Math.floor(Math.random()*90000))}
let myName=(typeof store.get('name','')==='string'?store.get('name',''):'').replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim().slice(0,16); /* BUILD 405 corrupt stored naam UI/identity na tode */
/* Identity popup shows ONLY until username/avatar are set once.
   Existing users with a saved username count as already set. */
let identitySet=store.get('identitySet',false)===true||store.get('identitySet',false)==='true'||!!myName; /* BUILD 757 corrupt 'false' string truthy thi */
if(identitySet)store.set('identitySet',true);
let avatar=cleanAvatar(store.get('avatar',{face:0,eyes:0,mouth:0,hat:0,bg:0}));store.set('avatar',avatar); /* BUILD 405 oversized legacy photo quota kha kar same-room-ID todta tha */
let friendCode=store.get('friendCode','');if(typeof friendCode==='number'&&isNumericUid(friendCode))friendCode=String(friendCode); /* BUILD 757 numeric UID string bane, warna host join validation reject karta tha */
let legacyFriendCode=store.get('legacyFriendCode','');if(typeof legacyFriendCode!=='string')legacyFriendCode='';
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
/* Friend-request feature removed: clear its old saved data. */
try{['friends','recentPlayers','removedFriendUids'].forEach(k=>localStorage.removeItem('dg2_'+k))}catch(e){}
let volume=store.get('volume',90), muted=store.get('muted',false)===true||store.get('muted',false)==='true'; /* BUILD 420 corrupt 'false' string muted=true karti thi */
volume=(typeof volume==='number'&&isFinite(volume))?Math.max(0,Math.min(100,volume)):90; /* BUILD 420 null volume 0 ban jata tha */ /* BUILD 301 corrupt stored volume = NaN gain, saari sound band */
let voiceAnnouncements=store.get('voiceAnnouncements',true)!==false&&store.get('voiceAnnouncements',true)!=='false'; /* BUILD 414 corrupt 'false' string truthy thi */
let musicVolume=store.get('musicVolume',60);
musicVolume=(typeof musicVolume==='number'&&isFinite(musicVolume))?Math.max(0,Math.min(100,musicVolume)):60; /* BUILD 420 */ /* BUILD 301 */
let mutedPlayers=new Set((Array.isArray(store.get('mutedPlayers',[]))?store.get('mutedPlayers',[]):[]).filter(x=>typeof x==='string').slice(-500)); /* BUILD 414 bloated legacy array har toggle par re-save */ /* BUILD 287: corrupt type par app dead na ho */
let mySessionId='';
/* BUILD 190: dusri tab se apne hi room code par Join Friend karne par
   guest identity alag (per-tab) hogi, warna same UID dekh kar naya
   instance host ban jata tha aur pehli tab 'newer tab' kick ho jati
   thi — dono tab ek room me reh hi nahi pati thi. Create Invite par
   creator-host wala purana behaviour bilkul same rahega. */
let joinFriendCodeOverride='';
function effectiveFriendCode(){return joinFriendCodeOverride||friendCode}
try{mySessionId=sessionStorage.getItem('dg2_sessionId')||''}catch(e){}
if(!mySessionId){mySessionId='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
  try{sessionStorage.setItem('dg2_sessionId',mySessionId)}catch(e){}}
/* Refresh auto-rejoin: remember the active room for this tab session. */
function saveActiveRoomSession(host){if(typeof intentionalLeave!=='undefined'&&intentionalLeave)return; /* BUILD648 leave ke baad delayed conn session wapas save karke auto-rejoin karta tha */ try{sessionStorage.setItem('dg2_activeRoom',JSON.stringify({code:roomCode,host:!!host,ts:Date.now()}))}catch(e){}}
function clearActiveRoomSession(){try{sessionStorage.removeItem('dg2_activeRoom')}catch(e){}}
function loadActiveRoomSession(){try{const v=JSON.parse(sessionStorage.getItem('dg2_activeRoom')||'null');
  const _code=v?strictStoredRoomCode(v.code):'';
  if(v&&_code&&typeof v.ts==='number'&&isFinite(v.ts)&&v.ts<=Date.now()&&Date.now()-v.ts<2*60*60*1000)return Object.assign({},v,{code:_code}); /* BUILD760 garbage code guest join fail/host galat room; BUILD561 future ts */
  if(v)clearActiveRoomSession(); /* BUILD760 invalid/expired session har reload par dobara try na ho */}catch(e){}return null}
/* BUILD 211: host refresh par game abort ho jata tha — refreshed host
   fresh lobby state lekar takeover karta tha, sabke score 0 aur game
   band, jabki chat 'game continues' bolta tha. Host apni authoritative
   state+canvas ka snapshot isi tab ke sessionStorage me rakhta hai;
   refresh par wahi state restore hoti hai, guests naye epoch par
   reconnect karke usi game/score me wapas aa jate hain. Snapshot sirf
   refresh-rejoin (init restore) par use hota hai, manual Create Invite
   par nahi, aur 10 minute se purana snapshot ignore hota hai. */
let _hostSnapTimer=null;
function saveHostSnapshotNow(){
  if(!isHost||!state||!roomCode)return;
  const snap={code:roomCode,ts:Date.now(),state:state,actions:actions,
    secretKeys:[...secretRevealKeys],secretEverKeys:[...secretEverKeys],secretMirrorWanted:_cleanMirrorWanted([...secretMirrorWanted]),kickedKeys:[...kickedKeys],pendingBlueprintDrawer:pendingBlueprintDrawer,actionsSeq:actionsSeq, /* BUILD565 host refresh par mirror 12345 wanted snapshot me, warna reveal chup-chaap band */kickVotes:Object.fromEntries(Object.entries(kickVotes).map(([k,v])=>[k,[...v]]))}; /* BUILD 419 host refresh par vote-kick votes kho jate the */ /* BUILD 313 actionsSeq bina guest purane seq se naye stroke drop karte the */
  try{sessionStorage.setItem('dg2_hostSnap',JSON.stringify(snap))}
  catch(e){try{snap.actions=[];sessionStorage.setItem('dg2_hostSnap',JSON.stringify(snap))}catch(e2){}}
}
function scheduleHostSnapshot(){
  if(_hostSnapTimer)return;
  _hostSnapTimer=setTimeout(()=>{_hostSnapTimer=null;saveHostSnapshotNow()},8000); /* BUILD 287: poora state+actions stringify har 800ms host ko lag karta tha */
}
function loadHostSnapshot(code){
  try{const v=JSON.parse(sessionStorage.getItem('dg2_hostSnap')||'null');
    if(v&&normalizeShortCode(v.code)===normalizeShortCode(code)&&
       typeof v.ts==='number'&&isFinite(v.ts)&&Date.now()-v.ts<10*60*1000&&Date.now()-v.ts>-60000&&v.state&&Array.isArray(v.state.players)&&
       v.state.players.some(p=>p&&typeof p==='object'&&typeof p.id==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(p.id)&&!['__proto__','constructor','prototype'].includes(p.id)))return v /* audit: future-ts snapshot endsAt peeche dhakel kar turn turant khatam karta tha; bina valid-id player wala snapshot sanitize ke baad khaali hokar restore crash karta tha */}catch(e){} /* audit: corrupt snapshot restore crash/NaN timer */
  return null;
}
function clearHostSnapshot(){try{sessionStorage.removeItem('dg2_hostSnap')}catch(e){}}

/* Avatar: custom photo (small compressed data URL, saved + sent to other
   players) OR a built-in character style. Photo is capped tiny so joining
   never gets slower because of it. */
function cleanAvatar(a){
  a=(a&&typeof a==='object')?a:{};
  const num=(v,m)=>{v=parseInt(v,10);return isNaN(v)?0:((v%m)+m)%m};
  const photo=(typeof a.photo==='string'&&a.photo.length<=24000&&
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a.photo))?a.photo:'';
  return{face:num(a.face,FACE.length),eyes:num(a.eyes,4),mouth:num(a.mouth,4),
    hat:num(a.hat,5),bg:num(a.bg,AVBG.length),hair:num(a.hair,6),
    style:num(a.style,32),photo:photo};
}
/* BUILD623 g label asli avatar-N.jpg photo ke hisaab se (pehle 0-7=m/8-15=f tha, photo interleaved thi — Random male-male aa raha tha). Anime avatars: Random me saare
   aate hain. Style index hi dusre players ko bheja jata hai, isliye
   sabko wahi anime avatar dikhta hai. Custom photo alag se barkarar. */
const AVATAR_STYLES=[
  // male
  {g:'f',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:0,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:1,hairCol:'#5b3a1e',eyeCol:'#16a34a',skin:'#f1c27d',bg:2,outfit:'#16a34a',acc:3},
  {g:'f',hairStyle:2,hairCol:'#c0c7d1',eyeCol:'#7c3aed',skin:'#ffe0bd',bg:4,outfit:'#111827',acc:0},
  {g:'m',hairStyle:3,hairCol:'#b91c1c',eyeCol:'#d97706',skin:'#ffd9b3',bg:3,outfit:'#dc2626',acc:4},
  {g:'m',hairStyle:0,hairCol:'#0e7490',eyeCol:'#0891b2',skin:'#e0ac69',bg:5,outfit:'#0f766e',acc:0},
  {g:'f',hairStyle:1,hairCol:'#111827',eyeCol:'#92400e',skin:'#c68642',bg:1,outfit:'#f59e0b',acc:3},
  {g:'m',hairStyle:2,hairCol:'#facc15',eyeCol:'#2563eb',skin:'#ffe0bd',bg:0,outfit:'#ffffff',acc:0},
  {g:'f',hairStyle:3,hairCol:'#6d28d9',eyeCol:'#db2777',skin:'#ffd9b3',bg:4,outfit:'#4c1d95',acc:4},
  // female
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#db2777',skin:'#ffe0bd',bg:1,outfit:'#ec4899',acc:1},
  {g:'f',hairStyle:5,hairCol:'#f472b6',eyeCol:'#7c3aed',skin:'#ffe0bd',bg:4,outfit:'#ffffff',acc:2},
  {g:'f',hairStyle:6,hairCol:'#92400e',eyeCol:'#16a34a',skin:'#ffd9b3',bg:2,outfit:'#22c55e',acc:0},
  {g:'m',hairStyle:7,hairCol:'#facc15',eyeCol:'#2563eb',skin:'#ffe0bd',bg:3,outfit:'#3b82f6',acc:1},
  {g:'m',hairStyle:4,hairCol:'#0e7490',eyeCol:'#0891b2',skin:'#f1c27d',bg:5,outfit:'#0f766e',acc:2},
  {g:'f',hairStyle:5,hairCol:'#dc2626',eyeCol:'#d97706',skin:'#ffe0bd',bg:1,outfit:'#111827',acc:0},
  {g:'m',hairStyle:6,hairCol:'#c0c7d1',eyeCol:'#db2777',skin:'#ffe0bd',bg:0,outfit:'#7c3aed',acc:1},
  {g:'f',hairStyle:7,hairCol:'#5b3a1e',eyeCol:'#92400e',skin:'#e0ac69',bg:3,outfit:'#f97316',acc:2},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:0,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:1,outfit:'#2563eb',acc:0},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:2,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:3,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:4,outfit:'#2563eb',acc:0},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:5,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:0,outfit:'#2563eb',acc:0},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:1,outfit:'#2563eb',acc:0},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:2,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:3,outfit:'#2563eb',acc:0},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:4,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:5,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:0,outfit:'#2563eb',acc:0},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:1,outfit:'#2563eb',acc:0},
  {g:'m',hairStyle:0,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:2,outfit:'#2563eb',acc:0},
  {g:'f',hairStyle:4,hairCol:'#1f2430',eyeCol:'#3b82f6',skin:'#ffd9b3',bg:3,outfit:'#2563eb',acc:0}];
/* BUILD 256: asli avatar animation (Mohit: sirf shake nahi chahiye).
   Har anime avatar ke real frames hain: normal, aankh band (blink),
   sir left tilt, sir right tilt (baal bhi saath hilte hain). Frames
   crossfade hote hain — poori photo shake nahi hoti. */
let _avPhase=0;
function avatarSVG(a,size,_static,_seed){
  a=cleanAvatar(a||avatar);
  if(a.photo){let _h=0;const _p=String(a.photo);for(let i=0;i<_p.length;i+=97)_h=(_h*31+_p.charCodeAt(i))%600;return `<span class="dg-av-photo" style="animation-delay:-${(_h/100).toFixed(2)}s"><img class="avatar-photo" src="${a.photo}" alt="" ${size?`width="${size}" height="${size}"`:''}></span>`} /* BUILD 315 har photo avatar ka alag phase, sab ek saath na hilein */
  const s=((a.style%32)+32)%32;let _sh=s*137;if(_seed){const _ss=String(_seed);for(let i=0;i<_ss.length;i++)_sh=(_sh*31+_ss.charCodeAt(i))%700}const ph=(_sh%700)/100; /* BUILD 427 same-style players ek saath blink na karein */ /* BUILD 314 phase deterministic — list rebuild par blink/tilt jump band */
  if(_static)return `<span class="dg-av"><img class="avatar-photo" loading="lazy" decoding="async" src="assets/avatar-${s}.webp" alt=""></span>`; /* BUILD 404 chat me 4 animated frame x200 msg = phone lag; chat static, player list animated waisa hi */
  if(s===16||s===18||s===24)return `<span class="dg-av" style="--ph:-${ph}s"><img class="avatar-photo" loading="lazy" decoding="async" src="assets/avatar-${s}.webp" alt=""><img class="avatar-photo dg-f-tongue" loading="lazy" fetchpriority="low" decoding="async" src="assets/avatar-${s}-tongue.webp" alt="" aria-hidden="true"></span>`; /* Mohit: female tongue-out frame animation me pop kare */
  if(s>=16)return `<span class="dg-av"><img class="avatar-photo" loading="lazy" decoding="async" src="assets/avatar-${s}.webp" alt=""></span>`;
  return `<span class="dg-av" data-frame="normal" data-phase="${ph}" style="--ph:-${ph}s">`
    +`<img class="avatar-photo dg-f-normal" decoding="async" src="assets/avatar-${s}.webp" alt="">`
    +`<img class="avatar-photo dg-f-left" loading="lazy" fetchpriority="low" decoding="async" src="assets/avatar-${s}-left.webp" alt="" aria-hidden="true">`
    +`<img class="avatar-photo dg-f-right" loading="lazy" fetchpriority="low" decoding="async" src="assets/avatar-${s}-right.webp" alt="" aria-hidden="true">`
    +`<img class="avatar-photo dg-f-blink" loading="lazy" fetchpriority="low" decoding="async" src="assets/avatar-${s}-blink.webp" alt="" aria-hidden="true"></span>`; /* BUILD 313 hidden frames lazy */
  const st=AVATAR_STYLES[a.style%AVATAR_STYLES.length];
  const bg=AVBG[st.bg%AVBG.length],hc=st.hairCol,ec=st.eyeCol,skin=st.skin;
  const female=st.g==='f';
  /* Baal peeche (female long/twin/ponytail/bob) */
  const hairBack=[
    ``,``,
    `<path d="M24 40q-4 34 6 52l10-4q-6-24-4-46zM76 40q4 34-6 52l-10-4q6-24 4-46z" fill="${hc}"/>`,
    ``,
    `<path d="M22 34q-6 44 4 66l14-6q-8-30-6-58zM78 34q6 44-4 66l-14-6q8-30 6-58z" fill="${hc}"/>`,
    `<path d="M26 30q-16 6-14 34 1 22 10 34l8-6q-8-30-2-58zM74 30q16 6 14 34-1 22-10 34l-8-6q8-30 2-58z" fill="${hc}"/>`,
    `<path d="M72 26q20 4 16 34-3 24-14 34l-6-8q10-28 2-56z" fill="${hc}"/>`,
    `<path d="M23 36q-5 30 3 48l12-4q-6-22-4-42zM77 36q5 30-3 48l-12-4q6-22 4-42z" fill="${hc}"/>`
  ][st.hairStyle];
  /* Baal upar: male spiky/messy/sweep/curly, female fringe styles */
  const hairTop=[
    `<path d="M24 44L20 24l12 8-2-16 12 10 2-16 10 12 8-13 4 15 12-8-3 18 9-6-6 18q-6-14-16-16l4 8q-12-8-24-4l3-8q-12 3-15 18z" fill="${hc}"/>`,
    `<path d="M23 46q-3-26 27-27 28 1 27 27-6-12-14-14l3 8q-10-8-22-6l2-7q-13 2-17 13l-2-6q-3 5-4 12z" fill="${hc}"/>`,
    `<path d="M23 48q-4-28 27-29 30 1 27 29-4-16-18-19-18-4-28 6l4-9q-10 6-12 22z" fill="${hc}"/>`,
    `<circle cx="30" cy="30" r="11" fill="${hc}"/><circle cx="46" cy="22" r="12" fill="${hc}"/><circle cx="63" cy="23" r="12" fill="${hc}"/><circle cx="74" cy="34" r="10" fill="${hc}"/><path d="M24 44q26-16 52 0-4-12-26-13t-26 13z" fill="${hc}"/>`,
    `<path d="M23 50q-3-31 27-32 30 1 27 32-5-15-13-18l2 9q-9-8-18-7l1-8q-10 1-16 9l-2-7q-6 7-8 22z" fill="${hc}"/>`,
    `<path d="M23 48q-2-29 27-30 29 1 27 30-6-14-15-16l3 8q-11-8-24-5l2-7q-13 3-16 14l-2-6q-2 6-2 12z" fill="${hc}"/><circle cx="24" cy="34" r="7" fill="${hc}"/><circle cx="76" cy="34" r="7" fill="${hc}"/>`,
    `<path d="M23 48q-2-29 27-30 29 1 27 30-6-14-15-16l3 8q-11-8-24-5l2-7q-13 3-16 14l-2-6q-2 6-2 12z" fill="${hc}"/><circle cx="74" cy="24" r="8" fill="${hc}"/>`,
    `<path d="M22 52q-4-33 28-34 32 1 28 34-6-16-16-19l3 9q-11-9-24-6l2-8q-14 3-17 15l-2-7q-2 7-2 16z" fill="${hc}"/><circle cx="50" cy="14" r="9" fill="${hc}"/>`
  ][st.hairStyle];
  const eye=(cx)=>`<ellipse cx="${cx}" cy="55" rx="7.4" ry="10" fill="#fff"/><circle cx="${cx}" cy="56" r="5.8" fill="${ec}"/><circle cx="${cx}" cy="56.6" r="2.6" fill="#14141f"/><circle cx="${cx-1.8}" cy="52.8" r="1.9" fill="#fff"/><circle cx="${cx+2}" cy="59.4" r="1.1" fill="#fff" opacity=".9"/><path d="M${cx-7.4} 52q7.4-7 14.8 0" stroke="#14141f" stroke-width="${female?3.6:3}" fill="none" stroke-linecap="round"/>${female?`<path d="M${cx-7.4} 52l-3.4-2.6M${cx+7.4} 52l3.4-2.6" stroke="#14141f" stroke-width="2.4" stroke-linecap="round"/>`:''}`;
  const acc=[``,
    `<path d="M68 24l12-7-1 13zM68 24l-11-8 0 14z" fill="#ef4444"/><circle cx="68" cy="24" r="4" fill="#b91c1c"/>`,
    `<path d="M30 34l1.8 4 4.4.5-3.2 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.2-3 4.4-.5z" fill="#facc15" stroke="#d97706"/>`,
    `<path d="M22 52q0-30 28-30t28 30" stroke="#111827" stroke-width="5" fill="none"/><rect x="16" y="48" width="11" height="18" rx="5" fill="#111827"/><rect x="73" y="48" width="11" height="18" rx="5" fill="#111827"/><rect x="19" y="52" width="5" height="10" rx="2.5" fill="#38bdf8"/><rect x="76" y="52" width="5" height="10" rx="2.5" fill="#38bdf8"/>`,
    `<circle cx="74" cy="66" r="3" fill="#facc15"/>`][st.acc];
  return `<svg viewBox="0 0 100 100" ${size?`width="${size}" height="${size}"`:''} aria-hidden="true"><rect width="100" height="100" fill="${bg}"/><circle cx="14" cy="16" r="9" fill="#ffffff" opacity=".5"/><circle cx="88" cy="22" r="6" fill="#ffffff" opacity=".45"/><path d="M86 66l1.6 3.6 3.9.5-2.9 2.7.8 3.8-3.4-1.9-3.4 1.9.8-3.8-2.9-2.7 3.9-.5z" fill="#ffffff" opacity=".7"/>${hairBack}<path d="M16 100q5-19 34-19t34 19z" fill="${st.outfit}"/><path d="M40 82h20l-10 11z" fill="#ffffff" opacity=".9"/><rect x="43" y="70" width="14" height="14" rx="5" fill="${skin}"/><circle cx="25" cy="56" r="5.4" fill="${skin}"/><circle cx="75" cy="56" r="5.4" fill="${skin}"/><path d="M26 38q0-16 24-16t24 16q0 22-8 34-7 10-16 10t-16-10q-8-12-8-34z" fill="${skin}"/>${hairTop}<path d="M29 44q7-3.4 14-.6M57 43.4q7-2.8 14 .6" stroke="${hc}" stroke-width="2.8" fill="none" stroke-linecap="round"/>${eye(37)}${eye(63)}<path d="M50 60q2.4 3.4-.4 5.4" stroke="#c2703d" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M43 72q7 5.6 14 0" stroke="#9a3412" stroke-width="2.8" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="67" rx="6" ry="3.6" fill="#fb9a9a" opacity=".65"/><ellipse cx="70" cy="67" rx="6" ry="3.6" fill="#fb9a9a" opacity=".65"/>${acc}</svg>`;
}
/* Avatar frame animator: 7s cycle — normal, blink, sir left, normal,
   sir right, blink. Har avatar ka phase alag. */
(function(){
  /* BUILD 277: avatar live par static dikh raha tha (10s me ek bhi
     blink/tilt nahi) — reduced-motion gate aur document.hidden check
     animator ko band kar dete the. Mohit ko asli blink + sir tilt har
     haal me dikhna chahiye: gate hataya, cycle 6s, blink lamba (0.4s),
     tilt window bade. Poori image shake nahi, sirf frames badalte hain. */
  /* BUILD 313: JS 150ms polling hata di — CSS keyframes (BUILD 278/279,
     !important) hi frames chalate hain, JS data-frame sirf reduced-motion
     fallback ke liye tha aur CPU khata tha. */
})();
function renderAvatar(){ const p1=$('avatarPreview'),p2=$('avatarPreview2');
  if(p1)p1.innerHTML=avatarSVG(); if(p2)p2.innerHTML=avatarSVG();
  const chip=$('chipAvatar');if(chip)chip.innerHTML=avatarSVG();
  const chipName=$('chipName');if(chipName)chipName.textContent=myName||'Guest'; }
function guestName(){return 'Player'+String(100+Math.floor(Math.random()*900))}
/* Purana auto-naam 'Guest 63297'/'Guest6329' (room/UID jaisa) saaf karo. */
if(/^Guest ?\d{4,5}$/.test(myName)){myName=guestName();store.set('name',myName)}
function renderIdentity(){
  const st=$('usernameStatus');
  if(st)st.textContent=''; /* BUILD 312 device-saved line hatayi (Mohit) */
  renderAvatar();
}
function setUsername(name,announce){
  const _clean=String(name||'').replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim().slice(0,16); /* BUILD 400 invisible-only naam */
  if(!_clean&&announce){$('nameInput').value=myName;$('settingsNameInput').value=myName;toast('Set your username first 🙂');return}
  myName=_clean;
  identitySet=!!myName;store.set('identitySet',identitySet);saveProfile();
  $('nameInput').value=myName;$('settingsNameInput').value=myName;renderIdentity();
  if(announce){if(myName){toast('Username saved: '+myName);}else{toast('Set your username first 🙂');openIdentityPopup()}}
}
function saveProfile(force){ if(identitySnapshot&&!force)return; /* BUILD 420 Edit Profile Cancel/reload se pehle avatar save+room sync ho jata tha */ store.set('name',myName); store.set('avatar',avatar); store.set('friendCode',friendCode); syncProfileToRoom(); }
/* BUILD 183: lobby/game me naam ya avatar badlo to player list turant
   update ho — pehle naya naam sirf leave/rejoin par dikhta tha. */
let _profileSyncTimer=null,_profileResyncNeeded=false; /* BUILD494 migration par deferred profile kho na jaye */
function syncProfileToRoom(){
  try{
    if(!inRoom||!myName)return;
    _profileResyncNeeded=true; /* BUILD518 lobby/turnEnd profile bhi rollback/disconnect par resync */
    clearTimeout(_profileSyncTimer);
    _profileSyncTimer=setTimeout(()=>{if(!inRoom)return;try{sendToHost({type:'profile',name:myName,avatar:cleanAvatar(avatar)})}catch(e){}},400); /* BUILD 405 leave ke baad home par Reconnecting toast band */
  }catch(e){}
}
/* One-time identity popup: opened only when an action needs an identity
   and none is set yet. After Save it never shows again. */
let pendingIdentityAction=null,identitySnapshot=null;
function openIdentityPopup(action){
  pendingIdentityAction=typeof action==='function'?action:null;
  identitySnapshot={name:myName,avatar:JSON.parse(JSON.stringify(cleanAvatar(avatar)))};
  // First run is pre-filled with a guest name/avatar: Play needs zero typing.
  $('nameInput').value=myName||guestName();
  $('identityTitle').textContent=identitySet&&myName?'Edit Profile':'Set your username';
  renderIdentity();
  try{closeHomePopups()}catch(e){} try{$('menuDrawer').classList.add('hidden')}catch(e){} /* BUILD611 Edit Profile ke peeche purana popup open nahi */
  $('identityModal').classList.remove('hidden');
  /* BUILD608 phone par autofocus keyboard khol kar card shrink kar deta
     tha, Cancel keyboard ke peeche chala jata tha — sirf fine pointer. */
  if(window.matchMedia&&matchMedia('(pointer:fine)').matches)
    setTimeout(()=>{try{$('nameInput').focus()}catch(e){}},60);
}
function closeIdentityPopup(){
  try{_photoGen++}catch(e){} /* BUILD 335 pending photo cancel */
  try{
    /* Cancel/X/backdrop: avatar/name changes revert, kuch save nahi rehta. */
    if(identitySnapshot){
      avatar=cleanAvatar(identitySnapshot.avatar);
      if(identitySnapshot.name)myName=identitySnapshot.name;
      identitySnapshot=null;saveProfile();renderAvatar();renderIdentity(); /* BUILD 420 */
      $('nameInput').value=myName;$('settingsNameInput').value=myName;
    }
    if(pendingIdentityAction){try{clearRoomUrlParam();const _hs=$('homeStatus');if(_hs)_hs.textContent=''}catch(e){}} /* BUILD 406 invite cancel par ?room= atka, update/re-prompt band */
  }catch(e){}finally{
    /* BUILD608 revert/render error par bhi Cancel band karega hi. */
    pendingIdentityAction=null;
    $('identityModal').classList.add('hidden');
  }
}
function requireIdentity(action){
  if(identitySet&&myName){if(action)action();return true}
  openIdentityPopup(action);return false;
}
function saveIdentityFromPopup(){
  if(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom){toast('Edit profile in your other tab');return} /* BUILD563 mirror profile host reject karta tha par saved toast aata tha */
  const name=String($('nameInput').value||'').replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim().slice(0,16); /* BUILD 400 */
  if(!name){toast('Set your username first 🙂');$('nameInput').focus();return}
  myName=name;identitySet=true;store.set('identitySet',true);identitySnapshot=null;saveProfile(); /* BUILD 420 */
  $('settingsNameInput').value=myName;renderIdentity();
  const action=pendingIdentityAction;pendingIdentityAction=null;
  $('identityModal').classList.add('hidden');
  toast('Username saved: '+myName);
  if(action)action();
}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
/* BUILD 287: peer/host state par bharosa nahi — numeric fields innerHTML me jate hain,
   string score se XSS/crash hota tha. Numbers coerce, players/name cap, defaults. */
/* BUILD632 duplicate Player590 reconnect: same friendCode (UID) ki do
   rows (host+guest / reclaim ghost) list me 3 players bana deti thi.
   Sanitize sirf id dedupe karta tha. Ab code se ek row: host > connected
   > zyada score; score/wins/likes max merge, order/guessed/drawer remap.
   Naam se dedupe NAHI (alag players same naam rakh sakte hain). */
function _dedupePlayersByCode(st){
  if(!st||!Array.isArray(st.players))return st;
  /* BUILD637 BUILD632 dedupe fail root: duplicate row host ki hi dusri
     tab thi par override UID (alag friendCode, legacyCode khaali) ke
     saath guest row ban gayi thi — code-match kabhi hua hi nahi.
     Ab identity keys friendCode+legacyCode dono (override join apni
     asli UID legacyCode me bhejega), aur purani bina-legacy duplicate
     ke liye creator row se naam+avatar exact-match wali guest row bhi
     creator me merge (alag naam/avatar wala player kabhi nahi). */
  const byCode=new Map(),remap={};
  const _crCode=normalizeShortCode(st.creatorCode||'');
  const _crRow=_crCode?st.players.find(pl=>pl&&normalizeShortCode(pl.friendCode)===_crCode):null;
  const _avKey=a=>{a=a||{};return [a.face,a.eyes,a.mouth,a.hat,a.bg,a.hair,a.style,a.photo||''].join('|')};
  st.players.forEach(pl=>{
    if(!pl)return;
    const keys=[normalizeShortCode(pl.friendCode),normalizeShortCode(pl.legacyCode)].filter(Boolean);
    let old=null;
    for(const k of keys){if(byCode.has(k)){old=byCode.get(k);break}}
    /* BUILD645 naam+avatar merge HATA diya: dusre phone se same naam/avatar wala Mohit creator me merge hokar join hi nahi kar pa raha tha. Dedupe sirf UID/legacyCode se. */
    if(!old){keys.forEach(k=>byCode.set(k,pl));return}
    const keep=((pl.host&&!old.host)||
      (!!pl.host===!!old.host&&pl.connected!==false&&old.connected===false)||
      (!!pl.host===!!old.host&&(pl.connected!==false)===(old.connected!==false)&&(pl.score||0)>(old.score||0)))?pl:old;
    const drop=keep===pl?old:pl;
    ['score','wins','likes','dislikes'].forEach(k=>{keep[k]=Math.max(keep[k]||0,drop[k]||0)});
    if(drop.id&&keep.id&&drop.id!==keep.id)remap[drop.id]=keep.id;
    keys.forEach(k=>byCode.set(k,keep));
    [normalizeShortCode(keep.friendCode),normalizeShortCode(keep.legacyCode)].filter(Boolean).forEach(k=>byCode.set(k,keep));
  });
  const drops=Object.keys(remap);if(!drops.length)return st;
  st.players=st.players.filter(pl=>!remap[pl.id]);
  const R=id=>remap[id]||id;
  if(Array.isArray(st.order))st.order=[...new Set(st.order.map(R))];
  if(Array.isArray(st.guessed))st.guessed=[...new Set(st.guessed.map(R))];
  if(st.drawerId)st.drawerId=R(st.drawerId);
  if(st.hostId)st.hostId=R(st.hostId);
  if(st.youId)st.youId=R(st.youId);
  ['turnPoints','_tpSettled','rated','_tpNames','_tpAvatars'].forEach(k=>{
    if(st[k]&&typeof st[k]==='object'&&!Array.isArray(st[k]))
      drops.forEach(d=>{if(st[k][d]!=null&&st[k][remap[d]]==null)st[k][remap[d]]=st[k][d];delete st[k][d]});
  });
  return st;
}
function sanitizeState(st){if(!st||typeof st!=='object')return st;const n=v=>{v=Number(v);return isFinite(v)?v:0};
  const _cap=(v,hi)=>Math.max(0,Math.min(hi,n(v)));const _code5=v=>typeof v==='string'&&/^[A-Za-z0-9]{5}$/.test(v)?v.toUpperCase():''; /* audit: huge score/epoch/endsAt record+timer+points poison karte the; 6-char friendCode truncate hokar dusre UID se takrata tha */
  const _uniq=a=>[...new Set(a)]; /* audit: duplicate player/order/guessed rows drawer repeat + drawer-points double-count karte the */
  {const _allow=['phase','players','settings','round','totalRounds','order','turnIdx','hostEpoch','hostId','creatorCode','drawerId','word','choices','usedWords','endsAt','timeLeft','revealed','guessed','turnPoints','lastWord','rated','gameId','scoreMemory','turnSeq','_seq','youId','mirror','_repairDrawerId','_repairWaitTries','_waitUntil','turnEndReason','_waitReconnect','publicRoom','winnerCounted','wordRefreshUsed','_allGuessedDeadline','_tpSettled','_tpNames','_tpAvatars','turnEndPoints','hintParts','_turnGuesserTotal','podiumSnapshot','drawnKeys','participantKeys','_lastPodium','hintDisplay','_creatorReclaiming','_drawerLeft'];
   Object.keys(st).forEach(k=>{if(!_allow.includes(k))delete st[k]})} /* audit: unknown huge field migrate ke baad har broadcast/snapshot me persist hota tha */
  const _idOk=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(v)&&v!=='__proto__'&&v!=='constructor'&&v!=='prototype'; /* audit: migrate/state player id '__proto__'/'constructor' guestConns/graceTimers/kickVotes maps pollute/crash karta tha (484 sirf transport id band tha) */
  /* audit: null player rows / galat type fields render+promote crash karte the
     (turnSeq/wins string par +1 concatenation, order/revealed string par push crash) */
  if(!['lobby','choosing','drawing','turnEnd','podium'].includes(st.phase))st.phase='lobby';
  st.endsAt=Math.min(Date.now()+300000,Math.max(0,n(st.endsAt)));st.timeLeft=Math.min(300,Math.max(0,n(st.timeLeft)));
  st.turnIdx=Math.min(32,Math.max(-1,Math.round(n(st.turnIdx)))) /* BUILD 477 -1 sentinel sanitize me 0 hokar agla drawer skip karta tha */;st.turnSeq=Math.min(1000000000,Math.max(0,Math.round(n(st.turnSeq))));
  st.hostEpoch=Math.min(1000000000,Math.max(0,Math.round(n(st.hostEpoch))));st._seq=Math.min(1000000000,Math.max(0,Math.round(n(st._seq))));
  st.drawerId=_idOk(st.drawerId)?st.drawerId:null;
  st.hostId=_idOk(st.hostId)?st.hostId:'';
  st.youId=_idOk(st.youId)?st.youId:'';st.mirror=!!st.mirror;
  st._repairDrawerId=_idOk(st._repairDrawerId)?st._repairDrawerId:null;st._repairWaitTries=Math.min(100,Math.max(0,Math.round(n(st._repairWaitTries))));st._waitUntil=Math.min(Date.now()+300000,Math.max(0,n(st._waitUntil)))||null;
  st.creatorCode=_code5(st.creatorCode);
  st.gameId=typeof st.gameId==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(st.gameId)&&!['__proto__','constructor','prototype'].includes(st.gameId)?st.gameId:null; /* audit: gameId '__proto__' Your Record _ld baseline kha jata tha */
  st.turnEndReason=typeof st.turnEndReason==='string'?st.turnEndReason.slice(0,32):'';
  st._waitReconnect=typeof st._waitReconnect==='string'?st._waitReconnect.slice(0,32):null;
  st.publicRoom=!!st.publicRoom;st.winnerCounted=!!st.winnerCounted;st.wordRefreshUsed=!!st.wordRefreshUsed;
  st._allGuessedDeadline=Math.min(Date.now()+300000,Math.max(0,n(st._allGuessedDeadline)))||null; /* BUILD494 page-local timer ID serialize nahi; audit: deadline string/huge restore par grace hamesha atka */
  if(!Array.isArray(st.players))st.players=[];
  {const _byId=new Map();st.players.slice(0,64).filter(pl=>pl&&typeof pl==='object'&&_idOk(pl.id)).forEach(pl=>{
     const _old=_byId.get(pl.id);
     if(!_old)_byId.set(pl.id,pl);
     else if((pl.connected!==false&&_old.connected===false)||(pl.host&&!_old.host))_byId.set(pl.id,pl)}); /* audit: duplicate id rows */
   st.players=[..._byId.values()].slice(0,16)}
  st.players=st.players.map(pl=>({id:pl.id,name:String(pl.name==null?'Player':pl.name).slice(0,24),
    avatar:cleanAvatar(pl.avatar),friendCode:_code5(pl.friendCode),legacyCode:_code5(pl.legacyCode)||undefined,
    score:_cap(pl.score,1000000),wins:_cap(pl.wins,1000000),likes:_cap(pl.likes,1000000),dislikes:_cap(pl.dislikes,1000000),
    host:!!pl.host,connected:pl.connected!==false,mic:!!pl.mic,deafened:!!pl.deafened,
    voiceId:_idOk(pl.voiceId)?pl.voiceId:'',
    sessionId:typeof pl.sessionId==='string'?pl.sessionId.slice(0,64):'',
    instanceId:typeof pl.instanceId==='string'?pl.instanceId.slice(0,64):'',
    _pendingProfile:pl._pendingProfile&&typeof pl._pendingProfile==='object'?{name:String(pl._pendingProfile.name||'').slice(0,16),avatar:cleanAvatar(pl._pendingProfile.avatar)}:undefined})); /* audit: player ke unknown huge fields/timer ids persist na hon; deferred profile promote/restore par na khoye */
  {const _hostRow=st.players.find(pl=>pl.id===st.hostId)||st.players.find(pl=>pl.host);
   st.players.forEach(pl=>{pl.host=pl===_hostRow}); /* audit: do host rows election/leave se hamesha bahar rehti thi */
   if(_hostRow)st.hostId=_hostRow.id}
  _dedupePlayersByCode(st); /* BUILD632 same-UID duplicate row guest list me na aaye */
  if(!st.settings||typeof st.settings!=='object')st.settings={};
  st.settings={maxPlayers:Math.min(8,Math.max(2,Math.round(n(st.settings.maxPlayers))||8)), /* BUILD 335 fractional settings dropdown blank/2.5 dikhate the */
    language:st.settings.language,drawTime:st.settings.drawTime,rounds:st.settings.rounds,
    gameMode:st.settings.gameMode,wordCount:3,hints:st.settings.hints,
    customWords:String(st.settings.customWords||'').slice(0,20000),customOnly:!!st.settings.customOnly}; /* audit: settings ke unknown huge fields persist na hon */
  if(!Array.isArray(st.guessed))st.guessed=[];st.guessed=_uniq(st.guessed.slice(0,64).filter(_idOk)).slice(0,16);
  ['turnPoints','_tpSettled'].forEach(k=>{if(st[k]&&typeof st[k]==='object'&&!Array.isArray(st[k]))st[k]=Object.fromEntries(Object.entries(st[k]).slice(0,64).filter(([kk])=>_idOk(kk)).slice(0,32).map(([kk,v])=>[kk,_cap(v,10000)]));else st[k]={}}); /* BUILD 325; audit: unbounded/proto keys cap */
  if(st._tpNames&&typeof st._tpNames==='object'&&!Array.isArray(st._tpNames)){const ks=Object.keys(st._tpNames).slice(0,64).filter(_idOk).slice(0,16);const o={};ks.forEach(k=>o[k]=String(st._tpNames[k]==null?'Player':st._tpNames[k]).slice(0,24));st._tpNames=o}else st._tpNames={}; /* BUILD 324 */
  if(st._tpAvatars&&typeof st._tpAvatars==='object'&&!Array.isArray(st._tpAvatars)){const ks=Object.keys(st._tpAvatars).slice(0,64).filter(_idOk).slice(0,16);const o={};ks.forEach(k=>o[k]=cleanAvatar(st._tpAvatars[k]));st._tpAvatars=o}else st._tpAvatars={}; /* BUILD 334 audit: o['__proto__']=avatar object prototype badal deta tha */
  if(Array.isArray(st.turnEndPoints))st.turnEndPoints=st.turnEndPoints.slice(0,16).filter(x=>x&&typeof x==='object').map(x=>({points:_cap(x.points,10000),score:_cap(x.score,1000000)}));else st.turnEndPoints=[];
  /* BUILD 291: malicious host hintParts.count innerHTML me raw jata tha (XSS) */
  if(Array.isArray(st.hintParts))st.hintParts=st.hintParts.slice(0,16).map(x=>({count:Math.min(32,Math.max(0,n(x&&x.count))), /* BUILD 400 lambe custom word ka hint guest par kata */
    chars:Array.isArray(x&&x.chars)?x.chars.slice(0,32).map(ch=>String(ch).slice(0,1)):[]}));
  if(Array.isArray(st.revealed))st.revealed=_uniq(st.revealed.slice(0,64).map(v=>Math.min(64,Math.max(0,Math.round(n(v))))));else st.revealed=[]; /* audit: duplicate revealed index hintSchedule ki length gin kar baaki hints kha jata tha (migrate/restore par kam hint) */st._turnGuesserTotal=Math.min(16,Math.max(0,Math.round(n(st._turnGuesserTotal)))); /* BUILD 418 */
  if(Array.isArray(st.order))st.order=_uniq(st.order.slice(0,64).filter(_idOk)).slice(0,16);else st.order=[];
  if(Array.isArray(st.choices))st.choices=[...new Map(st.choices.slice(0,16).filter(x=>typeof x==='string').map(x=>x.slice(0,40)).map(x=>[x.toLowerCase().replace(/[^a-z0-9]/g,''),x])).values()].slice(0,3);else st.choices=[]; /* audit: 'ice cream'+'ice-cream' do alag choices nahi */
  if(Array.isArray(st.usedWords))st.usedWords=st.usedWords.slice(-2000).filter(x=>typeof x==='string').slice(-1000).map(x=>x.slice(0,40));else st.usedWords=[];
  if(!Array.isArray(st.hintParts))st.hintParts=null;
  /* BUILD 294: podiumSnapshot raw innerHTML me jata tha — malicious host XSS; customWords/photo/object caps */
  if(Array.isArray(st.podiumSnapshot))st.podiumSnapshot=st.podiumSnapshot.slice(0,32).filter(x=>x&&_idOk(x.id)).slice(0,16) /* BUILD543 creator-reclaim 9/8 game me 9th player podium se gayab tha */.map(x=>({id:x.id,name:String(x.name||'Player').slice(0,24),score:_cap(x.score,1000000),style:Math.min(31,Math.max(0,Math.round(n(x.style)))),photo:cleanAvatar({photo:x.photo}).photo,friendCode:_code5(x.friendCode)})); /* BUILD 470 style cap 15->31 (32 styles), photo snapshot sanitize; BUILD 306 */else st.podiumSnapshot=null;
  if(st.scoreMemory&&typeof st.scoreMemory==='object'&&!Array.isArray(st.scoreMemory))st.scoreMemory=Object.fromEntries(Object.entries(st.scoreMemory).slice(-64).filter(([,v])=>v&&typeof v==='object').slice(-64) /* BUILD503 cap rememberScore 64 jaisa */.map(([k,v])=>[String(k).slice(0,64),{gameId:typeof v.gameId==='string'?v.gameId.slice(0,64):'',uid:_code5(v.uid),name:typeof v.name==='string'?v.name.slice(0,24):'',oldId:_idOk(v.oldId)?v.oldId:'',score:_cap(v.score,1000000),wins:_cap(v.wins,1000000),likes:_cap(v.likes,1000000),dislikes:_cap(v.dislikes,1000000),guessedKey:typeof v.guessedKey==='string'?v.guessedKey.slice(0,96):'',ratedKey:typeof v.ratedKey==='string'?v.ratedKey.slice(0,96):'',ratedVote:(v.ratedVote==='up'||v.ratedVote==='down')?v.ratedVote:'',tp:_cap(v.tp,10000),tpKey:typeof v.tpKey==='string'?v.tpKey.slice(0,96):''}]));else st.scoreMemory={}; /* audit: string score rejoin par concat hota tha */
  if(st.rated&&typeof st.rated==='object'&&!Array.isArray(st.rated))st.rated=Object.fromEntries(Object.entries(st.rated).slice(0,64).filter(([k,v])=>_idOk(k)&&(v==='up'||v==='down')).slice(0,32));else st.rated={};
  if(Array.isArray(st.drawnKeys))st.drawnKeys=_uniq(st.drawnKeys.slice(0,64).filter(_idOk)).slice(0,16);else st.drawnKeys=[];
  if(Array.isArray(st.participantKeys))st.participantKeys=_uniq(st.participantKeys.slice(-64).filter(_idOk)).slice(-32);else st.participantKeys=[]; /* BUILD 416 */
  if(st._lastPodium&&typeof st._lastPodium==='object')st._lastPodium={gameId:/^[A-Za-z0-9_-]{1,64}$/.test(String(st._lastPodium.gameId||''))&&!['__proto__','constructor','prototype'].includes(String(st._lastPodium.gameId))?String(st._lastPodium.gameId):'',snapshot:(Array.isArray(st._lastPodium.snapshot)?st._lastPodium.snapshot.slice(0,32):[]).filter(x=>x&&_idOk(x.id)).slice(0,16) /* BUILD543 9/8 game ka 9th snapshot bhi */.map(x=>({id:x.id,score:_cap(x.score,1000000),friendCode:_code5(x.friendCode)})),keys:_uniq((Array.isArray(st._lastPodium.keys)?st._lastPodium.keys.slice(0,64):[]).filter(_idOk)).slice(0,32)};else st._lastPodium=null; /* BUILD 421 */
  st.round=Math.min(10,Math.max(0,Math.round(n(st.round))));st.totalRounds=Math.min(10,Math.max(0,Math.round(n(st.totalRounds))));
  /* BUILD 299: word/hint/settings caps — 1MB word hint DOM freeze karta tha */
  st.word=typeof st.word==='string'?st.word.slice(0,40):'';st.lastWord=typeof st.lastWord==='string'?st.lastWord.slice(0,40):'';
  if(st.hintDisplay!=null)st.hintDisplay=String(st.hintDisplay).slice(0,80);
  st.settings.drawTime=[15,30,45,60,80,90,120,150,180,240].includes(Math.round(n(st.settings.drawTime)))?Math.round(n(st.settings.drawTime)):80; /* BUILD 335 */
  st.settings.rounds=Math.min(10,Math.max(1,Math.round(n(st.settings.rounds))||1));
  st.settings.hints=Math.min(5,Math.max(0,Math.round(n(st.settings.hints))));
  if(!['English','Spanish','French','German','Portuguese','Italian'].includes(st.settings.language))st.settings.language='English';
  if(!['Easy','Medium','Hard'].includes(st.settings.gameMode))st.settings.gameMode='Medium';
  st.settings.wordCount=3;st.settings.customOnly=!!st.settings.customOnly;
  return st}
let toastTimer=null;
function toast(msg,ms){const t=$('toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.add('hidden'),ms||3200)}
async function copyText(text,msg){
  /* BUILD 335: pehle toast pehle aa jata tha, copy fail ho tab bhi
     'copied' dikhta tha. Ab success par hi success toast. */
  const _write=navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(text):Promise.reject(new Error('no clipboard'));
  try{
    await Promise.race([_write,
      new Promise((_,rej)=>setTimeout(rej,800))]);
    toast(msg||'Copied!');return true;
  }catch(e){_write.then(()=>toast(msg||'Copied!')).catch(()=>{}); /* BUILD 406 slow clipboard late-success par galat Copy failed band */
    const ta=document.createElement('textarea');ta.value=text;ta.readOnly=true;
    ta.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none'; /* BUILD 406 fallback flash/scroll-jump band, iOS selection */
    document.body.appendChild(ta);ta.focus();ta.select();try{ta.setSelectionRange(0,text.length)}catch(_){}
    let _ok=false;try{_ok=document.execCommand('copy')}catch(_){}ta.remove();
    toast(_ok?(msg||'Copied!'):'Copy failed — please copy the link manually');return _ok}
}
/* sounds — original WebAudio beeps */
let audioCtx=null,audioUnlocked=false,masterGain=null;
function unlockAudio(){
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(!masterGain){try{masterGain=audioCtx.createGain();masterGain.gain.value=1.15;
      const comp=audioCtx.createDynamicsCompressor();
      masterGain.connect(comp);comp.connect(audioCtx.destination)}catch(e){masterGain=null}}
    if(audioCtx.state==='suspended'){const pr=audioCtx.resume();if(pr&&pr.then)pr.then(()=>{audioUnlocked=true}).catch(()=>{})}
    if(!audioUnlocked){try{const b=audioCtx.createBuffer(1,1,22050),src=audioCtx.createBufferSource();src.buffer=b;src.connect(audioCtx.destination);src.start(0)}catch(e){}}
    if(audioCtx.state==='running')audioUnlocked=true;
  }catch(e){}
}
document.addEventListener('pointerdown',unlockAudio,{capture:true});
document.addEventListener('touchstart',unlockAudio,{capture:true,passive:true});
document.addEventListener('touchend',unlockAudio,{capture:true,passive:true});
/* iPhone: HTML audio fallback (WebAudio silent-switch par band ho sakta hai) */
let clickAudio=null,lastPointerSoundAt=0,lastPointerSoundEl=null;
/* BUILD 241: har button/element ka ALAG sound. Pehle pointerdown par
   sab par ek hi click.wav bajta tha aur click wala distinct beep
   dab jata tha — isliye har jagah ek hi sound sunai deta tha. */
function buttonSound(el){
  const t=((el.textContent||'')+' '+(el.className||'')+' '+(el.id||'')+' '+(el.getAttribute&&el.getAttribute('aria-label')||'')+' '+(el.title||'')).toLowerCase();
  const note=el.dataset&&el.dataset.note?+el.dataset.note:0;
  if(note){beep(note,.12,'sine',0,.55);beep(note*1.5,.14,'sine',.07,.4);return}
  /* BUILD 311: id-first — deafen ke 'players' me play, undo ke class me redo, Play-with-Friend ke subtitle me join-friend ghus jata tha */
  const _id=(el.id||'').toLowerCase();
  if(_id==='profilechip'){beep(831,.08,'triangle',0,.55);beep(1245,.11,'triangle',.07,.5);return} /* BUILD 416 naam Home/Play ho to chip sound badal jata tha */
  if(_id==='deafenbtn'){if(el.getAttribute&&el.getAttribute('aria-pressed')==='true'){beep(392,.1,'sine',0,.55);beep(262,.12,'sine',.08,.5)}else{beep(587,.1,'sine',0,.55);beep(880,.12,'sine',.08,.55)} /* BUILD 399 pointerdown toggle se pehle: off->on ascending */return}
  if(_id==='micbtn'){if(el.getAttribute&&el.getAttribute('aria-pressed')==='true'){beep(880,.08,'sine',0,.55);beep(587,.1,'sine',.08,.5)}else{beep(587,.08,'sine',0,.55);beep(880,.1,'sine',.08,.55)}return}
  if(_id==='undobtn'){beep(659,.07,'triangle',0,.5);beep(494,.09,'triangle',.06,.5);return}
  if(_id==='redobtn'){beep(494,.07,'triangle',0,.5);beep(659,.09,'triangle',.06,.5);return}
  if(_id==='playwithfriendbtn'){beep(622,.09,'triangle',0,.6);beep(933,.12,'triangle',.07,.6);return}
  if(_id==='pauseoptionsbtn'){beep(831,.07,'sine',0,.55);beep(1109,.1,'sine',.06,.5);return} /* BUILD 312 Photo sound se alag */
  if(_id==='identityphotobtn'){beep(1047,.07,'triangle',0,.55);beep(1319,.1,'triangle',.06,.5);return}
  if(_id==='playbackarrow'){beep(392,.07,'sine',0,.5);beep(294,.1,'sine',.06,.5);return} /* BUILD 312 Back se alag */
  if(_id==='joinfriendbtn'){beep(587,.09,'sine',0,.6);beep(933,.12,'sine',.07,.6);return}
  if(_id==='chatnewbtn'){beep(1109,.07,'sine',0,.5);beep(1479,.09,'sine',.06,.45);return} /* BUILD 313 Vote Kick se hash collision tha */
  if(_id==='homerecordbtn'||_id==='hsrecord'){beep(466,.08,'triangle',0,.55);beep(699,.11,'triangle',.07,.55);return} /* BUILD 407 home regex record se pehle chal jata tha, Your Record = Home sound tha */
  if(_id==='victoryhomebtn'){beep(659,.08,'sine',0,.55);beep(440,.11,'sine',.07,.5);return} /* BUILD 414 podium Home = menu Home sound tha */
  if(_id==='identityclose'){beep(587,.07,'sine',0,.5);beep(392,.1,'sine',.06,.45);return} /* BUILD 407 blueprintOff se hash collision */
  if(_id==='blueprintoffbtn'){beep(740,.07,'sine',0,.5);beep(494,.1,'sine',.06,.45);return}
  if(_id==='profilekick'){beep(466,.08,'triangle',0,.55);beep(311,.11,'triangle',.07,.5);return} /* BUILD 313 */
  /* BUILD 285: same-sound groups alag kiye (Mohit: har button ka alag sound) */
  /* BUILD 299: class-name collisions — redo par undo sound (undo-redo-btn), dropdown pick=open (glass-select-option), copy-invite=invite, Play Again=PLAY, Options Done=Options */
  if(/play again|playagain/.test(t)){beep(659,.09,'triangle',0,.65);beep(880,.11,'triangle',.07,.65);beep(1175,.13,'triangle',.14,.6)}
  else if(/redo/.test(t)){beep(494,.07,'triangle',0,.5);beep(659,.09,'triangle',.06,.5)}
  else if(/glass-select-option/.test(t)){beep(988,.07,'triangle',0,.5);beep(1319,.09,'triangle',.06,.45)}
  else if(/copy/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=1000+(_h%12)*30;beep(_f,.07,'sine',0,.55);beep(_f*1.33,.1,'sine',.06,.5)} /* BUILD 309 duplicate buttons alag */
  else if(/optionsdone/.test(t)){beep(784,.08,'sine',0,.55);beep(1047,.11,'sine',.07,.55)}
  else if(/resume/.test(t)){beep(659,.08,'triangle',0,.55);beep(1047,.11,'triangle',.06,.55)} /* BUILD 307 Quick Play/Fill se alag */ /* BUILD 301: Resume = Menu sound tha */
  else if(/cancel/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=400+(_h%16)*28;beep(_f,.07,'sine',0,.5);beep(_f*.67,.1,'sine',.06,.5)} /* BUILD 301: har Cancel alag */
  else if(/close|modal-x|wood-x|×/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=440+(_h%18)*30;beep(_f,.07,'sine',0,.5);beep(_f*.65,.1,'sine',.06,.5)} /* BUILD 301: 8 close button ek hi sound tha (Mohit: har button alag) */
  else if(/quit/.test(t)){beep(440,.07,'sine',0,.5);beep(294,.11,'sine',.06,.5)} /* BUILD 307 deafen-on se alag */
  else if(/leave/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=470+(_h%12)*30;beep(_f,.07,'sine',0,.55);beep(_f*1.33,.1,'sine',.06,.5)} /* BUILD 309 duplicate buttons alag */
  else if(/back/.test(t)){beep(440,.07,'sine',0,.5);beep(330,.1,'sine',.06,.5)}
  else if(/quick/.test(t)){beep(587,.08,'triangle',0,.65);beep(880,.12,'triangle',.06,.65)}
  else if(/howto|how to|help/.test(t)){beep(698,.09,'sine',0,.55);beep(933,.11,'sine',.07,.5)} /* BUILD 291: 'how to PLAY' PLAY sound se takrata tha */
  else if(/join.*friend|joinfriend/.test(t)){beep(587,.09,'sine',0,.6);beep(933,.12,'sine',.07,.6)} /* BUILD 294: Join Friend = Play with Friend sound tha */
  else if(/friend/.test(t)){beep(622,.09,'triangle',0,.6);beep(933,.12,'triangle',.07,.6)}
  else if(/start/.test(t)){beep(784,.08,'triangle',0,.65);beep(1175,.13,'triangle',.07,.65)} /* BUILD 291: Create se alag */
  else if(/create/.test(t)){beep(659,.09,'triangle',0,.6);beep(988,.12,'triangle',.07,.6)} /* BUILD 291: Create Invite, Invite se alag */
  else if(/hs-play|playbtn|play/.test(t)){beep(523,.09,'triangle',0,.65);beep(784,.13,'triangle',.07,.65)}
  else if(/invite/.test(t)){beep(740,.08,'triangle',0,.6);beep(1109,.12,'triangle',.07,.6)}
  else if(/join/.test(t)){beep(622,.09,'sine',0,.6);beep(988,.12,'sine',.07,.6)} /* BUILD 307 mic-on se alag */
  else if(/mic/.test(t)){if(el.getAttribute&&el.getAttribute('aria-pressed')==='true'){beep(880,.08,'sine',0,.55);beep(587,.1,'sine',.08,.5)}else{beep(587,.08,'sine',0,.55);beep(880,.1,'sine',.08,.55)}} /* BUILD 301 mic on/off alag */
  else if(/deafen|headphone/.test(t)){if(el.getAttribute&&el.getAttribute('aria-pressed')==='true'){beep(392,.1,'sine',0,.55);beep(262,.12,'sine',.08,.5)}else{beep(587,.1,'sine',0,.55);beep(880,.12,'sine',.08,.55)} /* BUILD 399 pointerdown toggle se pehle: off->on ascending */} /* BUILD 301 deafen on/off alag */
  else if(/music|sound/.test(t)){if(el.getAttribute&&el.getAttribute('aria-pressed')==='true'){beep(784,.1,'sine',0,.5);beep(659,.1,'sine',.08,.5);beep(523,.12,'sine',.16,.5)}else{beep(523,.1,'sine',0,.5);beep(659,.1,'sine',.08,.5);beep(784,.12,'sine',.16,.5)}} /* BUILD 310 music on/off alag */
  else if(/auto ?draw|autodraw/.test(t)){beep(1047,.08,'sine',0,.55);beep(1319,.1,'sine',.07,.5);beep(1568,.12,'sine',.14,.45)} /* BUILD 401 Refresh jaisa tha */
  else if(/refresh/.test(t)){beep(659,.07,'triangle',0,.5);beep(880,.09,'triangle',.06,.5)} /* BUILD 401 */
  else if(/victoryhome|home/.test(t)){beep(784,.08,'sine',0,.55);beep(523,.11,'sine',.07,.5)} /* BUILD 401 Menu jaisa tha */
  else if(/pause/.test(t)){beep(554,.08,'triangle',0,.55);beep(415,.1,'triangle',.06,.55)}
  else if(/menu/.test(t)){beep(554,.08,'triangle',0,.55);beep(740,.1,'triangle',.06,.55)} /* BUILD 304: Redo sound tha */
  else if(/setting/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=1010+(_h%12)*30;beep(_f,.07,'sine',0,.55);beep(_f*1.33,.1,'sine',.06,.5)} /* BUILD 309 duplicate buttons alag */ /* BUILD 304: dropdown-option sound tha */
  else if(/glass-select/.test(t)){beep(831,.07,'triangle',0,.5);beep(1109,.09,'triangle',.06,.45)} /* BUILD 294: option se pehle, warna har dropdown pick = Options sound */
  else if(/option/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=840+(_h%12)*30;beep(_f,.07,'sine',0,.55);beep(_f*1.33,.1,'sine',.06,.5)} /* BUILD 309 duplicate buttons alag */
  else if(/record|board/.test(t)){beep(466,.08,'triangle',0,.55);beep(699,.11,'triangle',.07,.55)} /* BUILD 334 How-to-Play sound jaisa tha */ /* BUILD 317 correct-guess sound se alag */
  else if(/save/.test(t)){beep(587,.08,'sine',0,.6);beep(1175,.12,'sine',.07,.6)} /* BUILD 396 save sound join sfx (660/880) jaisa tha */
  else if(/photo/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=900+(_h%12)*30;beep(_f,.07,'sine',0,.55);beep(_f*1.33,.1,'sine',.06,.5)} /* BUILD 309 duplicate buttons alag */
  else if(/random/.test(t)){const _h=[...(el.id||t)].reduce((a,c)=>a+c.charCodeAt(0),0),_f=800+(_h%12)*30;beep(_f,.07,'sine',0,.55);beep(_f*1.33,.1,'sine',.06,.5)} /* BUILD 309 duplicate buttons alag */
  else if(/avatar/.test(t)){beep(988,.07,'sine',0,.5);beep(740,.1,'sine',.06,.5)} /* BUILD 334 Brush sound jaisa tha */ /* BUILD 304: How-to-Play sound tha */
  else if(/bulb/.test(t)){beep(1175,.1,'sine',0,.5);beep(1568,.14,'sine',.08,.45)}
  /* BUILD 261: toolbar har tool/colour/size ka alag sound (pehle sab 988Hz) */
  else if(/undo/.test(t)){beep(659,.07,'triangle',0,.5);beep(494,.09,'triangle',.06,.5)}
  else if(/clear/.test(t)){beep(880,.06,'sawtooth',0,.35);beep(440,.12,'sawtooth',.06,.35)}
  else if(/eraser/.test(t)){beep(523,.08,'sine',0,.5);beep(392,.1,'sine',.06,.45)}
  else if(/fill/.test(t)){beep(523,.07,'triangle',0,.55);beep(1047,.12,'triangle',.06,.55)} /* BUILD 307 Quick Play se alag */
  else if(/brush \d/.test(t)){const _sz=parseInt(t.match(/brush (\d+)/)[1],10)||6;beep(500+_sz*28,.07,'triangle',0,.5)}
  else if(/brush/.test(t)){beep(740,.07,'triangle',0,.5);beep(988,.09,'triangle',.06,.5)}
  else if(/swatch|color|colour|#/.test(t)){const _h=[...t].reduce((a,c)=>a+c.charCodeAt(0),0);beep(420+(_h%26)*32,.07,'sine',0,.5) /* BUILD 307 26 colours alag note */}
  else if(/tool/.test(t)){beep(988,.06,'triangle',0,.45)}
  else if(/custom words|summary/.test(t)){beep(587,.07,'triangle',0,.5);beep(784,.1,'triangle',.06,.5)} /* BUILD 312 Brush sound se alag */
  else if(/like/.test(t)&&!/dislike/.test(t)){beep(784,.08,'sine',0,.55);beep(988,.1,'sine',.07,.55)}
  else if(/dislike/.test(t)){beep(392,.09,'triangle',0,.5);beep(311,.12,'triangle',.08,.5)}
  else{const h=[...t].reduce((a,c)=>a+c.charCodeAt(0),0);beep(480+(h%24)*30,.07,'triangle',0,.52)}
}
document.addEventListener('pointerdown',e=>{if(e.button&&e.button!==0)return; /* BUILD 416 right/middle click sound nahi */if(muted||volume<=0)return;const _t=e.target.closest&&e.target.closest('.el-zone,.hotspot,button,a,summary,[role="button"]') /* BUILD 364 trailing comma = invalid selector, har pointerdown throw, home element tap sound dead tha */ /* BUILD 338 slider/checkbox ka sound change handler se — label/direct tap ek jaisa, lamba drag double nahi */; /* BUILD 309 custom-words summary silent tha */if(!_t||_t.disabled||_t.id==='bulbZone'||_t.id==='micBtn'||_t.id==='deafenBtn')return; /* BUILD 417 mirror deafen jhootha ON sound nahi */ /* BUILD 362 disabled/guest control par beep nahi */ /* BUILD 313 mic sound permission result ke baad, pehle nahi */if(_t.closest&&_t.closest('.word-choices,.refresh-words-btn,#rateUpBtn,#rateDownBtn,.player-row'))return; /* BUILD 306 player-row ka apna beep hai, global se double sound tha */ /* BUILD 270: inka apna sfx click par hai, double sound nahi */ /* BUILD 261 bulb: toggleBulb ka apna sound, double nahi */lastPointerSoundAt=Date.now();lastPointerSoundEl=_t;const _gw=_t.classList&&_t.classList.contains('glass-select-btn')?_t.closest('.glass-select'):null;if(_gw&&_gw.classList.contains('open'))beep((+_t.dataset.note||831)*.67,.08,'triangle',0,.45);else buttonSound(_t)},{capture:true}); /* BUILD 427 dropdown band = descending sound, open wala nahi */
document.addEventListener('click',unlockAudio,{capture:true});
document.addEventListener('keydown',unlockAudio);
function beep(freq,dur,type,delay,gainScale,bypass){ /* BUILD518 mute confirmation sirf apni beep bypass, global muted/volume nahi badlega */
  if(!bypass&&(muted||volume<=0))return;
  try{
    unlockAudio();
    if(!audioCtx)return;
    const schedule=()=>{
      try{
        const t=audioCtx.currentTime+(delay||0),o=audioCtx.createOscillator(),g=audioCtx.createGain();
        o.type=type||'sine';o.frequency.value=freq;
        g.gain.setValueAtTime(Math.min(1,(bypass&&volume<=0?60:volume)/100*1.05*(gainScale||1)),t); /* BUILD518 */
        g.gain.exponentialRampToValueAtTime(0.001,t+dur);o.connect(g);g.connect(masterGain||audioCtx.destination);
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
  correct:()=>playSfx('correct',()=>{beep(784,.11,'sine',0,.8);beep(1047,.16,'sine',.09,.8)}),
  close:()=>playSfx('close',()=>{beep(880,.07,'triangle',0,.6);beep(880,.07,'triangle',.1,.6)}),
  turn:()=>playSfx('turn',()=>{beep(587,.09,'triangle',0,.65);beep(740,.11,'triangle',.08,.65)}),
  choose:()=>playSfx('choose',()=>{beep(700,.07,'triangle',0,.65);beep(933,.09,'triangle',.06,.65)}),
  round:()=>playSfx('round',()=>{beep(659,.1,'triangle',0,.7);beep(784,.13,'triangle',.09,.7)}),
  end:()=>playSfx('end',()=>{beep(659,.12,'triangle',0,.7);beep(523,.16,'triangle',.11,.7)}),
  tick:()=>beep(980,.045,'sine',0,.52),
  timeUp:()=>playSfx('timeUp',()=>{beep(880,.14,'triangle',0,.85);beep(659,.16,'triangle',.13,.85);beep(440,.24,'triangle',.28,.85)}),
  win:()=>playSfx('win',()=>{[523,659,784,1047,1319].forEach((f,i)=>beep(f,.2,'triangle',i*.13,.85))}),
  click:()=>beep(620,.06,'triangle',0,.58),
  closeBtn:()=>{beep(520,.07,'sine',0,.5);beep(340,.1,'sine',.06,.5)},
  backBtn:()=>{beep(440,.07,'sine',0,.5);beep(330,.1,'sine',.06,.5)},
  chat:()=>playSfx('chat',()=>beep(740,.06,'sine',0,.4)),
  wrong:()=>playSfx('wrong',()=>{beep(220,.1,'triangle',0,.5);beep(185,.13,'triangle',.09,.5)}),
  like:()=>playSfx('like',()=>{beep(784,.08,'sine',0,.55);beep(988,.1,'sine',.07,.55)}),
  dislike:()=>playSfx('dislike',()=>{beep(392,.09,'triangle',0,.5);beep(311,.12,'triangle',.08,.5)}),
  leave:()=>playSfx('leave',()=>{beep(587,.09,'sine',0,.55);beep(440,.12,'sine',.08,.55)}),
kick:()=>playSfx('kick',()=>{beep(523,.1,'triangle',0,.65);beep(349,.14,'triangle',.09,.65);beep(233,.18,'triangle',.2,.6)}), /* BUILD494 kick alag sound */
  settings:()=>beep(880,.07,'triangle',0,.58),
  start:()=>playSfx('start',()=>{[523,659,784].forEach((f,i)=>beep(f,.11,'triangle',i*.08,.65))})
};
/* Sab me sounds: har button/menu click aur settings change par halka sound. */
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button,a,summary,[role="button"],.menu-btn,.big-btn'); /* BUILD 401 summary keyboard Enter silent tha */
  /* BUILD 213: pointerdown par click.wav baj chuka ho to click par
     dusra beep nahi — har button par double sound band. */
  if(b&&e.detail!==0&&lastPointerSoundEl===b&&Date.now()-lastPointerSoundAt<10000) /* BUILD 317 keyboard click (detail 0) stale dedupe se silent na ho */{lastPointerSoundEl=null;return} /* BUILD 299 long-press >600ms double sound */
  /* BUILD 277: home hotspot apne pointerdown par sound baja kar dusre
     button ko synthetic .click() bhejta tha — dedupe element match na
     hone se dusra generic sound bhi bajta tha (double sound). Synthetic
     click par pointer sound ke turant baad dusra sound nahi. */
  if(b&&!e.isTrusted&&Date.now()-lastPointerSoundAt<600)return;
  /* BUILD 277: keyboard (Enter/Space) se button chalao to bhi wahi
     distinct buttonSound, sab par ek generic click nahi. */
  if(b&&b.closest&&b.closest('.word-choices,.refresh-words-btn,#rateUpBtn,#rateDownBtn,#bulbZone,.player-row,#micBtn,#deafenBtn') /* BUILD 334 mic sound sirf permission result par, double nahi */)return; /* BUILD 306 */ /* BUILD 294: pointerdown exclusion click par bhi — word/refresh/like/bulb double sound tha */
  if(b){lastPointerSoundAt=Date.now();buttonSound(b)} /* BUILD 338 keyboard hotspot synthetic click double sound */
},true); // capture: stopPropagation wale buttons (Menu) par bhi sound aaye
/* BUILD 378 disabled/dead button par sound band (Mohit: khali/dead jagah sound nahi) */
document.addEventListener('change',e=>{
  if(e.target.matches&&e.target.matches('select,input[type="checkbox"],input[type="range"]')&&
     Date.now()-lastPointerSoundAt>=600&&!(lastPointerSoundEl&&lastPointerSoundEl.classList&&lastPointerSoundEl.classList.contains('glass-select-option'))){window._muteBypassToken=(window._muteBypassToken||0)+1;const _sid=e.target.id||''; /* BUILD 416 */const _sf=/mute/i.test(_sid)?392:/voice/i.test(_sid)?523:/custom/i.test(_sid)?659:/music/i.test(_sid)?784:/volume/i.test(_sid)?988:880;const _bypass=(/mute/i.test(_sid)&&e.target.checked)||(/volume/i.test(_sid)&&+e.target.value<=0); /* BUILD518 global unmute window me music/button sound baj jata tha — bypass sirf confirmation beep ko */if(e.target.type==='checkbox'&&!e.target.checked){beep(_sf*1.33,.07,'triangle',0,.58,_bypass);beep(_sf,.09,'triangle',.06,.5,_bypass)}else{beep(_sf,.07,'triangle',0,.58,_bypass);beep(_sf*1.33,.09,'triangle',.06,.5,_bypass)} /* BUILD 310 checkbox on/off alag */} /* BUILD 307 har setting alag sound */
});
let lastTickSecond=null,lastTickPhase='';
function timerTickSound(left,phase){
  if(phase!=='choosing'&&phase!=='drawing')return; /* BUILD 286: turnEnd/podium par tick shor band */
  left=Math.ceil(left);
  if(left>10||left<=0)return;
  const key=phase+':'+left+':'+(state&&state.drawerId||'')+':'+(state&&state.gameId||'')+':'+(state&&state.round||0)+':'+(state&&state.turnSeq||0); /* BUILD 401 same drawer next turn tick swallow */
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
  if(name==='game'&&!inRoom){name='home';push=false} /* BUILD 405 leave ke baad Back stale game screen na khole */
  if(push!==false&&name!==currentScreen)screenStack.push(currentScreen);
  currentScreen=name;
  document.body.classList.toggle('in-game-screen',name==='game');
  if(name!=='game'){document.body.classList.remove('in-lobby','in-podium','in-choosing','in-drawing','in-turnend')} /* BUILD928 photo stage classes */ /* BUILD523 */else document.body.classList.toggle('in-lobby',!!(typeof state!=='undefined'&&state&&state.phase==='lobby')); /* BUILD 411 Options se lobby wapas aane par in-lobby class 12s gayab na rahe */
  document.body.classList.toggle('on-home',name==='home');document.body.classList.toggle('on-settings',name==='settings');document.body.classList.toggle('in-room',!!(typeof inRoom!=='undefined'&&inRoom)); /* BUILD709 */
  ['home','settings','game'].forEach(s=>$('screen-'+s).classList.toggle('hidden',s!==name));
  $('menuDrawer').classList.add('hidden');
  ['howtoCard','playPanel','recordPanel'].forEach(id=>{const el=$(id);if(el)el.classList.add('hidden')});
  ['playBtn','howtoBtn','homeRecordBtn','menuBtn'].forEach(id=>{const b=$(id);if(b)b.setAttribute('aria-expanded','false')}); /* BUILD 405 aria-expanded stale band */
  window.scrollTo({top:0});
  if(name==='settings'){const c=document.querySelector('#screen-settings .photo-popup');if(c)c.scrollTop=0} /* BUILD596 Options reopen par purana scroll title chhupa deta tha */
  /* BUILD 301: Options/game se home wapas aane par music khud resume
     ho (pehle agle tap tak silent rehta tha). */
  if(name==='home')try{if(musicVolume>0&&!musicTimer)startMusic()}catch(e){} /* TDZ guard */
  if(name==='game')try{stopMusic()}catch(e){} /* BUILD 378 music game me 400ms bleed band, turant off */
}
function closeGlassSelects(){document.querySelectorAll('.glass-select.open').forEach(wrap=>{wrap.classList.remove('open','open-up');const m=wrap.querySelector('.glass-select-menu')||document.querySelector('body>.glass-select-menu');if(m){m.hidden=true;if(m.parentNode!==wrap)wrap.appendChild(m)}const b=wrap.querySelector('.glass-select-btn');if(b)b.setAttribute('aria-expanded','false')})} /* BUILD711 dropdown Menu/profile/invite modal ke upar open na rahe (ek khule to dusra band) */
$('backBtn').onclick=()=>{if(inRoom&&currentScreen==='game'){quickPlayJoining=false;quickPlayQueue=[];try{leaveRoom()}catch(e){}screenStack=[];showScreen('home',false);return} /* BUILD889 back ek click home pakka */ /* BUILD606 Back hi Leave hai: game/lobby se wahi leave flow (host transfer/score/secret clear leaveRoom me) */ if(inRoom){showScreen('game',false);return} let prev=screenStack.pop();if(prev==='game'&&!inRoom)prev='home';showScreen(prev||'home',false)};
$('menuBtn').onclick=e=>{e.stopPropagation();setTimeout(()=>$('menuBtn').setAttribute('aria-expanded',String(inRoom?!$('pauseModal').classList.contains('hidden'):!$('menuDrawer').classList.contains('hidden'))),0); /* BUILD 311 */
  if(inRoom){closeGlassSelects();$('inviteModal').classList.add('hidden');$('profileModal').classList.add('hidden');$('pauseModal').classList.remove('hidden');$('menuDrawer').classList.add('hidden')} /* BUILD678 ek khule to dusra band: Menu pause ke saath invite/profile stacked nahi */
  else{try{closeHomePopups()}catch(e){} $('menuDrawer').classList.toggle('hidden')}}; /* BUILD611 ek khule to dusra band: Menu ke saath home popup open nahi rahega */
$('pauseClose').onclick=()=>{$('pauseModal').classList.add('hidden');$('menuBtn').setAttribute('aria-expanded','false')}; /* BUILD 405 */
$('pauseResumeBtn').onclick=()=>{$('pauseModal').classList.add('hidden');$('menuBtn').setAttribute('aria-expanded','false');if(inRoom&&currentScreen!=='game')showScreen('game',false)}; /* BUILD617 Options par Menu se khula pause: Resume game sach me game par le jaye, Options par atka na rahe; BUILD629 top par ek hi Back label, Menu me duplicate Back nahi */
$('pauseOptionsBtn').onclick=()=>{$('pauseModal').classList.add('hidden');showScreen('settings')};
$('pauseModal').addEventListener('click',e=>{if(e.target.id==='pauseModal'){e.target.classList.add('hidden');$('menuBtn').setAttribute('aria-expanded','false')}}); /* BUILD 406 */
document.addEventListener('click',e=>{if(!$('menuDrawer').contains(e.target)){$('menuDrawer').classList.add('hidden');$('menuBtn').setAttribute('aria-expanded','false')}}); /* BUILD 406 */
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{showScreen(b.dataset.nav)});
document.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{
  if(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom){toast('Edit profile in your other tab');return} /* audit: mirror avatar edit host reject karta tha par local preview/storage badal jata tha (BUILD563 naam guard ka bacha hua hissa) */
  const k=b.dataset.av,max={face:FACE.length,eyes:4,mouth:4,hat:5,bg:AVBG.length}[k];
  try{_photoGen++}catch(e){} avatar=cleanAvatar(avatar);avatar.photo='';avatar[k]=(avatar[k]+1)%max; /* BUILD 400 */saveProfile();renderAvatar();
});
function applyAvatarStyle(i){if(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom){toast('Edit profile in your other tab');return} /* audit: mirror Random avatar false-success band */ try{_photoGen++}catch(e){} /* BUILD 400 pending photo Random choice overwrite karta tha */
  const st=AVATAR_STYLES[((i%AVATAR_STYLES.length)+AVATAR_STYLES.length)%AVATAR_STYLES.length];
  avatar=Object.assign({},st,{style:((i%AVATAR_STYLES.length)+AVATAR_STYLES.length)%AVATAR_STYLES.length,photo:''});
  saveProfile();renderAvatar();
}
document.querySelectorAll('[data-avatar-photo]').forEach(b=>b.onclick=()=>{
  if(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom){toast('Edit profile in your other tab');return} /* audit: mirror photo avatar false-success band */
  const inp=$('avatarPhotoInput');if(inp){inp.value='';try{if(inp.showPicker)inp.showPicker();else inp.click()}catch(e){inp.click()}}}); /* BUILD862 Photo picker: same photo dobara bhi change fire, iOS picker */
/* Custom photo: centre-crop to a tiny square JPEG before saving/sending,
   so other players see it without any joining delay. */
let _photoGen=0; /* BUILD 335 cancel ke baad async photo apply na ho */
async function setAvatarPhoto(file){
  if(!file)return;const _gen=++_photoGen;
  if(!/^image\//.test(file.type||'')){toast('Please choose a photo file');return}
  if(file.size>10*1024*1024){toast('Photo too large — please choose a smaller photo');return} /* BUILD 287 */
  try{
    let bmp=null;
    if(window.createImageBitmap){try{bmp=await createImageBitmap(file)}catch(e){}}
    if(!bmp){
      bmp=await new Promise((res,rej)=>{const img=new Image();const _ou=URL.createObjectURL(file);
        img.onload=()=>{URL.revokeObjectURL(_ou);res(img)};img.onerror=e=>{URL.revokeObjectURL(_ou);rej(e)}; /* BUILD 404 object URL leak band */
        img.src=_ou});
    }
    const render=(size,q)=>{
      const c=document.createElement('canvas');c.width=size;c.height=size;
      const x=c.getContext('2d'),sw=bmp.width,sh=bmp.height,side=Math.min(sw,sh);
      x.fillStyle='#ffffff';x.fillRect(0,0,size,size); /* BUILD 470 transparent photo JPEG me kaali na bane */
      x.drawImage(bmp,(sw-side)/2,(sh-side)/2,side,side,0,0,size,size);
      return c.toDataURL('image/jpeg',q);
    };
    let url=render(96,.72);
    if(url.length>18000)url=render(72,.6);
    if(url.length>24000)url=render(56,.55);
    try{if(bmp&&bmp.close)bmp.close()}catch(e){} /* BUILD 404 ImageBitmap release, saare render ke baad */
    if(url.length>24000){toast('Photo could not load — please try another photo');return} /* BUILD 287: warna photo chup-chaap gayab hota tha */
    if(_gen!==_photoGen)return; /* BUILD 335 Cancel/X ke baad photo wapas na aaye */
    if(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom){toast('Edit profile in your other tab');return} /* audit: photo picker khule me tab mirror ban jaye to bhi false-success band */
    avatar=cleanAvatar(avatar);avatar.photo=url;const _saved=identitySnapshot?true:store.set('avatar',avatar);saveProfile(); /* BUILD 420 popup photo Save se pehle persist nahi */renderAvatar();
    toast(identitySnapshot?'Photo selected — tap Save to keep it 📷':_saved?'Photo avatar saved 📷':'Photo set for now — device storage is full, it may not stay after reload'); /* BUILD 338 */
  }catch(e){toast('Photo could not load — please try another photo')}
}
{const inp=$('avatarPhotoInput');
 if(inp)inp.addEventListener('change',()=>{setAvatarPhoto(inp.files&&inp.files[0]);inp.value=''})}
let _lastRandomStyle=-1;function randomAvatar(){const cur=cleanAvatar(avatar).style%AVATAR_STYLES.length;const cg=AVATAR_STYLES[cur].g;const pool=AVATAR_STYLES.map((st,i)=>i).filter(i=>AVATAR_STYLES[i].g!==cg&&i!==cur&&i!==_lastRandomStyle);const pick=pool[ri(pool.length)];_lastRandomStyle=cur;applyAvatarStyle(pick)} /* BUILD862 Random repeat nahi: pichla style bhi exclude */ /* Mohit: Random male-female-male-female alternate, lagatar same gender nahi */
function ri(n){return Math.floor(Math.random()*n)}
$('avatarRandom').onclick=randomAvatar;$('avatarRandom2').onclick=randomAvatar;
function bindName(input){
  input.value=myName;
  input.addEventListener('input',()=>{
    if(input===$('nameInput'))return; // popup name is only saved on Save
    if(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom)return; /* BUILD563 mirror Options naam false-success band, blur par purana naam wapas */
    if(!input.value.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim())return; /* BUILD 405 zero-width-only naam invisible identity banata tha */
    myName=input.value.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim().slice(0,16);
    identitySet=!!myName;store.set('identitySet',identitySet);
    saveProfile();renderIdentity();
    $('nameInput').value=myName;
  });
  input.addEventListener('blur',()=>{if(input!==$('nameInput'))input.value=myName}); /* BUILD 420 20-char/zero-width input saved 16-char naam se alag dikhta tha */ /* BUILD 335 */
  input.addEventListener('keydown',e=>{
    if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return; /* BUILD 406 IME candidate Enter premature submit band */
    if(input===$('nameInput'))saveIdentityFromPopup();
    else if(!input.value.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim()){input.value=myName;toast('Set your username first 🙂')} /* BUILD 400 khaali Enter purana naam mita deta tha, Cancel restore nahi */
    else setUsername(input.value,true);
  });
}
bindName($('nameInput'));bindName($('settingsNameInput'));
$('saveUsernameBtn').onclick=saveIdentityFromPopup;
$('identityClose').onclick=closeIdentityPopup;
$('identityCancel').onclick=closeIdentityPopup;
$('identityModal').addEventListener('click',e=>{if(e.target.id==='identityModal')closeIdentityPopup()});
renderIdentity();
/* settings */
$('volumeInput').value=volume;$('muteInput').checked=muted;
function volLabel(){$('volumeLabel').textContent='('+volume+'%)';$('volumeInput').style.setProperty('--fill',volume+'%')}
volLabel();
$('volumeInput').oninput=e=>{volume=+e.target.value;store.set('volume',volume);volLabel();unlockAudio();try{applyDeafen()}catch(err){} if(volume<=0)stopMusic();else if(musicVolume>0&&!muted)startMusic(true);const _mb=$('musicBtn');if(_mb){const _on=musicVolume>0&&!muted&&volume>0;_mb.textContent=_on?'🎶':'🎵';_mb.setAttribute('aria-pressed',_on?'true':'false')}}; /* BUILD 314 volume 0 par icon sync */
$('muteInput').onchange=e=>{muted=e.target.checked;store.set('muted',muted);
  try{applyDeafen()}catch(err){} if(muted){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}stopMusic()} /* BUILD 301: Mute sounds par music bajta rehta tha */
  else if(document.body.classList.contains('on-home')||(currentScreen==='settings'&&!inRoom))startMusic(); /* BUILD 309 */
  const _mb=$('musicBtn');if(_mb){_mb.textContent=(musicVolume>0&&!muted&&volume>0)?'🎶':'🎵';_mb.setAttribute('aria-pressed',(musicVolume>0&&!muted&&volume>0)?'true':'false') /* BUILD 314 */}}; /* BUILD 307 */
$('voiceAnnounceInput').checked=voiceAnnouncements;
$('voiceAnnounceInput').onchange=e=>{voiceAnnouncements=e.target.checked;
  store.set('voiceAnnouncements',voiceAnnouncements);
  if(!voiceAnnouncements){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(err){}}
};
/* background music: original WebAudio loop, off by default */
let musicTimer=null,musicStep=0,musicNodes=[],musicGain=null;function applyMusicGain(){try{if(musicGain&&audioCtx)musicGain.gain.setTargetAtTime(musicVolume/100*volume/100,audioCtx.currentTime,0.05)}catch(e){}} /* BUILD 316 slider turant asar, 4s chord wait nahi */
function musicLabel(){$('musicLabel').textContent='('+musicVolume+'%)';$('musicInput').style.setProperty('--fill',musicVolume+'%')}
function stopMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}musicNodes.forEach(n=>{try{n.stop()}catch(e){}});musicNodes=[]}
function startMusic(keep){if(keep&&musicTimer){applyMusicGain();return} /* BUILD 311 slider drag par chord restart/stutter band */
  stopMusic();if(musicVolume<=0||muted||volume<=0)return; /* BUILD 310 */
  if(!document.body.classList.contains('on-home')&&!(currentScreen==='settings'&&!inRoom))return; /* BUILD709 Options(home se) preview chale, game ke Options me band */ /* BUILD 306: game me tap par zombie timer ban jata tha, home wapas aane par music silent reh jata tha */
  const chords=[[261,329,392],[220,261,329],[174,220,261],[196,246,293]];
  let _chordResume=false;
  const playChord=()=>{
    if(musicVolume<=0||muted||volume<=0||(!document.body.classList.contains('on-home')&&!(currentScreen==='settings'&&!inRoom))){stopMusic();return} /* BUILD709 */ /* BUILD 301: Options me slider preview sunai de, pehle silent tha */
    try{
      audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
      if(audioCtx.state!=='running'){if(!_chordResume){_chordResume=true;const _pr=audioCtx.resume();if(_pr&&_pr.then)_pr.then(()=>{_chordResume=false;if(musicTimer)playChord()}).catch(()=>{_chordResume=false});else _chordResume=false}return} /* BUILD 406 pehla chord 4s late + unhandled resume band */
      const t=audioCtx.currentTime;
      chords[musicStep++%chords.length].forEach(f=>{
        const o=audioCtx.createOscillator(),g=audioCtx.createGain();
        o.type='sine';o.frequency.value=f;
        g.gain.setValueAtTime(0.0001,t);
        g.gain.exponentialRampToValueAtTime(0.07,t+0.4);
        g.gain.exponentialRampToValueAtTime(0.0001,t+4.2);
        if(!musicGain){musicGain=audioCtx.createGain();musicGain.connect(masterGain||audioCtx.destination)}applyMusicGain();o.connect(g);g.connect(musicGain);o.start(t);o.stop(t+4.3);musicNodes.push(o);o.onended=()=>{musicNodes=musicNodes.filter(n=>n!==o)}; /* BUILD 293: nodes leak band */
      });
    }catch(e){}
  };
  playChord();musicTimer=setInterval(playChord,4000);
}
$('musicInput').value=musicVolume;musicLabel();
$('musicInput').oninput=e=>{musicVolume=+e.target.value;e.target.style.setProperty('--fill',musicVolume+'%');store.set('musicVolume',musicVolume);if(musicVolume>0)store.set('musicPrevVolume',musicVolume);musicLabel(); /* BUILD 419 slider 0 ke baad restore purani stale volume par jata tha */if(musicVolume<=0)stopMusic();else startMusic(true);const _mb=$('musicBtn');if(_mb){_mb.textContent=(musicVolume>0&&!muted&&volume>0)?'🎶':'🎵';_mb.setAttribute('aria-pressed',(musicVolume>0&&!muted&&volume>0)?'true':'false') /* BUILD 314 */ /* BUILD 305 muted par icon jhooth nahi */}}; /* BUILD 301 icon sync */
/* BUILD865 Options visual sync: slider fill + name size photo wali
   jagah par hi update, duplicate/extra visible nahi. */
function syncOptions865(){const m=$('musicInput'),v=$('volumeInput'),n=$('settingsNameInput');
 [m,v].forEach(el=>{if(!el)return;const val=+el.value||0;
  el.style.setProperty('--fill',val+'%');
  el.style.setProperty('--capL',val>0?'#2e2e2e':'#d8c2a4');
  el.style.setProperty('--capR',val>=100?'#2e2e2e':'#d8c2a4')});
 if(n){const len=Math.max(1,(n.value||'').length);n.style.fontSize=Math.min(5,62/len)+'cqw'}}
['musicInput','volumeInput','settingsNameInput'].forEach(id=>{const el=$(id);if(el)el.addEventListener('input',syncOptions865)});
syncOptions865();
{const lbl=$('optionsPhotoBtn');if(lbl)lbl.addEventListener('click',e=>{
 if(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom){e.preventDefault();toast('Edit profile in your other tab');return}
 const inp=$('avatarPhotoInput');if(inp)inp.value=''; /* same photo dobara select par bhi change fire */
});}
document.addEventListener('pointerdown',()=>{if(musicVolume>0&&(!musicTimer||(audioCtx&&audioCtx.state!=='running')))startMusic()}); /* BUILD 313 suspended ctx par pehla chord 4s late aata tha */
try{startMusic()}catch(e){}
setInterval(()=>{if(!document.body.classList.contains('on-home')&&!(currentScreen==='settings'&&!inRoom)&&(musicTimer||musicNodes.length))stopMusic()},400); /* BUILD709 */ /* BUILD 301 settings preview */
function returnFromSettings(){showScreen(inRoom?'game':'home',false)}
$('optionsClose').onclick=returnFromSettings;
{const d=$('optionsDone');if(d)d.onclick=returnFromSettings}
$('screen-settings').addEventListener('click',e=>{if(e.target.id==='screen-settings')returnFromSettings()}); /* BUILD595 Options bahar tap band, baaki popup jaisa */
renderAvatar();

/* ---------- connection config (stability + speed) ---------- */
const PEER_CONFIG={debug:0,config:{iceServers:[
  {urls:'stun:stun.l.google.com:19302'},
  {urls:'stun:global.stun.twilio.com:3478'},
  /* TURN relay: STUN-only fails when the two players are on different
     NATs (host lobby open, guest join never connects). */
  {urls:'turn:openrelay.metered.ca:80',username:'openrelayproject',credential:'openrelayproject'},
  {urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'},
  {urls:'turn:openrelay.metered.ca:443?transport=tcp',username:'openrelayproject',credential:'openrelayproject'}
],iceCandidatePoolSize:4}};
/* PeerJS loads async so a slow CDN can never make buttons look dead.
   Create/Join wait for it here (with visible feedback), not at page load. */
let peerScriptPromise=null;
function loadScriptFallback(urls){
  return new Promise((res,rej)=>{
    let i=0;const tryNext=()=>{
      if(i>=urls.length){rej(new Error('script load'));return}
      const sc=document.createElement('script');
      let settled=false;
      /* BUILD 75: CDN hang ho to 3s me dusra CDN try karo. Pehle koi
         timeout nahi tha — unpkg atka to join hamesha atka rehta tha. */
      const to=setTimeout(()=>{if(settled)return;settled=true;sc.remove();tryNext()},3000);
      sc.src=urls[i++];
      sc.onload=()=>{if(settled)return;settled=true;clearTimeout(to);res()};
      sc.onerror=()=>{if(settled)return;settled=true;clearTimeout(to);sc.remove();tryNext()};
      document.head.appendChild(sc);
    };tryNext();
  });
}
/* BUILD 75: PeerJS/MQTT dono head me async load hote hain (jsdelivr,
   measured unpkg se 2-3x tez). Join ke time library abhi aa rahi ho to
   duplicate download shuru mat karo — head wale script ka wait karo,
   fail/hang ho tabhi fallback CDN. */
function waitForLib(name,failFlag,urls,getP,setP,cb,onFail){
  if(typeof window[name]!=='undefined'){cb();return}
  const t0=Date.now();
  const iv=setInterval(()=>{
    if(typeof window[name]!=='undefined'){clearInterval(iv);cb();return}
    if(!window[failFlag]&&Date.now()-t0<2500)return;
    clearInterval(iv);
    if(!getP())setP(loadScriptFallback(urls).catch(e=>{setP(null);throw e}));
    getP().then(cb).catch(()=>{if(onFail)onFail()});
  },100);
}
function ensurePeer(cb,onFail){
  waitForLib('Peer','__peerHeadFailed',
    ['https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
     'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js'],
    ()=>peerScriptPromise,v=>{peerScriptPromise=v},cb,onFail);
}
window.__peerReady=function(){};
let createIntent=false;let _createReclaim=false;let _reclaimJoinPending=false;let _reclaimRoom='';let _reclaimIntent=false;let _lastMirrorReclaimAt=0; /* BUILD628 visible/focused mirror tab active reclaim */ /* BUILD 336 Create dabane wala hi host */ /* BUILD 84: Create dabane wale ko joining/reconnecting UI kabhi nahi */
function setConnStatus(text){
  if((createIntent||_createReclaim||(typeof isHost!=='undefined'&&isHost))&&/reconnect|connect ho|joining|checking/i.test(text||''))text=''; /* BUILD 357 host/creator ko reconnect-joining kabhi nahi */
  /* Game chal raha hai (host se haal me pong/state aaya) to backup
     PeerJS ke disconnect par Reconnecting banner mat dikhao. */
  if(/reconnect/i.test(text||'')&&typeof roomConfirmed!=='undefined'&&roomConfirmed&&
     typeof lastHostPong!=='undefined'&&Date.now()-lastHostPong<20000)text='';
  const el=$('connStatus');if(!el)return;
  el.textContent=text||'';el.classList.toggle('hidden',!text);
}

/* Room invite is link-only. Friend requests, friend presence and
   recently-played invites were removed in BUILD 20261210-86. */
function openInviteModal(){
  if(!roomCode){try{roomCode=new URLSearchParams(location.search).get('room')||(($('lobbyRoomCode')||{}).textContent||'').replace(/\D/g,'')||(($('inviteCodeBtn')||{}).textContent||'').replace(/\D/g,'')||new URLSearchParams((($('inviteLinkInput')||{}).value||'').split('?')[1]||'').get('room')||roomCode}catch(e){}} /* BUILD921 Invite code URL/lobby/code-chip/link sab se mile, tap dead nahi */
  if(!roomCode){toast('Wait for the room to connect first');return} /* BUILD889 roomConfirmed guard modal rok raha tha, toast game me hidden tha isliye click dead lagta tha — code hai to modal khulega */
  closeGlassSelects(); /* BUILD711 */
  $('inviteRoomCode').textContent=roomCode||'';
  {const _ml=$('inviteModalLink');if(_ml)_ml.value=roomLink()}
  $('pauseModal').classList.add('hidden');$('profileModal').classList.add('hidden'); /* BUILD678 ek khule to dusra band */
  $('inviteModal').classList.remove('hidden');
}
/* BUILD606 upar wala duplicate Invite hata diya — ek hi invite: game-top/lobby Copy link */
$('inviteClose').onclick=()=>$('inviteModal').classList.add('hidden');
$('inviteModal').addEventListener('click',e=>{if(e.target===$('inviteModal'))$('inviteModal').classList.add('hidden')});
$('inviteCopyLinkBtn').onclick=async e=>{const b=e.currentTarget,_t=b.textContent;if(await copyText(roomLink(),'Invite link copied!')){b.textContent='✓ Copied!';setTimeout(()=>b.textContent=_t,1600)}}; /* BUILD889 copy confirmation button par bhi */

/* ---------- game state / networking ---------- */
let peer=null,hostConn=null,guestConns={}; // host: peerId->conn
let _secretOffLocal=false;let _secretOnLocal=false; /* BUILD538 banner hidden ho tab bhi promote par reveal yaad rahe */let mirrorConns=[];let secretMirrorConns=new Set();let secretMirrorWanted=new Set();
function _cleanMirrorWanted(a){return Array.isArray(a)?[...new Set(a.filter(k=>typeof k==='string'&&k).map(k=>k.slice(0,64)))].slice(-8):[]} /* BUILD565 mirror 12345 wanted validate/cap har channel par ek jaisa */ /* BUILD536 mirror 12345 per-tab session, dusri tab leak band */ // BUILD 246: mirror tab ka 12345 sirf usi tab par
// BUILD 213: creator ki dusri tab (same UID) — updates milte rahein, dead lobby nahi
let isMirrorTab=false;let _mirrorDemote=false; /* BUILD616 purani host tab newer same-UID tab par home-kick ki jagah mirror bane */ // BUILD 245: ye tab khud mirror hai (host ki dusri tab) — spectator, drawer nahi
let intentionalLeave=false,reconnectTimer=null,reconnectAttempts=0,lastHostPong=0,lastStateAt=0; // BUILD 224: last state/tick (heartbeat se alag)
let graceTimers={},lastSeenAt={};let lastStateSeq=0,lastActionsSeq=0,actionsSeq=0; // host: playerId -> timers / last heartbeat
let isHost=false,inRoom=false,roomCode='',myId='';
let _joinGen=0,_seenChangingEpoch=0;let hostEpoch=0,knownHostEpoch=0,hostLostSince=0,migrationTimer=null,migrationReconnectTimer=null,migrationTargetEpoch=0,demotingHost=false,createProbeToken=0,creatorMigratePayload=null; /* BUILD 328 reclaim migrate resend */
let pendingHostAnnounceTimer=null,pendingHostAnnounceFrom=''; // BUILD 239
let roomConfirmed=false,joinStartedAt=0,joinStateTimer=null,hostOpenTimer=null,peerUnavailableCount=0;
let _aoRetry=null,_aoRetrying=false;
let _roomLastActivity=Date.now(),_idleWatch=null; /* BUILD645 room auto-delete: 5 min koi activity nahi to room delete */
function _touchRoomActivity(){_roomLastActivity=Date.now()}
function _startIdleWatch(){_touchRoomActivity();if(_idleWatch)return;_idleWatch=setInterval(()=>{if(!isHost||!inRoom||!roomConfirmed)return;if(Date.now()-_roomLastActivity<300000)return;if(state&&state.players&&state.players.filter(p=>p.connected!==false).length>1){_touchRoomActivity();return} /* BUILD646 final: sirf single player 5 min no activity = room auto-delete, multi-player room delete nahi */_touchRoomActivity();try{Object.values(guestConns).forEach(c=>{try{c.send({type:'room-closed',reason:'Room deleted — no activity for 5 minutes'})}catch(e){}});mirrorConns.forEach(c=>{try{c.send({type:'room-closed',reason:'Room deleted — no activity for 5 minutes'})}catch(e){}})}catch(e){}try{clearHostHeartbeat()}catch(e){}try{clearPublicRoom()}catch(e){}leaveRoom(true);quickPlayJoining=false;quickPlayQueue=[];screenStack=[];showScreen('home',false);toast('Room deleted — no activity for 5 minutes',5000)},20000)}
try{['pointerdown','keydown','click'].forEach(ev=>document.addEventListener(ev,()=>{if(isHost&&inRoom)_touchRoomActivity()},{passive:true}))}catch(e){} /* BUILD 474 already-open refresh retry */
function _clearAoRetry(){if(_aoRetry){clearTimeout(_aoRetry.timer);clearTimeout(_aoRetry.hardTimer);_aoRetry=null}}
function roomCodeForUid(uid){
  /* Same creator = same room har baar, lekin room code UID se ALAG. */
  let h=2166136261;const str='room:'+uid;
  for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
  let code=String(10000+(Math.abs(h)%90000));
  if(code===uid)code=String(10000+((Math.abs(h)+1)%90000));
  return code;
}
function setRoomConfirmed(v){
  roomConfirmed=!!v;
  /* BUILD 248: Recent code sirf room confirm hone par save karo — pehle
     join attempt/?room= link par hi save ho jata tha, isliye nonexistent
     room (99999) bhi 'Recent' chip me dikhta tha. */
  if(roomConfirmed){_clearAoRetry();quickPlayJoining=false;quickPlayQueue=[];createIntent=false; /* BUILD 474 */ /* BUILD 286 */clearTimeout(joinDeadlineTimer);joinDeadlineTimer=null;if(typeof stopJoinProgress==='function')stopJoinProgress()}
  const copy=$('copyRoomLinkBtn'),jp=$('joiningPanel');
  /* BUILD 240: lobby me share-row wala Copy link pehle se hai — top bar
     wala duplicate Copy link lobby me chhupao, game me dikhao. */
  if(copy)copy.classList.toggle('hidden',!roomConfirmed||(state&&state.phase==='lobby'));
  /* BUILD 83: joining panel sirf guest ko — room banane wale host ko
     turant apna lobby dikhega, joining/creating screen kabhi nahi. */
  if(jp)jp.classList.toggle('hidden',roomConfirmed||!inRoom||isHost||createIntent);
  const st=$('startGameBtn');
  if(st&&!roomConfirmed){st.disabled=true;st.textContent=isHost?'Need 2+ players':'Joining…'}
}
let state=null; // authoritative on host, mirrored on guests
let actions=[],redoStack=[]; // drawing actions for redraw/undo/redo (mirrored on every client)
let localStream=null,micOn=false,voiceOut={},voiceIn={},_voiceRetry={},_voiceRetryUntil={}; /* BUILD556 render retry bypass band */ /* BUILD 414 mic-state race retry cap */ // one-way calls: out=meri awaaz jaati hai, in=dusre ki aati hai
const MIC_SVG_ON='<svg class="mic-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3" fill="currentColor" stroke="none"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/></svg>';
const MIC_SVG_OFF='<svg class="mic-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/><path d="M3.5 3.5l17 17" stroke="#ff5a5a" stroke-width="2.6"/></svg>';
const MIC_SVG_ON_SMALL='<span class="mic-badge" title="Mic on">'+MIC_SVG_ON+'</span>';
const HEADPHONE_SVG_ON='<svg class="mic-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="2.8" y="14" width="4.4" height="7" rx="2" fill="currentColor" stroke="none"/><rect x="16.8" y="14" width="4.4" height="7" rx="2" fill="currentColor" stroke="none"/><path d="M19 21h-4"/></svg>';
const HEADPHONE_SVG_OFF='<svg class="mic-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="2.8" y="14" width="4.4" height="7" rx="2"/><rect x="16.8" y="14" width="4.4" height="7" rx="2"/><path d="M3.5 3.5l17 17" stroke="#ff5a5a" stroke-width="2.6"/></svg>';
let deafened=false;
let ratedThisTurn=null; /* 'up' | 'down' | null — is turn ka mera vote */
let secretRevealKeys=new Set();let secretEverKeys=new Set();let pendingBlueprintDrawer=null;let pendingBlueprintConn=null; /* BUILD513 12345 off karne par bhi is turn leak-protection rahe */
const _isEverSecret=(p,key)=>secretRevealKeys.has(key)||secretEverKeys.has(key)||(p&&(_hasSecretKey(p)||secretEverKeys.has(p.friendCode||p.id)||secretRevealKeys.has(normalizeShortCode(p.friendCode)||p.id)||secretEverKeys.has(normalizeShortCode(p.friendCode)||p.id)));
/* audit: 12345 key variant (legacy/lowercase friendCode) backup/snapshot/
   migrate se aa jaye to delivery check miss + typed toggle OFF ki jagah
   dobara ON kar deta tha (BUILD568 Off-variants ka bacha hua hissa).
   5-char code key hamesha uppercase canonical; lambe player-id key as-is. */
function _secretKeyNorm(k){return typeof k==='string'&&/^[A-Za-z0-9]{5}$/.test(k)?k.toUpperCase():k}
function _cleanSecretKeys(a){return Array.isArray(a)?[...new Set(a.filter(k=>typeof k==='string'&&k).map(k=>_secretKeyNorm(k.slice(0,64))))].slice(0,32):[]}
function _secretKeyVariants(p){if(!p)return[];const _c=normalizeShortCode(p.friendCode),_l=p.legacyCode?normalizeShortCode(p.legacyCode):'';return[p.friendCode,_c,_c?_c.toLowerCase():null,p.id,_l||null,_l?_l.toLowerCase():null].filter(Boolean)}
function _hasSecretKey(p){return _secretKeyVariants(p).some(k=>secretRevealKeys.has(k))}
/* audit: kickVotes id-key (rejoin remap/legacy restore) aur friendCode-key
   me bant jate the — threshold pura hone par bhi kick fire nahi hota tha. */
function _mergeKickVoteEntry(fromKey,toKey){if(!fromKey||!toKey||fromKey===toKey||!kickVotes[fromKey])return;kickVotes[toKey]=kickVotes[toKey]||new Set();kickVotes[fromKey].forEach(v=>{if(kickVotes[toKey].size<8)kickVotes[toKey].add(v)});delete kickVotes[fromKey]}
function _cleanKickVotes(obj){const out={};if(obj&&typeof obj==='object')Object.entries(obj).slice(0,16).forEach(([k,v])=>{if(!Array.isArray(v)||!/^[A-Za-z0-9_-]{1,64}$/.test(k)||['__proto__','constructor','prototype'].includes(k))return;const _pl=state&&state.players?state.players.find(x=>x.id===k):null;const _tk=_pl?(normalizeShortCode(_pl.friendCode)||k):_secretKeyNorm(k);out[_tk]=out[_tk]||new Set();v.filter(x=>typeof x==='string').slice(0,8).forEach(x=>{const _vp=state&&state.players?state.players.find(pl=>pl.id===x||(x.length===5&&normalizeShortCode(pl.friendCode)===normalizeShortCode(x))):null;const _vk=_vp?(normalizeShortCode(_vp.friendCode)||_vp.id):x.slice(0,64);if(out[_tk].size<8)out[_tk].add(_vk)})});return out}
function _absorbKickVotes(obj){const _c=_cleanKickVotes(obj);Object.entries(_c).forEach(([k,v])=>{kickVotes[k]=kickVotes[k]||new Set();v.forEach(x=>{if(kickVotes[k].size<8)kickVotes[k].add(x)})})}
let hostBackup=null,_lastBackupHash='',_lastBackupSeq=0,_lastBackupAt=0; /* delayed purana backup naye ko overwrite na kare */ /* BUILD 286: successor ko private host-backup (customWords/usedWords/12345 keys/6789 queue) — net-drop election par ye sab kho jata tha */
let quickPlayQueue=[],quickPlayJoining=false; /* BUILD 286: Quick Play fallback queue */ /* BUILD 277: choosing me 6789 queue */ // host: code likhne wale players (friendCode/id), sirf unhi ko word private jayega
const roomPeerId=code=>'dg2-room-'+String(code).toLowerCase();
function roomLink(){return location.origin+location.pathname+'?room='+roomCode}
function defaultSettings(){const base={maxPlayers:8,language:'English',drawTime:80,rounds:3,gameMode:'Medium',wordCount:3,hints:2,customWords:'',customOnly:false};const saved=store.get('roomSettings_'+friendCode,null);const out=saved?Object.assign(base,saved):base;const _mig=saved&&(!['Easy','Medium','Hard'].includes(saved.gameMode)||![15,30,45,60,80,90,120,150,180,240].includes(+saved.drawTime));if(!['Easy','Medium','Hard'].includes(out.gameMode))out.gameMode='Medium';out.wordCount=3;if(![15,30,45,60,80,90,120,150,180,240].includes(+out.drawTime))out.drawTime=80;else out.drawTime=+out.drawTime;if(![1,2,3,4,5,6,7,8,9,10].includes(+out.rounds))out.rounds=3;else out.rounds=+out.rounds;if(![0,1,2,3,4,5].includes(+out.hints))out.hints=2;else out.hints=+out.hints;if(!['English','Spanish','French','German','Portuguese','Italian'].includes(out.language))out.language='English';out.customOnly=!!out.customOnly; /* BUILD 310 purani/corrupt saved setting se drawTime 0 + NaN points */out.maxPlayers=[2,3,4,5,6,7,8].includes(+out.maxPlayers)?+out.maxPlayers:8;out.customWords=String(out.customWords||'').slice(0,20000);if(_mig)try{store.set('roomSettings_'+friendCode,out)}catch(e){} /* BUILD629 purana Classic/invalid drawTime saved setting se hamesha ke liye Medium/80 migrate; Draw240 valid persisted option waisa hi */return out} /* BUILD 400 maxPlayers 2.5 / customWords uncapped */
function saveRoomSettings(){if(state&&state.settings&&normalizeShortCode(state.creatorCode||'')===normalizeShortCode(friendCode))store.set('roomSettings_'+friendCode,state.settings)} /* BUILD533 promoted guest creator ke custom words apne storage me le jata tha */
function mePlayer(){return{id:myId,name:myName||'Player',avatar:avatar,friendCode:friendCode,legacyCode:legacyFriendCode||undefined,score:0,wins:0,likes:0,dislikes:0,host:isHost,mic:micOn,deafened:deafened,voiceId:(peer&&peer.id)||'',connected:true}}
function newState(){
  return{phase:'lobby',players:[mePlayer()],settings:defaultSettings(),round:0,order:[],turnIdx:0,hostEpoch:0,hostId:myId,creatorCode:friendCode,
    drawerId:null,word:null,choices:[],usedWords:[],endsAt:0,timeLeft:0,revealed:[],guessed:[],turnPoints:{},lastWord:null,rated:{},gameId:null,scoreMemory:{}};
}
/* SCORE-RESTORE-BEGIN
   Mohit: galti se leave karke USI game me wapas aaye to score wahi
   rahe jo leave ke time tha, zero nahi. Lekin NAYE game (naya match/
   restart) me purana score carry nahi hoga — isliye har entry current
   gameId se bandhi hai aur naya game start hote hi memory saaf.
   Pehchan: UID pehle, UID na ho to naam. Memory state ke andar hai,
   isliye host migration par naye host ko bhi mil jati hai. */
function scoreMemoryKey(friendCode,name){
  const code=normalizeShortCode(friendCode);
  if(isShortCode(code))return 'uid:'+code;
  const n=String(name||'').trim().toLowerCase().replace(/\s+/g,' ');
  return n?'name:'+n:'';
}
function rememberScore(st,pl){
  if(!st||!pl||!st.gameId)return;
  st.scoreMemory=st.scoreMemory||{};
  const code=normalizeShortCode(pl.friendCode);
  const _tk=st.gameId+'|'+st.round+'|'+(st.turnSeq||0); /* BUILD 312 turnIdx leave/rejoin par repeat hota tha: double points + agle turn word leak */
  const entry={gameId:st.gameId,uid:isShortCode(code)?code:'',name:pl.name||'',oldId:pl.id||'', /* BUILD 326 rejoin par purani id guessed/turnPoints se id se saaf ho, naam+points se nahi */
    score:pl.score||0,wins:pl.wins||0,likes:pl.likes||0,dislikes:pl.dislikes||0,
    guessedKey:(st.guessed&&st.guessed.includes(pl.id))?_tk:'',
    ratedKey:(st.rated&&st.rated[pl.id])?_tk:'',ratedVote:(st.rated&&st.rated[pl.id])||'',tp:((st.turnPoints&&st.turnPoints[pl.id])||0)+((st._tpSettled&&st._tpSettled[pl.id])||0),tpKey:_tk} /* BUILD557 settled summary points */; /* BUILD 318 rejoin overlay +0 fix */ /* BUILD 270 leave+rejoin double guess/rate nahi */
  const k1=scoreMemoryKey(pl.friendCode,pl.name); /* BUILD502 name entry same-naam bina-UID player ka score overwrite + cap waste karti thi, sirf primary key */
  if(k1){delete st.scoreMemory[k1];st.scoreMemory[k1]=entry} /* BUILD508 update par recency refresh, active entry evict na ho */
  const _mk=Object.keys(st.scoreMemory);while(_mk.length>64)delete st.scoreMemory[_mk.shift()]; /* BUILD493 scoreMemory unbounded band, newest rakho */
}
function recalledScore(st,friendCode,name){
  if(!st||!st.gameId||!st.scoreMemory)return null;
  const code=normalizeShortCode(friendCode);
  if(isShortCode(code)){
    const e=st.scoreMemory['uid:'+code];
    if(e&&e.gameId===st.gameId)return e;
    /* Naam wali entry sirf tab, jab wo bina-UID wale player ki ho —
       warna dusra same-naam player kisi aur ka score le lega. */
    const ne=st.scoreMemory[scoreMemoryKey('',name)];
    return (ne&&ne.gameId===st.gameId&&!ne.uid)?ne:null;
  }
  const e=st.scoreMemory[scoreMemoryKey('',name)];
  return (e&&e.gameId===st.gameId&&!e.uid)?e:null; /* BUILD 293: bina-UID join dusre ka score na le */
}
function forgetScore(st,pl){
  if(!st||!pl||!st.scoreMemory)return;
  delete st.scoreMemory[scoreMemoryKey(pl.friendCode,pl.name)];
  delete st.scoreMemory[scoreMemoryKey('',pl.name)];
}
function rankedPlayers(players){
  return (players||[]).slice().sort((a,b)=>(b.score||0)-(a.score||0));
}
/* SCORE-RESTORE-END */
function ensureName(){
  if(!identitySet||!myName){openIdentityPopup();return false}
  return true;
}
/* BUILD866 Mohit: Recent code suggestion POORA hataya — chip, save,
   load sab gaya. Purana saved code bhi delete, Join input khaali. */
try{localStorage.removeItem('dg2_recentJoinCode');
 Object.keys(localStorage).forEach(k=>{
  if(k!=='dg2_ownRooms'&&k.indexOf('dg2_roomSettings_')!==0&&/room|join/i.test(k))localStorage.removeItem(k)});}catch(e){}
$('joinCodeInput').value='';
/* Create/Join must respond INSTANTLY: lobby UI opens on click and the
   PeerJS broker connection finishes in the background. Before this, the
   button looked dead until the broker replied (and unavailable-id retry
   took 1.5s x 7), which is the delay Mohit reported. */
let roomActionBusy=false;
function setRoomBusy(on,label){
  /* BUILD866: busy state me button ka text KABHI change nahi hoga —
     pehle Quick Play search par Create Invite ka text 'Finding a
     game…' ban jata tha aur Join Friend ke saath ajeeb dikhta tha.
     Sirf disabled hoga, photo/original text waisa hi rahega. */
  roomActionBusy=!!on;
  [['createInviteBtn','<span>Create Invite</span><small>Create a room and share the link/code</small>'],
   ['quickMatchBtn',''],
   ['joinRoomBtn','Join']]
  .forEach(([id,html])=>{const b=$(id);if(!b)return;b.disabled=!!on;
    if(id==='quickMatchBtn'){b.textContent='';return}
    b.innerHTML=html});
}

/* ---------- MQTT data transport (BUILD 60) ----------
   BUILD 59 asal test fail ki wajahen:
   1) MQTT sirf signaling tha, data phir bhi WebRTC/ICE par tha — ICE
      atke (NAT/TURN) to join hamesha atka rehta tha.
   2) Host/guest sequential broker fallback se ALAG broker par ja sakte
      the (host emqx, guest hivemq) — phir kabhi milte hi nahi.
   3) Har fallback retry joinStartedAt reset kar deta tha, isliye 45s
      deadline kabhi fire hi nahi hua (6 minute atka raha).
   Fix: game data seedha MQTT pub/sub par, SAARE public broker parallel
   (jo bhi dono taraf reachable hai wahi kaam karega), har message par
   unique id + dedupe, aur join ka hard 45s deadline jo kabhi reset
   nahi hota. PeerJS parallel backup rehta hai. */
let mqttScriptPromise=null,mqttHostClients=[],mqttGuestClients=[];
let mqttHostReady=false,mqttGuestActive=false,mqttGuestTried=false,hostViaMqtt=false;
let mqttHostConns={}; // guestId -> conn adapter
let mqttGuestConn=null,peerGuestConn=null,mqttGuestId='';
const myInstanceId='i'+Date.now().toString(36)+Math.random().toString(36).slice(2,10); // per page-load, duplicate-transport pehchan
let mqttSeenIds=new Set();
let roomPublic=false;
let myHostStartedAt=0;
let joinDeadlineTimer=null;
let joinProgressTimer=null;
function stopJoinProgress(){if(joinProgressTimer){clearInterval(joinProgressTimer);joinProgressTimer=null}}
/* BUILD 75: Joining par elapsed time + stage dikhao, taaki slow network
   par screen atki hui na lage. */
function startJoinProgress(code){
  stopJoinProgress();
  const t0=Date.now();
  const tick=()=>{
    if(roomConfirmed||!inRoom||isHost){stopJoinProgress();return}
    const s=Math.floor((Date.now()-t0)/1000);
    const stage=s<2?'connecting…':'looking for the host — you will join if the host is in the room…';
    const jt=$('joiningText');if(jt)jt.textContent='Joining room '+code+'… '+s+'s';
    const ls=$('lobbyStatus');if(ls&&!createIntent)ls.textContent='Joining room '+code+'… ('+s+'s) '+stage;
  };
  tick();joinProgressTimer=setInterval(tick,1000);
}
let lastPeerError='';
function ensureMqtt(cb,onFail){
  /* BUILD 75: mqtt.min.js (330KB) ab head me async load hota hai.
     Pehle ye sirf join/create par ya 1.5s baad preload se aata tha,
     isliye link se auto-join hamesha is download ka wait karta tha. */
  waitForLib('mqtt','__mqttHeadFailed',
    ['https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js',
     'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js'],
    ()=>mqttScriptPromise,v=>{mqttScriptPromise=v},cb,onFail);
}
/* BUILD 63: 443-port wale broker PEHLE. Evidence: BUILD 60/61/62 live
   test me host cloud browser me MQTT kabhi connect nahi hua (host
   'Creating/Reconnecting' par atka, guest join kabhi host tak nahi
   pahuncha) — saare purane broker non-443 port par the (8084/8884/
   8081) jo kai network/cloud browser me band hote hain, aur
   mqtt.eclipseprojects.io broker band ho chuka hai. Neeche wale do
   443 broker asal pub/sub test se verify hue hain (9 Dec 2026). */
const MQTT_BROKERS=[
  {url:'wss://public.cloud.shiftr.io',username:'public',password:'public'},
  {url:'wss://mqtt.iotbhai.io'},
  {url:'wss://broker.emqx.io:8084/mqtt'},
  {url:'wss://broker-cn.emqx.io:8084/mqtt'}];
/* BUILD 75: hivemq (8884) aur mosquitto (8081) hata diye — 10 Dec ko
   dono ka WebSocket 8s me bhi open nahi hua, aur har 3s reconnect churn
   host+guest dono taraf chal raha tha. Upar ke 4 broker (2x443 +
   2x8084) asal test me ~1-1.4s me connect hue. */
const mqttBase=()=>'dg2drawguess/room/'+String(roomCode).toLowerCase();
function mqttSeen(mid){
  if(typeof mid!=='string'||!mid||mid.length>64)return false; /* BUILD525 huge mid memory bloat band */
  if(mqttSeenIds.has(mid))return true;
  mqttSeenIds.add(mid);
  if(mqttSeenIds.size>4000){const it=mqttSeenIds.values();for(let i=0;i<2000;i++)mqttSeenIds.delete(it.next().value)}
  return false;
}
function mqttPublishAll(clients,topic,obj,retain){
  const payload=JSON.stringify(obj);
  /* BUILD 293 load: action/tick/ping/pong ephemeral hain (agla message
     purane ko supersede karta hai, resync heal karta hai) — QoS1 par
     4 broker x har segment = host phone par hazaaron publish+ack/sec.
     Control messages (join/state/chat) QoS1 hi rahenge. */
  const _t=(obj&&obj.msg&&obj.msg.type)||(obj&&obj.type)||'';
  const _qos=(obj&&obj.msg&&obj.msg.final)?1:['action','actions','actions-sync','actions-sig','actions-sig-sync','request-actions','request-actions-sync','tick','ping','pong'] /* BUILD 316 full-canvas resync QoS0, agla resync heal kare */.includes(_t)?0:1;
  let _n=0;clients.forEach(c=>{try{if(c.connected){c.publish(topic,payload,{qos:_qos,retain:!!retain});_n++}}catch(e){}});return _n; /* BUILD491 broker down false-success band */
}
/* Host migration (Mohit): host leave/net-drop par room band nahi hoga,
   ownership dusre player ke paas jayegi. Retained heartbeat se wapas
   aaya purana host bhi pehchan lega ki room ab kisi aur ke paas hai,
   duplicate host nahi banega. */
let _pubCleared=false;
function publishHostHeartbeat(){
  if(!isHost||!inRoom||!mqttHostClients.length)return;
  mqttPublishAll(mqttHostClients,mqttBase()+'/host',
    {mid:'hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),
     msg:{type:'host-heartbeat',hostId:myId,instanceId:myInstanceId,epoch:hostEpoch,ts:Date.now(),startedAt:myHostStartedAt,friendCode:effectiveFriendCode()}},true); /* BUILD 225: promoted guest (override UID) ki heartbeat usi UID se — creator wapas aaye to ye tab guest bankar rejoin kare, same-creator samajh kar home kick na ho */
  if(roomPublic){publishPublicRoom();_pubCleared=false}else if(!_pubCleared){clearPublicRoom();_pubCleared=true} /* BUILD 294: private room har 5s retained-clear publish karta tha */
}
function clearHostHeartbeat(){
  mqttHostClients.forEach(c=>{try{if(c.connected)c.publish(mqttBase()+'/host','',{qos:1,retain:true})}catch(e){}});
  clearPublicRoom();
}
function publicRoomTopic(code){return 'dg2drawguess/public/'+String(code||roomCode).toLowerCase()}
function publishPublicRoom(){
  if(!roomPublic||!isHost||!inRoom||!mqttHostClients.length)return;
  const players=state?state.players.filter(p=>p.connected!==false).length:1;
  const maxPlayers=state&&state.settings?state.settings.maxPlayers:8;
  const phase=state?state.phase:'lobby';
  if(phase==='podium'||(state&&state._waitReconnect==='podium')||players>=maxPlayers){clearPublicRoom();return} /* BUILD635 podium-wait room QP ko advertise na ho, fresh joiner 60s summary me atka rehta tha */
  const _ann={roomCode:roomCode,players:players,maxPlayers:maxPlayers,phase:phase,
    ts:Date.now(),instanceId:myInstanceId,friendCode:effectiveFriendCode()}; /* BUILD 272 apni hi public room Quick Play me wapas na mile */
  mqttPublishAll(mqttHostClients,publicRoomTopic(),_ann,true);
  /* BUILD 236: kuch broker wildcard (public/+) subscribe ya retained
     announce rok dete hain — live test me waiting public room hote
     hue bhi dusra player alag solo room bana leta tha. Wahi announce
     ek exact common topic par bhi bhejo (retain NAHI: shared topic
     par ek host ka clear dusre host ka announce mita deta; heartbeat
     har 5s aata hai isliye waiting subscriber ko mil jayega). */
  mqttPublishAll(mqttHostClients,'dg2drawguess/public',_ann,false);
}
function clearPublicRoom(){
  if(!roomCode||!mqttHostClients.length)return;
  mqttHostClients.forEach(c=>{try{if(c.connected)c.publish(publicRoomTopic(),' ',{qos:1,retain:true})}catch(e){}});
}
function handleHostHeartbeat(msg){
  if(!inRoom||!msg||msg.instanceId===myInstanceId)return;
  if(!isFinite(Number(msg.ts))||Date.now()-Number(msg.ts)>20000||Number(msg.ts)>Date.now()+5000)return; /* audit: future/non-numeric ts wali retained heartbeat hamesha fresh lagti thi, dead room host zinda dikhta tha */
  msg.epoch=isFinite(Number(msg.epoch))?Math.min(1000000000,Math.max(0,Number(msg.epoch))):0;msg.startedAt=isFinite(Number(msg.startedAt))?Math.min(Date.now()+300000,Math.max(0,Number(msg.startedAt))):0; /* audit: string epoch +1000 par '51000' ban jata tha; huge epoch/startedAt demote/knownEpoch poison karta tha */
  if(isHost){
    /* BUILD 153: apne hi room ka purana instance (same creator UID, purani
       tab/session) heartbeat bheje to creator host kabhi na khoye.
       Pehle purane instance ka zyada epoch dekh kar naya creator guest
       ban jata tha aur room me same naam/UID ke 2 player dikhte the.
       Naya instance jeetega: purana instance duplicate guest bankar
       join nahi karega, chup-chaap room chhod dega (migration bhi nahi,
       warna guest successor host bankar creator se takrayega). */
    const _sameCreator=msg.friendCode&&
      (normalizeShortCode(msg.friendCode)===normalizeShortCode(effectiveFriendCode())||
       normalizeShortCode(msg.friendCode)===normalizeShortCode(friendCode))&& /* BUILD637 override-UID host apni asli UID wale naye host ko same-creator na samajh kar guest row ban jata tha */
      roomCode===roomCodeForUid(friendCode);
    if(_sameCreator){
      if((msg.startedAt||0)>myHostStartedAt||((msg.startedAt||0)===myHostStartedAt&&String(msg.instanceId||'')>myInstanceId)){ /* BUILD 415 barabar startedAt: instanceId tie-break, haarne wala tab home (duplicate host + heartbeat loop band) */
        if(!demotingHost){
          /* BUILD616 Create/duplicate tab ka host banna intended hai;
             purani tab home-kick ki jagah mirror spectator bankar wahi
             room me rahe (ghost/host-change noise band). */
          demotingHost=true;_mirrorDemote=true;createIntent=false;_createReclaim=false;_reclaimJoinPending=false;_reclaimRoom='';
          try{quickPlayJoining=false;quickPlayQueue=[];joinRoom(roomCode);
            toast('Host moved to your other tab')}finally{demotingHost=false;_mirrorDemote=false}
        }
      }else if((msg.epoch||0)>=hostEpoch&&((msg.startedAt||0)<myHostStartedAt||((msg.startedAt||0)===myHostStartedAt&&String(msg.instanceId||'')<myInstanceId))){ /* BUILD 415 barabar startedAt par dono epoch leapfrog = heartbeat ping-pong loop band, instanceId tie-break */
        hostEpoch=(msg.epoch||0)+1000;knownHostEpoch=hostEpoch;
        if(state)state.hostEpoch=hostEpoch;
        publishHostHeartbeat();
      }
      return;
    }
    /* Naya host (zyada epoch) aa gaya hai: purana host duplicate na bane,
       guest bankar usi room me join kare.
       BUILD 229: dono guests ek saath promote ho jayein to epoch BARABAR
       hota hai — pehle koi demote nahi karta tha, split-brain hamesha ke
       liye atka rehta tha (dono 1/8). Tie-break: pehle promote hua host
       jeetega, baad wala guest bankar usi room me join karega. */
    const _tieLost=(msg.epoch||0)===hostEpoch&&
      ((msg.startedAt||0)<myHostStartedAt||
       ((msg.startedAt||0)===myHostStartedAt&&String(msg.instanceId||'')<myInstanceId));
    if(((msg.epoch||0)>hostEpoch||_tieLost)&&!demotingHost){
      if(micOn||deafened)toast('Mic/deafen turned off — host changed, turn them on again if needed'); /* BUILD487 demote par silent mic band nahi */
      demotingHost=true;
      try{joinRoom(roomCode)}finally{demotingHost=false}
    }
    return;
  }
  if((msg.epoch||0)>=knownHostEpoch)lastHostPong=Date.now();
  if((msg.epoch||0)>knownHostEpoch){
    /* BUILD 228: naya host (zyada epoch) zinda hai — apni election
       radd karo, warna rank-1 guest ka timer baad me fire hokar dusra
       host bana deta tha (split-brain, dono 1/8). Migration reconnect
       chalta rahega taaki naye host se join ho jaye. */
    if(hostLostSince){hostLostSince=0;clearTimeout(migrationTimer);migrationTimer=null}
    startMigrationReconnect(msg.epoch);
  }
}
/* Saare broker parallel connect karo. onClient(client) har broker ke
   connect par, onAllFail jab ek bhi na jure (8s ke andar). */
function mqttConnectAll(onClient,onAllFail){
  let settled=false,connected=0,failed=0;
  const clients=[];
  MQTT_BROKERS.forEach(b=>{
    let client;
    try{client=mqtt.connect(b.url,{clientId:'dg2-'+Math.random().toString(36).slice(2,12),
      username:b.username,password:b.password,
      connectTimeout:4000,reconnectPeriod:2000,clean:true,keepalive:30})}catch(e){failed++;return}
    clients.push(client);
    client.on('connect',()=>{connected++;onClient(client)});
    client.on('error',()=>{});
    client.on('offline',()=>{});
  });
  setTimeout(()=>{
    if(!connected&&onAllFail)onAllFail();
  },5000);
  return clients;
}
function mqttAdapter(peerId,sendFn){
  const handlers={};
  const conn={peer:peerId,open:false,_closed:false,
    on(ev,fn){(handlers[ev]=handlers[ev]||[]).push(fn);return conn},
    emit(ev,arg){(handlers[ev]||[]).slice().forEach(fn=>{try{fn(arg)}catch(e){}})},
    send(obj){if(conn._closed)return false;const _r=sendFn(obj);return _r!==false&&_r!==0}, /* BUILD491 */
    close(){if(conn._closed)return;conn._closed=true;conn.open=false;
      setTimeout(()=>conn.emit('close'),0)}};
  return conn;
}
function confirmHostRoom(viaMqtt){
  if(!isHost||!inRoom)return;
  if(roomConfirmed){setConnStatus('');return} // transport ready: connecting badge hatao
  clearTimeout(hostOpenTimer);
  if(viaMqtt||!myId||myId.indexOf('host-')!==0&&myId!==roomPeerId(roomCode)){
    if(viaMqtt)hostViaMqtt=true;
    myId='host-'+roomCode;
    /* PeerJS peer DESTROY NAHI karna: wo baad me register hokar
       dg2-room-<code> par guest ke PeerJS join ko bhi accept karega. */
  }
  setRoomConfirmed(true);
  if(state){state.hostEpoch=hostEpoch;state.hostId=myId}
  publishHostHeartbeat();
  if(state){const _hp=state.players.find(p=>p.host)||state.players[0];
    if(_hp&&_hp.id!==myId){const _oid=_hp.id;_hp.id=myId; /* BUILD 313 peer-id confirm par order/drawer/guessed purani id par atke rehte the */
      state.order=(state.order||[]).map(id=>id===_oid?myId:id);
      if(state.drawerId===_oid)state.drawerId=myId;
      state.guessed=(state.guessed||[]).map(id=>id===_oid?myId:id);
      if(state.turnPoints&&state.turnPoints[_oid]!=null){state.turnPoints[myId]=state.turnPoints[_oid];delete state.turnPoints[_oid]}if(state._tpSettled&&state._tpSettled[_oid]!=null){state._tpSettled[myId]=(state._tpSettled[myId]||0)+state._tpSettled[_oid];delete state._tpSettled[_oid]} /* BUILD 369 _tpSettled remap */
      if(state.rated&&state.rated[_oid]){state.rated[myId]=state.rated[_oid];delete state.rated[_oid]}
      if(pendingBlueprintDrawer===_oid)pendingBlueprintDrawer=myId}} /* BUILD 309 */
  saveActiveRoomSession(true);
  setRoomBusy(false);setConnStatus('');renderState(sanitizedState(myId)); /* audit: confirm par raw state render host-guesser ko word-naam/hint leak karta tha, broadcast wala mask bypass */
  sysMsg('Room created! Share the room link.','join');
}
function bindMqttHostClient(client){
      if(!isHost||!inRoom)return;
      client.subscribe([mqttBase()+'/to-host/+',mqttBase()+'/host'],{qos:1},err=>{
        if(err||!isHost||!inRoom)return;
        mqttHostReady=true;hostViaMqtt=true;
        if(roomConfirmed)setConnStatus('');else confirmHostRoom(true);
        /* BUILD 229: broker judte hi heartbeat turant bhejo — promote ke
           baad MQTT connect hone me time lagta tha aur pehla heartbeat
           5s interval par jaata tha, tab tak rank-1 guest bhi promote
           ho chuka hota tha (split-brain). */
        publishHostHeartbeat();
      });
      if(client._dgMsgBound)return;client._dgMsgBound=true;
      client.on('message',(topic,payload)=>{
        if(!isHost||!inRoom||!payload||payload.length>8000000)return; /* audit: huge MQTT payload JSON.parse se pehle cap — nakli multi-MB message host phone freeze karta tha (asli actions-sync <=1.5MB) */
        let env=null;try{env=JSON.parse(payload.toString())}catch(e){return}
        if(!env||!env.msg||mqttSeen(env.mid))return;
        if(topic===mqttBase()+'/host'){handleHostHeartbeat(env.msg);return}
        if(topic.indexOf(mqttBase()+'/to-host/')!==0)return; /* audit: leave ke baad 2.1s zinda purane MQTT client ka dusri room ka join nayi room me ghus jata tha */
        if(env.from===myId||env.from==='host-'+roomCode||(state&&state.players.some(x=>x.host&&x.id===env.from)))return; /* BUILD535 MQTT from=host-id impersonation: bina join host kick/draw/guess band */
        if(typeof env.from!=='string'||env.from==='__proto__'||env.from==='constructor'||env.from==='prototype'||!/^[A-Za-z0-9_-]{1,64}$/.test(env.from))return; /* BUILD481 proto id maps todta tha */
        let conn=mqttHostConns[env.from];
        if(!conn||conn._closed){const _nowM=Date.now();for(const _k in mqttHostConns){const _c=mqttHostConns[_k];if(_c&&(_c._closed||(!_c._playerId&&_nowM-(_c._dgBorn||0)>45000)))delete mqttHostConns[_k]}if(Object.keys(mqttHostConns).length>=64)return;if((!env.msg||env.msg.type!=='join')&&!(state&&state.players.some(x=>x.id===env.from)))return} /* BUILD537 fake unjoined MQTT adapter 45s expire, non-join unknown adapter hi nahi; asli join band nahi */
        if(!conn||conn._closed){
          /* audit: clients+topic adapter ban-te waqt capture karo — leaveRoom
             mqttHostClients=[] kar deta hai, isliye host-leave migrate ke
             600/1300ms resend khaali list par publish hokar kho jate the;
             nayi room shuru ho jaye to wahi resend nayi room ke topic par
             purane guest ko ja sakta tha. Capture ki hui list/topic se
             resend purani room me hi jayega (clients 2.1s baad end hote hain). */
          const _hClients=mqttHostClients,_hBase=mqttBase();
          conn=mqttAdapter(env.from,obj=>{ /* audit: return bina conn.send hamesha true tha — broker down par false-success, dusra transport try hi nahi hota tha */
            return mqttPublishAll(_hClients,_hBase+'/to-guest/'+env.from,
              {mid:'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,10),msg:obj});
          });
          conn.open=true;conn._dgBorn=Date.now(); /* BUILD537 */
          mqttHostConns[env.from]=conn;
          hostOnConnection(conn);
        }
        conn.emit('data',env.msg);
      });
}
function startMqttHost(preClients){
  if(mqttHostClients.length||!isHost||!inRoom)return;
  /* BUILD 75: probe ke broker clients hi host clients ban jate hain.
     Pehle probe clients band karke saare broker DOBARA connect hote
     the (~1s extra) aur tab tak guest ka join kho jaata tha. */
  if(preClients&&preClients.length){
    mqttHostClients=preClients;
    preClients.forEach(c=>{
      if(c.connected)bindMqttHostClient(c);
      c.on('connect',()=>bindMqttHostClient(c)); // reconnect par dobara subscribe
    });
    return;
  }
  ensureMqtt(()=>{
    if(!isHost||!inRoom||mqttHostClients.length)return;
    mqttHostClients=mqttConnectAll(bindMqttHostClient,()=>{});
  },()=>{});
}
function startMqttGuest(force){
  if(mqttGuestActive||!inRoom||isHost)return;
  /* BUILD 229: force = host migration. PeerJS hostConn 'open' dikh sakta
     hai jabki host tab band ho chuka ho — us guard ki wajah se MQTT
     guest kabhi start hi nahi hota tha, naye host ka heartbeat kabhi
     milta hi nahi tha aur election radd nahi hoti thi. */
  if(!force&&roomConfirmed&&hostConn&&hostConn.open&&!hostConn._closed)return;
  const _gGen=_joinGen,_gRoom=roomCode; /* audit: MQTT lib der se load ho to purani room ka callback nayi room me dusra guest conn/clients bana deta tha */
  mqttGuestActive=true;mqttGuestTried=true;
  /* joinStartedAt RESET NAHI: 45s hard deadline original join se. */
  setConnStatus('🔄 Connecting…');
  ensureMqtt(()=>{
    if(_gGen!==_joinGen||roomCode!==_gRoom||!inRoom||isHost)return; /* nayi room ka mqttGuestActive flag purana callback na mare */
    const guestId='mq-'+effectiveFriendCode()+'-'+String(myInstanceId||mySessionId||'').slice(1,9); /* BUILD 421 Duplicate Tab session copy se same guestId: already-open rejection original tab ko bhi jaakar use home bhejti thi */
    mqttGuestId=guestId;if(!myId)myId=guestId;
    let opened=false;
    const _gBase=mqttBase(); /* audit: stale guest conn nayi room ke topic par purana guess/join na bheje */
    const conn=mqttAdapter(roomPeerId(roomCode),obj=>{ /* audit: return bina guess/rate/secret-off broker-down par bhi 'sent' lagta tha */
      return mqttPublishAll(mqttGuestClients,_gBase+'/to-host/'+guestId,
        {mid:'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,10),from:guestId,msg:obj});
    });
    conn._myId=guestId;mqttGuestConn=conn;
    if(!hostConn||hostConn._closed||!hostConn.open)hostConn=conn;
    conn.on('data',data=>guestOnData(data,conn)); /* audit: pong guestOnData ke whitelist/filter ke baad hi */
    conn.on('close',()=>{
      clearInterval(conn._joinTimer);
      const wasCurrent=hostConn===conn;
      if(wasCurrent)hostConn=(peerGuestConn&&peerGuestConn.open&&!peerGuestConn._closed)?peerGuestConn:null;
      if(mqttGuestConn===conn){mqttGuestClients.forEach(c=>{try{c.end(true)}catch(e){}});mqttGuestClients=[];mqttGuestActive=false;mqttGuestTried=false} /* BUILD484 purani conn nayi room ke MQTT clients na mare */
      if(inRoom&&!intentionalLeave&&wasCurrent){
        setConnStatus('🔄 Reconnecting…');scheduleGuestReconnect()}
    });
    const clients=mqttConnectAll(client=>{
      if(_gGen!==_joinGen||roomCode!==_gRoom||!inRoom||isHost)return;
      client.subscribe([_gBase+'/to-guest/'+guestId,_gBase+'/host'],{qos:1},err=>{
        if(err||_gGen!==_joinGen||roomCode!==_gRoom||!inRoom||isHost||conn._closed)return;
        conn.open=true;
        /* Har broker subscribe par join bhejo: host jis broker par bhi
           ho, usi par join pahunchega (pehle sirf pehle broker par
           jaata tha, host dusre subset par ho to join kho jaata tha). */
        if(!opened){opened=true;onHostConnOpen(conn,false)}
        else if(conn._sendJoin&&!_otherWinnerFresh(conn)&&Date.now()-(conn._lastJoinAt||0)>800){ /* BUILD552 baaki broker subscribe par loser MQTT winner row na chheene */
          conn._lastJoinAt=Date.now();conn._sendJoin(roomConfirmed);
        }
      });
      if(client._dgMsgBound)return;client._dgMsgBound=true;
      client.on('message',(topic,payload)=>{
        if(!payload||payload.length>8000000)return; /* audit: huge MQTT payload parse se pehle cap (asli host-migrate isse chhota) */
        let env=null;try{env=JSON.parse(payload.toString())}catch(e){return}
        if(!env||!env.msg||mqttSeen(env.mid))return;
        if(topic===_gBase+'/host'){handleHostHeartbeat(env.msg);return}
        if(topic!==_gBase+'/to-guest/'+guestId)return; /* audit: purani room ka MQTT data nayi room me na aaye */
        conn.emit('data',env.msg);
      });
    },()=>{
      /* audit: 5s all-fail purani room/conn ka ho to nayi room ka active flag na mare;
         current conn ke slow broker baad me judkar dusri guest conn se race na karein, unhe band karo */
      if(_gGen!==_joinGen||roomCode!==_gRoom||mqttGuestConn!==conn)return;
      if(!opened&&!roomConfirmed){mqttGuestActive=false;mqttGuestTried=false;conn._closed=true;
        clients.forEach(c=>{try{c.end(true)}catch(e){}});if(mqttGuestClients===clients)mqttGuestClients=[];
        if(hostConn===conn)hostConn=peerGuestConn;scheduleGuestReconnect()}
    });
    mqttGuestClients=clients;
  },()=>{if(_gGen!==_joinGen||roomCode!==_gRoom)return;mqttGuestActive=false;mqttGuestTried=false;scheduleGuestReconnect()});
}
/* MQTT library page load ke baad idle me preload: create/join click
   par script load ka wait hi nahi padega. */
setTimeout(()=>{try{ensureMqtt(()=>{},()=>{})}catch(e){}},0); /* BUILD 75: 1.5s delay hata diya */
function stopMqtt(){
  mqttHostClients.forEach(c=>{try{c.end(true)}catch(e){}});mqttHostClients=[];
  mqttGuestClients.forEach(c=>{try{c.end(true)}catch(e){}});mqttGuestClients=[];
  Object.values(mqttHostConns).forEach(c=>{c._closed=true});
  mqttHostConns={};mqttHostReady=false;mqttGuestActive=false;mqttGuestTried=false;hostViaMqtt=false;mqttGuestConn=null;
  clearTimeout(joinDeadlineTimer);joinDeadlineTimer=null;
}

function createRoom(codeOverride,opts){
  if(roomActionBusy){toast('Please wait…');return}
  if(!ensureName())return; /* BUILD 469 identity na ho to createIntent atka rehta tha, agla join creator-jaisa behave karta tha */
  joinFriendCodeOverride='';
  createIntent=true;roomPublic=!!(opts&&opts.public);
  leaveRoom(true);intentionalLeave=false;roomPublic=!!(opts&&opts.public);
  roomCode=isShortCode(normalizeShortCode(codeOverride))?normalizeShortCode(codeOverride):roomCodeForUid(friendCode);
  /* audit: ownRooms me code probe se PEHLE mat daalo — Quick Play ka
     random code kisi chalti room se takra jaye to ownRoom claim khud
     ban jata tha aur creator absent ho to ajnabi host cheen leta tha.
     Pehle se apni room thi ya nahi, ye yaad rakho; ownRooms me entry
     sirf tab jab probe bole room khaali hai aur hum asal me banayein. */
  let _wasOwnRoom=false;try{const _own0=store.get('ownRooms',[]);_wasOwnRoom=Array.isArray(_own0)&&_own0.includes(roomCode)}catch(e){}
  isHost=true;inRoom=true;roomConfirmed=false;myId='host-'+roomCode;myHostStartedAt=Date.now();_startIdleWatch();
  state=newState();state.publicRoom=roomPublic;actions=[];redoStack=[];clearCanvasLocal();
  /* BUILD 211: refresh-rejoin par purani game state restore karo —
     score/round/word/canvas waisa hi, sirf timer refresh ke time
     (max 2 min) aage badha do. Baaki players tab tak disconnected
     rahenge jab tak wo naye host se reconnect na kar lein. */
  const _snap=(opts&&opts.restore)?loadHostSnapshot(roomCode):null;
  if(!_snap)clearHostSnapshot();
  if(_snap){
    state=sanitizeState(_snap.state);delete state._creatorReclaiming;delete state.mirror;creatorMigratePayload=null;actions=_cleanActionList(_snap.actions,250); /* audit: purana/corrupt snapshot bina jaanch ke authoritative na bane; reclaim flag snapshot me atka ho to refresh ke baad clock/guess hamesha band */
    secretRevealKeys=new Set(_cleanSecretKeys(_snap.secretKeys));secretEverKeys=new Set(_cleanSecretKeys(_snap.secretEverKeys)); /* BUILD516 ever-secret refresh par na khoye */kickedKeys=new Set(Array.isArray(_snap.kickedKeys)?_snap.kickedKeys.filter(k=>typeof k==='string').slice(0,512):[]); /* BUILD 312 */secretMirrorWanted=new Set(_cleanMirrorWanted(_snap.secretMirrorWanted)); /* BUILD565 */
    actionsSeq=Math.max(actionsSeq,Number(_snap.actionsSeq)||0);pendingBlueprintDrawer=typeof _snap.pendingBlueprintDrawer==='string'?_snap.pendingBlueprintDrawer.slice(0,64):null;kickVotes={};_absorbKickVotes(_snap.kickVotes); /* audit: snapshot kickVotes proto key */ /* BUILD 419 */ /* BUILD 313 */
    if(!state.players.length){state=newState();state.publicRoom=roomPublic;actions=[];secretRevealKeys=new Set();secretEverKeys=new Set();secretMirrorWanted=new Set();kickedKeys=new Set();pendingBlueprintDrawer=null;kickVotes={};clearHostSnapshot()} /* BUILD565 corrupt snapshot par wanted bhi saaf */ /* audit: sanitize ke baad khaali players = _me undefined crash; corrupt snapshot par fresh room */
    hostEpoch=knownHostEpoch=(state.hostEpoch||0)+1;roomPublic=!!state.publicRoom;state.publicRoom=roomPublic; /* BUILD 313 epoch 0 par guests restore host ignore karte the, public room QP se gayab */
    const _age=Math.max(0,Math.min(Date.now()-_snap.ts,120000)); /* audit: future-ts snapshot (60s tak allowed) negative age se endsAt/deadline peeche dhakel kar turn chhota kar deta tha */
    if(['choosing','drawing','turnEnd','podium'].includes(state.phase)&&state.endsAt>_snap.ts)
      state.endsAt+=_age;
    if(state._allGuessedDeadline&&state._allGuessedDeadline>_snap.ts)state._allGuessedDeadline+=_age; /* audit: endsAt shift hota tha par grace deadline nahi — host refresh ke baad pehle broadcast par arm turant turn kaat deta tha */
    if(state._waitUntil&&state._waitUntil>_snap.ts)state._waitUntil+=_age; /* audit: podium-wait deadline bhi refresh age se shift, warna restore par turant lobby/score-wipe */
    const _me=state.players.find(p=>p.host)||state.players[0];
    const _oldId=_me.id;
    if(_oldId!==myId){
      state.order=(state.order||[]).map(id=>id===_oldId?myId:id);
      if(state.drawerId===_oldId)state.drawerId=myId;
      state.guessed=(state.guessed||[]).map(id=>id===_oldId?myId:id);
      if(state.turnPoints&&state.turnPoints[_oldId]!=null){
        state.turnPoints[myId]=state.turnPoints[_oldId];delete state.turnPoints[_oldId];}
      if(state._tpSettled&&state._tpSettled[_oldId]!=null){state._tpSettled[myId]=(state._tpSettled[myId]||0)+state._tpSettled[_oldId];delete state._tpSettled[_oldId]} /* BUILD 369 */
      if(state.rated&&state.rated[_oldId]){state.rated[myId]=state.rated[_oldId];delete state.rated[_oldId];}
      if(pendingBlueprintDrawer===_oldId)pendingBlueprintDrawer=myId;pendingBlueprintConn=null; /* BUILD 472 */
      _me.id=myId;
    }
    _me.host=true;_me.connected=true;if((state.phase==='choosing'||state.phase==='drawing')&&(_me.id===state.drawerId||state.guessed.includes(_me.id)||_isEverSecret(_me,_me.friendCode||_me.id)||(myName&&_nameLeaksWord(myName))))_me._pendingProfile={name:myName||_me.name,avatar:avatar};else{_me.name=myName||_me.name;_me.avatar=avatar} /* BUILD 412 restore naam leak; audit: restore profile-defer bypass band */_me.mic=false;_me.deafened=false;_me.voiceId=''; /* BUILD 406 refresh-restore stale mic badge band */
    state.players.forEach(p=>{if(p!==_me)p.connected=false});
    _migrationPendingUntil=Date.now()+20000; /* BUILD 364 refresh-restore par bhi choose turn na mare */
    state.hostId=myId;
    /* BUILD 301: host refresh-restore par disconnected players ke grace
       timer hi nahi the (promoteToHost me the) — jo wapas na aaye wo
       hamesha ghost row, aur absent drawer ka turn poora timer blank
       canvas par chalta tha. Wahi 60s removal + 20s drawer grace. */
    const _rst=state;setTimeout(()=>{if(!isHost||!inRoom||state!==_rst)return; /* audit: purani room ka restore-grace nayi room ke players par na lage */
      state.players.forEach(p=>{if(p.id!==myId&&p.connected===false&&!graceTimers[p.id])
        graceTimers[p.id]=setTimeout(()=>{const cur=playerById(p.id);
          if(state===_rst&&cur&&cur.connected===false)hostOnLeave(p.id,true)},60000)});
      const _dr=playerById(state.drawerId);
      if(_dr&&_dr.connected===false&&(state.phase==='drawing'||state.phase==='choosing')&&!graceTimers[_dr.id+'-drawer'])
        {const _dst=state,_dts=state.turnSeq;graceTimers[_dr.id+'-drawer']=setTimeout(()=>{const cur=playerById(_dr.id);
          if(isHost&&state===_dst&&state.turnSeq===_dts&&cur&&cur.connected===false&&state.drawerId===_dr.id&&
             (state.phase==='drawing'||state.phase==='choosing'))endTurn()},20000)} /* audit: purana drawer-grace timer agle turn/room ka turn na mare */
    },0);
  }
  enterGameUI();setRoomConfirmed(false);
  /* BUILD 83: host seedha lobby me — koi joining/creating status nahi,
     connection background me confirm hoga. */
  renderState(sanitizedState(myId)); /* audit: restore par raw state render host-guesser ko word-naam/hint leak karta tha, broadcast wala mask bypass */
  if(_snap)sendSecretToHolders(); /* BUILD512 host refresh par apna 12345 banner wapas */
  if(_snap&&actions.length)redrawAll();
  setRoomBusy(true,roomPublic?'⚡ Quick Play':'＋ Create Invite');setConnStatus('');
  /* Host migration: agar ye room pehle se kisi (migrated) host ke paas
     chal raha hai to duplicate host mat bano — guest bankar join karo.
     Lobby UI turant khul gayi hai, probe background me ~1s chalega;
     guest ka join har 3s resend hota hai isliye kuch nahi khoyega. */
  const _probeToken=++createProbeToken;
  let _cpRetry=0;const _createProbe=()=>probeExistingHost(roomCode,_probeToken,(found,probeClients,subCount)=>{
    if(_probeToken!==createProbeToken||!inRoom||!isHost)return;
    if(!found&&!subCount&&_cpRetry<2){_cpRetry++;setTimeout(()=>{if(_probeToken===createProbeToken&&inRoom&&isHost)_createProbe()},2000);return} /* BUILD594 inconclusive probe (koi broker subscribe nahi) par duplicate-host risk — dobara probe */
    if(found){
      /* BUILD 306: chal raha room fresh state se takeover karne par
         poori game/score/canvas wipe ho jati thi (creator migrated
         game me wapas aaye, dusri tab Create dabaye, ya 5-digit code
         collision par ajnabi host ban jaye). Ab existing room guest
         bankar join karo — apne code par asli UID se purani row/score
         reclaim hoga, game chalti rahegi. isHost pehle false: warna
         startJoinRoom ka leaveRoom migrated host ki heartbeat clear
         kar deta. */
      /* BUILD 357 creator ko joining toast nahi */
      /* audit: reclaim sirf apni room par — deterministic apna code ya
         pehle se ownRooms me thi room. Quick Play random code collision
         par createIntent/ownRoom/force-takeover se dusre ki room ka host
         cheenna band; wahan normal guest join hoga (creatorCode asal me
         apna ho to host khud reclaim de dega). */
      const _canReclaim=(roomCode===roomCodeForUid(friendCode)||_wasOwnRoom)&&(!(opts&&opts.restore)||document.hasFocus()); /* BUILD628 hidden checker frame auto-restore par visible host na cheene; focus/gesture par mirror reclaim karega */
      _createReclaim=_canReclaim;_reclaimJoinPending=_canReclaim;_reclaimRoom=_canReclaim?roomCode:''; /* BUILD 336/337: sirf ye turant wala join reclaim kare, baad ke manual/QP join nahi */
      setRoomBusy(false);
      if(!_canReclaim){isHost=false;joinRoom(roomCode);return}
      if(roomCode===roomCodeForUid(friendCode)){isHost=false;joinRoom(roomCode)}
      else{demotingHost=true;try{joinRoom(roomCode)}finally{demotingHost=false}}
      /* BUILD 339 (Mohit room 46006): purana host tab old build par ho
         to createIntent/ownRoom reclaim ignore ho jata tha aur Create
         dabane wala hamesha guest reh jata tha. 5s me host na mile to
         creator khud force-takeover kare (state/score preserve, epoch+1)
         — Create dabane wala hi host, har haal me. */
      const _rc=roomCode,_jg=_joinGen;
      setTimeout(()=>{if(_jg===_joinGen&&inRoom&&!isHost&&!isMirrorTab&&roomCode===_rc&&state&&
        state.players&&state.players.some(p=>p.id===myId)){
        /* BUILD 392: mirror tab (same person, dusri tab) force-takeover
           karke chalti turn maar deti thi — host apna hi ho to ruk jao,
           takeover sirf tab jab host koi AUR player ho. */
        const _cc2=normalizeShortCode(state.creatorCode||'');if(_cc2&&_cc2!==normalizeShortCode(friendCode))return; /* BUILD505 creatorCode kisi aur ka hai to force-takeover nahi, creator offline ho tab bhi */ /* BUILD 409 collision par force-takeover nahi */
        const _h=state.players.find(p=>p.host);
        if(_h&&normalizeShortCode(_h.friendCode)&&normalizeShortCode(_h.friendCode)===normalizeShortCode(friendCode))return;
        promoteToHost();toast('You are the host 👑')}},5000);
      return;
    }
    try{const _own=store.get('ownRooms',[]);const _ownArr=Array.isArray(_own)?_own:[];if(!_ownArr.includes(roomCode))_ownArr.push(roomCode);{const _derived=roomCodeForUid(friendCode);const _others=_ownArr.filter(c=>c!==_derived);store.set('ownRooms',(_ownArr.includes(_derived)?[_derived]:[]).concat(_others.slice(-11)))} /* BUILD526 creator room ownRooms se kabhi evict nahi (QP random rooms 59583 ko bahar kar dete the) */}catch(e){} /* BUILD 273 apni rooms yaad rakho — audit: sirf asal me banayi room */
    startMqttHost(probeClients); // probe clients reuse, reconnect nahi
    confirmHostRoom(false);
    setConnStatus('');
    ensurePeer(()=>{if(_probeToken===createProbeToken&&inRoom&&isHost)startHostPeer(0)},()=>{ /* audit: lib-load callback purani room se nayi room me duplicate peer/toast na laye */
      if(_probeToken!==createProbeToken||!inRoom||!isHost)return;
      setRoomBusy(false);setConnStatus('');
      toast('Connection library failed to load — check your internet connection')});
  },undefined,_snap?hostEpoch:null);_createProbe(); /* BUILD 313 */
}
function probeExistingHost(code,token,cb,waitMs,restoreEpoch){ /* BUILD 313 restoreEpoch: apni purani retained heartbeat ignore */
  let done=false,clients=[],_subCount=0; /* audit: probe inconclusive (ek bhi broker subscribe nahi) vs conclusive no-host alag batao */
  /* BUILD 75: probe pehle connect+subscribe ke baad 1s aur rukta tha,
     phir host saare broker dobara connect karta tha. Ab retained
     heartbeat ke liye 400ms kaafi hai (subscribe ke turant baad aata
     hai; der se aaye to host-heartbeat handler demote kar dega), hard
     cap 3s se 1.8s, aur not-found par clients host ko mil jate hain. */
  const finish=found=>{
    if(done)return;done=true;
    if(found||(token>0&&token!==createProbeToken)){
      clients.forEach(c=>{try{c.end(true)}catch(e){}});cb(found,undefined,_subCount);
    }else cb(false,clients,_subCount);
  };
  ensureMqtt(()=>{
    if(token>0&&token!==createProbeToken){finish(false);return}
    const base='dg2drawguess/room/'+String(code).toLowerCase();
    /* BUILD 233: pehle broker ke subscribe hote hi not-found timer
       chal padta tha — host heartbeat retained sirf dusre broker par
       ho aur wo broker der se jude to probe false-negative dekar
       invite join / reload-rejoin ko chup-chaap home bhej deta tha
       (live test me 3 me se 2 invite join fail). Ab not-found tabhi
       jab SAARE broker subscribe ho chuke hon + wait; jo broker kabhi
       na jude uske liye hard cap neeche hai.
       audit: ek broker (8084) kabhi subscribe hi na kare to har probe
       hard cap (wait+3s) tak atka rehta tha, join me do probe = ~9s
       'timeout' lagta tha. Ab har naye subscribe par not-found timer
       waitMs se dobara chalta hai (retained heartbeat subscribe ke
       turant baad aata hai, der se judne wala broker timer badha dega)
       aur hard cap waisa hi hai — atka broker probe nahi rokega. */
    const subscribed=new Set();let _nfTimer=null,_firstSub=0; /* BUILD534 ek broker ke reconnect subscribe gin kar baaki broker check hue bina no-host bol deta tha */
    clients=mqttConnectAll(client=>{
      client.subscribe(base+'/host',{qos:1},err=>{
        if(err||done)return;
        subscribed.add(client);_subCount=subscribed.size;
        /* BUILD594 pehla broker subscribe + waitMs par hi no-host bol deta tha, chahe host wala broker abhi juda hi na ho (room does-not-exist / duplicate host). Deadline pehle subscribe+waitMs, late broker ko capped grace. */
        const _now=Date.now();if(!_firstSub)_firstSub=_now;
        const _dl=Math.max(_firstSub+(waitMs||400),Math.min(_now+400,_firstSub+(waitMs||400)+1500));
        clearTimeout(_nfTimer);_nfTimer=setTimeout(()=>finish(false),Math.max(0,_dl-_now));
      });
      if(client._dgProbeBound)return;client._dgProbeBound=true;
      client.on('message',(topic,payload)=>{
        try{
          if(done||topic!==base+'/host'||!payload||payload.length>65536)return; /* audit: heartbeat chhota hota hai, huge retained payload parse band */ /* BUILD495 to-host forged heartbeat knownHostEpoch poison band; audit: probe clients host banne ke baad bhi handler zinda tha, to-host/host suffix se epoch poison hota tha */
          const env=JSON.parse(payload.toString());
          const m=env&&env.msg;
          if(m&&m.type==='host-heartbeat'&&m.instanceId!==myInstanceId&&isFinite(Number(m.ts))&&Date.now()-Number(m.ts)<20000&&Number(m.ts)<=Date.now()+5000&& /* audit: future-ts retained heartbeat dead room ko existent dikhati thi */
             !(restoreEpoch!=null&&(m.epoch||0)<restoreEpoch&&normalizeShortCode(m.friendCode||'')===normalizeShortCode(friendCode))){ /* BUILD 313 apni heartbeat par 20s guest detour; migrated host (epoch zyada) phir bhi found */
            /* BUILD 153: existing host ka epoch yaad rakho, warna creator
               ka takeover epoch purane host se kam reh jata tha aur
               creator khud guest ban jata tha. */
            if(isFinite(Number(m.epoch))&&Number(m.epoch)>knownHostEpoch)knownHostEpoch=Math.min(1000000000,Number(m.epoch)); /* audit: huge probe epoch knownHostEpoch poison */
            finish(true);
          }
        }catch(e){}
      });
    },()=>finish(false));
    setTimeout(()=>finish(false),(waitMs||400)+3000);
  },()=>finish(false));
}
function startHostPeer(attempt){
  if(!inRoom||intentionalLeave||!isHost)return;
  if(peer&&!peer.destroyed)return; /* audit: duplicate lib-load/promote callback dusra Peer bana deta tha (retry paths pehle destroy karte hain) */
  const p=new Peer(roomPeerId(roomCode),PEER_CONFIG);peer=p;
  clearTimeout(hostOpenTimer);
  hostOpenTimer=setTimeout(()=>{
    if(peer!==p||roomConfirmed||!inRoom||intentionalLeave)return;
    /* Broker open hi nahi hua: fresh peer se retry, Creating par atka nahi. */
    try{p.destroy()}catch(e){}
    if(mqttHostReady){confirmHostRoom(true);return}
    /* Room ID hamesha same: timeout par bhi usi code se retry, code
       badal kar naya room kabhi nahi. User chahe to khud leave kare. */
    if(!roomConfirmed)startHostPeer(attempt+1);
  },8000);
  p.on('open',id=>{
    if(peer!==p)return;
    const _me=state?playerById(myId):null;if(_me){_me.voiceId=id;if(roomConfirmed)broadcastState()}
    if(roomConfirmed){setConnStatus('');return} // MQTT/local pehle confirm: host ID stable, peer sirf backup listener
    myId=id;
    confirmHostRoom(false);
  });
  p.on('connection',conn=>{if(p._dgStale){try{conn.close()}catch(e){}return}hostOnConnection(conn)}); /* audit: delayed-destroy purana peer nayi room me purane guest ka join na le */
  p.on('call',call=>{if(p._dgStale){try{call.close()}catch(e){}return}answerVoice(call)});
  p.on('disconnected',()=>{if(peer===p&&inRoom&&!intentionalLeave){
    setConnStatus('🔄 Reconnecting…');try{p.reconnect()}catch(e){}
    setTimeout(()=>{if(peer===p&&!p.disconnected)setConnStatus('')},3000)}});
  p.on('error',e=>{
    if(peer!==p)return;
    lastPeerError=(e&&e.type)||'unknown';
    if(roomConfirmed&&!(e&&e.type==='unavailable-id'))return; // code/UI kabhi mat badlo
    try{console.warn('[dg] host peer error',lastPeerError)}catch(_){}
    if(e&&e.type==='unavailable-id'){
      /* Mohit ka rule: har person ki room ID hamesha SAME (UID se bani).
         Purani session room ID pakde hai to code KABHI mat badlo —
         usi code par retry karte raho jab tak purani session chhode.
         (MQTT host parallel me confirm kar de to ye peer sirf backup hai.) */
      /* BUILD 63: retry churn band — kuch try ke baad PeerJS backup
         chhod do, MQTT (443 broker) primary transport hai. Code
         phir bhi wahi rehta hai, lobby local-confirm se khul jayegi. */
      /* BUILD 469: 8 try ke baad hamesha ke liye chhod dene se purani
         session ke ID chhodne ke baad bhi PeerJS guest/voice kabhi
         wapas nahi aata tha. Ab 20s slow retry (churn nahi). */
      const delay=attempt>=8?20000:Math.min(8000,1000+attempt*1000);
      {const _rc=roomCode;setTimeout(()=>{if(peer!==p||roomCode!==_rc)return;try{p.destroy()}catch(_){}if(inRoom&&isHost&&!intentionalLeave)startHostPeer(Math.min(attempt+1,8))},delay);} /* BUILD 472 stale retry nayi room me duplicate peer nahi */
    }else if(e&&['network','server-error','socket-error','socket-closed'].includes(e.type)){
      setConnStatus('🔄 Reconnecting…');
      setTimeout(()=>{try{if(peer===p&&isHost&&inRoom&&!intentionalLeave&&p.disconnected)p.reconnect()}catch(_){}},1000); /* audit: leave ke baad purana host peer reconnect hokar room id rok leta tha, nayi room unavailable-id par atakti thi */
    }else{setRoomBusy(false);toast('Connection problem: '+((e&&e.type)||'unknown'))}
  });
}
let joinProbeSeq=0;let _joinChecking=false;
function cancelJoinCheck(){if(!_joinChecking)return;_joinChecking=false;joinProbeSeq++;_createReclaim=false;_reclaimJoinPending=false;_reclaimRoom='';setRoomBusy(false);toast('Join cancelled')} /* BUILD 405 Checking ke dauran panel band/Options = cancel, probe baad me room me na kheenche */ /* audit: cancel ke baad stale reclaim pending agle manual join me host na cheene */
function joinRoom(code){
  if(roomActionBusy){toast('Please wait…');return}
  if(!ensureName())return;
  const clean=extractRoomCode(code); /* BUILD 330 */
  if(!isShortCode(clean)){toast('Enter the 5-character room code or invite link');return}
  const _isOwnRoomCode=clean===roomCodeForUid(friendCode)||(()=>{try{const _o=store.get('ownRooms',[]);return Array.isArray(_o)&&_o.includes(clean)}catch(e){return false}})(); /* BUILD526 creator room hamesha exist: ownRooms wala code bhi apna room, UID badal jaye tab bhi not-exist nahi */
  if(_isOwnRoomCode&&(!demotingHost||_mirrorDemote)){ /* BUILD616 mirror-demote override-UID guest branch me na jaye */
    /* Apna code Join Friend se dala: room pehle se chal raha hai (dusri
       tab/device par host hai) to guest bankar join karo, host bankar
       pehli tab ko kick mat karo. Room band hai to creator host bano. */
    /* BUILD 192: heartbeat probe par bharosa nahi (broker subset alag
       ho to retained heartbeat miss ho jata tha aur tab host bankar
       pehli tab ko kick kar deti thi). Pehle guest bankar join try
       karo; 8s me host na mile (room band hai) tab creator host bano.
       BUILD 232: guest override UID mat do — har nayi tab ko random
       UID milne se host use naya player samajh leta tha aur same
       naam ki duplicate row (0 pts) ban jati thi, game desync hota
       tha. Asli UID se join karo: host mirror-dedupe (BUILD 153)
       dusri row nahi banayega, aur migrated host ke room me creator
       apni purani row/score reclaim karega. */
    joinFriendCodeOverride='';
    if(_mirrorDemote)createIntent=true; /* BUILD616 demote par Joining countdown/empty lobby flash nahi, lobby hi dikhe (payload createIntent _createReclaim se hai, false hi jayega) */
    startJoinRoom(clean);
    if(_mirrorDemote)isMirrorTab=true; /* BUILD616 join payload mirror:true, naya host reclaim loop na kare */
    /* BUILD 209: 8s me join confirm na ho to seedha host mat bano —
       host chal raha ho lekin join confirm der se aaye (mid-game/
       broker delay) to ye tab dusra host bankar asli host ko 'newer
       tab' kick kar deti thi aur room do hisso me bant jata tha.
       Pehle heartbeat probe karo: host zinda hai to guest bankar
       wait/retry karte raho, host sirf tab bano jab probe ko bhi
       koi host na mile (room sach me band hai). */
    const _ojg=_joinGen; /* audit: leave+rejoin same code par purana 8s fallback naye join ko beech me host bana deta tha */
    let _ocRetry=0;const _ownCodeFallback=()=>{
      if(_ojg!==_joinGen||!inRoom||isHost||roomConfirmed||intentionalLeave||roomCode!==clean)return;
      probeExistingHost(clean,-(++joinProbeSeq),(found,probeClients,subCount)=>{
        if(probeClients)probeClients.forEach(c=>{try{c.end(true)}catch(e){}});
        if(_ojg!==_joinGen||!inRoom||isHost||roomConfirmed||intentionalLeave||roomCode!==clean)return;
        if(found){setTimeout(_ownCodeFallback,8000);return}
        if(!subCount&&_ocRetry<2){_ocRetry++;setTimeout(_ownCodeFallback,4000);return} /* BUILD594 inconclusive par seedha host = duplicate host risk */
        setRoomBusy(false);createRoom(roomCode,{restore:true}); /* BUILD 309 refresh-restore snapshot wipe ho jata tha */
      },1600);
    };
    setTimeout(_ownCodeFallback,8000);
    return;
  }
  /* BUILD 226: demote hokar guest bante waqt override UID mat mitao —
     pehle yahi clear hone se promoted guest creator ke UID se mirror
     bankar join hota tha (player row nahi banti thi, room 1/8 atka
     rehta tha / tab home chali jati thi). Apne code par stored guest
     UID wapas lao taaki wahi distinct player bankar rejoin ho. */
  if(demotingHost){
    if(clean===roomCodeForUid(friendCode)&&
       (!isNumericUid(joinFriendCodeOverride)||joinFriendCodeOverride===friendCode)){
      try{joinFriendCodeOverride=sessionStorage.getItem('dg2_guestUid_'+clean)||''}catch(e){}
      if(!isNumericUid(joinFriendCodeOverride)||joinFriendCodeOverride===friendCode){
        joinFriendCodeOverride=randNumericUid();
        try{sessionStorage.setItem('dg2_guestUid_'+clean,joinFriendCodeOverride)}catch(e){}}
    }
    startJoinRoom(clean);return}
  joinFriendCodeOverride='';
  /* Room exist hi nahi karta to Joining screen nahi dikhayenge:
     pehle host heartbeat probe, na mile to seedha home. */
  const seq=++joinProbeSeq;_joinChecking=true; /* BUILD 405 */
  /* BUILD 249: probe ~6-7s leta hai, 'Checking' toast 3.2s me gayab
     hokar dialog khaali/idle lagta tha — user dobara Join dabata tha.
     Probe ke dauran button busy + toast poori der dikhe. */
  setRoomBusy(true,'Checking…');
  if(!_createReclaim&&!createIntent)toast('Checking the room…',9000); /* BUILD 357 */
  /* BUILD 233: ek probe miss par seedha home mat bhejo — dusra probe
     bhi chalao (broker subset/der se connect par pehla miss ho sakta
     hai). Dono miss hon tabhi room nonexistent mano. */
  const _probeJoin=attempt=>{
    probeExistingHost(clean,-seq,(found,probeClients,subCount)=>{
      if(probeClients)probeClients.forEach(c=>{try{c.end(true)}catch(e){}});
      if(seq!==joinProbeSeq)return;
      if(found){_joinChecking=false;setRoomBusy(false);startJoinRoom(clean)}
      else if(!subCount){/* audit: ek bhi broker subscribe nahi hua = probe inconclusive, room nonexistent sabit nahi — PeerJS se host mil sakta hai, seedha join try karo (45s deadline error dega); pehle MQTT band network par har join 'room does not exist' timeout hota tha */
        _joinChecking=false;setRoomBusy(false);startJoinRoom(clean)}
      else if(attempt<2)_probeJoin(attempt+1);
      else{_joinChecking=false;_createReclaim=false;_reclaimJoinPending=false;_reclaimRoom='';setRoomBusy(false);/* audit: probe fail ke baad stale reclaim agle join me na ghuse */
        /* BUILD 251: galat/nonexistent code Join input me pre-filled reh
           jata tha — dobara Join kholo to wahi galat code dikhta tha.
           Fail par input clear (Recent chip waisa hi rahega). */
        const _ji=$('joinCodeInput');if(_ji)_ji.value='';
        clearRoomUrlParam();
        if(quickPlayFallback())return; /* BUILD 286 */
        {const _ownF=(()=>{try{const _o=store.get('ownRooms',[]);return Array.isArray(_o)&&_o.includes(clean)}catch(e){return false}})();if(_ownF||clean===roomCodeForUid(friendCode)){createRoom(clean,{restore:true});return}} /* BUILD526 creator room dead ho to host recreate, not-exist kabhi nahi */
        toast('This room does not exist — taking you home',4500);showScreen('home',false)}
    },1600);
  };
  _probeJoin(1);
}
/* BUILD 474: refresh par purani conn/lastSeen zinda hone se host
   already-open reject karta tha aur leaveRoom active session clear
   karke home bhej deta tha. Ab ~35s backoff retry (1.5/3/6/8s),
   active session preserve, Cancel/leave par retry band. */
function _scheduleAoRetry(code){
  if(!code||intentionalLeave)return false;
  const now=Date.now();
  if(!_aoRetry||_aoRetry.code!==code){
    _aoRetry={code:code,until:now+35000,attempt:0,timer:null,hardTimer:null};
    const _r=_aoRetry;
    _r.hardTimer=setTimeout(()=>{if(_aoRetry!==_r||roomConfirmed||intentionalLeave)return;_clearAoRetry();quickPlayJoining=false;quickPlayQueue=[];leaveRoom(true);screenStack=[];showScreen('home',false);toast('This room is already open in another tab')},50000);
  }
  if(now>=_aoRetry.until)return false;
  if(_aoRetry.timer)return true; /* dual-transport duplicate reject: ek hi retry */
  _aoRetry.attempt++;
  const _r=_aoRetry,_delay=Math.min(4000,1000*Math.pow(2,_r.attempt-1)); /* BUILD632 retry jaldi: 1/2/4s, Joining zyada der khaali na rahe */
  _r.timer=setTimeout(()=>{if(_aoRetry!==_r||intentionalLeave||roomConfirmed)return;_r.timer=null;
    const _sess=loadActiveRoomSession();
    setRoomBusy(false);
    _aoRetrying=true;try{startJoinRoom(code)}finally{_aoRetrying=false}
    if(_sess&&normalizeShortCode(_sess.code)===code){try{sessionStorage.setItem('dg2_activeRoom',JSON.stringify(_sess))}catch(e){}}
    else saveActiveRoomSession(false);
  },_delay);
  setConnStatus('🔄 Room already open — retrying…');setRoomBusy(true,'Joining…');
  const _jt=$('joiningText');if(_jt)_jt.textContent='Joining room '+code+'…';
  return true;
}
function startJoinRoom(code){
  if(roomActionBusy){toast('Please wait…');return} /* BUILD 469 busy/identity/code fail par reclaim consume na ho, retry par creator host-reclaim kho jata tha */
  if(!ensureName())return;
  code=extractRoomCode(code); /* BUILD 330 */
  if(!isShortCode(code)){toast('Enter the 5-character room code or invite link');return}
  if(_reclaimJoinPending&&code===_reclaimRoom)_reclaimJoinPending=false;else{_createReclaim=false;_reclaimJoinPending=false;_reclaimRoom=''} /* BUILD 338 purana _createReclaim manual/QP join me host na cheene */ /* audit: reclaim sirf usi room ke join par, dusri room par stale pending saaf */
  if(!demotingHost&&!_createReclaim)createIntent=false; /* BUILD614 creator reclaim join par Joining countdown/empty lobby nahi, lobby hi dikhe */
  leaveRoom(true);intentionalLeave=false;
  roomCode=code;isHost=false;inRoom=true;reconnectAttempts=0;
  roomConfirmed=false;joinStartedAt=Date.now();state=null;peerUnavailableCount=0;_lastBackupSeq=0;hostBackup=null; /* nayi room ka backup seq purani room se chhota ho sakta hai */
  myId='';isMirrorTab=false;actions=[];redoStack=[];lastHostPong=0;lastStateSeq=0;lastActionsSeq=0;clearCanvasLocal();
  hostEpoch=0;knownHostEpoch=0;hostLostSince=0;migrationTargetEpoch=0;
  enterGameUI();setRoomConfirmed(false);
  $('lobbyPanel').classList.toggle('hidden',!createIntent);
  $('canvasWrap').classList.add('hidden');
  /* BUILD 193: purani game ki stale UI joining screen ke peeche dikhti
     thi (DRAW THIS + secret word, round, timer, tools). Join shuru
     hote hi sab reset karo — naya state aane par renderState bhar dega. */
  $('hintLabel').textContent='WAITING';
  $('hintText').textContent='Waiting for players';
  $('timerText').textContent=fmtTimer(0);
  $('roundText').textContent='Waiting';
  $('toolbar').classList.add('hidden');
  $('overlay').classList.add('hidden');renderOverlay._sig=null;
  {const sb=$('secretWordBanner');if(sb)sb.classList.add('hidden')}
  {const rb=document.querySelector('.rate-box');if(rb)rb.style.display='none'}
  $('playersList').innerHTML='<div class="player-row joining-row"><span class="p-name">Joining…</span></div>';$('playerCount').textContent='…'; /* BUILD632 Joining par player list bilkul khaali na dikhe */renderState._psig=null;renderState._prevRankIdx={};
  const jt=$('joiningText');if(jt)jt.textContent='Joining room '+code+'…';
  $('lobbyStatus').textContent=createIntent?'Waiting for players…':'Joining room '+code+'…';
  setRoomBusy(true,'Joining…');setConnStatus('Joining room…');
  startJoinProgress(code);
  /* HARD DEADLINE: join 45s se zyada kabhi atka nahi rahega — ya join
     hoga ya saaf error. Ye timer koi retry reset nahi karta. */
  clearTimeout(joinDeadlineTimer);
  joinDeadlineTimer=setTimeout(function _joinDeadline(){
    if(inRoom&&!isHost&&!roomConfirmed&&!intentionalLeave){
      if(_aoRetry&&_aoRetry.code===roomCode)return; /* BUILD 474 retry chal raha hai, deadline home na bheje */
      if(lastHostPong&&Date.now()-lastHostPong<10000&&joinStartedAt&&Date.now()-joinStartedAt<180000){joinDeadlineTimer=setTimeout(_joinDeadline,15000);return} /* BUILD502 host zinda, deadline rearm 3min cap */
      setConnStatus('');setRoomBusy(false);
      leaveRoom(true);
      if(quickPlayFallback())return; /* BUILD 286 */
      toast('Could not join the room — check the code, or make sure the host is in the room.');
      showScreen('home',false);
    }
  },45000);
  /* MQTT data transport turant parallel (PeerJS ke saath race, host
     dedupe karta hai) — ek transport atke to dusra join kar dega. */
  startMqttGuest();
  {const _jg=_joinGen,_rc=code;ensurePeer(()=>{if(_jg===_joinGen&&roomCode===_rc&&inRoom&&!isHost)startGuestPeer()},()=>{ /* audit: purani room ka lib-load callback nayi room me duplicate peer/toast na laye */
    if(_jg!==_joinGen||roomCode!==_rc||!inRoom||isHost)return;
    setRoomBusy(false);setConnStatus('');
    toast('Connection library failed to load — check your internet connection')});}
}
function startGuestPeer(){
  if(!inRoom||intentionalLeave||isHost)return;
  if(peer&&!peer.destroyed)return; /* audit: duplicate lib-load callback dusra Peer bana deta tha */
  const p=new Peer(PEER_CONFIG);peer=p;
  p.on('open',id=>{if(peer!==p)return;if(!myId)myId=id;connectToHost(true);if(roomConfirmed&&hostConn&&hostConn.open){try{hostConn.send({type:'mic',on:micOn,voiceId:id})}catch(e){}}});
  p.on('disconnected',()=>{
    if(peer===p&&inRoom&&!intentionalLeave){setConnStatus('🔄 Reconnecting…');
      try{p.reconnect()}catch(e){scheduleGuestReconnect()}}
  });
  p.on('call',call=>{if(p._dgStale){try{call.close()}catch(e){}return}answerVoice(call)}); /* audit: purani room ki voice call nayi room me answer na ho */
  p.on('error',e=>{
    if(peer!==p)return;
    if(e&&e.type==='peer-unavailable'){
      /* BUILD 406: voice call ka peer-unavailable host-data failure nahi —
         sirf pending host connect par hi data reconnect churn karo. */
      if(!(peerGuestConn&&peerGuestConn._dgConnecting&&!peerGuestConn.open))return;
      peerGuestConn._dgConnecting=false;try{peerGuestConn.close()}catch(_){}
      if(hostConn===peerGuestConn)hostConn=mqttGuestConn;peerGuestConn=null;
      peerUnavailableCount++;
      lastPeerError='peer-unavailable';
      /* PeerJS retry hamesha schedule karo — MQTT chal raha ho tab bhi.
         Pehle MQTT active hote hi PeerJS path hamesha ke liye band ho
         jaata tha, isliye MQTT fail = join fail. */
      if(inRoom&&!intentionalLeave)scheduleGuestReconnect();
    }else if(e&&['network','server-error','socket-error','socket-closed'].includes(e.type)){
      if(inRoom&&!intentionalLeave){setConnStatus('🔄 Reconnecting…');scheduleGuestReconnect()}
    }else toast('Connection problem: '+((e&&e.type)||'unknown'));
  });
}
function _otherWinnerFresh(conn){ /* BUILD552 winner transport zinda ho to der se khula loser transport confirm-join bhejkar host row chheen leta tha; phir state loser-filter me girta, guess host par drop hota aur dono transport ping-pong switch karte rehte the. Loser idle fallback rahega — stale-heal/migration use explicit _sendJoin se jagayega. */
  return !!(roomConfirmed&&hostConn&&hostConn!==conn&&hostConn.open&&!hostConn._closed&&!hostLostSince&&!(migrationTargetEpoch>knownHostEpoch)&&Math.max(lastStateAt||0,lastHostPong||0)&&Date.now()-Math.max(lastStateAt||0,lastHostPong||0)<12000)}
function onHostConnOpen(conn,first){
  if(!inRoom||intentionalLeave||conn._dgStale||conn._closed)return; /* BUILD648 leave ke baad khula delayed transport join/session resurrect na kare */
  const _loserIdle=_otherWinnerFresh(conn); /* BUILD552 lastHostPong reset se pehle pakdo, warna loser khud ko fresh winner samjhega */
  /* BUILD 378 election/migration ke dauraan MQTT subscribe par ye reset
     host wapas aaya jaisa lagta tha — election cancel, ~75s freeze.
     Asli host hoga to pong/state se lastHostPong khud fresh hoga. */
  if(!hostLostSince&&!_loserIdle)lastHostPong=Date.now();
  setConnStatus('');setRoomBusy(false);
  const sendJoin=confirm=>{try{conn.send({type:'join',name:myName,avatar:cleanAvatar(avatar),friendCode:effectiveFriendCode(),ownRoom:(()=>{try{const _o=store.get('ownRooms',[]);return !!_createReclaim&&Array.isArray(_o)&&_o.includes(roomCode)}catch(e){return false}})() /* BUILD497 manual/QP stale ownRoom reclaim band */,createIntent:!!(_createReclaim||_reclaimIntent),legacyCode:joinFriendCodeOverride?(roomCode===roomCodeForUid(friendCode)?friendCode:undefined):(legacyFriendCode||undefined) /* BUILD938 apne room me override guest asli UID legacy me bheje: host use creator row me merge/mirror kare, Host+You duplicate row aur drawer-check fail band. Dusre ke room me BUILD645 waisa hi alag player */ /* BUILD645 override guest asli UID legacy me bhejne se host use mirror/duplicate samajhta tha, dusra phone alag player join nahi hota tha */ /* BUILD637 override guest row host ko apni asli UID bataye, duplicate dedupe/mirror ho sake */,sessionId:mySessionId,instanceId:myInstanceId,mirror:!!isMirrorTab&&!_reclaimIntent /* BUILD628 active mirror reclaim mirror-flag ke peeche na atke */ /* BUILD558 mirror tab migration-reconnect par creator-reclaim se host na cheene */,confirm:!!confirm,mic:micOn,deafened:deafened,voiceId:(peer&&peer.id)||'',reconnect:!first})}catch(e){}};
  conn._sendJoin=sendJoin;
  if(!_loserIdle)sendJoin(roomConfirmed); // reconnect par confirm: host row isi conn par switch kare; BUILD552 zinda winner ho to loser join nahi bhejega
  if(!isMirrorTab)saveActiveRoomSession(false); /* BUILD628 mirror conn-open shared host session na bigade */
  if(first)$('lobbyStatus').textContent='Joining room…';
  /* Join confirm (host state) aane tak har 1.2s dobara bhejo (BUILD 75,
     pehle 3s — pehla join kho jaye to guest 3s khada rehta tha),
     connection todo mat — host der se subscribe kare ya broker subset
     alag ho, join phir bhi pahunch jayega. 45s deadline final error. */
  clearInterval(conn._joinTimer);
  conn._joinTimer=setInterval(()=>{
    if((roomConfirmed&&state)||!inRoom||intentionalLeave||conn._closed){clearInterval(conn._joinTimer);return} /* BUILD 420 joined mil gaya par host-migrate kho gaya to resend band, creator blank lobby me atka */
    if(_otherWinnerFresh(conn))return; /* BUILD552 joined aaya par state der se aaye to loser resend winner row na chheene; winner mare to 12s baad resend khud chalega */
    sendJoin(false);
  },1200);
}
function winTransport(conn){
  /* Pehla transport jo host ka joined/state laaye wahi winner; dusra
     band. Winner se confirm-join bhejo taaki host apni row isi
     connection par rakhe. */
  hostConn=conn;
  if(conn._myId)myId=conn._myId;
  clearInterval(conn._joinTimer);
  const loser=conn===mqttGuestConn?peerGuestConn:mqttGuestConn;
  if(loser&&loser!==conn){clearInterval(loser._joinTimer);try{loser.close()}catch(e){}}
  if(conn!==mqttGuestConn){
    mqttGuestClients.forEach(c=>{try{c.end(true)}catch(e){}});mqttGuestClients=[];
    mqttGuestActive=false;mqttGuestTried=false;
  }
  if(conn._sendJoin)conn._sendJoin(true);
  setRoomConfirmed(true);setConnStatus('');setRoomBusy(false);
}
function connectToHost(first){
  /* MQTT ke saath ASAL parallel race: pehle wala code MQTT active hote
     hi PeerJS ko hamesha rok deta tha, isliye ek transport fail matlab
     poora join fail. Ab dono chalte hain, pehle confirm wala jeet-ta hai. */
  if(!peer||!inRoom||intentionalLeave||isHost)return;
  if(peerGuestConn&&(peerGuestConn.open||peerGuestConn._dgConnecting))return;
  if(peer.disconnected){try{peer.reconnect()}catch(e){}}
  let conn;
  try{conn=peer.connect(roomPeerId(roomCode),{reliable:true})}catch(e){scheduleGuestReconnect();return}
  peerGuestConn=conn;conn._dgConnecting=true;conn._myId=peer.id;
  if(!hostConn||hostConn._closed||!hostConn.open)hostConn=conn;
  let opened=false;const _cGen=_joinGen,_cRoom=roomCode; /* audit: purani room ka connect-timeout nayi room me spurious reconnect na chalaye */
  const timer=setTimeout(()=>{
    conn._dgConnecting=false;
    if(_cGen!==_joinGen||roomCode!==_cRoom)return;
    if(!opened&&inRoom&&!intentionalLeave){try{conn.close()}catch(e){}
      if(peerGuestConn===conn)peerGuestConn=null;
      if(hostConn===conn)hostConn=mqttGuestConn;
      scheduleGuestReconnect()}
  },5000);
  conn.on('open',()=>{
    opened=true;conn._dgConnecting=false;clearTimeout(timer);
    onHostConnOpen(conn,first);
  });
  conn.on('data',data=>guestOnData(data,conn)); /* audit: pong guestOnData ke whitelist/filter ke baad hi */
  conn.on('close',()=>{
    conn._dgConnecting=false;clearTimeout(timer);clearInterval(conn._joinTimer);
    const wasCurrent=hostConn===conn;
    if(peerGuestConn===conn)peerGuestConn=null;
    if(wasCurrent)hostConn=(mqttGuestConn&&mqttGuestConn.open&&!mqttGuestConn._closed)?mqttGuestConn:null;
    if(inRoom&&!intentionalLeave&&wasCurrent){setConnStatus('🔄 Reconnecting…');scheduleGuestReconnect()}
  });
  conn.on('error',()=>{
    conn._dgConnecting=false;clearTimeout(timer);
    if(peerGuestConn===conn&&!opened)peerGuestConn=null;
    if(inRoom&&!intentionalLeave&&!opened)scheduleGuestReconnect();
  });
}
function scheduleGuestReconnect(){
  if(!inRoom||intentionalLeave||isHost||reconnectTimer)return;
  if(!roomConfirmed&&joinStartedAt&&(Date.now()-joinStartedAt>45000)&&!(lastHostPong&&Date.now()-lastHostPong<10000&&Date.now()-joinStartedAt<180000)&&!(_aoRetry&&_aoRetry.code===roomCode)){ /* BUILD502 host zinda ho to join deadline na mare, 3min cap */
    setConnStatus('');setRoomBusy(false);
    toast('Room not found — check the code, or host may have left.');
    quickPlayJoining=false;quickPlayQueue=[]; /* BUILD 382 home exit par stale QP flag agla manual join hijack karta tha */
    leaveRoom(true);showScreen('home',false);
    return;
  }
  if(reconnectAttempts>=40&&roomConfirmed&&!(lastHostPong&&Date.now()-lastHostPong<75000) /* BUILD 401 election 35s+rank delay se pehle guest home girta tha */){ /* BUILD 312 host zinda hai to lobby guest home nahi */
    setConnStatus('');setRoomBusy(false);
    toast('Room not found — check the code, or host may have left.');
    quickPlayJoining=false;quickPlayQueue=[]; /* BUILD 382 home exit par stale QP flag agla manual join hijack karta tha */
    leaveRoom(true);showScreen('home',false);
    return;
  }
  reconnectAttempts++;
  const delay=Math.min(2000,400*Math.pow(1.5,reconnectAttempts-1));
  setConnStatus('🔄 Reconnecting…');
  reconnectTimer=setTimeout(()=>{reconnectTimer=null;
    if(!mqttGuestActive)startMqttGuest(true);
    connectToHost(false)},delay);
}
/* BUILD 155: invite URL ka ?room= home/leave ke baad address bar me reh
   jata tha, isliye page reload karte hi init() usi room me dobara join
   kar deta tha jise user chhod chuka tha (ya jo exist hi nahi karta).
   Room chhodte hi param hata do; reload-rejoin active session se hota hai. */
function clearRoomUrlParam(){
  try{
    const u=new URL(location.href);let _changed=false;
    [...u.searchParams.keys()].forEach(k=>{if(k.toLowerCase()==='room'){u.searchParams.delete(k);_changed=true}}); /* BUILD 420 ?rOoM= */
    if(/room[=:\/][A-Za-z0-9]{5}/i.test(u.hash)){u.hash='';_changed=true} /* BUILD 406 #room=/?ROOM= leave ke baad reload-rejoin band */
    if(_changed)history.replaceState(null,'',u.pathname+u.search+u.hash)
  }catch(e){}
}
function leaveRoom(silent){_joinGen++;_seenChangingEpoch=0; /* BUILD484 */const _leaveMirrorWanted=_cleanMirrorWanted([...secretMirrorWanted]); /* BUILD565 migrate payload ke liye clear se pehle capture */
  if(!_aoRetrying)_clearAoRetry(); /* BUILD 474 manual leave/cancel = retry band */
  try{Object.keys(_guessCooldown).forEach(k=>delete _guessCooldown[k]);Object.keys(_secretCooldown).forEach(k=>delete _secretCooldown[k])}catch(e){} /* BUILD 404 cooldown map hamesha badhta rehta tha */
  _secretOffLocal=false;_secretOnLocal=false;window._pendingSecret=null;window._pendingBlueprint=null;window._secretSeen=null; /* audit: pending blueprint agli room me replay na ho */try{secretMirrorConns.clear();secretMirrorWanted.clear()}catch(e){} /* BUILD 477 purani room ka secret mirror nayi room me word leak karta tha */ try{_choosingWaitTries=0;_skipReconnectWait=false;_migrationPendingUntil=0;ratedThisTurn=null;_lastRateAt=0;_lastBackupSeq=0;hostBackup=null;creatorMigratePayload=null;clearTimeout(_kickRecheckTimer)}catch(e){} /* BUILD 477 per-room state agli room me na ghuse */ /* BUILD 392 nayi room me purana Off chipka na rahe */
  try{if(typeof bpHide==='function')bpHide()}catch(e){} /* BUILD 362 purana 6789 blueprint agli room me na aaye */
  try{clearTimeout(_hostSnapTimer);_hostSnapTimer=null;clearTimeout(_profileSyncTimer);clearTimeout(window._cwBc)}catch(e){} /* audit: snapshot/profile/custom-words timer purani room se nayi room me na fire hon */
  try{if(flushTimer){clearTimeout(flushTimer);flushTimer=null}drawing=false;pendingPts=[];lastPt=null;_activePointerId=null;_syncSig='';_syncAt=0;_finalSyncKey=''}catch(e){} /* audit: stroke held karke leave karne par nayi room me drawing=true atka rehta tha, pehla stroke block */
  try{renderState._toolKey=null;renderState._rateKey=null;renderOverlay._chooseFor=null;renderOverlay._winFor=null}catch(e){} /* audit: tool/rate/overlay key same phase+drawer+turnSeq wali nayi room me stale na rahe */
  if(!silent){_createReclaim=false;_reclaimJoinPending=false;_reclaimRoom=''} /* BUILD 338 ek Create ke baad har join host-reclaim na kare (silent internal leave reclaim-join ko na tode) */
  try{clearTimeout(_choosingWaitTimer)}catch(e){} /* BUILD 314 stale reconnect timer nayi game me na ghuse */
  clearTimeout(pendingHostAnnounceTimer);pendingHostAnnounceTimer=null;pendingHostAnnounceFrom=''; // BUILD 239
  clearRoomUrlParam();
  /* Explicit leave/room-closed message pehle flush ho, phir connection
     band ho — turant close karne se message drop ho jata tha aur ghost
     player 15s grace tak room me atka rehta tha. */
  const _oldPeer=peer,_oldHostConn=hostConn,_oldGuestConns=Object.values(guestConns);
  let _sentLeave=false;
  if(inRoom&&isHost&&!demotingHost){
    /* Host migration: room band nahi hoga. Ownership pehle connected
       guest ko full state ke saath do, baakiyon ko naye host se
       reconnect karne ko bolo. Koi guest na ho tabhi room-closed. */
    if(state)rememberScore(state,playerById(myId));
    if(state&&state._creatorReclaiming&&creatorMigratePayload){ /* BUILD563 reclaim freeze me host leave kare to creator + successor dono epoch+1 host ban jate the (split-brain) — creator payload hi migrate hai, baakiyon ko sirf host-changing */
      const _epoch=hostEpoch+1;const _crId=creatorMigratePayload.state&&creatorMigratePayload.state.hostId;
      const _sendCh=()=>{Object.entries(guestConns).forEach(([id,c])=>{if(id!==_crId){try{c.send({type:'host-changing',epoch:_epoch,successorId:_crId});_sentLeave=true}catch(e){}}});
        mirrorConns.forEach(c=>{try{c.send({type:'host-changing',epoch:_epoch,successorId:_crId})}catch(e){}})};
      _sendCh();[600,1300].forEach(d=>setTimeout(()=>{if(!inRoom)_sendCh()},d));
    }else{
    const _succ=state?state.players.filter(p=>!p.host&&p.connected!==false&&guestConns[p.id]&&guestConns[p.id].open&&!guestConns[p.id]._closed&&!kickedKeys.has(p.id)&&!kickedKeys.has(normalizeShortCode(p.friendCode))&&!kickedKeys.has(normalizeShortCode(p.legacyCode))) /* BUILD512 just-kicked successor na bane */.sort((a,b)=>(lastSeenAt[b.id]||0)-(lastSeenAt[a.id]||0))[0]||null:null; /* BUILD503 dead successor (MQTT open stale) ki jagah sabse recent heartbeat wala */
    if(_succ){
      const _epoch=hostEpoch+1;
      const _full=JSON.parse(JSON.stringify(state));
      _full.hostEpoch=_epoch;_full.hostId=_succ.id;
      /* BUILD 222: drawer khud chhod ke gaya hai ye migrate state me
         saaf likho — id matching (peer/mqtt alag id) par bharosa nahi. */
      _full._drawerLeft=!!(playerById(state.drawerId)&&playerById(state.drawerId).host);
      _full.players.forEach(p=>{if(p.id===myId){p.host=false;p.connected=false}else if(p.id===_succ.id){p.host=true;p.connected=true}});
      mirrorConns.forEach(c=>{try{c.send({type:'host-changing',epoch:_epoch,successorId:_succ.id})}catch(e){}}); /* BUILD 311 mirror ko bhi batao */
      const _migMsg={type:'host-migrate',state:_full,actions:actions,actionsSeq:actionsSeq,secretKeys:[...secretRevealKeys].filter(k=>![friendCode,effectiveFriendCode(),normalizeShortCode(friendCode),normalizeShortCode(legacyFriendCode),myId].includes(_secretKeyNorm(k))) /* BUILD565 explicit leave wale host ki apni 12345 key successor ko nahi, rejoin par reveal khud wapas aata tha */,secretEverKeys:[...secretEverKeys],secretMirrorWanted:_leaveMirrorWanted,kickedKeys:[...kickedKeys],pendingBlueprintDrawer:pendingBlueprintDrawer,kickVotes:Object.fromEntries(Object.entries(kickVotes).map(([k,v])=>[k,[...v]])),epoch:_epoch}; /* BUILD 412 */
      const _migConns=Object.entries(guestConns).map(([id,c])=>[c,id===_succ.id?_migMsg:{type:'host-changing',epoch:_epoch,successorId:_succ.id}]);
      const _sendMig=()=>_migConns.forEach(([c,m])=>{try{c.send(m);_sentLeave=true}catch(e){}});
      _sendMig();
      /* BUILD 427 ek hi migrate send transport teardown (250-500ms) me kho
         jaye to successor 35s election tak freeze rehta tha (PTH5U jaisa).
         Teardown delay ke andar 2 baar aur bhejo; duplicate promote guest
         side epoch guard se rukta hai. */
      [600,1300].forEach(d=>setTimeout(()=>{if(!inRoom)_sendMig()},d)); /* BUILD525 leave->turant recreate par purana migrate split-brain band */
    }else if(state&&state.players.some(p=>!p.host)){
      /* BUILD 420 successor conn open na ho/grace guest ho to room-closed se
         poora room mar jata tha (Mohit rule: ownership agle player ko).
         host-changing bhejo, guests election se host banenge. */
      const _epoch=hostEpoch+1;clearHostHeartbeat();
      _oldGuestConns.forEach(c=>{try{c.send({type:'host-changing',epoch:_epoch});_sentLeave=true}catch(e){}});
      mirrorConns.forEach(c=>{try{c.send({type:'host-changing',epoch:_epoch})}catch(e){}});
    }else{
      clearHostHeartbeat();
      _oldGuestConns.forEach(c=>{try{c.send({type:'room-closed'});_sentLeave=true}catch(e){}});
      mirrorConns.forEach(c=>{try{c.send({type:'room-closed'})}catch(e){}}); /* BUILD 311 solo host leave par mirror room resurrect karta tha */
    }
    } /* BUILD563 reclaim-freeze else band */
  }
  else if(inRoom){/* BUILD 306: leave sirf hostConn par jata tha — stale-open transport par kho jaye to drawer ka turn ~40s freeze (PTH5U jaisa). _tabClosing ki tarah teeno transports par bhejo. */
    [...new Set([hostConn,peerGuestConn,mqttGuestConn])].forEach(c=>{if(c&&c.open){try{c.send({type:'leave'});_sentLeave=true}catch(e){}}})}
  setRoomBusy(false);
  if(!silent){const ji=$('joinCodeInput');if(ji)ji.value=''} /* Recent chip leave/fail par gayab nahi hota */
  intentionalLeave=true;createProbeToken++;
  clearTimeout(migrationTimer);migrationTimer=null;stopMigrationReconnect();hostLostSince=0;
  /* BUILD 158: active-room session hamesha clear karo, silent leave par bhi.
     Pehle newer-tab kick / room-not-found (silent leave) ke baad session
     bacha rehta tha, isliye purani tab reload karte hi init() usi room me
     dobara host bankar ghus jati thi (nayi tab ko kick karke). Create/join
     room confirm hote hi session dobara save kar dete hain, isliye asli
     refresh-rejoin par koi asar nahi. */
  clearActiveRoomSession();
  if(!silent)clearHostSnapshot(); /* explicit leave ke baad own-code join purani game snapshot se resurrect na kare (silent internal transition/refresh-restore par snapshot bacha rahe) */
  if(reconnectTimer){clearTimeout(reconnectTimer);reconnectTimer=null}
  Object.values(graceTimers).forEach(t=>clearTimeout(t));graceTimers={};lastSeenAt={};
  setConnStatus('');
  if(typeof cleanupVoice==='function')cleanupVoice();
  [mqttGuestConn,peerGuestConn].forEach(c=>{if(c)clearInterval(c._joinTimer)});
  [..._oldGuestConns,...Object.values(mqttHostConns),...mirrorConns,hostConn,mqttGuestConn,peerGuestConn].forEach(c=>{if(c)c._dgStale=true});if(_oldPeer)_oldPeer._dgStale=true; /* audit: delayed close (1.9s) ke dauraan purani conn/peer ka data nayi room me na aaye */
  guestConns={};mirrorConns=[];hostConn=null;peer=null;peerGuestConn=null;
  clearPublicRoom();roomPublic=false;
  /* Migration/leave message flush hone do, phir MQTT band karo. */
  const _mh=mqttHostClients,_mg=mqttGuestClients;
  mqttHostClients=[];mqttGuestClients=[];mqttHostConns={};mqttHostReady=false;
  mqttGuestActive=false;mqttGuestTried=false;hostViaMqtt=false;mqttGuestConn=null;
  clearTimeout(joinDeadlineTimer);joinDeadlineTimer=null;
  setTimeout(()=>{[..._mh,..._mg].forEach(c=>{try{c.end(true)}catch(e){}})},_sentLeave?2100:500); /* BUILD 427 migrate resend flush */
  const _closeOld=()=>{
    _oldGuestConns.forEach(c=>{try{c.close()}catch(e){}});
    if(_oldHostConn)try{_oldHostConn.close()}catch(e){}
    if(_oldPeer)try{_oldPeer.destroy()}catch(e){}
  };
  if(_sentLeave)setTimeout(_closeOld,1900);else _closeOld(); /* BUILD 427 */
  const was=inRoom;inRoom=false;isHost=false;isMirrorTab=false;_reclaimIntent=false;state=null;actions=[];redoStack=[]; /* BUILD628 stale reclaim intent dusri room me na jaye */
  secretRevealKeys.clear();secretEverKeys.clear();kickedKeys.clear(); /* BUILD513 */kickVotes={};hostBackup=null;_lastBackupHash='';pendingBlueprintDrawer=null;pendingBlueprintConn=null; /* BUILD 310 kick-ban/host-backup/6789 queue dusri room me leak */{const sb=$('secretWordBanner');if(sb)sb.classList.add('hidden')}
  roomConfirmed=false;clearTimeout(joinStateTimer);clearTimeout(hostOpenTimer);stopJoinProgress();
  /* BUILD 335 podium overlay body me fixed tha — Leave/Quit/kick par
     home ke upar atka rehta tha. Overlay + modals band karo. */
  try{const _ov=$('overlay');_ov.classList.add('hidden');_ov.classList.remove('victory');
    const _cw=$('canvasWrap');if(_cw&&_ov.parentElement===document.body)_cw.appendChild(_ov);
    renderOverlay._sig='';['pauseModal','inviteModal','profileModal'].forEach(id=>{const m=$(id);if(m)m.classList.add('hidden')})}catch(e){}
  const jp=$('joiningPanel');if(jp)jp.classList.add('hidden');
  try{$('chatBox').innerHTML='';for(const _k in _chatSameAt)delete _chatSameAt[_k];$('guessInput').value='';$('guessCounter').textContent='0/60'}catch(e){}
  if(was&&!silent)toast('Left the room');
}
$('joinRoomBtn').onclick=()=>{requireIdentity(()=>{joinRoom($('joinCodeInput').value)})};
$('joinCodeInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229)requireIdentity(()=>{joinRoom($('joinCodeInput').value)})}); /* BUILD 406 IME */
/* home menu: PLAY submenu / OPTIONS / HOW TO PLAY */
function closeHomePopups(exceptId){
  if(exceptId!=='playPanel')cancelJoinCheck(); /* BUILD 467 dusra popup khulne par join probe peeche se room me na le jaye */
  const _btn={playPanel:'playBtn',howtoCard:'howtoBtn',recordPanel:'homeRecordBtn'}; /* BUILD 338 dusra popup khulne par aria-expanded stale na rahe */
  ['playPanel','howtoCard','recordPanel'].forEach(id=>{
    if(id!==exceptId){$(id).classList.add('hidden');const _b=$(_btn[id]);if(_b)_b.setAttribute('aria-expanded','false')}});
}
let playView='main',joinDirect=false; /* BUILD728 direct Join ka Back home, friend se aaya Join ka Back Play with Friend */
function showPlayView(view){
  playView=view;
  /* BUILD866 approved PaintWorld Play: main=Quick/Friend PNG,
     friend/join=Create/Join PNG, purana Play PNG hataya */
  {const _im=$('playPanelImg');if(_im)_im.src=view==='main'?'assets/design3-play-866.png':view==='friend'?'assets/design3-play-friend-869.png':'assets/design3-join-871.png';$('playPanel').dataset.view=view}
  $('playMainView').classList.toggle('hidden',view!=='main');
  $('friendPlayView').classList.toggle('hidden',view!=='friend');
  $('joinFriendView').classList.toggle('hidden',view!=='join');
  {const _t=$('playPanelTitle');if(_t)_t.textContent=view==='main'?'Play':view==='friend'?'Play with Friend':'Join Friend'};
  $('playBackArrow').classList.toggle('hidden',view==='main'); /* BUILD597 main view par back arrow nahi (X hai, baaki popup jaisa); friend/join par hi */
  if(view==='join'){setTimeout(()=>$('joinCodeInput').focus(),50)}
}
function closePlayPanel(){
  cancelJoinCheck(); /* BUILD 405 */
  $('playPanel').classList.add('hidden');
  $('playBtn').setAttribute('aria-expanded','false');
  joinDirect=false;showPlayView('main');
}
function togglePlayPanel(){
  if(typeof quickPlaySearching!=='undefined'&&quickPlaySearching)return; /* BUILD866 search ke dauran Play popup dobara khulkar Finding/Join Friend nahi dikhayega */
  const panel=$('playPanel'),open=panel.classList.toggle('hidden')===false;
  if(open){closeHomePopups('playPanel');showPlayView('main')}
  $('playBtn').setAttribute('aria-expanded',String(open));
}
$('playBtn').onclick=togglePlayPanel; /* BUILD849 design3 PNG same size */
$('playBackArrow').onclick=()=>{cancelJoinCheck(); /* BUILD 405 */
  if(playView==='join'&&joinDirect){joinDirect=false;closePlayPanel()}
  else if(playView==='join')showPlayView('friend');
  else if(playView==='friend')showPlayView('main');
  else closePlayPanel();
};
$('playWithFriendBtn').onclick=()=>showPlayView('friend');
['assets/design3-play-866.png','assets/design3-play-friend-869.png','assets/design3-join-871.png'].forEach(u=>{const i=new Image();i.src=u}); /* BUILD867 friend/join PNG preload, click par khaali/purana nahi dikhega */
$('joinFriendBtn').onclick=()=>{joinDirect=false;showPlayView('join')};
$('createInviteBtn').onclick=()=>{
  requireIdentity(()=>{closePlayPanel();createRoom(null,{public:false})}); /* BUILD919 bada toast gaya */
};
$('optionsBtn').onclick=()=>{closeHomePopups();showScreen('settings')}; /* BUILD849 */
$('profileChip').onclick=()=>{openIdentityPopup()};
/* BUILD718 home photo bottom dock: Create/Join/Music wahi existing flow */
$('homeCreateRoomBtn').onclick=()=>$('createInviteBtn').click();
$('homeJoinRoomBtn').onclick=()=>{joinDirect=true;if($('playPanel').classList.contains('hidden'))requireIdentity(()=>{togglePlayPanel();showPlayView('join')});else showPlayView('join')}; /* BUILD724 identity popup ke baad bhi Join view hi khule, main nahi */
$('homeMusicBtn').onclick=()=>$('optionsBtn').click();
function toggleHowto(){
  const card=$('howtoCard'),open=card.classList.toggle('hidden')===false;
  if(open){closeHomePopups('howtoCard');setTimeout(()=>{try{$('howtoClose').focus()}catch(e){}},30)} /* BUILD 318 keyboard focus popup me */
  $('howtoBtn').setAttribute('aria-expanded',String(open));
}
$('howtoBtn').onclick=toggleHowto; /* BUILD849 */
$('howtoClose').onclick=()=>{$('howtoCard').classList.add('hidden');
  $('howtoBtn').setAttribute('aria-expanded','false');try{$('hsHow').focus()}catch(e){}}; /* BUILD 406 hidden button par focus band */
/* ===== Your Record: apni detail, isi device par save ===== */
function myRecord(){let r=store.get('myRecord',{});if(!r||typeof r!=='object'||Array.isArray(r))r={};const n=v=>{v=Math.floor(Number(v));return isFinite(v)&&v>0?v:0};const _ldRaw=(r._ld&&typeof r._ld==='object'&&!Array.isArray(r._ld))?r._ld:null;const _ld=_ldRaw?Object.fromEntries(Object.entries(_ldRaw).slice(-32) /* BUILD537 baseline eviction double-count band */.map(([k,v])=>[k,[n(Array.isArray(v)?v[0]:0),n(Array.isArray(v)?v[1]:0)]])): /* BUILD 420 corrupt _ld NaN se likes wipe */(typeof r._g==='string'&&r._g?{[r._g]:[n(r._l),n(r._d)]}:{});return{games:Math.max(n(r.games),n(r.wins)),wins:n(r.wins),likes:n(r.likes),dislikes:n(r.dislikes),_ld:_ld,_counted:Array.isArray(r._counted)?r._counted.filter(x=>typeof x==='string').slice(-32): /* BUILD 421 _lastPodium late credit double na ho */(typeof r._counted==='string'&&r._counted?[r._counted]:[])} /* BUILD 405 negative/fractional record + do-tab double-count band */} /* BUILD 287 */
function trackMyRecord(s){
  if(!s||!s.players||!myId)return;
  const me=s.players.find(p=>p.id===myId);if(!me)return;
  /* BUILD 421 podium miss (phone lock/Play Again) par Record games/wins kho jata tha */
  if(s.phase!=='podium'&&s._lastPodium&&s._lastPodium.gameId&&String(s._lastPodium.gameId)!==String(s.gameId||'')){
    const _lp=s._lastPodium,_r=myRecord(),_myKey=normalizeShortCode(me.friendCode)||myId;
    if(!_r._counted.includes(String(_lp.gameId))&&((_lp.keys||[]).includes(_myKey)||(_lp.keys||[]).includes(myId)||(_lp.snapshot||[]).some(x=>x.id===myId||(x.friendCode&&me.friendCode&&x.friendCode===me.friendCode)))){
      _r._counted.push(String(_lp.gameId));_r._counted=_r._counted.slice(-32);_r.games+=1;
      const _snap=_lp.snapshot||[];if(_snap.length){const _top=_snap[0].score||0;
        if(_top>0&&_snap.some(x=>(x.score||0)===_top&&(x.id===myId||(x.friendCode&&me.friendCode&&x.friendCode===me.friendCode))))_r.wins+=1}
      store.set('myRecord',_r)}}
  const gid=String(s.gameId||'');if(!gid)return;
  const r=myRecord();let changed=false;
  const _base=r._ld[gid];
  if(!Array.isArray(_base)){r._ld[gid]=[0,0];changed=true} /* BUILD536 away likes baseline me na khoyein */
  {const _base2=r._ld[gid];
    const dl=(me.likes||0)-_base2[0],dd=(me.dislikes||0)-_base2[1];
    if(dl!==0){r.likes=Math.max(0,r.likes+dl);_base2[0]=me.likes||0;changed=true}
    if(dd!==0){r.dislikes=Math.max(0,r.dislikes+dd);_base2[1]=me.dislikes||0;changed=true} /* BUILD 284/405 per-game baseline, do tab ping-pong par likes na khoyein */
  }
  {const _ks=Object.keys(r._ld);if(_ks.length>32){_ks.filter(k=>k!==gid).slice(0,_ks.length-32).forEach(k=>delete r._ld[k]);changed=true}} /* BUILD537 */
  if(s.phase==='podium'&&!r._counted.includes(gid)&&((s.order||[]).includes(myId)||(me.score||0)>0||(s.participantKeys||[]).includes(normalizeShortCode(me.friendCode)||myId)||(s.participantKeys||[]).includes(myId)) /* BUILD 416 */){
    /* BUILD 286/405: podium joiner count nahi; counted list se do-tab double games/wins band */
    r._counted.push(gid);r._counted=r._counted.slice(-32);r.games+=1;
    /* BUILD 317: win frozen podiumSnapshot se — crown/chat/Record ek hi
       winner. Pehle live players max tha: disconnected top-scorer ke
       hote hue crowned winner ko Record win nahi milta tha, aur podium
       par rejoin karne wale departed ko mil jata tha. */
    const _snap=Array.isArray(s.podiumSnapshot)?s.podiumSnapshot:[];
    if(_snap.length){const _top=_snap[0].score||0;
      const _mine=_snap.some(x=>(x.score||0)===_top&&_top>0&&(x.id===myId||(x.friendCode&&me.friendCode&&x.friendCode===me.friendCode)));
      if(_mine)r.wins+=1;}
    else{const _pool=s.players.filter(p=>p.connected!==false&&((s.order||[]).includes(p.id)||(p.score||0)>0||(s.participantKeys||[]).includes(normalizeShortCode(p.friendCode)||p.id)));const top=_pool.length?Math.max.apply(null,_pool.map(p=>p.score||0)):0; /* BUILD 421 overlay/Record winner alag tha */
      if(_pool.some(p=>p.id===myId)&&(me.score||0)>=top&&top>0)r.wins+=1;}
    changed=true;
  }
  if(changed)store.set('myRecord',r);
}
function renderRecord(){
  const r=myRecord();
  $('recordName').textContent=myName||'Player';
  $('recGames').textContent=r.games;$('recWins').textContent=r.wins;
  $('recLikes').textContent=r.likes;$('recDislikes').textContent=r.dislikes;
}
$('homeRecordBtn').onclick=()=>{renderRecord();const p=$('recordPanel'),open=p.classList.toggle('hidden')===false;if(open)closeHomePopups('recordPanel');$('homeRecordBtn').setAttribute('aria-expanded',String(open))}; /* BUILD849 */
$('recordClose').onclick=()=>{$('recordPanel').classList.add('hidden');
  $('homeRecordBtn').setAttribute('aria-expanded','false');try{$('hsRecord').focus()}catch(e){}}; /* BUILD 406 */
$('playPanelClose').onclick=closePlayPanel;
/* BUILD595 bahar tap par home popup band (pehle sirf X/Escape tha,
   popup atka lagta tha). Opener/hotspot/modal/drawer tap chhodo —
   unke apne toggle hain, ek khule to dusra closeHomePopups band kare. */
document.addEventListener('click',e=>{
  const open=['playPanel','howtoCard','recordPanel'].some(id=>!$(id).classList.contains('hidden'));
  if(!open||!e.target.closest)return;
  if(e.target.closest('.d3pop,.design3-popup,.modal,.menu-drawer,#playBtn,#howtoBtn,#homeRecordBtn,#optionsBtn,#hsPlay,#hsHow,#hsRecord,#hsOptions,#menuBtn,#profileChip,#musicBtn,#homeJoinRoomBtn,#homeCreateRoomBtn,#homeMusicBtn'))return; /* BUILD724 Join Room click panel kholte hi isi handler se band ho jata tha (opener exclusion me nahi tha) */
  closePlayPanel();closeHomePopups();
  ['howtoBtn','homeRecordBtn'].forEach(id=>{const b=$(id);if(b)b.setAttribute('aria-expanded','false')});
});
/* BUILD 287: Escape se popup/modal band (pehle sirf dropdown band hota tha) */
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(typeof _qpCancel==='function'&&_qpCancel){_qpCancel();return} /* BUILD 294: Escape Quick Play search cancel kare */
  if(document.querySelector('.glass-select.open'))return; /* dropdown apna Escape khud sambhalta hai */
  let closed=false;
  /* BUILD 293: sirf sabse upar wali layer band ho (pehle ek Escape saare
     stacked modal band kar deta tha) + menuDrawer bhi Escape se band ho
     (pehle sirf bahar click se band hota tha). */
  const _im=$('identityModal');
  if(_im&&!_im.classList.contains('hidden')){closeIdentityPopup();closed=true}
  if(!closed)for(const id of ['profileModal','inviteModal','pauseModal','recordPanel','howtoCard','playPanel','menuDrawer']){
    const el=$(id);if(el&&!el.classList.contains('hidden')){if(id==='playPanel')closePlayPanel(); /* BUILD 410 Escape par join-check cancel bhi ho, probe baad me room me na kheenche */ else el.classList.add('hidden');closed=true;break}}
  if(closed)['playBtn','howtoBtn','homeRecordBtn','menuBtn'].forEach(id=>{const b=$(id);if(b)b.setAttribute('aria-expanded','false')})
  /* BUILD 292: Options screen par Escape kuch nahi karta tha (live test fail) */
  if(!closed){const _ss=$('screen-settings');if(_ss&&!_ss.classList.contains('hidden'))returnFromSettings()}
});
/* BUILD 294: modal focus trap + focus return (aria-modal tha, Tab background me jata tha) */
(function(){let _opener=null,_openEl=null;
  const F='button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
  const vis=el=>el&&!el.classList.contains('hidden')&&el.getClientRects().length>0; /* fixed modal ka offsetParent null hota hai */
  new MutationObserver(()=>{const m=[...document.querySelectorAll('[aria-modal="true"]')].find(vis);
    if(m&&m!==_openEl){const _ae=document.activeElement;if(_ae&&_ae.getClientRects&&_ae.getClientRects().length>0&&!_ae.closest('[aria-modal="true"].hidden'))_opener=_ae;_openEl=m; /* BUILD 406 hidden modal ke andar opener band */const f=m.querySelector(F);if(f)setTimeout(()=>{try{f.focus()}catch(e){}},30)}
    else if(!m&&_openEl){_openEl=null;const _t=(_opener&&document.contains(_opener)&&_opener.getClientRects&&_opener.getClientRects().length>0)?_opener:document.querySelector('.hs-play');if(_t)try{_t.focus()}catch(e){} _opener=null} /* BUILD 406 */
  }).observe(document.body,{attributes:true,attributeFilter:['class'],subtree:true});
  document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!_openEl||!vis(_openEl))return;
    const f=[..._openEl.querySelectorAll(F)].filter(x=>x.getClientRects().length>0);if(!f.length)return;
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    else if(!_openEl.contains(document.activeElement)){e.preventDefault();first.focus()}},true);
})();
/* Quick Play: MQTT retained public-lobby announcements se available
   public room dhoondo; na mile to apna public waiting room banao.
   Ye fake recent-room join nahi hai. */
let quickPlaySearching=false;let _qpCancel=null;let _qpCancelWanted=false; /* BUILD 294 */ /* BUILD696 cancel intermittent ignore: pointerdown par hi cancel + finish cancel-flag maane */
document.addEventListener('pointerdown',e=>{if(e.target&&e.target.id==='qpCancelBtn'){_qpCancelWanted=true;if(_qpCancel)_qpCancel()}},true);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&_qpCancel){e.preventDefault();e.stopPropagation();_qpCancel()}},true); /* BUILD 295 */
/* BUILD 286: Quick Play join fail (full/stale/timeout) par agla public
   room try karo; queue khatam ho to apna public waiting room banao —
   user home par wapas nahi jayega. Sirf Quick Play join par chalta hai. */
function quickPlayFallback(){
  if(!quickPlayJoining)return false;
  if(quickPlayQueue.length){
    const code=quickPlayQueue.shift();
    toast('⚡ That room was unavailable — trying another public room…');
    joinRoom(code);return true;
  }
  quickPlayJoining=false;
  toast('⚡ Creating a public waiting room…');
  let qc=randCode(5);while(qc===roomCodeForUid(friendCode))qc=randCode(5);
  quickPlayJoining=true;quickPlayQueue=[];createRoom(qc,{public:true});return true; /* BUILD553 random code collision par guest-join reject ho to QP fallback bache */
}
function quickPlay(){
  /* BUILD 236: search ke dauran dobara Quick Play click par dusri
     parallel search chal padti thi — dono race karke alag solo room /
     home-bounce bana deti thi (live 235 fail). Ek time par ek search,
     button busy state me rahega taaki user ko searching dikhe. */
  if(quickPlaySearching)return;
  closePlayPanel(); /* BUILD866 Quick click par popup turant band */
  requireIdentity(()=>{
    if(quickPlaySearching)return;
    quickPlaySearching=true;_qpCancelWanted=false; /* BUILD696 nayi search purana cancel-flag na maane */
    closePlayPanel();
    setRoomBusy(true,'⚡ Finding a game…');
    /* BUILD 294: search ke dauran cancel hi nahi tha (live FAIL) — button + Escape dono se cancel */
    {const _cb=$('qpCancelBtn');if(_cb){_cb.classList.remove('hidden');_cb.onclick=()=>{if(_qpCancel)_qpCancel()}}} /* BUILD 295: cancel button panel ke bahar, dikhega */
    /* BUILD866 top toast extra tha — searching sirf Cancel search button se dikhega */
    let done=false;const found=new Map();let clients=[];
    /* BUILD 235: Quick Play join-existing fix. Pehle pehla retained
       message (aksar purana/stale room) milte hi 600ms me finish ho
       jata tha, aur hard cap sirf 6s tha — broker connect+subscribe
       me hi kuch second lag jate hain, host ka agla public announce
       (har 5s heartbeat par) window ke baad aata tha. Live test me
       waiting public room hote hue bhi dusra player apna alag solo
       room bana leta tha. Ab: early finish sirf fresh valid room par,
       warna saare broker subscribe hone ke baad ek poora announce
       cycle (6.5s) wait, hard cap 14s. */
    const _ownRooms=(()=>{try{const v=store.get('ownRooms',[]);return Array.isArray(v)?v:[]}catch(e){return[]}})(); /* BUILD 294: corrupted localStorage Quick Play hang karta tha */
    const validRoom=r=>r&&isShortCode(r.roomCode)&& /* BUILD 400 ABC123 truncate hokar valid, join fail + QP atka */
      /* BUILD 273: friendCode wala announce hi valid — purane build ki
         stale/own-room announce (M6ZEG mirror-stuck) Quick Play ko
         apni hi room me fasa rahi thi. Apni banayi room bhi exclude. */
      isShortCode(normalizeShortCode(r.friendCode))&& /* BUILD 306 ownRooms permanent blacklist hata diya — host transfer ke baad apni purani public room Quick Play me kabhi join nahi hoti thi; instanceId/friendCode checks pehle se hain */
      normalizeShortCode(r.roomCode)!==roomCodeForUid(friendCode)&&r.instanceId!==myInstanceId&&normalizeShortCode(r.friendCode)!==normalizeShortCode(friendCode)&&
      r.phase!=='podium'&&(r.players||1)<(r.maxPlayers||8)&&(r.ts||0)<=Date.now()+5000&&Date.now()-(r.ts||0)<25000; /* BUILD 400 future-ts dead room hamesha fresh */
    _qpCancel=()=>{if(done)return;done=true;_qpCancel=null;quickPlaySearching=false;quickPlayJoining=false;quickPlayQueue=[];
      clients.forEach(c=>{try{c.end(true)}catch(e){}});setRoomBusy(false);
      const _cb=$('qpCancelBtn');if(_cb)_cb.classList.add('hidden');toast('Quick Play search cancelled')};
    const finish=()=>{
      if(done)return;if(_qpCancelWanted){_qpCancelWanted=false;if(_qpCancel)_qpCancel();return} /* BUILD696 cancel click finish se pehle aaya ho to lobby mat kholo */
      done=true;_qpCancel=null;
      quickPlaySearching=false;
      {const _cb=$('qpCancelBtn');if(_cb)_cb.classList.add('hidden')}
      clients.forEach(c=>{try{c.end(true)}catch(e){}});
      if(inRoom)return; /* audit: search ke dauran manual join ho gaya ho to QP timer uska busy state na khole */
      setRoomBusy(false);
      const rooms=[...found.values()].filter(validRoom)
        .sort((a,b)=>((b.phase==='lobby')-(a.phase==='lobby'))||((b.players||0)-(a.players||0))); /* BUILD 420 QP 7/8 turnEnd room ko waiting lobby par prefer karta tha */
      if(rooms.length){toast('⚡ Public room found — joining');
        /* BUILD 286: baaki rooms fallback queue me — pehla full/stale
           nikle to seedha home nahi, agla room try hoga. */
        quickPlayQueue=rooms.slice(1).map(r=>r.roomCode);quickPlayJoining=true;
        joinRoom(rooms[0].roomCode)}
      else{toast('⚡ Creating a public waiting room…');
        /* BUILD 212: public waiting room ko apna deterministic friend-room
           code mat do — wahi code pehle se live friend room ka ho to dusra
           host bankar split-room (1/8 alag lobby) ban jata tha. Public room
           ko fresh random code do, apne code se alag. */
        let qc=randCode(5);while(qc===roomCodeForUid(friendCode))qc=randCode(5);
        quickPlayJoining=true;quickPlayQueue=[];createRoom(qc,{public:true}) /* BUILD553 collision reject par QP fallback */}
    };
    ensureMqtt(()=>{
      if(done)return; /* BUILD 310 cancel ke baad MQTT clients leak */
      const subscribed=new Set();let graceTimer=null;
      clients=mqttConnectAll(client=>{
        client.subscribe(['dg2drawguess/public/+','dg2drawguess/public'],{qos:1},err=>{
          if(err||done)return;
          /* BUILD 236: pehle subscribe par hi announce-cycle timer.
             Pehle SAARE broker subscribe hone ka wait tha — ek broker
             (8084) kabhi na jude to timer kabhi chalta hi nahi tha,
             14s hard cap tak home par atka lagta tha aur user dobara
             click karke parallel search chala deta tha. Retained
             announce subscribe par turant, warna host heartbeat 5s
             cycle me — pehle subscribe se 6.5s kaafi hai. */
          if(!subscribed.size)setTimeout(finish,6500);
          subscribed.add(client);
        });
        if(client._dgQuickBound)return;client._dgQuickBound=true;
        client.on('message',(topic,payload)=>{
          try{
            if(!payload||payload.length>65536)return; /* audit: public announce chhota hota hai, huge payload parse band */
            const r=JSON.parse(payload.toString());
            if(r&&r.roomCode){
              const _code=normalizeShortCode(r.roomCode),_prev=found.get(_code);
              if(!_prev&&found.size>=64&&validRoom(r)){const _bad=[...found.entries()].find(([,v])=>!validRoom(v));found.delete(_bad?_bad[0]:found.keys().next().value)} /* audit: 64 nakli/stale announce pehle bhar jayein to asli fresh room map me ghus hi nahi pata tha, QP solo room bana leta tha */
              if((_prev&&(r.ts||0)>(_prev.ts||0))||(!_prev&&found.size<64))found.set(_code,r); /* audit: nakli public announce flood se found map search bhar bina cap badhta tha */ /* BUILD 406 stale retained announce fresh ko overwrite karke QP solo room banata tha */
              /* Fresh valid room mila: dusre broker se behtar (zyada
                 players wala) room aane ke liye chhota grace, phir join.
                 Stale retained par early finish NAHI. */
              if(validRoom(r)&&!graceTimer)graceTimer=setTimeout(()=>{graceTimer=null;if([...found.values()].some(validRoom))finish() /* BUILD518 grace me room clear ho jaye to search deadline tak chale, solo room turant nahi */},800);
            }
          }catch(e){const _m=/public\/([A-Za-z0-9]{5})$/.exec(topic||'');if(_m)found.delete(normalizeShortCode(_m[1]))} /* BUILD 406 cleared room QP me doomed join band */
        });
      },()=>{/* koi broker 5s me na juda to bhi hard cap tak ruko:
               reconnect par subscribe ho sakta hai */});
      setTimeout(finish,14000);
    },finish);
  });
}
$('quickMatchBtn').onclick=quickPlay;
{const jc=$('joiningCancelBtn');if(jc)jc.onclick=()=>{quickPlayJoining=false;quickPlayQueue=[];leaveRoom();showScreen('home',false)}} /* BUILD 291: cancel ke baad stale fallback manual join ko hijack karta tha */
$('copyRoomLinkBtn').onclick=()=>openInviteModal(); /* BUILD663 game andar link click = code + Copy link dikhe */
$('copyInviteBtn').onclick=()=>openInviteModal(); /* BUILD663 Invite click = code + Copy link dikhe */
try{document.body.appendChild($('copyInviteBtn'))}catch(e){} /* BUILD925 Invite hotspot body par: lobbyPanel ancestor containment/hidden/clip tap ko rok nahi sakta, phone par dead tap band */
$('copyInviteBtn').addEventListener('touchend',e=>{e.preventDefault();openInviteModal()},{passive:false}); /* BUILD925 iOS touch par bhi pakka khule */
['copyInviteBtn','copyRoomLinkBtn'].forEach(_id=>{const _b=$(_id);if(_b)_b.addEventListener('pointerdown',e=>{e.preventDefault();openInviteModal()})}); /* BUILD890 Invite pointerdown par hi khule, click dabne/khone par bhi working */
$('inviteCodeBtn').onclick=()=>{if(roomCode)copyText(roomCode,'Room code copied!')}; /* BUILD642 code chip click = code copy, code hamesha saaf dikhe */
$('inviteLinkInput').addEventListener('click',e=>{try{e.target.select();e.target.setSelectionRange(0,e.target.value.length)}catch(_){}openInviteModal()}); /* BUILD650 Mohit: invite link click par invite open ho, code dikhe + copy */
{const _icc=$('inviteCopyCodeBtn');if(_icc)_icc.onclick=async()=>{const _t=_icc.textContent;if(roomCode&&await copyText(roomCode,'Room code copied!')){_icc.textContent='✓ Copied!';setTimeout(()=>_icc.textContent=_t,1600)}}} /* BUILD889 */

/* ---------- host authoritative logic ---------- */
function hostOnConnection(conn){
  if(!/^[A-Za-z0-9_-]{1,64}$/.test(String(conn.peer||''))||['__proto__','constructor','prototype'].includes(String(conn.peer))){try{conn.close()}catch(e){}return} /* audit: regex '__proto__' ko bhi pass karta tha, guestConns/graceTimers prototype badal jata tha (484 adhoora) */
  conn.on('data',data=>hostOnData(conn,data));
  /* Sirf current connection band ho tabhi disconnect. Purana backup
     transport (PeerJS/MQTT race ka loser) band hone par player ko
     disconnected mat karo — yahi baar-baar disconnect/rejoin ki jad thi. */
  const _gone=()=>{const _pid=conn._playerId||conn.peer;if(guestConns[_pid]===conn)hostOnLeave(_pid)}; /* BUILD 285: adopted transport conn ka peer purana hota hai, _playerId hi asal row hai — warna ghost player */
  conn.on('close',_gone);
  conn.on('error',_gone);
}
function playerById(id){return state?state.players.find(p=>p.id===id):null}
function revivePlayer(p){ /* BUILD 312 ping/adopt revive bhi join wala cap + order repair follow kare */
  if(p.connected!==false)return true;
  if(state.players.filter(x=>x.connected!==false).length>=state.settings.maxPlayers)return false;
  p.connected=true;
  if(state.phase!=='lobby'&&state.phase!=='podium'&&state._waitReconnect!=='podium'){ /* BUILD 318 podium-wait joiner/revive ko order/Record credit nahi */
    if(!state.order.includes(p.id)&&!(state.drawnKeys||[]).includes(normalizeShortCode(p.friendCode)||p.id))state.order.push(p.id); /* BUILD 318 drawn player dobara turn nahi */
    const _oi=state.order.indexOf(p.id),_dk=normalizeShortCode(p.friendCode)||p.id;
    if(_oi>=0&&(_oi<state.turnIdx||(_oi===state.turnIdx&&state.phase==='turnEnd'&&p.id!==state.drawerId&&state._waitReconnect!=='choosing') /* BUILD 334 wait me upcoming drawer end me jaata tha, pichhla drawer repeat */)&&!(state.drawnKeys||[]).includes(_dk)){state.order.splice(_oi,1);state.order.push(p.id);state.turnIdx--} /* BUILD 330 drawer explicit-leave ke baad summary me revive hue skipped player ka turn na khoye */
  }
  return true;
}
function hostOnData(conn,data){
  if(data&&data.type&&data.type!=='ping')_touchRoomActivity(); /* BUILD645 guest activity (join/chat/guess/draw/settings) idle timer reset, ping nahi */
  const _vidOk=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(v)&&v!=='__proto__'&&v!=='constructor'&&v!=='prototype'; /* audit: join/mic voiceId '__proto__' voiceOut/voiceIn maps ka prototype badal deta tha (sanitizeState guests par band tha, host state me nahi) */
  if(!state||!data||(conn&&conn._dgStale))return; /* audit: leave/promote ke baad delayed-close purani conn ka data nayi room/host state me na ghuse (send phir bhi chalega, migrate resend ke liye) */
  if(data.type!=='join'&&(kickedKeys.has(conn._playerId)||kickedKeys.has(conn.peer))){const _kn=Date.now();if(!conn._kickReplyAt||_kn-conn._kickReplyAt>3000){conn._kickReplyAt=_kn;try{conn.send({type:'kicked'})}catch(e){}}return} /* BUILD491 kicked ping silent drop se split-room host band */ /* BUILD 476 kick ke 300ms me guess/draw/chat band */
  if(data.type!=='join'&&!conn._mirror){const _hp=playerById(conn._playerId||conn.peer);if(_hp&&_hp.host)return} /* BUILD535 host row sirf mirror conn se, guest conn host bankar action na kare */
  if(conn._mirror||playerById(conn._playerId||conn.peer))lastSeenAt[conn._playerId||conn.peer]=Date.now();if(conn._mirror)conn._mirrorLastSeen=Date.now(); /* BUILD554 fake join lastSeen leak band */ /* BUILD493 dead mirror prune ke liye */
  const _curConn0=conn._playerId?guestConns[conn._playerId]:null;const _staleConn=!!(_curConn0&&_curConn0!==conn&&_curConn0.open&&!_curConn0._closed); /* BUILD522 delayed purani transport ka leave/ping reconnected player ko na mare */
  if(data.type==='ping'){ /* BUILD 291: wapas aaya player ping karta raha par 60s grace timer use kick kar deta tha, lobby freeze */
    const _pp=playerById(conn._playerId||conn.peer);
    if(_pp&&!_pp.host&&!conn._mirror&&!_staleConn&&_pp.connected===false){
      if(!revivePlayer(_pp)){try{conn.send({type:'rejected',reason:'Room is full'})}catch(e){}return} /* BUILD 312 9th player revive band */
      guestConns[_pp.id]=conn;conn._playerId=_pp.id;
      if(graceTimers[_pp.id]){clearTimeout(graceTimers[_pp.id]);delete graceTimers[_pp.id]}
      if(graceTimers[_pp.id+'-drawer']){clearTimeout(graceTimers[_pp.id+'-drawer']);delete graceTimers[_pp.id+'-drawer']}
      try{conn.send({type:'state',state:sanitizedState(_pp.id)})}catch(e){}
      try{conn.send({type:'actions',actions:actions,seq:++actionsSeq,heal:!actions.length&&state&&state.phase==='drawing'} /* BUILD 338 cleared canvas rejoin par stale drawing na dikhe; audit: seq na badhe to reconnect guest lastActionsSeq dedupe se snapshot drop kar deta tha, canvas blank */)}catch(e){}
      if(_hasSecretKey(_pp)&&!sendSecretTo(_pp,conn))sendTo(_pp.id,{type:'secret-word-off',stale:true},conn); /* stale clear explicit Off nahi — warna agle turn reveal _secretOffLocal se hamesha dab jata tha */ /* BUILD 411 ping-revive par 12345 banner stale/purana word na dikhe */
      _lastBackupHash='';broadcastState();recheckKickVotes(); /* BUILD553 dropped host-backup ping-revive par resend, warna election par word kho jata tha */
    }
    /* audit: mic/deafen toggle ka ek message gir jaye to badge hamesha stale rehta tha
       aur dusre guests voiceIn prune kar dete the — heartbeat ping se self-heal.
       Mirror ping host badge hijack na kare, purane guest ke ping me field hi nahi hoga. */
    if(_pp&&!_pp.host&&!conn._mirror&&!_staleConn&&typeof data.mic==='boolean'){
      const _pvid=_vidOk(data.voiceId)?data.voiceId:_pp.voiceId;
      if(_pp.mic!==data.mic||_pp.deafened!==!!data.deafened||_pp.voiceId!==_pvid){
        _pp.mic=data.mic;_pp.deafened=!!data.deafened;_pp.voiceId=_pvid;clearTimeout(_pp._badgeTimer);_pp._badgeTimer=setTimeout(()=>{if(state&&playerById(_pp.id)===_pp)broadcastState()},800)}} /* BUILD509 ping badge spam full-state broadcast band */
    if(!_pp&&!conn._mirror){const _rj=Date.now();if(!conn._rejoinAt||_rj-conn._rejoinAt>3000){conn._rejoinAt=_rj;try{conn.send({type:'rejoin'})}catch(e){}}} /* BUILD546 rejoin flood reply band */ /* BUILD 338 row delete ho gayi (duplicate tab leave/grace) par tab zinda — frozen lobby ki jagah dobara join */
    {const _pg=Date.now();if(!conn._pongAt||_pg-conn._pongAt>2000){conn._pongAt=_pg;try{conn.send({type:'pong'})}catch(e){}}}return} /* BUILD546 pong flood amplification band, legit ping 5s */
  /* BUILD 225: mirror tab (host ke same UID wali dusri tab) band/leave
     kare to host player row kabhi na hate — pehle tab-closing par
     _playerId=host id hone se host row hi delete ho jati thi aur dono
     tab 'Players 0/8' khali lobby me atak jate the. */
  if(conn._mirror&&(data.type==='leave'||data.type==='tab-closing')){
    mirrorConns=mirrorConns.filter(c=>c!==conn);secretMirrorConns.delete(conn);
    /* BUILD565 explicit mirror leave par wanted bhi hatao (cleared-on-leave),
       tab-closing/refresh par rakho taaki banner wapas aaye; backup/snapshot
       fresh karo warna plumbing se resurrect hoga */
    if(data.type==='leave'&&conn._mirrorSession&&secretMirrorWanted.delete(conn._mirrorSession))broadcastState();
    return}
  if(data.type==='leave'){if(conn._playerId&&!_staleConn)hostOnLeave(conn._playerId,!(state&&state._creatorReclaiming));return} /* BUILD522 reclaim freeze me leave sirf disconnect, snapshot rollback se resurrect band */ /* BUILD478 impersonation */ /* BUILD 285 adopted conn leave ghost fix */
  /* BUILD 207: guest tab band/refresh — player turant list se hide
     (connected=false) lekin grace/score/rejoin waisa hi. Pehle host
     ko 30s heartbeat tak pata nahi chalta tha, ghost dikhta tha. */
  if(data.type==='tab-closing'){if(conn._playerId&&!_staleConn)hostOnLeave(conn._playerId);return}
  if(data.type==='pong'){if(conn._playerId&&playerById(conn._playerId))lastSeenAt[conn._playerId]=Date.now();return} /* BUILD554 */
  if(data.type==='join'){
    const _jn=Date.now();if(conn._playerId&&conn._lastJoinAt&&_jn-conn._lastJoinAt<900&&!(data.confirm===true&&conn._lastConfirmAt!==conn._lastJoinAt))return;conn._lastJoinAt=_jn;if(data.confirm===true)conn._lastConfirmAt=_jn; /* BUILD534 confirm flag se join flood bypass band, asli confirm-join ek baar throttle paar */ /* BUILD513 join-resend flood */
    const code=(typeof data.friendCode==='string'&&/^[A-Za-z0-9]{5}$/.test(data.friendCode))?normalizeShortCode(data.friendCode):''; /* audit: lamba/malformed friendCode truncate hokar dusre player/creator ke UID se takra jata tha, asli client hamesha exact 5-char UID bhejta hai */
    const _legacyKick=normalizeShortCode(data.legacyCode);
    if(code!==normalizeShortCode(state.creatorCode||'')&&(kickedKeys.has(code)||(_legacyKick&&kickedKeys.has(_legacyKick))||kickedKeys.has(conn.peer))){try{conn.send({type:'rejected',reasonCode:'removed',reason:'You were removed from this room'}) /* BUILD544 creator apne room se ban nahi hoga, reclaim hamesha */ /* BUILD 405 */}catch(e){}setTimeout(()=>{try{conn.close()}catch(e){}},300);return} /* BUILD 299; audit: purane letter-UID par kick hua player naye numeric UID+legacyCode se ban evade kar leta tha */
    const validCode=isShortCode(code)?code:'';
    if(!validCode){try{conn.send({type:'rejected',reason:'Could not join this room'})}catch(e){}setTimeout(()=>{try{conn.close()}catch(e){}},300);return} /* BUILD513 bina UID join: kick-ban/vote-kick conn-id par tha, reconnect se evade ho jata tha; asli client hamesha UID bhejta hai */
    /* BUILD 153: host ke same UID wala join = creator ki purani tab.
       Use dusra player mat banao (duplicate row + host confusion);
       sirf joined/state de do, player list me ek hi creator rahega. */
    if(code&&code===normalizeShortCode(state.creatorCode||'')){kickedKeys.delete(code);if(_legacyKick)kickedKeys.delete(_legacyKick);kickedKeys.delete(conn.peer);const _cr=state.players.find(x=>normalizeShortCode(x.friendCode)===code);if(_cr)kickedKeys.delete(_cr.id)} /* BUILD545 purani creator ban entry saaf, non-join gate creator ko na roke */
    const _hostRow=state.players.find(p=>p.host);
    /* BUILD 327 (Mohit): room creator wapas aaye to host WAHI hoga —
       migrated host (dusra player) ke paas room chal raha ho tab bhi
       creator guest nahi banega. Poori state/score/canvas ke saath
       host-migrate creator ko do, purana host guest bankar rejoin
       karega (demotingHost override UID, apni row/score reclaim). */
    const _cc=normalizeShortCode(state.creatorCode||'');const _creatorPresent=_cc&&_cc!==validCode&&state.players.some(x=>normalizeShortCode(x.friendCode)===_cc&&x.connected!==false); /* BUILD 409 code-collision: asli creator room me present ho to dusra Create dabane wala host nahi cheenega */
    const _isCreator=validCode&&(_cc===validCode||(!_cc&&!_creatorPresent&&(roomCodeForUid(validCode)===roomCode||data.ownRoom===true||data.createIntent===true))); /* BUILD505 creatorCode known+different ho to derived-code collision/ownRoom se host steal band */ /* BUILD 329 UID badal jaye/room purani UID se bana ho tab bhi creator pehchano: device ki ownRooms list + state.creatorCode */
    const _primaryAlive=!!(_hostRow&&normalizeShortCode(_hostRow.friendCode)===validCode)||state.players.some(x=>normalizeShortCode(x.friendCode)===validCode&&x.connected!==false&&guestConns[x.id]&&guestConns[x.id]!==conn&&guestConns[x.id].open&&!guestConns[x.id]._closed); /* audit: primary tab band ho chuki ho aur successor host ho to mirror-flag creator hamesha spectator atka rehta tha ('Host controls: other tab' jab dusri tab hai hi nahi) — primary zinda ho tabhi mirror, warna creator reclaim */
    const _mirrorJoin=data.mirror===true&&_isCreator&&_primaryAlive; /* BUILD558 primary zinda ho to mirror spectator hi rahegi, successor host se reclaim nahi */
    if(_isCreator&&!_mirrorJoin&&state._creatorReclaiming&&creatorMigratePayload){
      try{conn.send({type:'joined'})}catch(e){}
      try{conn.send(creatorMigratePayload)}catch(e){}
      return;
    }
    if(state._creatorReclaiming&&!creatorMigratePayload)delete state._creatorReclaiming; /* BUILD 417 stale flag creator ko hamesha lock-out karta tha */
    if(_isCreator&&!_mirrorJoin&&_hostRow&&!state._creatorReclaiming&&
       (normalizeShortCode(_hostRow.friendCode)!==validCode||
        (data.createIntent===true&&data.mirror!==true))){ /* BUILD614 Create dabane wali tab same-UID hidden host se bhi reclaim kare, mirror spectator atki na rahe; passive mirror par reclaim nahi */
      /* BUILD538 creator full room me bhi wapas host banega (temporary max+1);
         Start check creator present ho to ek extra allow karta hai */
      state._creatorReclaiming=true;const _crFreezeAt=Date.now();broadcastState(); /* BUILD510 guests ko freeze pata chale, guess input na khoye */ /* BUILD503 freeze duration timeout par timer me wapas */
      let _cr=state.players.find(p=>normalizeShortCode(p.friendCode)===validCode);
      if(_cr){
        const _oid=_cr.id;
        if(_oid!==conn.peer){
          state.order=(state.order||[]).map(id=>id===_oid?conn.peer:id);
          if(state.drawerId===_oid)state.drawerId=conn.peer;
          state.guessed=(state.guessed||[]).map(id=>id===_oid?conn.peer:id);
          if(state.turnPoints&&state.turnPoints[_oid]!=null){state.turnPoints[conn.peer]=state.turnPoints[_oid];delete state.turnPoints[_oid]}if(state._tpSettled&&state._tpSettled[_oid]!=null){state._tpSettled[conn.peer]=(state._tpSettled[conn.peer]||0)+state._tpSettled[_oid];delete state._tpSettled[_oid]} /* BUILD 369 */
          if(state.rated&&state.rated[_oid]){state.rated[conn.peer]=state.rated[_oid];delete state.rated[_oid]}
          if(pendingBlueprintDrawer===_oid)pendingBlueprintDrawer=conn.peer; /* BUILD 402 creator 6789 queue */
          _mergeKickVoteEntry(_oid,validCode);_mergeKickVoteEntry(conn.peer,validCode);
          _cr.id=conn.peer;
        }
        {const _deferProf=(state.phase==='choosing'||state.phase==='drawing')&&(_cr.id===state.drawerId||state.guessed.includes(_cr.id)||_isEverSecret(_cr,validCode||_cr.id) /* BUILD513 */||_nameLeaksWord(data.name));
         if(_deferProf)_cr._pendingProfile={name:String(data.name||_cr.name).slice(0,16),avatar:cleanAvatar(data.avatar||_cr.avatar)};
         else{_cr.name=String(data.name||_cr.name).slice(0,16);delete _cr._pendingProfile;if(data.avatar)_cr.avatar=cleanAvatar(data.avatar)}} /* audit: rejoin se profile-defer bypass — drawer/guessed/12345 holder hint-naam/photo-avatar turant leak karta tha */
        clearTimeout(_cr._micTimer);clearTimeout(_cr._profTimer);_cr.mic=!!data.mic;_cr.deafened=!!data.deafened;_cr.voiceId=_vidOk(data.voiceId)?data.voiceId:''; /* BUILD488 queued timer/stale voiceId rejoin overwrite band */if(data.sessionId)_cr.sessionId=String(data.sessionId).slice(0,64);if(data.instanceId)_cr.instanceId=String(data.instanceId).slice(0,64);[_oid,conn.peer].forEach(_id=>{[ _id,_id+'-drawer'].forEach(_k=>{if(graceTimers[_k]){clearTimeout(graceTimers[_k]);delete graceTimers[_k]}})}); /* BUILD 477 reclaim stale voice/session/grace */
        const _crWasDisc=_cr.connected===false; /* BUILD 402 */
        _cr.connected=true;
        if(state.phase!=='lobby'&&state.phase!=='podium'&&!state.order.includes(conn.peer)&&!(state.drawnKeys||[]).includes(validCode))state.order.push(conn.peer); /* BUILD 400 reclaim existing row order me nahi -> turn miss */
        if(_crWasDisc&&state.phase!=='lobby'&&state.phase!=='podium'){const _oi=state.order.indexOf(conn.peer);
          if(_oi>=0&&(_oi<state.turnIdx||(_oi===state.turnIdx&&state.phase==='turnEnd'&&conn.peer!==state.drawerId&&state._waitReconnect!=='choosing'))&&!(state.drawnKeys||[]).includes(validCode)){
            state.order.splice(_oi,1);state.order.push(conn.peer);state.turnIdx--;}} /* BUILD 402 creator ka skipped turn kho jata tha */
      }else{
        const _rec=recalledScore(state,validCode,data.name); /* BUILD 328 explicit-leave creator ka score 0 ho jata tha */
        const _deferCr=(state.phase==='choosing'||state.phase==='drawing')&&(_isEverSecret(null,validCode||conn.peer) /* BUILD513 */||(_rec&&_rec.guessedKey===state.gameId+'|'+state.round+'|'+(state.turnSeq||0))||_nameLeaksWord(data.name));
        const _crAvatar=cleanAvatar(data.avatar||avatar);if(_deferCr)_crAvatar.photo='';
        _pruneGraceRows();_cr={id:conn.peer,name:_deferCr?_safeJoinName(_rec&&_rec.name):_safeJoinName(data.name),avatar:_crAvatar,
          friendCode:validCode,score:_rec?_rec.score:0,wins:_rec?_rec.wins:0,likes:_rec?_rec.likes:0,dislikes:_rec?_rec.dislikes:0,host:false,mic:false,voiceId:'',connected:true,
          _pendingProfile:_deferCr?{name:String(data.name||'').slice(0,16),avatar:cleanAvatar(data.avatar)}:undefined};
        state.players.push(_cr);
        if(state._waitReconnect==='podium'&&_rec&&!state.order.includes(conn.peer))state.order.push(conn.peer); /* BUILD 413 creator returnee bhi podium-wait khatam kare */
        if(state.phase!=='lobby'&&state.phase!=='podium'&&state._waitReconnect!=='podium'&&!state.order.includes(conn.peer)&&
           !(state.drawnKeys||[]).includes(validCode))state.order.push(conn.peer); /* BUILD 328 is round draw kar chuka creator dobara nahi */
        {const _tk=state.gameId+'|'+state.round+'|'+(state.turnSeq||0); /* BUILD 399 reclaim rejoin par double-guess/double-points band (normal join jaisa restore) */
         if(_rec&&_rec.oldId&&_rec.oldId!==conn.peer){state.guessed=(state.guessed||[]).filter(id=>id!==_rec.oldId);if(state.rated)delete state.rated[_rec.oldId]}
         if(_rec&&(state.phase==='drawing'||state.phase==='turnEnd')&&_rec.guessedKey===_tk /* BUILD 402 summary count */&&!(state.guessed||[]).includes(conn.peer))state.guessed.push(conn.peer);
         if(_rec&&state.phase==='drawing'&&_rec.ratedKey===_tk&&_rec.ratedVote){state.rated=state.rated||{};state.rated[conn.peer]=_rec.ratedVote}
         if(_rec&&state.phase==='turnEnd'&&_rec.tpKey===_tk&&_rec.tp){state.turnPoints=state.turnPoints||{};state.turnPoints[conn.peer]=_rec.tp;if(_rec.oldId&&_rec.oldId!==conn.peer){delete state.turnPoints[_rec.oldId];if(state._tpNames)delete state._tpNames[_rec.oldId]}}
         if(_rec&&state.phase==='drawing'&&_rec.tpKey===_tk&&_rec.tp){state._tpSettled=state._tpSettled||{};state._tpSettled[conn.peer]=_rec.tp;if(_rec.oldId){if(state.turnPoints)delete state.turnPoints[_rec.oldId];if(state._tpNames&&_rec.oldId!==conn.peer)delete state._tpNames[_rec.oldId]}}}
      }
      const _epoch=hostEpoch+1;
      const _full=JSON.parse(JSON.stringify(state));
      delete _full._creatorReclaiming;
      _full.hostEpoch=_epoch;_full.hostId=conn.peer;
      _full.players.forEach(p=>{
        if(p.id===conn.peer){p.host=true;p.connected=true}
        else if(p.id===myId){p.host=false;p.connected=true} /* BUILD 364 purana host demote-join karke wapas aata hai — connected=false se uska drawer turn reclaim par turant mar jata tha */
      });
      const _sameCr=normalizeShortCode(_hostRow.friendCode)===validCode; /* BUILD616 same person ki dusri tab host bani to 'Host is leaving' chat noise nahi */
      mirrorConns.forEach(c=>{try{c.send({type:'host-changing',epoch:_epoch,successorId:conn.peer,sameCreator:_sameCr})}catch(e){}});
      Object.entries(guestConns).forEach(([id,c])=>{
        if(id!==conn.peer)try{c.send({type:'host-changing',epoch:_epoch,successorId:conn.peer,sameCreator:_sameCr})}catch(e){}
      });
      creatorMigratePayload={type:'host-migrate',state:_full,actions:actions,actionsSeq:actionsSeq,secretKeys:[...secretRevealKeys],secretEverKeys:[...secretEverKeys],secretMirrorWanted:_cleanMirrorWanted([...secretMirrorWanted]), /* BUILD565 reclaim par mirror wanted creator host ko */kickedKeys:[...kickedKeys],pendingBlueprintDrawer:pendingBlueprintDrawer,kickVotes:Object.fromEntries(Object.entries(kickVotes).map(([k,v])=>[k,[...v]])),epoch:_epoch} /* BUILD 412 */;
      try{conn.send({type:'joined'})}catch(e){}
      try{conn.send(creatorMigratePayload)}catch(e){}
      /* BUILD 328: creator promote hi na ho (tab band) to flag hamesha
         atka rehta tha — 25s baad saaf, agli koshish phir reclaim karegi. */
      const _crConn=conn;const _crState=state;const _crPayload=creatorMigratePayload;const _crResend=setInterval(()=>{if(state!==_crState||!state._creatorReclaiming||creatorMigratePayload!==_crPayload){clearInterval(_crResend);return}try{_crConn.send(_crPayload)}catch(e){}},2000); /* BUILD481 purani room timer nayi room creator na mare */ /* BUILD 420 khoya migrate dobara jaye */
      setTimeout(()=>{clearInterval(_crResend);if(state===_crState&&state._creatorReclaiming&&creatorMigratePayload===_crPayload){delete state._creatorReclaiming;creatorMigratePayload=null;broadcastState(); /* BUILD510 freeze khatam guests ko bhi pata chale */if((state.phase==='choosing'||state.phase==='drawing')&&state.endsAt)state.endsAt+=Date.now()-_crFreezeAt;else if(state.phase==='turnEnd'||state.phase==='podium')state.endsAt=Math.max(state.endsAt||0,Date.now()+3500); /* BUILD505 freeze expiry summary/podium skip na kare */ /* BUILD503 freeze me turn timer na khaye, creator na aaye to bacha time wapas */const _g=playerById(_crConn.peer);if(_g&&_g.id!==myId)hostOnLeave(_g.id); /* BUILD 427 ghost row hamesha connected=false, drawer grace/removal kabhi arm nahi hota tha */ /* audit: freeze me ruka drawer-left/all-guessed endTurn timeout par chalao, turn poora timer na atke */ if(state.phase==='drawing'||state.phase==='choosing'){const _dr2=playerById(state.drawerId);if(!_dr2)endTurn('drawerLeft');else if(_dr2.connected===false){const _dst2=state,_dts2=state.turnSeq,_did2=_dr2.id;graceTimers[_did2+'-drawer']=setTimeout(()=>{const _cur2=playerById(_did2);if(isHost&&state===_dst2&&state.turnSeq===_dts2&&_cur2&&_cur2.connected===false&&state.drawerId===_did2&&(state.phase==='drawing'||state.phase==='choosing'))endTurn('drawerLeft')},10000)}else if(state.phase==='drawing'&&allGuessed()&&!state.players.some(x=>x.id!==state.drawerId&&x.connected===false&&!state.guessed.includes(x.id)))endTurn()}}},25000); /* BUILD 420 creator na aaye to ghost row saaf, purana host host hi rahe */
      /* BUILD 420 timed demote hata diya: creator promote hue bina purana host demote hokar room orphan kar deta tha. Demote ab creator ke higher-epoch heartbeat (handleHostHeartbeat) se hoga. */
      return;
    }
    if(state._creatorReclaiming&&creatorMigratePayload){try{conn.send({type:'join-wait'})}catch(e){}return} /* BUILD632 freeze me silent return se Joining empty list atka lagta tha; join-wait se wajah dikhe, resend promote/timeout par chalega (BUILD522 rollback guard same) */
    if(validCode&&_hostRow&&(normalizeShortCode(_hostRow.friendCode)===validCode /* BUILD645 legacy==creator par mirror band: override/dusra device alag player bane */||_mirrorJoin||(data.mirror===true&&state.players.some(x=>normalizeShortCode(x.friendCode)===validCode)))){ /* BUILD637 override-UID join creator ki hi dusri tab hai — guest row nahi, mirror */ /* BUILD566 successor-host ki mirror tab creator-reclaim ke baad row claim karke primary tab ko already-open lock-out kar deti thi — mirror hamesha spectator, row primary ki */
      const _crRow=state.players.find(x=>normalizeShortCode(x.friendCode)===validCode);conn._playerId=_crRow?_crRow.id:conn.peer; /* BUILD558 successor-host mirror guess/secret successor row par score na kare */conn._mirror=true;conn._mirrorSession=String(data.sessionId||'').slice(0,64); /* BUILD536 */
      try{conn.send({type:'joined'})}catch(e){}
      /* BUILD 204: ye tab asal host nahi, sirf same UID wala join hai.
         Host drawer ho ya word guess kar chuka ho to uski word-visible
         state is tab ko mat bhejo — late joiner ko poora word dikh
         jata tha. Hints wali state hi jayegi. */
      try{conn.send({type:'state',state:sanitizedState(_hostRow.id,true)})}catch(e){}
      /* BUILD 213: pehle ye tab sirf ek state lekar atak jati thi (koi
         update nahi — lobby stuck + blank canvas). Ab mirror list me
         rakho: har state/chat/action/tick milega, word hamesha hidden. */
      conn._mirrorLastSeen=Date.now();const _newMirror=!mirrorConns.includes(conn);if(_newMirror){mirrorConns.push(conn);while(mirrorConns.length>4){const _oldM=mirrorConns.shift();secretMirrorConns.delete(_oldM);if(_oldM._mirrorSession)secretMirrorWanted.delete(_oldM._mirrorSession); /* BUILD565 evicted mirror ka wanted bacha rehta tha, rejoin par reveal khud wapas */_oldM._mirror=false;try{_oldM.send({type:'mirror-evicted'})}catch(e){}setTimeout(()=>{try{_oldM.close()}catch(e){}},300)} /* BUILD558 evicted mirror bina bataye close hoti thi, auto-reconnect karke agli mirror evict karti thi — ping-pong */ /* BUILD556 evicted mirror frozen tab guess/secret na kare */ /* BUILD525 mirror flood cap, purana evict */
        const _drop=()=>{mirrorConns=mirrorConns.filter(c=>c!==conn);secretMirrorConns.delete(conn)};
        conn.on('close',_drop);conn.on('error',_drop)}
      try{conn.send({type:'actions',actions:actions,seq:++actionsSeq,heal:!actions.length&&state&&state.phase==='drawing'} /* BUILD 338 cleared canvas rejoin par stale drawing na dikhe; audit: seq na badhe to reconnect guest lastActionsSeq dedupe se snapshot drop kar deta tha, canvas blank */)}catch(e){}
      if(_newMirror&&conn._mirrorSession&&secretMirrorWanted.has(conn._mirrorSession)){secretMirrorConns.add(conn);const _sm=secretPayload();if(_sm)try{conn.send(_sm)}catch(e){}} /* BUILD535 refreshed mirror 12345 banner wapas */
      if(_newMirror)broadcastState(); /* BUILD522 naya mirror full host-backup turant paye, host turant mare to word/custom/secret na khoye */
      return;
    }
    /* DEDUPE by UID + session identity: a refresh/rejoin must reclaim the
       ONE existing row — never leave a ghost duplicate behind. */
    if(state.players.some(x=>x.host&&x.id===conn.peer))return; /* BUILD535 duplicate host-id row se word leak band */
    const matches=state.players.filter(p=>!p.host&&(
      p.id===conn.peer||
      (validCode&&normalizeShortCode(p.friendCode)===validCode)||
      (data.sessionId&&p.sessionId&&p.sessionId===data.sessionId)||
      (p.connected===false&&data.name&&p.name===String(data.name).slice(0,16)&&!validCode&&!normalizeShortCode(p.friendCode)))); /* BUILD 270 same-naam dusra UID row/score nahi le sakta */
    if(matches.length){
      // Keep the best row: same session first, then highest score.
      matches.sort((a,b)=>((b.sessionId===data.sessionId)-(a.sessionId===data.sessionId))||(b.score-a.score));
      const existing=matches[0];
      /* BUILD 261: grace-disconnected player full room (8 connected) me
         rejoin karke 9th connected na bane — cap sab par lagega. */
      if(existing.connected===false&&
         state.players.filter(x=>x.connected!==false).length>=state.settings.maxPlayers){
        try{conn.send({type:'rejected',reason:'Room is full'})}catch(e){}
        setTimeout(()=>{try{conn.close()}catch(e){}},300);return}
      /* Same page-load ka dusra transport (MQTT+PeerJS race): pehli
         connection hi rakho, dusri ko sirf joined/state do. Winner ka
         confirm-join ya refresh (naya instance) aaye tab switch hoga. */
      const _oc=guestConns[existing.id];
      if(existing.id!==conn.peer&&_oc&&_oc!==conn&&_oc.open&&!_oc._closed&&
         data.instanceId&&existing.instanceId===data.instanceId&&!data.confirm){
        existing.connected=true;lastSeenAt[existing.id]=Date.now();conn._playerId=existing.id;
        try{conn.send({type:'joined'})}catch(e){}
        try{conn.send({type:'state',state:sanitizedState(existing.id)})}catch(e){}
        return;
      }
      /* BUILD 402: guest ki dusri tab (alag session+instance) pehli tab
         se row chheen leti thi, phir dono har ping par ping-pong kick.
         Pehli tab zinda (recent lastSeen) ho to nayi tab reject; refresh
         (same session) aur purani dead tab ka takeover pehle jaisa. */
      const _liveOc=guestConns[existing.id];
      if(existing.connected!==false&& /* BUILD513 Duplicate-tab same sessionId copy karta hai par instance alag + purani conn zinda = ping-pong; refresh me purani conn band hoti hai, wo chalega */
         (!data.instanceId||!existing.instanceId||data.instanceId!==existing.instanceId)&&
         _liveOc&&_liveOc!==conn&&_liveOc.open&&!_liveOc._closed&&
         (lastSeenAt[existing.id]&&Date.now()-lastSeenAt[existing.id]<12000)){ /* BUILD632 ping har 5s hai, 12s=2+ miss; reload/resize par purani conn ka 30s window Joining empty list atka deta tha (BUILD503 stale-open guard same, sirf window chhota) */
        try{conn.send({type:'rejected',reasonCode:(data.sessionId&&existing.sessionId&&data.sessionId!==existing.sessionId)?'already-open-device':'already-open',reason:'This room is already open in another tab'})}catch(e){} /* BUILD645 dusra phone (alag session) refresh/duplicate-tab se alag pehchano */
        setTimeout(()=>{try{conn.close()}catch(e){}},300);return}
      // Remove every other duplicate ghost row + close its old connection.
      matches.slice(1).forEach(ghost=>{
        if(graceTimers[ghost.id]){clearTimeout(graceTimers[ghost.id]);delete graceTimers[ghost.id]}
        if(graceTimers[ghost.id+'-drawer']){clearTimeout(graceTimers[ghost.id+'-drawer']);delete graceTimers[ghost.id+'-drawer']}
        const gc=guestConns[ghost.id];if(gc&&gc!==conn){try{gc.close()}catch(e){}}
        delete guestConns[ghost.id];delete lastSeenAt[ghost.id];
        /* BUILD 293: ghost order me current se pehle ho to turnIdx ghatao,
           warna agla drawer skip ho jata tha; ghost ke turnPoints bhi merge. */
        const _gi=state.order.indexOf(ghost.id);
        if(_gi>=0&&_gi<state.turnIdx)state.turnIdx--; /* BUILD 477 duplicate ghost=current drawer ho to retained row repeat turn leta tha */ /* BUILD 419 turnIdx=0 par guard agle drawer ko skip karta tha (-1 valid hai) */
        if(state.turnPoints&&state.turnPoints[ghost.id]){state.turnPoints[existing.id]=(state.turnPoints[existing.id]||0)+state.turnPoints[ghost.id];delete state.turnPoints[ghost.id]}if(state._tpSettled&&state._tpSettled[ghost.id]){state._tpSettled[existing.id]=(state._tpSettled[existing.id]||0)+state._tpSettled[ghost.id];delete state._tpSettled[ghost.id]} /* BUILD 369 */
        _mergeKickVoteEntry(ghost.id,validCode||normalizeShortCode(existing.friendCode)||existing.id); /* audit: ghost row ke kick votes retained row par merge, split threshold band */
        state.players=state.players.filter(x=>x.id!==ghost.id);
        state.order=state.order.filter(id=>id!==ghost.id);
        if(state.guessed.includes(ghost.id)&&!state.guessed.includes(existing.id))state.guessed.push(existing.id); /* BUILD 318 ghost guessed transfer, double guess nahi */
        if(state.rated&&state.rated[ghost.id]&&!state.rated[existing.id])state.rated[existing.id]=state.rated[ghost.id];
        state.guessed=state.guessed.filter(id=>id!==ghost.id);
        if(state.drawerId===ghost.id){state.drawerId=conn.peer;const _di=state.order.indexOf(conn.peer);if(_di>=0)state.turnIdx=_di} /* BUILD508 ghost drawer removal par agla player skip na ho */
        if(pendingBlueprintDrawer===ghost.id){pendingBlueprintDrawer=conn.peer;pendingBlueprintConn=null} /* BUILD552 duplicate ghost drawer ki queued 6789 retained row ko mile, purani conn par blueprint na khoye */
      });
      const oldId=existing.id;
      if(graceTimers[oldId]){clearTimeout(graceTimers[oldId]);delete graceTimers[oldId]}
      if(graceTimers[oldId+'-drawer']){clearTimeout(graceTimers[oldId+'-drawer']);delete graceTimers[oldId+'-drawer']}
      if(oldId!==conn.peer){
        const oc=guestConns[oldId];if(oc&&oc!==conn){try{oc.close()}catch(e){}} // close stale connection
        delete guestConns[oldId];delete lastSeenAt[oldId];
        state.order=state.order.map(id=>id===oldId?conn.peer:id);
        if(state.drawerId===oldId)state.drawerId=conn.peer;
        if(pendingBlueprintDrawer===oldId)pendingBlueprintDrawer=conn.peer; /* BUILD 286: rejoin nayi id par 6789 queue atki rehti thi */
        state.guessed=state.guessed.map(id=>id===oldId?conn.peer:id);
        if(state.turnPoints[oldId]!=null){state.turnPoints[conn.peer]=state.turnPoints[oldId];delete state.turnPoints[oldId]}if(state._tpSettled&&state._tpSettled[oldId]!=null){state._tpSettled[conn.peer]=(state._tpSettled[conn.peer]||0)+state._tpSettled[oldId];delete state._tpSettled[oldId]} /* BUILD 369 */
        if(state.rated[oldId]){state.rated[conn.peer]=state.rated[oldId];delete state.rated[oldId]}
        _mergeKickVoteEntry(oldId,validCode||normalizeShortCode(existing.friendCode)||conn.peer);_mergeKickVoteEntry(conn.peer,validCode||normalizeShortCode(existing.friendCode)||conn.peer); /* BUILD 301: grace-rejoin par kick votes reset ho jate the */
        existing.id=conn.peer;
      }
      if(state.drawerId===conn.peer){const _di2=state.order.indexOf(conn.peer);if(_di2>=0)state.turnIdx=_di2} /* BUILD512 ghost drawer retained row remap ke baad turnIdx, agla player skip band */
      {const _deferProf=(state.phase==='choosing'||state.phase==='drawing')&&(existing.id===state.drawerId||state.guessed.includes(existing.id)||_isEverSecret(existing,validCode||existing.id) /* BUILD513 */||_nameLeaksWord(data.name));
       if(_deferProf)existing._pendingProfile={name:String(data.name||existing.name).slice(0,16),avatar:cleanAvatar(data.avatar||existing.avatar)};
       else{existing.name=String(data.name||existing.name).slice(0,16);delete existing._pendingProfile;if(data.avatar)existing.avatar=cleanAvatar(data.avatar)}} /* audit: rejoin profile-defer bypass band */
      if(validCode)existing.friendCode=validCode;
      if(data.legacyCode)existing.legacyCode=normalizeShortCode(data.legacyCode);
      if(data.sessionId)existing.sessionId=String(data.sessionId).slice(0,64);
      if(data.instanceId)existing.instanceId=String(data.instanceId).slice(0,64); /* BUILD 287 */
      const _wasDisconnected=existing.connected===false;
      clearTimeout(existing._micTimer);clearTimeout(existing._profTimer);existing.mic=!!data.mic;existing.deafened=!!data.deafened;existing.voiceId=_vidOk(data.voiceId)?data.voiceId:'';existing.connected=true; /* BUILD488 */
      guestConns[conn.peer]=conn;lastSeenAt[conn.peer]=Date.now();conn._playerId=conn.peer;
      /* BUILD 285: grace-reconnect player Round 1 ke order se bahar reh
         jata tha (order sirf connected ka bana tha) — mid-game wapas aaye
         to order ke end me daalo, drawing turn mile. */
      if(state.phase!=='lobby'&&state.phase!=='podium'&&state._waitReconnect!=='podium'&&!state.order.includes(conn.peer)&&
         !(state.drawnKeys||[]).includes(normalizeShortCode(existing.friendCode)||conn.peer)) /* BUILD 318 */
        state.order.push(conn.peer);
      /* BUILD 309: disconnected hone par turn skip ho gaya tha aur order
         me peeche reh gaya — rejoin par end me daalo taaki is round ka
         drawing turn mile (drawnKeys se dobara turn nahi milega). */
      if(state.phase!=='lobby'&&state.phase!=='podium'&&_wasDisconnected){
        const _oi=state.order.indexOf(conn.peer);
        const _dk=normalizeShortCode(existing.friendCode)||existing.id;
        if(_oi>=0&&(_oi<state.turnIdx||(_oi===state.turnIdx&&state.phase==='turnEnd'&&conn.peer!==state.drawerId&&state._waitReconnect!=='choosing') /* BUILD 334 */)&&!(state.drawnKeys||[]).includes(_dk)){
          state.order.splice(_oi,1);state.order.push(conn.peer);state.turnIdx--;} /* BUILD 330 upar wala revive fix join path par bhi */
      }
      /* Join resend / transport-switch par 'reconnected!' spam nahi:
         sirf jab player asal me disconnected tha tab announce karo. */
      _lastBackupHash='';broadcastState(); /* BUILD553 dropped host-backup confirm-join par resend */
      if(_wasDisconnected&&_announceOk('join:'+(normalizeShortCode(existing.friendCode)||existing.name)))
        broadcastChat({kind:'join',fromId:conn.peer,text:_displayName(existing.name)+' reconnected!'});
      try{conn.send({type:'joined'})}catch(e){}
      try{conn.send({type:'actions',actions:actions,seq:++actionsSeq,heal:!actions.length&&state&&state.phase==='drawing'} /* BUILD 338 cleared canvas rejoin par stale drawing na dikhe; audit: seq na badhe to reconnect guest lastActionsSeq dedupe se snapshot drop kar deta tha, canvas blank */)}catch(e){}
      if(_hasSecretKey(existing))sendSecretTo(existing);
      if(_wasDisconnected)recheckKickVotes(); /* BUILD 469 */
      return;
    }
    if(state.players.filter(p=>p.connected!==false).length>=state.settings.maxPlayers){conn.send({type:'rejected',reason:'Room is full'}) /* BUILD 469 full = connected count (UI/revive/creator cap jaisa); grace rows total me ginne se 3/8 room bhi full bolta tha aur prune-16 kabhi chalta hi nahi tha */;setTimeout(()=>conn.close(),300);return}
    guestConns[conn.peer]=conn;lastSeenAt[conn.peer]=Date.now();conn._playerId=conn.peer;
    /* Usi game me wapas aaya player: leave wala score restore.
       Naya player / naya game: recalledScore null, score 0. */
    const _rec=recalledScore(state,validCode,data.name);
    const _deferJoin=(state.phase==='choosing'||state.phase==='drawing')&&(_isEverSecret(null,validCode||conn.peer) /* BUILD513 */||(_rec&&_rec.guessedKey===state.gameId+'|'+state.round+'|'+(state.turnSeq||0))||_nameLeaksWord(data.name)); /* audit: row-delete ke baad 12345/guessed rejoin hint-naam/photo se leak na kare */
    _pruneGraceRows();const _joinName=_deferJoin?_safeJoinName(_rec&&_rec.name):_safeJoinName(data.name);
    const _joinAvatar=cleanAvatar(data.avatar||avatar);if(_deferJoin)_joinAvatar.photo='';
    state.players.push({id:conn.peer,name:_joinName,avatar:_joinAvatar,
      friendCode:validCode,legacyCode:data.legacyCode?normalizeShortCode(data.legacyCode):undefined,
      sessionId:String(data.sessionId||'').slice(0,64),instanceId:String(data.instanceId||'').slice(0,64), /* BUILD 287 */
      score:_rec?_rec.score:0,wins:_rec?_rec.wins:0,likes:_rec?_rec.likes:0,dislikes:_rec?_rec.dislikes:0,
      host:false,mic:!!data.mic,deafened:!!data.deafened,voiceId:_vidOk(data.voiceId)?data.voiceId:'',connected:true});
    /* Mohit ka rule: game start hone ke BAAD bhi join ho sake, lock
       out nahi. Mid-game joiner isi round ke order ke end me aa
       jata hai taaki use bhi drawing turn mile. */
    if(state.phase==='podium'&&_rec&&!state.order.includes(conn.peer))state.order.push(conn.peer); /* BUILD 317 0-score player leave+podium rejoin par games-played count na hota tha */
    if(state._waitReconnect==='podium'&&_rec&&!state.order.includes(conn.peer))state.order.push(conn.peer); /* BUILD 413 0-score returnee podium-wait khatam kar sake, fresh joiner nahi */
    if(state.phase!=='lobby'&&state.phase!=='podium'&&state._waitReconnect!=='podium'&&!state.order.includes(conn.peer)&&
       !(state.phase==='turnEnd'&&!_rec)&& /* BUILD 417 final summary me fresh joiner podium/Record credit na le, agla turn startChoosing order dega */
       !(state.drawnKeys||[]).includes(normalizeShortCode(validCode)||conn.peer))
      state.order.push(conn.peer);
    /* BUILD 204: naya mid-game joiner current word guess nahi kar
       chuka — stale guessed entry ho to word leak hoga, hata do. */
    state.guessed=state.guessed.filter(id=>id!==conn.peer); /* BUILD 325 leaver-guesser guessed me rahe (drawer bonus), naya joiner apni stale entry saaf */
    {const _tk=state.gameId+'|'+state.round+'|'+(state.turnSeq||0); /* BUILD 312 */
     /* BUILD 326: explicit-leave+rejoin par purani id guessed me reh jati
        thi aur nayi id bhi jud jati thi — ek guesser do baar count,
        drawer bonus double, summary "2 players guessed" galat.
        Purani id (oldId) se saaf karo; dusre leavers ki entry rehti hai. */
     if(_rec&&_rec.oldId&&_rec.oldId!==conn.peer){state.guessed=state.guessed.filter(id=>id!==_rec.oldId);if(state.rated)delete state.rated[_rec.oldId]}
     if(_rec&&(state.phase==='drawing'||state.phase==='turnEnd')&&_rec.guessedKey===_tk /* BUILD 402 summary count */&&!state.guessed.includes(conn.peer))state.guessed.push(conn.peer);
     if(_rec&&state.phase==='drawing'&&_rec.ratedKey===_tk&&_rec.ratedVote)state.rated[conn.peer]=_rec.ratedVote;
     if(_rec&&state.phase==='turnEnd'&&_rec.tpKey===_tk&&_rec.tp){state.turnPoints[conn.peer]=_rec.tp;if(_rec.oldId&&_rec.oldId!==conn.peer){delete state.turnPoints[_rec.oldId];if(state._tpNames)delete state._tpNames[_rec.oldId]}} /* BUILD 326 turnEnd rejoin duplicate extra row band */
     if(_rec&&state.phase==='drawing'&&_rec.tpKey===_tk&&_rec.tp){state._tpSettled=state._tpSettled||{};state._tpSettled[conn.peer]=_rec.tp;if(_rec.oldId){delete state.turnPoints[_rec.oldId];if(state._tpNames&&_rec.oldId!==conn.peer)delete state._tpNames[_rec.oldId]}else{Object.keys(state.turnPoints||{}).forEach(k=>{if(k!==conn.peer&&state.turnPoints[k]===_rec.tp&&state._tpNames&&state._tpNames[k]===String(data.name||'Player').slice(0,16)){delete state.turnPoints[k];delete state._tpNames[k]}})}}} /* BUILD 325/326 drawing-rejoin summary duplicate row band, score double nahi (display-only) */
    broadcastState(); /* BUILD 334 chat se pehle state, warna guests ko join avatar nahi dikhta tha */
    if(_announceOk('join:'+(validCode||_joinName)))broadcastChat({kind:'join',fromId:conn.peer,text:_joinName+' joined the room!'}); /* BUILD648 flap rejoin spam band */
    try{conn.send({type:'joined'})}catch(e){}
    conn.send({type:'actions',actions:actions,seq:++actionsSeq,heal:!actions.length&&state&&state.phase==='drawing'} /* BUILD 338; audit: snapshot seq advance (upar) */);
    {const _np=playerById(conn.peer);if(_np&&_deferJoin)_np._pendingProfile={name:String(data.name||_joinName).slice(0,16),avatar:cleanAvatar(data.avatar)}; /* BUILD 412 */
     if(_np&&_hasSecretKey(_np))sendSecretTo(_np);}
    recheckKickVotes(); /* audit: vote-kick target leave karke nayi row se rejoin kare to threshold pura hone par bhi kick fire hi nahi hota tha (recheck sirf grace-revive par tha) — BUILD546 friendCode votes ka evade yahi se band */
    return;
  }
  const p=playerById(conn._playerId||conn.peer);if(!p)return;
  lastSeenAt[p.id]=Date.now();
  /* Winner transport zinda hai to loser ki duplicate action/guess ignore. */
  const _cur=guestConns[p.id];
  const _mirrorOk=conn._mirror&&['guess','secret-off','request-actions'].includes(data.type); /* BUILD563 successor-host ke neeche mirror guess/12345/secret-off/canvas-heal primary conn zinda hone par chup-chaap drop hote the */
  if(_cur&&_cur!==conn&&_cur.open&&!_cur._closed&&!_mirrorOk)return;
  /* BUILD 230: rejoin ke baad guest ka guess is conn par aa raha hai
     lekin guestConns purani band conn par atka hai — guess accept ho
     jata tha par state/tick/action kabhi wapas nahi jata tha, screen
     freeze (timer/canvas/hint stale). Zinda conn ko adopt karke fresh
     state+actions turant bhejo. Mirror/host row kabhi adopt nahi. */
  if(!p.host&&!conn._mirror&&_cur!==conn){
    if(p.connected===false&&!revivePlayer(p)){try{conn.send({type:'rejected',reason:'Room is full'})}catch(e){}return} /* BUILD 477 adopt-revive full room silent drop band */
    guestConns[p.id]=conn;conn._playerId=p.id;p.connected=true;
    /* BUILD 291: adopt hue active player ko stale grace timer kick na kare */
    if(graceTimers[p.id]){clearTimeout(graceTimers[p.id]);delete graceTimers[p.id]}
    if(graceTimers[p.id+'-drawer']){clearTimeout(graceTimers[p.id+'-drawer']);delete graceTimers[p.id+'-drawer']}
    try{conn.send({type:'state',state:sanitizedState(p.id)})}catch(e){}
    try{conn.send({type:'actions',actions:actions,seq:++actionsSeq,heal:!actions.length&&state&&state.phase==='drawing'} /* BUILD 338 cleared canvas rejoin par stale drawing na dikhe; audit: seq na badhe to reconnect guest lastActionsSeq dedupe se snapshot drop kar deta tha, canvas blank */)}catch(e){}
    if(_hasSecretKey(p)&&!sendSecretTo(p,conn))sendTo(p.id,{type:'secret-word-off',stale:true},conn); /* BUILD 411 stale clear explicit Off nahi */
    _lastBackupHash='';broadcastState();recheckKickVotes(); /* BUILD553 dropped host-backup transport-adopt par resend */
  }
  if(p.connected===false&&!conn._mirror&&_cur===conn){ /* BUILD500 disconnected drawer/guesser ka valid data current conn par aaye to revive, warna grace timer zinda player ka turn kaat deta tha */
    if(revivePlayer(p)){if(graceTimers[p.id]){clearTimeout(graceTimers[p.id]);delete graceTimers[p.id]}
      if(graceTimers[p.id+'-drawer']){clearTimeout(graceTimers[p.id+'-drawer']);delete graceTimers[p.id+'-drawer']}
      broadcastState();recheckKickVotes()}else{try{conn.send({type:'rejected',reason:'Room is full'})}catch(e){}return}} /* BUILD539 full room disconnected guess band */
  if(data.type==='guess'){if(data.turnSeq==null||!state||(data.gameId===state.gameId&&data.turnSeq===(state.turnSeq||0)))handleGuess(p,data.text,conn._mirror?conn:null)} /* BUILD517 delayed guess agle turn points na de, purana client accept */
  else if(data.type==='choose'){if(!conn._mirror&&(data.turnSeq==null||(data.gameId===state.gameId&&data.turnSeq===(state.turnSeq||0))))chooseWord(p,data.word)} /* audit: delayed choose agle turn ka word na chune */ /* BUILD482 mirror spectator host drawer ka word choose na kare */
  else if(data.type==='refreshWords'){if(!conn._mirror&&(data.turnSeq==null||(data.gameId===state.gameId&&data.turnSeq===(state.turnSeq||0))))refreshWords(p)} /* audit: delayed refresh agle turn ka refresh na jalaye */ /* BUILD482 */
  else if(data.type==='action'&&!conn._mirror&&(data.turnSeq==null||(data.gameId===state.gameId&&data.turnSeq===(state.turnSeq||0)))&&state.drawerId===p.id&&state.phase==='drawing'&&(!state.endsAt||Date.now()<=state.endsAt)){ /* BUILD513 drawer action flood budget: human/6789 se bahut upar, script flood phone freeze karta tha */
    const _an=Date.now();if(!p._actWin||_an-p._actWin>=1000){p._actWin=_an;p._actMsgs=0;p._actPts=0}
    const _ak=data.action&&data.action.kind;if((_ak==='undo'||_ak==='redo'||_ak==='undo-bp')&&typeof data.action.afterSig==='string'&&data.action.afterSig===_actionsSig(actions))return; /* audit: guest undo/redo turant relay, par actions-sync pehle pahunch jaye to delayed undo dusra stroke na kaate */
    const _ap=data.action&&Array.isArray(data.action.pts)?data.action.pts.length:((_ak==='fill'||_ak==='clear'||_ak==='undo'||_ak==='redo'||_ak==='undo-bp'||_ak==='image')?3000:2); /* BUILD546 fill/clear/undo/redo full-canvas redraw flood: 300/s ki jagah ~10/s bucket; audit: undo-bp/image bhi full redraw/drawImage+relay hai, bucket se bahar 300/s flood chalta tha */
    if(++p._actMsgs>300||(p._actPts+=_ap)>30000)return;
    applyAction(data.action,true)} /* BUILD488 expiry ke baad canvas change band */ /* BUILD482 mirror canvas hijack band */
  else if(data.type==='request-actions'){const _ra=Date.now();if(p._reqActAt&&_ra-p._reqActAt<2000)return;p._reqActAt=_ra; /* BUILD 415 full-canvas resend spam throttle */ try{conn.send({type:'actions',actions:actions,seq:++actionsSeq, /* BUILD 413 same seq = guest dedupe heal drop kar deta tha, canvas hamesha desync */heal:!actions.length&&state&&state.phase==='drawing'})}catch(e){}} /* BUILD 411 sig mismatch wala guest hi full canvas maange */
  else if(data.type==='actions-sig-sync'&&!conn._mirror&&(data.turnSeq==null||(data.gameId===state.gameId&&data.turnSeq===(state.turnSeq||0)))&&state.drawerId===p.id&&state.phase==='drawing'&&(!state.endsAt||Date.now()<=state.endsAt+1000)) /* BUILD491 */{const _ssn=Date.now();if(p._sigSyncAt&&_ssn-p._sigSyncAt<1000)return;p._sigSyncAt=_ssn; /* audit: sig-sync flood har packet par poora canvas hash + reply karata tha, legit drawer 1.5s par bhejta hai */ if(data.sig!==_actionsSig(actions)){try{conn.send({type:'request-actions-sync'})}catch(e){}}} /* BUILD 411 guest drawer unchanged sig match = relay band */
  else if(data.type==='actions-sync'&&!conn._mirror&&(data.turnSeq==null||(data.gameId===state.gameId&&data.turnSeq===(state.turnSeq||0)))&&!(state&&state._creatorReclaiming)&&state.drawerId===p.id&&(state.phase==='drawing'||state.phase==='turnEnd')&&(!state.endsAt||Date.now()<=state.endsAt+1000)&&Array.isArray(data.actions)) /* BUILD491 */{ /* BUILD482 mirror full-canvas replace band */
    /* Drawer ke individual stroke messages transport par gir jayein to
       uski periodic full sync canvas wapas le aati hai (blank canvas fix).
       Sirf current drawer ki sync accept hoti hai. */
    const _sy=Date.now();if(p._syncAt&&_sy-p._syncAt<1000&&!(data.final===true&&state.phase==='turnEnd'))return;p._syncAt=_sy; /* BUILD500 turn-end final heal 1s throttle me girkar summary canvas purana reh jata tha */ /* BUILD 299 actions-sync spam throttle (guest 3s me bhejta hai) */
    let _ptsTotal=0;for(const _a of data.actions){if(_a&&Array.isArray(_a.pts))_ptsTotal+=_a.pts.length;if(_ptsTotal>250000)break} /* BUILD525 stringify se pehle points budget */
    const _syncJson=(data.actions.length<=4001&&_ptsTotal<=250000)?JSON.stringify(data.actions):''; /* BUILD 410 ek hi stringify, pehle 2-3 baar hota tha */
    if(_syncJson&&_syncJson.length<=1500000&&_syncJson===JSON.stringify(actions)){
      /* BUILD 311 guest C ka gira segment heal: barabar sync par bhi 6s throttle se snapshot relay */
      if((data.final===true&&state.phase==='turnEnd'&&p._finalRelayTurn!==(state.gameId+'|'+(state.turnSeq||0)))||(!data.final&&(!p._relayAt||_sy-p._relayAt>6000))){p._relayAt=_sy;if(data.final===true)p._finalRelayTurn=state.gameId+'|'+(state.turnSeq||0); /* BUILD522 final sync flood full-canvas relay amplification band */const _rs=++actionsSeq;Object.entries(guestConns).forEach(([id,c])=>{if(id!==p.id){try{c.send({type:'actions',actions:actions,seq:_rs,final:data.final===true&&state.phase==='turnEnd'})}catch(e){}}});mirrorConns.forEach(c=>{try{c.send({type:'actions',actions:actions,seq:_rs,final:data.final===true&&state.phase==='turnEnd'})}catch(e){}}) /* audit: guest-drawer actions-sync relay mirror tab ko nahi jata tha — individual stroke gir jaye to mirror canvas blank/atka rehta tha */} /* BUILD510 final relay throttle/QoS0 me na gire */ /* BUILD 413 per-guest seq se sabke lastActionsSeq alag ho jate the */
    }
    else if(state.phase==='turnEnd'&&!(data.final===true&&p._finalSyncTurn!==(state.gameId+'|'+(state.turnSeq||0)))){return} /* BUILD513 summary me canvas replace sirf ek final heal, baar-baar text/erase band */
    else if(_syncJson&&_syncJson.length<=1500000){if(state.phase==='turnEnd')p._finalSyncTurn=state.gameId+'|'+(state.turnSeq||0); /* BUILD513 */ /* BUILD 294: unbounded actions-sync relay band */
      /* BUILD 244: redoStack clear mat karo — host ka redo mirror guest
         drawer ke relayed Redo ke liye chahiye; periodic sync (1.5s)
         use mita deta tha, isliye Redo fail hota tha. */
      const _clean=_cleanActionList(data.actions,250);const _fills=_clean.reduce((n,a)=>n+(a.kind==='fill'?1:0),0);const _heavy=_fills>10||_syncJson.length>200000; /* BUILD561 actions-sync fill budget bypass: 250 flood-fill har 1s host+guest freeze karta tha, heavy sync 6s throttle (final turnEnd exempt) */ if(_heavy&&!(data.final===true&&state.phase==='turnEnd')&&p._heavySyncAt&&_sy-p._heavySyncAt<6000)return;if(_heavy)p._heavySyncAt=_sy;actions=_clean;redoStack=[];redrawAll(); /* BUILD508 sync replace par stale host redo galat stroke replay karta tha, drawer redo group bhejta hai */updateUndoRedoBtns();scheduleHostSnapshot(); /* BUILD 404 unvalidated sync relay band */
      {const _rs2=++actionsSeq;Object.entries(guestConns).forEach(([id,c])=>{if(id!==p.id){try{c.send({type:'actions',actions:actions,seq:_rs2,heal:!actions.length,final:data.final===true&&state.phase==='turnEnd'})}catch(e){}}});mirrorConns.forEach(c=>{try{c.send({type:'actions',actions:actions,seq:_rs2,heal:!actions.length,final:data.final===true&&state.phase==='turnEnd'})}catch(e){}})} /* audit: mirror relay (upar wala) */ /* BUILD 413 ek seq sabko */ /* BUILD 317 undo-to-empty heal guessers tak jaye */
    }
  }
  else if(data.type==='secret-off')handleSecretOff(p,conn._mirror?conn:null);
  else if(data.type==='deafen'){if(conn._mirror||(state&&state._creatorReclaiming))return; /* BUILD522 freeze rollback band */const _df=!!data.on;if(p.deafened!==_df){p.deafened=_df;clearTimeout(p._badgeTimer);p._badgeTimer=setTimeout(()=>{if(state&&playerById(p.id)===p)broadcastState()},800)}} /* BUILD509 deafen spam coalesce */ /* BUILD 423 deafen badge sabko sync */
  else if(data.type==='mic'){if(conn._mirror||(state&&state._creatorReclaiming))return; /* BUILD522 */ /* BUILD 406 mirror tab host mic badge hijack band */ const _mic=!!data.on,_vid=_vidOk(data.voiceId)?data.voiceId:p.voiceId; /* BUILD 291: voiceId uncapped + spam par har baar full broadcast */
    clearTimeout(p._micTimer); /* BUILD 477 voiceId badalne par purana queued mic-off naye mic-on ko band karta tha */
    if(p.mic!==_mic||p.voiceId!==_vid){const _mn=Date.now();
      if(p._micAt&&_mn-p._micAt<800){ /* BUILD522 voiceId badal-badal kar throttle bypass band */ /* BUILD 312 throttle par drop nahi, latest state queue — badge stale rehta tha */
        clearTimeout(p._micTimer);p._micTimer=setTimeout(()=>{if(state&&playerById(p.id)===p&&(p.mic!==_mic||p.voiceId!==_vid)){p._micAt=Date.now();p.mic=_mic;p.voiceId=_vid;broadcastState()}},850);return}
      p._micAt=_mn;p.mic=_mic;p.voiceId=_vid;broadcastState()}} /* BUILD 294 mic toggle spam */
  else if(data.type==='profile'){if(conn._mirror)return; /* BUILD557 mirror host profile na badle */ if(state&&state._creatorReclaiming)return; /* BUILD553 mirror tab profile edit success dikhkar chup-chaap ignore hota tha; deferral/leak rules primary jaise hi */ /* BUILD522 ping/profile resync baad me self-heal */ /* BUILD498 mirror tab host profile badalna band */ const _now2=Date.now();
    const _applyProf=()=>{if(!state||playerById(p.id)!==p)return;p._profAt=Date.now();
      if((state.phase==='choosing'||state.phase==='drawing')&&(p.id===state.drawerId||state.guessed.includes(p.id)||_isEverSecret(p,p.friendCode||p.id)||_nameLeaksWord(data.name))){p._pendingProfile= /* BUILD513 off ke baad photo/name leak band */{name:String(data.name||'').slice(0,16),avatar:cleanAvatar(data.avatar)} /* BUILD505 raw bada avatar host state/snapshot me na ghuse */;return} /* BUILD500 12345 holder rename/avatar se hint leak band, drawer/guessed jaisa defer */ /* BUILD 317/392 rename hint-leak defer */
      const _n=String(data.name||'').replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim().slice(0,16);if(_n)p.name=_n;delete p._pendingProfile; /* BUILD 477 */if(data.avatar)p.avatar=cleanAvatar(data.avatar);broadcastState()};
    if(p._profAt&&_now2-p._profAt<1000){clearTimeout(p._profTimer);p._profTimer=setTimeout(_applyProf,1050-(_now2-p._profAt));return} /* BUILD 405 throttle par latest profile queue, permanent desync band */
    clearTimeout(p._profTimer);_applyProf()} /* BUILD482 queued purana profile naye immediate profile ko overwrite karta tha */
  else if(data.type==='rate'){if(!conn._mirror&&(data.turnSeq==null||(data.gameId===state.gameId&&data.turnSeq===(state.turnSeq||0))))handleRate(p,data.up)} /* audit: delayed like/dislike agle drawer ko na lage */ /* BUILD 477 mirror host rate hijack band */
  else if(data.type==='votekick'){if(!conn._mirror){const _vkn=Date.now();if(p._vkAt&&_vkn-p._vkAt<800)return;p._vkAt=_vkn; /* audit: votekick flood har packet par scan+ack karata tha, asli vote profile se ek baar aata hai */ const _vkOk=handleVoteKick(p,data.targetId);sendTo(p.id,{type:'votekick-ack',ok:_vkOk===true,reason:typeof _vkOk==='string'?_vkOk:undefined},conn)}} /* BUILD495 duplicate vote false-success band */ /* BUILD 477 mirror direct kick band */
}
function hostOnLeave(id,immediate){
  if(!state||!playerById(id))return;
  const p=playerById(id);
  if(p.host||id===myId)return; /* BUILD 225: host row leave-path se kabhi delete nahi */
  delete guestConns[id];delete mqttHostConns[id]; /* BUILD 402 band MQTT conn leak */
  if(!immediate&&!p.host){
    // Grace period: keep their score/place while they auto-reconnect.
    if(p.connected===false)return;
    p.connected=false;
    if(_announceOk('leave:'+(normalizeShortCode(p.friendCode)||p.name)))broadcastChat({kind:'leave',text:_displayName(p.name)+' disconnected — reconnecting…'});
    broadcastState();recheckKickVotes(); /* BUILD 418 */
    const _gst=state;graceTimers[id]=setTimeout(()=>{if(state===_gst)hostOnLeave(id,true)},60000); /* BUILD537 drawer shortcut par bhi 60s ghost-removal timer */
    if(state.drawerId===id&&state.phase==='drawing'&&allGuessed()&&!state.players.some(x=>x.id!==id&&x.connected===false&&!state.guessed.includes(x.id))){broadcastChat({kind:'system',text:'The drawer disconnected!'});endTurn('drawerLeft');return} /* BUILD535 sab guess ho gaya, drawer disconnect par 10s murda turn band */
    if(state.drawerId===id&&(state.phase==='drawing'||state.phase==='choosing')){
      const _dst=state,_dts=state.turnSeq;graceTimers[id+'-drawer']=setTimeout(()=>{
        const cur=playerById(id);
        if(isHost&&state===_dst&&state.turnSeq===_dts&&cur&&cur.connected===false&&state.drawerId===id&&
           (state.phase==='drawing'||state.phase==='choosing')){ /* audit: purana drawer-grace timer agle turn/room ka turn na mare */
          broadcastChat({kind:'system',text:'The drawer disconnected!'});endTurn('drawerLeft'); /* BUILD 374 summary me sahi wajah */
        }
      },10000); /* BUILD 286: 20s murda turn -> 10s grace */
    }
    // grace timer upar arm ho chuka (BUILD537)
    /* BUILD 299: akela guesser disconnect (tab close/net) — drawer poora timer/60s akela atka rehta tha; immediate-leave jaisa turn khatam */
    if(state.phase==='drawing'&&state.drawerId!==id&&
       (allGuessed()||!state.players.some(x=>x.id!==state.drawerId&&x.connected!==false))){
      /* BUILD 409 grace disconnect (phone lock 5s) par turn turant na mare — 12s me wapas na aaye tabhi end, explicit leave par turant (neeche) */
      const _ts2=state.turnSeq,_st2=state;clearTimeout(state._allGuessedTimer);state._allGuessedDeadline=Date.now()+12000;state._allGuessedTimer=setTimeout(()=>{_st2._allGuessedTimer=null;if(isHost&&state===_st2&&state.phase==='drawing'&&state.turnSeq===_ts2&&state.drawerId!==id&&Date.now()>=state._allGuessedDeadline-50&&(allGuessed()||!state.players.some(x=>x.id!==state.drawerId&&x.connected!==false)))endTurn();else _st2._allGuessedDeadline=null /* audit: grace timer bina endTurn fire ho (guesser wapas aaya, guess nahi kiya) to purani deadline stale rehkar agle disconnect/sahi-guess par turn turant kaat deti thi, 12s grace milta hi nahi tha */},12000) /* BUILD491 */} /* BUILD482 purani room timer nayi room turn na mare */ /* BUILD 338 choosing me guesser disconnect par drawer ka turn waste nahi */
    return;
  }
  if(graceTimers[id]){clearTimeout(graceTimers[id]);delete graceTimers[id]}
  if(graceTimers[id+'-drawer']){clearTimeout(graceTimers[id+'-drawer']);delete graceTimers[id+'-drawer']}
  /* Pending points pehle settle karo, warna leave/rejoin par gayab.
     Sirf drawing/choosing me pending hote hain: turnEnd/podium par
     endTurn pehle hi score me jod chuka hota hai (turnPoints sirf
     overlay display ke liye bacha rehta hai) — wahan dobara jodne
     se score double ho jata tha. */
  const _pendingPts=state.phase==='drawing'||state.phase==='choosing';
  /* BUILD 324: leaver ke turn points summary me dikhein — drawer bonus
     turnPoints me likho (score me pre-settle ke saath), naam bhi rakho
     taaki row delete hone ke baad overlay extra row bana sake. endTurn
     sirf present players ko add karta hai, double-count nahi hoga. */
  if(_pendingPts&&state.drawerId===id&&state.guessed.length)state.turnPoints[id]=(state.turnPoints[id]||0)+drawerPoints(); /* BUILD 332 */
  if(_pendingPts&&state.turnPoints[id])p.score+=state.turnPoints[id];
  if(state._tpSettled&&state._tpSettled[id]){state.turnPoints[id]=(state.turnPoints[id]||0)+state._tpSettled[id];delete state._tpSettled[id]} /* BUILD 325 rejoin-phir-leave summary row bache, score upar settle ho chuka */
  if(state.turnPoints[id]>0){state._tpNames=state._tpNames||{};state._tpNames[id]=p.name;state._tpAvatars=state._tpAvatars||{};state._tpAvatars[id]=p.avatar} /* BUILD 334 */
  /* BUILD565 explicit leave/kick/grace-expiry par 12345 key saaf (cleared-on-leave
     rule) — pehle rejoin par banner bina code likhe khud wapas aa jata tha.
     secretEverKeys mat chhuo: is turn ki leak-protection rejoin par bhi rahe.
     Grace-disconnect (immediate=false) upar return ho jata hai, key rehti hai. */
  secretRevealKeys.delete(p.friendCode);secretRevealKeys.delete(p.id);secretRevealKeys.delete(normalizeShortCode(p.friendCode));if(p.legacyCode)secretRevealKeys.delete(normalizeShortCode(p.legacyCode));
  rememberScore(state,p); // wapas aaye to yahi score milega (usi game me)
  const _oi=state.order.indexOf(id);
  state.players=state.players.filter(x=>x.id!==id);
  state.order=state.order.filter(x=>x!==id);
  if(_oi>=0&&_oi<=state.turnIdx&&state.phase!=='lobby'&&!(state._waitReconnect==='choosing'&&_oi===state.turnIdx))state.turnIdx--; /* BUILD 318 wait me upcoming drawer hate to previous repeat nahi */
  /* guessed se mat hatao: rejoin karke dobara guess/points na mile. */
  /* BUILD 324 turnPoints[id] summary ke liye rakho, agle turn reset hoga */ delete lastSeenAt[id]; /* BUILD546 kickVotes friendCode key leave par bache */
  if(_announceOk('leave:'+(normalizeShortCode(p.friendCode)||p.name)))broadcastChat({kind:'leave',text:_displayName(p.name)+' left the room!'});
  if(state.phase==='drawing'||state.phase==='choosing'){
    if(state.drawerId===id){broadcastChat({kind:'system',text:'The drawer left the game!'});endTurn('drawerLeft')}
    /* BUILD 275: akela guesser chala gaya to drawer akela poora timer
       atka rehta tha — koi guesser bacha hi nahi to turn khatam. */
    else if(allGuessed()||!state.players.some(x=>x.id!==state.drawerId&&x.connected!==false)){/* BUILD 411 explicit leave/kick par bhi grace-disconnected guesser ka 12s mauka na mare (409/410 ka teesra path) */if(state.players.some(x=>x.id!==state.drawerId&&x.connected===false&&!state.guessed.includes(x.id))){const _ts4=state.turnSeq,_st4=state;clearTimeout(state._allGuessedTimer);state._allGuessedDeadline=Date.now()+12000;state._allGuessedTimer=setTimeout(()=>{_st4._allGuessedTimer=null;if(isHost&&state===_st4&&state.phase==='drawing'&&state.turnSeq===_ts4&&Date.now()>=state._allGuessedDeadline-50&&(allGuessed()||!state.players.some(x=>x.id!==state.drawerId&&x.connected!==false)))endTurn();else _st4._allGuessedDeadline=null /* audit: grace timer bina endTurn fire ho (guesser wapas aaya, guess nahi kiya) to purani deadline stale rehkar agle disconnect/sahi-guess par turn turant kaat deti thi, 12s grace milta hi nahi tha */},12000) /* BUILD491 */} /* BUILD482 */else endTurn()}
  }
  broadcastState();recheckKickVotes(); /* BUILD 418 */
}
function sanitizedState(forId,hideWord){
  const s=JSON.parse(JSON.stringify(state));
  /* BUILD 247: turnEnd/podium par mirror tab ko bhi word + poori guessed
     list dikhe — pehle mirror par 'Nobody guessed it' aata tha jabki
     points mil chuke hote the. Drawing ke dauran mirror se word/guessed
     chhupa hi rehta hai taaki wo alag se guess kar sake. */
  const _ended=state.phase==='turnEnd'||state.phase==='podium';
  const canSeeWord=_ended||(!hideWord&&(forId===state.drawerId||state.guessed.includes(forId)));
  if(state.word){
    let idx=0;
    s.hintParts=state.word.split(' ').map(w=>{
      /* BUILD 294: hyphen/punctuation literal dikhe, count sirf letters ka (arc-en-ciel 11 blank tha) */
      const chars=[...w].map(ch=>{const _i=idx++;return /[a-z0-9]/i.test(ch)?(state.revealed.includes(_i)?ch:'_'):ch});
      idx++; // skip the space between words
      return{count:[...w].filter(ch=>/[a-z0-9]/i.test(ch)).length,chars:chars};
    });
    s.hintDisplay=s.hintParts.map(x=>x.chars.join(' ')).join('   ')+'  '+s.hintParts.map(x=>x.count).join(' ');
  }
  delete s._allGuessedTimer;s.players.forEach(p=>{delete p.sessionId;delete p.instanceId;delete p._pendingProfile;delete p._micTimer;delete p._profTimer; /* BUILD494 foreign timer ID clear nahi */if(!canSeeWord&&_nameLeaksWord(p.name))p.name='Player' /* BUILD 472 apna naam bhi mask */}); /* BUILD 414 pehle se rakha naam hi word ho to player-list se leak */ /* BUILD 317 deferred naam state me leak na ho */
  if(!canSeeWord){s.word=null;s.lastWord=null; /* BUILD 416 scoreMemory/_tpNames se naam=word leak; audit: recycled word lastWord se, purana podiumSnapshot naam=word se leak hota tha */
    if(Array.isArray(s.podiumSnapshot))s.podiumSnapshot.forEach(x=>{if(x&&_nameLeaksWord(x.name))x.name='Player'});
    if(s._tpNames)Object.keys(s._tpNames).forEach(k=>{if(_nameLeaksWord(s._tpNames[k]))s._tpNames[k]='Player'});
    if(s.scoreMemory)Object.keys(s.scoreMemory).forEach(k=>{const e=s.scoreMemory[k];if(k.startsWith('name:')&&_nameLeaksWord(k.slice(5)))delete s.scoreMemory[k];else if(e&&_nameLeaksWord(e.name))e.name='Player'})}
  /* BUILD 285: usedWords history + customWords pool guesser ko bhejne se
     bache hue words deduce ho jate the (custom-only game me poora pool
     sabko dikhta tha). Sirf host/drawer ko asli values; baakiyon ko khali. */
  if(hideWord||!(state.players.find(x=>x.id===forId)||{}).host){
    s.usedWords=[];if(s.settings)s.settings.customWords='';} /* BUILD 314 mirror tab ko usedWords/custom pool leak band */
  if(hideWord&&!_ended)s.lastWord=null; /* BUILD 314 */
  if(hideWord||forId!==state.drawerId)s.choices=[];
  if(hideWord&&!_ended)s.guessed=s.guessed.filter(id=>id!==forId);
  s.youId=forId;
  s.mirror=!!hideWord; // BUILD 245: mirror tab ko batao wo spectator hai
  return s;
}
function broadcastState(){
  if(!isHost||!state)return;
  _dedupePlayersByCode(state); /* BUILD632 host list me bhi duplicate UID row na dikhe */
  armAllGuessedGrace(); /* BUILD495 */
  if(state.phase!=='lobby'&&state.phase!=='podium'){state.participantKeys=state.participantKeys||[];state.players.forEach(pl=>{const k=normalizeShortCode(pl.friendCode)||pl.id;if(k&&((state.order||[]).includes(pl.id)||(state.drawnKeys||[]).includes(k)||(pl.score||0)>0)&&!state.participantKeys.includes(k))state.participantKeys.push(k)});if(state.participantKeys.length>32)state.participantKeys=state.participantKeys.slice(-32)} /* BUILD525 host/guest cap ek jaisa */ /* BUILD 416 draw karke rejoin wala participant summary/podium/Record se gayab nahi; fresh podium joiner add nahi hota */
  scheduleHostSnapshot();
  state._seq=(state._seq||0)+1;
  Object.entries(guestConns).forEach(([id,conn])=>{try{conn.send({type:'state',state:sanitizedState(id)})}catch(e){}});
  mirrorConns=mirrorConns.filter(c=>{if(c&&!c._closed)return true;secretMirrorConns.delete(c);return false}); /* audit: band mirror conn secret set me leak rehkar har secret/chat usi par bheja jata tha */
  mirrorConns.forEach(c=>{try{c.send({type:'state',state:sanitizedState(myId,true)})}catch(e){}});
  /* BUILD 286: election successor (pehla connected non-host) ko private
     backup — sanitized state me customWords/usedWords khali jate hain,
     isliye net-drop election par custom game normal words par gir jata
     tha, 12345 holders reveal kho dete the, 6789 queue gayab. Sirf
     badlav par bhejo (hash), har broadcast par nahi. */
  /* BUILD 378 backup pehle 3 successors ko — rank-0 bhi gaya ho to
     rank-1 custom words/12345/6789/kicked kho deta tha */
  const _succAll=state.players.filter(p=>!p.host&&p.connected!==false&&guestConns[p.id]&&guestConns[p.id].open);const _succs=[..._succAll].sort((a,b)=>(lastSeenAt[b.id]||0)-(lastSeenAt[a.id]||0));const _fullBkIds=new Set(_succAll.slice(0,1).map(p=>p.id));if(_succAll[0]&&_succs[0]&&_succs[0].id!==_succAll[0].id&&Date.now()-(lastSeenAt[_succAll[0].id]||0)>8000)_fullBkIds.add(_succs[0].id); /* BUILD517 rank-0 stale-dead ho to recent successor ko bhi full backup, warna sirf rank-0 (privacy) */ /* BUILD513 word/choices/custom pool 4 guessers ko plaintext nahi, sirf election rank-0 successor + mirror */ /* BUILD510 full backup election rank0/1 + sabse recent, sirf recency nahi */ /* BUILD509 full backup zinda successor ko, stale rank-0/1 ko nahi */ /* BUILD 409 backup sab successors ko, 5th promote par custom words na khoyein */
  if(_succs.length||mirrorConns.length){ /* BUILD481 mirror successor ko full backup */
    const _bk={customWords:state.settings?state.settings.customWords:'',usedWords:(state.usedWords||[]).filter(w=>w!==state.word&&!(state.choices||[]).includes(w)), /* BUILD 417 unchosen choices bhi leak the */
      secretKeys:[...secretRevealKeys],secretEverKeys:[...secretEverKeys],secretMirrorWanted:_cleanMirrorWanted([...secretMirrorWanted]) /* BUILD565 election successor ko mirror wanted, sirf full backup */,kickedKeys:[...kickedKeys],pendingBlueprintDrawer:pendingBlueprintDrawer,guessedIds:(state.guessed||[]).slice(0,16) /* BUILD563 mirror promotion par host ka apna guessed status sanitized state se gayab tha — double points */,kickVotes:Object.fromEntries(Object.entries(kickVotes).map(([k,v])=>[k,[...v]])),turnWord: /* BUILD513 */(state.phase==='drawing'||state.phase==='choosing')?{word:state.word||null,choices:(state.choices||[]).slice(0,3),gameId:state.gameId||null,turnSeq:state.turnSeq||0,drawerId:state.drawerId||null}:null}; /* BUILD507 host drop par successor ke paas word/choices nahi the, turn kat jata tha — sirf full backup (rank-0/mirror), lite me nahi */
    const _lite={customWords:'',usedWords:[],secretKeys:[],secretMirrorWanted:[],secretEverKeys:_bk.secretEverKeys /* BUILD544 lite promote par 12345 ever-secret leak-protection na khoye, word/choices phir bhi nahi */,kickedKeys:_bk.kickedKeys /* BUILD513 lite me 12345 holder list bhi nahi */ /* BUILD502 rank-1 promote par 12345 holders na khoyein */,pendingBlueprintDrawer:pendingBlueprintDrawer,kickVotes:_bk.kickVotes}; /* BUILD 417 poora custom pool/12345 holders har guest ko nahi, sirf rank-0 successor ko */
    const _h=[..._fullBkIds].sort().join(',')+'|'+_succs.map(p=>p.id).sort().join(',') /* BUILD556 heartbeat order backup resend band */+'|m'+mirrorConns.map(c=>c.peer||c._playerId||'').join(',')+'|'+JSON.stringify(_bk); /* BUILD487 replacement mirror backup miss band */ /* BUILD484 naya mirror backup miss na kare */
    if(_h!==_lastBackupHash||Date.now()-_lastBackupAt>60000){_lastBackupHash=_h;_lastBackupAt=Date.now();_bk.seq=state._seq||0;_lite.seq=state._seq||0;_bk.epoch=hostEpoch;_lite.epoch=hostEpoch; /* BUILD509 purana backup naye host ke baad na chadhe */ /* seq hash ke baad — warna har broadcast backup bhejta; audit: ek dropped backup kabhi resend nahi hota tha, election par custom/12345/kicked kho jata tha */
      _succs.forEach(p=>{try{guestConns[p.id].send({type:'host-backup',backup:_fullBkIds.has(p.id)?_bk:_lite})}catch(e){}}) /* BUILD508 rank-0 conn stale/host+rank0 drop par rank-1 ko bhi word backup */;mirrorConns.forEach(c=>{try{c.send({type:'host-backup',backup:_bk})}catch(e){}})}
  }
  renderState(sanitizedState(myId));
}
let _chatSeq=Date.now();const _announceAt={};
function _announceOk(key){const _n=Date.now();if(_announceAt[key]&&_n-_announceAt[key]<30000)return false;_announceAt[key]=_n;for(const _k in _announceAt)if(_n-_announceAt[_k]>120000)delete _announceAt[_k];return true} /* BUILD648 reconnect flap joined/host/leave spam 30s me ek baar */
function broadcastChat(msg){
  if(msg&&msg.kind!=='clear'&&!msg._cid)msg._cid='c'+(++_chatSeq).toString(36)+'-'+(roomCode||''); /* BUILD648 dual transport/mirror duplicate chat dedupe */
  Object.values(guestConns).forEach(c=>{try{c.send({type:'chat',msg:msg})}catch(e){}});
  mirrorConns.forEach(c=>{try{c.send({type:'chat',msg:msg})}catch(e){}});
  addChat(msg);
}
function sendTo(id,msg,conn){if(msg&&msg.type==='secret-word-off'&&!msg.stale&&msg.sseq==null){msg.sseq=++_secretSeq;msg.sepoch=hostEpoch} /* BUILD558 delayed duplicate off naye on ko na mare */ if(conn){try{conn.send(msg)}catch(e){}return}const c=guestConns[id];if(c){try{c.send(msg)}catch(e){}}else if(id===myId)guestOnData(msg)}
/* Secret 12345 reveal: payload sirf code likhne wale ko private jata hai.
   Choosing me word choices, drawing me chosen word. */
let _secretSeq=Date.now(); /* BUILD558 secret on/off ordering; time-based taaki host refresh (same epoch) par seq reset hokar naye secret ignore na hon */
function secretPayload(){
  if(!state)return null;
  if(state.phase==='drawing'&&state.word)return{type:'secret-word',word:state.word,gameId:state.gameId||null,turnSeq:state.turnSeq||0,sseq:++_secretSeq,sepoch:hostEpoch}; /* BUILD 474 stale turn payload drop */
  if(state.phase==='choosing'&&state.choices&&state.choices.length)
    return{type:'secret-word',choices:state.choices.slice(),gameId:state.gameId||null,turnSeq:state.turnSeq||0,sseq:++_secretSeq,sepoch:hostEpoch};
  return null;
}
let _sendingSecretHolders=false;
function sendSecretTo(pl,conn){
  const m=secretPayload();if(!m||!pl)return false;
  const _ek=pl.friendCode||pl.id,_newEver=!secretEverKeys.has(_ek);
  secretEverKeys.add(_ek); /* BUILD513 word dekh liya to off ke baad bhi leak band */
  sendTo(pl.id,m,conn);
  if(_newEver&&isHost&&state&&!_sendingSecretHolders)broadcastState(); /* BUILD522 ever-key successor backup me turant, host mare to leak-protection na khoye */
  return true;
}
function handleSecretOff(p,conn){
  if(!p)return;
  if(state&&state._creatorReclaiming&&isHost){sendTo(p.id,{type:'secret-off-rejected'},conn);const _qn=Date.now();if(!p._cdReplyAt||_qn-p._cdReplyAt>2500){p._cdReplyAt=_qn;sendTo(p.id,{type:'chat',msg:{kind:'system',text:'Host transfer in progress — please try again in a moment.'}},conn)}return} /* BUILD555 reclaim secret-off reject ack, client banner/flags restore, toggle ulta nahi */
  if(conn){const _was=secretMirrorConns.delete(conn);const _wasW=conn._mirrorSession?secretMirrorWanted.delete(conn._mirrorSession):false;sendTo(p.id,{type:'secret-word-off'},conn);if((_was||_wasW)&&isHost&&state)broadcastState();return} /* BUILD565 wanted-only off par bhi backup fresh, warna resurrect */ /* BUILD522 mirror off backup fresh, flood par broadcast band */
  const _had=[p.friendCode,normalizeShortCode(p.friendCode),p.id,p.legacyCode?normalizeShortCode(p.legacyCode):null].map(k=>k?secretRevealKeys.delete(k):false).includes(true); /* audit: backup/legacy variant key Off ke baad bachi rehti thi, hostOnLeave/prune jaisa saara variant saaf */
  sendTo(p.id,{type:'secret-word-off'});if(_had&&isHost&&state)broadcastState(); /* BUILD522 holder na ho to secret-off flood full-state broadcast amplification band */
}
function sendSecretToHolders(){
  if(!state)return;
  const _everBefore=secretEverKeys.size;_sendingSecretHolders=true;
  state.players.forEach(pl=>{
    if(pl.id!==state.drawerId&&_hasSecretKey(pl))sendSecretTo(pl); /* BUILD 415 drawer ko apna secret banner nahi */
  });
  secretMirrorConns.forEach(c=>{const m=secretPayload();if(m){const _h=state.players.find(x=>x.host);if(_h)secretEverKeys.add(_h.friendCode||_h.id);try{c.send(m)}catch(e){}}}); /* BUILD517 mirror holder ever-secret har turn refresh, primary tab leak band */
  _sendingSecretHolders=false;if(secretEverKeys.size!==_everBefore&&isHost)broadcastState(); /* BUILD522 ever-key backup turant fresh */
}
function validateCustomWords(raw,customOnly,gameMode){
  if(!customOnly&&gameMode&&gameMode!=='Hard')return{words:[],error:''}; /* BUILD638 Easy/Medium me custom words use hi nahi hote, purana/invalid text Start block na kare */
  raw=String(raw||'');
  if(raw.length>20000)return{words:[],error:'Custom words are too long: 20000 characters maximum.'};
  if(!raw.trim())return customOnly?{words:[],error:'Add at least 10 custom words, or untick "Use custom words only".'}:{words:[],error:''};
  const words=raw.split(',').map(w=>w.trim()).filter(Boolean);
  const _secretNorm=w=>w.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim().replace(/^(?:the|a|an) (?=.)/,'').replace(/^(?:the|a|an) (?=.)/,''); /* BUILD562 double-article secret custom word bhi block */ /* audit: 'the 12345'/'a 6789' custom word secret-intercept se kabhi guess nahi hota tha (481 article form validate me miss) */
  const bad=words.find(w=>w.length<1||w.length>32||/[^\x00-\x7F]/.test(w)||!/[a-z0-9]/i.test(w)|| /* BUILD 335 non-ASCII letter hint me pehle se dikh jata tha */['12345','6789','one two three four five','six seven eight nine'].includes(_secretNorm(w))||['12345','6789'].includes(_secretNorm(w).replace(/ /g,''))); /* BUILD 293: '12 345'/'one two...' custom word kabhi guess hi nahi hota tha (secret intercept) */
  if(bad)return{words:[],error:['12345','6789','one two three four five','six seven eight nine'].includes(_secretNorm(bad))||['12345','6789'].includes(_secretNorm(bad).replace(/ /g,''))?'"'+bad+'" cannot be a custom word — please use a different word.':/[^\x00-\x7F]/.test(bad)?'"'+bad.slice(0,40)+'" has an accented or non-English letter — custom words can use plain A-Z letters, numbers, spaces and hyphens only. Rewrite it without the accent.':'Each custom word must be 1-32 characters with letters or numbers: "'+bad.slice(0,40)+'" does not fit.'};
  const _seenN=new Set();const _uniq=words.map(w=>w.toLowerCase().replace(/\s+/g,' ')).filter(w=>{const k=w.replace(/[^a-z0-9]/g,'');if(_seenN.has(k))return false;_seenN.add(k);return true}); /* BUILD 316 ice-cream/ice cream/icecream ek hi word */
  if(_uniq.length<10)return{words:[],error:'Minimum of 10 different custom words needed (you have '+_uniq.length+'). Separate words with commas.'};
  return{words:_uniq,error:''};
}
function showCustomWordsError(err){
  const el=$('customWordsError');if(!el)return;
  el.textContent=err||'';el.classList.toggle('hidden',!err);
}
function readSettingsFromUI(){
  return{maxPlayers:Math.min(8,Math.max(2,+$('setMaxPlayers').value||8)),language:$('setLanguage').value,drawTime:[15,30,45,60,80,90,120,150,180,240].includes(+$('setDrawTime').value)?+$('setDrawTime').value:80,rounds:+$('setRounds').value||3,
    gameMode:['Easy','Medium','Hard'].includes($('setGameMode').value)?$('setGameMode').value:'Medium',wordCount:3,hints:+$('setHints').value, /* BUILD629 UI se Classic/blank mode ya invalid drawTime state me na jaye; default Medium/80, 240 valid */
    customWords:$('setCustomWords').value,customOnly:$('setCustomOnly').checked};
}
function applySettingsToUI(s){
  s=Object.assign(defaultSettings(),s||{});
  /* BUILD 234: word count hamesha 3 (Mohit) — purani saved/broadcast
     value 4/5 ho to bhi UI 3 hi dikhaye, host ko galat count na dikhe. */
  s.wordCount=3;
  $('setMaxPlayers').value=String(s.maxPlayers);$('setLanguage').value=s.language;
  $('setDrawTime').value=String(s.drawTime);$('setRounds').value=String(s.rounds);
  $('setGameMode').value=['Easy','Medium','Hard'].includes(s.gameMode)?s.gameMode:'Medium';$('setWordCount').value=String(s.wordCount);
  $('setHints').value=String(s.hints);$('setCustomWords').value=s.customWords||'';$('setCustomWords').placeholder=(!isHost&&s.customOnly&&!s.customWords)?'Custom words hidden by host':''; /* BUILD 409 guest ko khali box broken na lage */
  $('setCustomOnly').checked=!!s.customOnly;
  if(!isHost)showCustomWordsError(''); /* BUILD 405 purani room ka error guest lobby me na dikhe */
  /* BUILD 156: programmatic value set par 'change' fire nahi hota, isliye
     glass dropdown label 700ms interval tak purani/default value (80/3)
     dikhata tha. Label ko turant sync karo. */
  document.querySelectorAll('#hostSettings select').forEach(sel=>
    sel.dispatchEvent(new Event('glass-sync')));
}
['setMaxPlayers','setLanguage','setDrawTime','setRounds','setGameMode','setWordCount','setHints','setCustomWords','setCustomOnly']
.forEach(id=>$(id).addEventListener('change',()=>{
  if(isHost&&state&&state.phase==='lobby'&&!state._creatorReclaiming){ /* BUILD 427 */
    state.settings=readSettingsFromUI();
    const _connN=state.players.filter(p=>p.connected!==false).length;
    const _clamp=Math.min(8,_connN);if(state.settings.maxPlayers<_clamp){state.settings.maxPlayers=_clamp;$('setMaxPlayers').value=String(_clamp); /* BUILD539 creator 9/8 limit permanent na bane */
      document.querySelectorAll('#hostSettings select').forEach(sel=>sel.dispatchEvent(new Event('glass-sync')));
      toast('Player limit cannot be below '+_clamp+' — that many players are already in the room')} /* BUILD 335 5/2 lobby na bane */
    saveRoomSettings();
    showCustomWordsError(validateCustomWords(state.settings.customWords,state.settings.customOnly,state.settings.gameMode).error);
    broadcastState();publishPublicRoom(); /* BUILD 409 announce stale na rahe */
  }
}));
$('setCustomWords').addEventListener('input',e=>{
  showCustomWordsError(validateCustomWords(e.target.value,$('setCustomOnly').checked,$('setGameMode').value).error);
  if(isHost&&state&&state.phase==='lobby'&&!state._creatorReclaiming){state.settings.customWords=e.target.value; /* BUILD487 reclaim snapshot rollback band */saveRoomSettings();clearTimeout(window._cwBc);window._cwBc=setTimeout(()=>{if(isHost&&state)broadcastState()},800)} /* BUILD 467/472 */
});
$('startGameBtn').onclick=()=>{
  if(state&&state._creatorReclaiming){toast('Host transfer in progress — one moment…');return} /* BUILD 427 snapshot rollback band */
  if(!roomConfirmed){toast(isHost?'Room is still being created…':'Join not confirmed yet — please wait a moment');return}
  if(!isHost){if(isMirrorTab&&typeof _mirrorReclaim==='function'){window._pendingStartAfterReclaim=Date.now();_mirrorReclaim(true);toast('Taking over as host — game will start automatically')}else toast('Only the host can start the game');return} /* BUILD667 host return stale other-tab Start dead band: reclaim force + pending start auto */
  if(!state){toast('Room is not ready');return}
  if(state.phase!=='lobby'&&state.phase!=='podium'){toast('Game is already running');return}
  if(state.players.filter(p=>p.connected!==false).length<2){ /* BUILD 408: 407 ka order/score filter fresh lobby me count 0 kar deta tha, game start hi nahi hota tha; solo-winner pool showPodium me alag se filtered hai */toast('At least 2 players needed — share the link!');return}
  state.settings=readSettingsFromUI();saveRoomSettings();
  const customCheck=validateCustomWords(state.settings.customWords,state.settings.customOnly,state.settings.gameMode);
  showCustomWordsError(customCheck.error);
  if(customCheck.error){toast(customCheck.error);broadcastState();$('lobbyStatus').textContent=customCheck.error;return} /* BUILD638 broadcast render status overwrite karta tha, error uske baad likho */
  const _connPlayers=state.players.filter(p=>p.connected!==false);if(_connPlayers.length>state.settings.maxPlayers&&!(_connPlayers.length===state.settings.maxPlayers+1&&state.creatorCode&&_connPlayers.some(p=>normalizeShortCode(p.friendCode)===normalizeShortCode(state.creatorCode)))){toast('Player limit is ' /* BUILD538 creator reclaim 9/8 Start band na ho */+state.settings.maxPlayers+' but '+_connPlayers.length+' players are in the room');return}
  state.players.forEach(p=>{p.score=0;p.wins=0;p.likes=0;p.dislikes=0});
  kickVotes={};state.drawnKeys=[];state.usedWords=[];state.choices=[];state.wordRefreshUsed=false;state.revealed=[];state.rated={};
  state.turnPoints={};state._tpNames={};state._tpAvatars={};state._tpSettled={};state.guessed=[];state.word=null;state.lastWord=null;state.turnEndReason='';state._waitReconnect=null;state._waitUntil=null;delete state._repairDrawerId;delete state._repairWaitTries;clearTimeout(state._allGuessedTimer);state._allGuessedTimer=null;state._allGuessedDeadline=null;_drawerTotalOverride=null; /* audit: pichhli game ka repair/wait/points/summary nayi game me na ghuse */
  state.scoreMemory={}; // naya game: purana score carry nahi hoga
  state.order=state.players.filter(p=>p.connected!==false).map(p=>p.id);state.participantKeys=state.players.filter(p=>p.connected!==false).map(p=>normalizeShortCode(p.friendCode)||p.id); /* BUILD 416 */
  // shuffle first drawer order, then it repeats each round
  for(let i=state.order.length-1;i>0;i--){const j=ri(i+1);[state.order[i],state.order[j]]=[state.order[j],state.order[i]]}
  _skipReconnectWait=false;_choosingWaitTries=0; /* BUILD 315 */
  state.round=1;state.turnIdx=0;state.winnerCounted=false;state.podiumSnapshot=null;state.gameId=Date.now()+'-'+Math.random().toString(36).slice(2,7);
  broadcastChat({kind:'clear'});broadcastChat({kind:'system',text:'Game started! Round 1 of '+state.settings.rounds});
  publishPublicRoom(); /* BUILD 409 full/started room Quick Play ko na dikhe */
  startChoosing();
};
function _modePools(){
  /* BUILD 404: pehle non-English Medium=poora pool (easy half samet) aur
     Hard=Medium jaisa hi tha; English Hard me easy words aa sakte the.
     Ab teeno mode alag: Easy sirf easy, Medium sirf medium,
     Hard = medium + hard mix (pickWordChoices dono pakka lata hai). */
  const _isEn=!state.settings.language||state.settings.language==='English';
  if(_isEn)return{easy:EASY_WORDS,medium:WORDS.filter(w=>!EASY_WORDS.includes(w)&&!MEDIUM_HARD_WORDS.has(w)),hard:HARD_WORDS.concat([...MEDIUM_HARD_WORDS])}; /* BUILD527 hard words Medium me nahi, Hard pool me */
  const _langPool=WORDS_BY_LANGUAGE[state.settings.language]||WORDS;
  /* BUILD557 dusri language bhi English concept index se: Easy concept
     Medium me nahi, hard concept sirf Hard me (length-third galat tha). */
  const _easySet=new Set(EASY_WORDS),_hardSet=new Set([...HARD_WORDS,...MEDIUM_HARD_WORDS]);
  const _pick=_pred=>WORDS.map((w,i)=>_pred(w)?_langPool[i]:null).filter(Boolean);
  return{easy:_pick(w=>_easySet.has(w)),medium:_pick(w=>!_easySet.has(w)&&!_hardSet.has(w)),hard:_pick(w=>_hardSet.has(w))};
}
function wordPool(){
  const custom=validateCustomWords(state.settings.customWords,state.settings.customOnly).words;
  if(state.settings.customOnly&&custom.length>=10)return custom;
  const mode=['Easy','Medium','Hard'].includes(state.settings.gameMode)?state.settings.gameMode:'Medium';
  const _mp=_modePools();
  const base=mode==='Easy'?_mp.easy:mode==='Hard'?_mp.medium.concat(_mp.hard):_mp.medium; /* BUILD536 Medium sirf medium, easy/hard dono bahar */
  return (custom.length>=10&&mode==='Hard')?base.concat(custom):base; /* BUILD557 custom sirf Hard/customOnly, Medium sirf medium */
}
function pickWordChoices(exclude){
  const count=3;
  const _nkB=w=>String(w).toLowerCase().replace(/[^a-z0-9]/g,''); /* BUILD 419 'ice-cream' vs 'ice cream' used ke baad repeat hota tha */
  let banned=new Set([...(state.usedWords||[]),...(exclude||[])].map(_nkB));
  let pool=[...new Set(wordPool())].filter(w=>!banned.has(_nkB(w)));{const _sn=new Set();pool=pool.filter(w=>{const k=_nkB(w);if(_sn.has(k))return false;_sn.add(k);return true})} /* BUILD 316 choices me normalized duplicate nahi */
  if(pool.length<count){
    // Pool exhausted: allow words from earlier turns again, but never
    // repeat the options currently being replaced.
    /* BUILD 400 pool khatam par saare used bhool jata tha, just-used word turant repeat; sirf sabse purane recycle karo */
    const _excl=new Set(exclude||[]);const _all=[...new Set(wordPool())];
    while(pool.length<count&&(state.usedWords||[]).length){const _old=state.usedWords.shift();if(!_excl.has(_old)&&_all.includes(_old)&&!pool.includes(_old))pool.push(_old)}
    if(pool.length<count)pool=_all.filter(w=>!_excl.has(w));
    banned=new Set([...(state.usedWords||[]),...(exclude||[])].map(_nkB)); /* BUILD 419 recycle ke baad banned stale tha, recycled hard words excluded rehte the */
  }
  const choices=[];
  const customOnly=state.settings.customOnly&&validateCustomWords(state.settings.customWords,true).words.length>=10;
  /* BUILD 360 Medium = sirf medium words, Easy = sirf easy words */
  if(!customOnly&&state.settings.gameMode==='Hard'&&count>=2){
    /* Hard = medium + hard mix: choices me dono pakke aayein (har language). BUILD 404 */
    const _mp2=_modePools();
    const hardPool=_mp2.hard.filter(w=>!banned.has(_nkB(w)));
    const medPool=_mp2.medium.filter(w=>!banned.has(_nkB(w)));
    /* BUILD 419 non-English lambe game me hard pool khatam = Hard me sirf medium; khali tier ke sabse purane used recycle karo */
    [[hardPool,_mp2.hard],[medPool,_mp2.medium]].forEach(([_tp,_tier])=>{if(_tp.length)return;const _exN=new Set((exclude||[]).map(_nkB));for(let i=0;i<(state.usedWords||[]).length&&_tp.length<2;i++){const _u=state.usedWords[i];if(_tier.includes(_u)&&!_exN.has(_nkB(_u))&&!_tp.some(w=>_nkB(w)===_nkB(_u))){_tp.push(_u);state.usedWords.splice(i,1);i--}}});
    const hardCount=count>=3?(Math.random()<0.5?1:2):1;
    for(let i=0;i<hardCount&&hardPool.length;i++)choices.push(hardPool.splice(ri(hardPool.length),1)[0]);
    if(medPool.length&&choices.length<count)choices.push(medPool[ri(medPool.length)]);
    const _custAll=validateCustomWords(state.settings.customWords,false).words;const _nk2=w=>String(w).toLowerCase().replace(/[^a-z0-9]/g,'');const _cust=_custAll.filter(w=>!banned.has(_nkB(w))&&!choices.some(c=>_nk2(c)===_nk2(w))); /* BUILD 415 icecreamtruck vs ice cream truck duplicate choices band */
    if(choices.length<count&&_custAll.length>=10&&_cust.length&&Math.random()<0.5)choices.push(_cust[ri(_cust.length)]); /* BUILD 414 Hard me custom words kabhi aate hi nahi the */
  }
  const _nk=w=>String(w).toLowerCase().replace(/[^a-z0-9]/g,'');
  while(choices.length<count&&pool.length){const w=pool.splice(ri(pool.length),1)[0];
    if(!choices.some(c=>_nk(c)===_nk(w)))choices.push(w)} /* BUILD 335 ice cream + ice-cream dono choices me na aayein */
  for(let i=choices.length-1;i>0;i--){const j=ri(i+1);[choices[i],choices[j]]=[choices[j],choices[i]]}
  return choices;
}
function refreshWords(p){
  if(state&&state._creatorReclaiming){sendTo(p.id,{type:'chat',msg:{kind:'system',text:'Host transfer in progress — please try again in a moment.'}});return} /* BUILD510 silent loss band */ /* BUILD 472 reclaim freeze */
  if(!isHost||!state||state.phase!=='choosing'||state.drawerId!==p.id||state.wordRefreshUsed)return;
  if(state._waitReconnect==='choosing'){sendTo(p.id,{type:'chat',msg:{kind:'system',text:'Waiting for players to reconnect — refresh in a moment.'}});return} /* BUILD510 refreshed choices wait timer discard na kare, refresh burn nahi */
  if(state.endsAt&&Date.now()>=state.endsAt)return; /* BUILD 294: expiry ke baad refresh choosing resurrect karta tha */
  const oldChoices=state.choices||[];
  const fresh=pickWordChoices(oldChoices);
  if(fresh.length<3)return; /* audit: word select hamesha 3 — adhoori fresh list par refresh burn/choices chhoti na hon */
  // Retire the replaced options so they do not repeat later this game.
  state.usedWords=state.usedWords||[];
  oldChoices.forEach(w=>{if(!state.usedWords.includes(w))state.usedWords.push(w)});
  state.choices=fresh;
  state.wordRefreshUsed=true;
  state.endsAt=Math.max(state.endsAt||0,Date.now()+5000);
  state.timeLeft=Math.max(state.timeLeft||0,5);
  broadcastState();
  sendSecretToHolders();
}
let _choosingWaitTries=0,_choosingWaitTimer=null,_skipReconnectWait=false,_migrationPendingUntil=0; /* BUILD 284; 364 migration ke baad guessers reconnect ho rahe hon to drawer ka choose turn na mare */
function startChoosing(keepRefresh){ /* BUILD 364 choosing-repair me drawer ko dusra free refresh nahi */
  const _prevDrawerId=state?state.drawerId:null; /* BUILD 633 repair me drawer badle to purane drawer ka used Refresh naye drawer ko inherit na ho */
  if(state&&state._creatorReclaiming)return; /* audit: reclaim freeze me reconnect-wait timer turn aage badha deta tha, creator promote par snapshot rollback */
  /* BUILD 261: beech game me sirf 1 player bacha (host/drawer leave, room
     PTH5U) to podium/winner NAHI — chala gaya player winner ban jata tha.
     Remaining player lobby me wapas, koi join kare to game phir start. */
  if(state.players.filter(p=>p.connected!==false).length<2&&state.round>=1){
    /* BUILD 270: 3+ player host-migration me baaki players reconnect
       hone me 3.5s se zyada lag sakta hai — turant lobby+score wipe
       galat tha. Rows bache hon to thoda wait karo, phir lobby. */
    if(state.players.length>=2&&_choosingWaitTries<20&&!_skipReconnectWait){ /* BUILD 364 grace 60s hai, wait bhi 60s — 16-60s me wapas aane wale ka score/podium wipe nahi */
      _choosingWaitTries++;state._waitReconnect='choosing'; /* BUILD 301 */
      if(_choosingWaitTries===1)broadcastChat({kind:'system',text:'Waiting for players to reconnect…'});
      state.endsAt=Date.now()+3200;state.timeLeft=3;broadcastState(); /* host clock baar-baar nextTurn na kare */
      clearTimeout(_choosingWaitTimer);
      _choosingWaitTimer=setTimeout(()=>{if(isHost&&state&&state.phase==='choosing'&&state._waitReconnect==='choosing')startChoosing(keepRefresh)},3000) /* BUILD505 drawer choose kar le to wait timer drawing turn reset na kare */; /* BUILD494 repair par doosra Refresh nahi */
      return}
    _choosingWaitTries=0;_skipReconnectWait=false;
    broadcastChat({kind:'system',text:'Not enough players — back to lobby. Waiting for more players…'});
    backToLobby();return}
  /* BUILD 419 repair drawer grace: 12s tak drawer reconnect ka wait, phir order ke end par (turn is round me bache) */
  if(state._repairDrawerId&&state.order[state.turnIdx]!==state._repairDrawerId){delete state._repairDrawerId;delete state._repairWaitTries} /* audit: repair drawer reconnect karke word choose kar le to stale repair agle round usi player ke turn par purani tries ke saath grace/skip badal deta tha */
  if(state._repairDrawerId&&state.order[state.turnIdx]===state._repairDrawerId){const _rp=playerById(state._repairDrawerId);
    if(_rp&&_rp.connected===false&&(state._repairWaitTries=(state._repairWaitTries||0)+1)<=4){state._waitReconnect='choosing';state.endsAt=Date.now()+3200;state.timeLeft=3;broadcastState();clearTimeout(_choosingWaitTimer);_choosingWaitTimer=setTimeout(()=>{if(isHost&&state&&state.phase==='choosing'&&state._waitReconnect==='choosing')startChoosing(true)},3000);return}
    if(_rp&&_rp.connected===false){const _di2=state.turnIdx;if(_di2<state.order.length-1){state.order.splice(_di2,1);state.order.push(_rp.id)}const _dk2=normalizeShortCode(_rp.friendCode)||_rp.id;state.drawnKeys=(state.drawnKeys||[]).filter(k=>k!==_dk2)}
    delete state._repairDrawerId;delete state._repairWaitTries}
  _choosingWaitTries=0;_skipReconnectWait=false;state._waitReconnect=null;clearTimeout(_choosingWaitTimer); /* BUILD 305 stale reconnect timer turn reset na kare */
  state.players.forEach(pl=>{if(pl.connected!==false&&!state.order.includes(pl.id)&&!(state.drawnKeys||[]).includes(normalizeShortCode(pl.friendCode)||pl.id))state.order.push(pl.id)}); /* BUILD 417 turnEnd-joiner agle turn se order me */
  // skip players who left
  while(state.turnIdx<state.order.length&&(!playerById(state.order[state.turnIdx])||playerById(state.order[state.turnIdx]).connected===false))state.turnIdx++;
  if(state.turnIdx>=state.order.length){nextRoundOrPodium();return}
  state.drawerId=state.order[state.turnIdx];
  if(pendingBlueprintDrawer&&pendingBlueprintDrawer!==state.drawerId){pendingBlueprintDrawer=null;pendingBlueprintConn=null} /* audit: repair/skip se drawer badle to purane drawer ki queued 6789 uske agle turn par auto-blueprint de deti thi */
  {const _dp=playerById(state.drawerId);const _dk=_dp?(normalizeShortCode(_dp.friendCode)||_dp.id):'';state.drawnKeys=state.drawnKeys||[];if(_dk&&!state.drawnKeys.includes(_dk))state.drawnKeys.push(_dk)} /* BUILD 294: leave+rejoin par dusra turn nahi */
  secretEverKeys.clear(); /* BUILD513 naya turn, purane ever-holder protection khatam */
  state.turnSeq=(state.turnSeq||0)+1;clearTimeout(state._allGuessedTimer);state._allGuessedTimer=null;state._allGuessedDeadline=null; /* BUILD 312 har turn ki alag pehchan; audit: purane turn ka grace deadline naye turn ka arm rokta tha */
  state.phase='choosing';state.word=null;state.guessed=[];state._turnGuesserTotal=state.players.filter(pl=>pl.id!==state.drawerId&&pl.connected!==false).length; /* BUILD 418 drawer fraction denominator turn-start par freeze — bina guess disconnect/leave wale denominator se gayab hokar drawer points inflate karte the */state.turnPoints={};state._tpNames={};state._tpAvatars={};state._tpSettled={};state.revealed=[];state.rated={}; /* BUILD 324 */
  state.usedWords=state.usedWords||[];
  state.wordRefreshUsed=(keepRefresh&&_prevDrawerId&&_prevDrawerId===state.drawerId)?!!state.wordRefreshUsed:false; /* BUILD 633 Refresh per-drawer hai, per-turn nahi */
  state.choices=pickWordChoices([]);
  state.endsAt=Date.now()+15000;state.timeLeft=15;
  const drawer=playerById(state.drawerId);
  /* BUILD 231: pehle choosing state, phir khaali actions — ulta order me
     guest abhi pichhle drawing phase me hota tha aur stale-snapshot guard
     khaali canvas ko ignore kar deta tha, purani drawing naye turn me
     guesser ko dikhti rehti thi. */
  broadcastState();
  actions=[];redoStack=[];broadcastActions();
  sendSecretToHolders();
}
function chooseWord(p,word,force){
  if(state&&state._creatorReclaiming){sendTo(p.id,{type:'chat',msg:{kind:'system',text:'Host transfer in progress — please choose again in a moment.'}});return} /* BUILD 420 */
  if(!isHost||state.phase!=='choosing'||state.drawerId!==p.id)return;
  /* BUILD 427 expiry ke baad bhi phase choosing hai to drawer ki tap accept karo (host clock 250ms me auto-pick karega; uske baad phase badal jata hai) — 14.8s tap network delay se chup-chaap dusra word milta tha */
  if(!state.choices.includes(word))return;
  clearTimeout(_choosingWaitTimer);state._waitReconnect=null;delete state._repairDrawerId;delete state._repairWaitTries; /* BUILD505 reconnect-wait timer live drawing turn na mare; audit: repair wait me drawer wapas aakar choose kare to stale repair agle round na ghuse */
  state.word=word;state.phase='drawing';state.usedWords=state.usedWords||[];
  (state.choices||[word]).forEach(w=>{if(!state.usedWords.includes(w))state.usedWords.push(w)}); /* BUILD 335 unchosen options agle turn repeat na hon (refresh jaisa) */
  state.endsAt=Date.now()+state.settings.drawTime*1000;state.timeLeft=state.settings.drawTime;
  if(!state.players.some(x=>x.id!==p.id&&x.connected!==false)){
    /* BUILD 364 host migration/restore ke turant baad guessers abhi reconnect
       ho rahe hote hain (sab connected=false) — drawer word choose kare to
       turn turant marna galat tha. Migration pending ho to drawing chalne do;
       12s me koi na aaye to turn khatam. */
    if((Date.now()<_migrationPendingUntil||state.players.some(x=>x.id!==p.id&&x.connected===false))&&state.players.some(x=>x.id!==p.id)){ /* BUILD 409 guesser grace me ho to drawer ka turn turant waste na ho */
      const _ts=state.turnSeq,_st=state; /* BUILD482 */
      const _disc0=Date.now();const _soloCheck=()=>{if(!(isHost&&state===_st&&state.phase==='drawing'&&state.turnSeq===_ts))return;if(state.players.some(x=>x.id!==state.drawerId&&x.connected!==false))return;const _last=Math.max(_disc0,...state.players.filter(x=>x.id!==state.drawerId).map(x=>lastSeenAt[x.id]||0));const _wait=_last+12000-Date.now();if(_wait>250)setTimeout(_soloCheck,_wait);else endTurn()};setTimeout(_soloCheck,12000); /* BUILD512 reconnect+disconnect par fresh 12s grace, purana timer turn na kaate */
    }else{broadcastState();endTurn();return}} /* BUILD 362 choosing me akela guesser gaya to drawer akela na draw kare */
  broadcastChat({kind:'system',text:_displayName(p.name)+' is drawing now!'});
  /* BUILD 378 pending 6789 broadcast se PEHLE clear — backup me stale
     pending rehkar agle turn auto-blueprint de deta tha */
  const _pendBp=pendingBlueprintDrawer===p.id?{conn:pendingBlueprintConn}:null;
  if(_pendBp){pendingBlueprintDrawer=null;pendingBlueprintConn=null}
  broadcastState();
  sendSecretToHolders();
  if(_pendBp){const _bc=_pendBp.conn;sendTo(p.id,{type:'blueprint',word:state.word,gameId:state.gameId||null,turnSeq:state.turnSeq||0},(guestConns[p.id]&&guestConns[p.id]!==_bc)?guestConns[p.id]:((_bc&&_bc.open!==false)?_bc:guestConns[p.id])) /* BUILD487 stale reconnect conn par blueprint gayab band */ /* BUILD 474 */ /* BUILD 374 reconnect par purana conn dead, blueprint gayab hota tha */}
}
function hintSchedule(){
  // Reveal up to Hints letters at even fractions of draw time (all modes).
  const total=state.settings.drawTime,elapsed=total-state.timeLeft;
  let hints=state.settings.hints;
  if(!state.word||hints<=0)return;
  let should;
  should=Math.min(hints,Math.floor(elapsed/(total/(hints+1))));
  const letterIdx=[];[...state.word].forEach((ch,i)=>{if(/[a-z0-9]/i.test(ch))letterIdx.push(i)}); /* BUILD 293: hint hyphen par waste hota tha */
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
const _guessCooldown={};const _secretCooldown={}; /* BUILD 317 */
/* audit: 'c@t'/'c4t'/Cyrillic-а wala 'cat' chat+naam me dikhne me word tha,
   par norm use 'c t'/'c4t' bana kar leak-check se nikaal deta tha.
   Sirf leak-check ke liye leet/homoglyph fold — sahi guess ke points nahi badlenge. */
/* BUILD588 'ba11'/'1ion' (1=l), '2ebra','do6','8all','ca+','€gg' leet aur
   flag/small-cap/squared akshar (🇨🇦🇹, ᴄᴀᴛ, 🅲🅰🆃) fold se bahar the —
   drawer/guessed/12345-holder ye likhkar word sab guessers ko broadcast
   kar deta tha. 1/!/| i bhi hai l bhi, isliye do fold variant check honge.
   NFKD pehle: circled/fullwidth/math naam (Ⓒⓐⓣ) bhi mask hoga. */
const _smallCaps=Object.fromEntries([...'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘꞯʀꜱᴛᴜᴠᴡxʏᴢ'].map((c,i)=>[c,'abcdefghijklmnopqrstuvwxyz'[i]]));
const _leakFoldBase=(s,one)=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/[\u{1F1E6}-\u{1F1FF}]/gu,c=>String.fromCharCode(97+c.codePointAt(0)-0x1F1E6))
  .replace(/[\u{1F130}-\u{1F149}]/gu,c=>String.fromCharCode(97+c.codePointAt(0)-0x1F130))
  .replace(/[\u{1F170}-\u{1F189}]/gu,c=>String.fromCharCode(97+c.codePointAt(0)-0x1F170))
  .replace(/[\u{1F150}-\u{1F169}]/gu,c=>String.fromCharCode(97+c.codePointAt(0)-0x1F150)) /* audit: negative-circled 🅒🅐🅣 fold se bahar tha (squared/neg-squared tha, ye range miss) — chat+naam leak */
  .replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘꞯʀꜱᴛᴜᴠᴡʏᴢ]/g,c=>_smallCaps[c]||c)
  .replace(/æ/g,'a').replace(/œ/g,'oe').replace(/[@4]/g,'a').replace(/0/g,'o').replace(/[1!|]/g,one).replace(/2/g,'z').replace(/3/g,'e').replace(/5/g,'s').replace(/[69]/g,'g').replace(/7/g,'t').replace(/8/g,'b').replace(/\$/g,'s').replace(/\+/g,'t').replace(/€/g,'e').replace(/£/g,'l').replace(/©/g,'c').replace(/®/g,'r').replace(/ª/g,'a').replace(/º/g,'o').replace(/[аαɑ]/g,'a').replace(/[еε]/g,'e').replace(/[оο]/g,'o').replace(/[рρ]/g,'p').replace(/[сϲςσ]/g,'c') /* audit: ϲ/Ϲ NFKD me ς/σ ban jata hai, purana ϲ map kabhi match hi nahi hota tha — 'ϲατ' leak */.replace(/[хχ]/g,'x').replace(/у/g,'y').replace(/υ/g,'u').replace(/[іιı]/g,'i').replace(/ј/g,'j').replace(/[ѕſ]/g,'s').replace(/һ/g,'h').replace(/[кκ]/g,'k').replace(/м/g,'m').replace(/н/g,'h').replace(/η/g,'n').replace(/[тτ]/g,'t').replace(/[вβ]/g,'b').replace(/ɡ/g,'g').replace(/ν/g,'v').replace(/ω/g,'w').replace(/μ/g,'u').replace(/ƒ/g,'f').replace(/¢/g,'c').replace(/[ðđ]/g,'d').replace(/[ħһ]/g,'h').replace(/ł/g,'l').replace(/ŧ/g,'t').replace(/[øɵ]/g,'o').replace(/¥/g,'y').replace(/[ƈɕ]/g,'c').replace(/[əɘɇ]/g,'e').replace(/ŋ/g,'n').replace(/ʋ/g,'v').replace(/ƀ/g,'b').replace(/ƭ/g,'t').replace(/ƴ/g,'y').replace(/ɍ/g,'r').replace(/ɉ/g,'j').replace(/ʉ/g,'u') /* audit: ¢at/ðog/ħat/łamp/caŧ/øx/¥acht Latin-extended lookalike fold se bahar the — chat+naam leak */;
const _leakFold=s=>_leakFoldBase(s,'i');
const _leakFoldL=s=>_leakFoldBase(s,'l');
/* BUILD588 'catdog'/'dogcat'/'icecreamcone' (word + asal dusra word jodkar)
   prefix+2 cap se bahar nikal kar broadcast hota tha. Remainder asal
   dictionary word ho tabhi concat leak — 'catalog'/'million'/'scream'
   innocent broadcast hi rahenge (alog/mil/s dictionary me nahi). */
const _concatDict=new Set(['please','thanks','thank','hello','good','nice','cute','look','guess','guessing','drawing','drawn','answer','hint','yeah','okay','sorry','wait','really','very','much','again','this','that','with','from','your','what','when','where','there','here','just','like','love','funny','cool','great','awesome','amazing','beautiful','pretty','happy','easy','hard','fast','slow','small','red','blue','green','yellow','black','white','pink','purple','orange','brown','left','right','front','back','top','bottom','side','open','close','new','old','hot','cold','wet','dry','yes','wow','word','words','draw','paint','painting','picture','image','thing','things','animal','food','fruit','water','fire','earth','wind','king','queen','man','woman','boy','girl','baby','people','person','friend','friends','game','games','play','playing','win','winner','point','points','time','round','turn','chat','room','player','players','host','team','day','night','morning','evening','today','tomorrow','yesterday','home','house','door','window','table','chair','book','phone','car','bus','train','boat','plane','road','city','town','village','india','hindi','english','bhai','yaar','hai','nahi','kya','kaise','accha','bahut','matlab','samajh','gaya','gayi','raha','rahi','karo','karna','dekho','suno','bolo','arre','waah','sahi','galat','jaldi','dheere','upar','neeche','andar','bahar','peeche','aage']);
[WORDS,HARD_WORDS,EASY_WORDS,...Object.values(WORDS_BY_LANGUAGE)].flat().forEach(w=>{String(w).toLowerCase().split(/[^a-z0-9]+/).forEach(t=>{if(t.length>=3)_concatDict.add(t)});const _flat=String(w).toLowerCase().replace(/[^a-z0-9]/g,'');if(_flat.length>=3)_concatDict.add(_flat)});
['shine','bow','fly','case','place','land','way','work','room','head','sky','sea','hero','super','under','over','nap','walk','tail','light','man','woman','boy','girl','house','home','book','ball','fish','bird','tree','flower','cake','dog','cat','fire','water','rain','snow','sun','moon','star','earth','world','life','day','night','king','queen','door','key','lock','bell','ring','line','mark','board','paper','air','wind','beach','park','school','town','road','bridge','window','phone','car','bus','train','boat','plane','fall','jelly','works','mid','flash','note','pan','mail','motor','row','doll','shake','gull','flake','song','wild','berry','berries','stick','sticks','stone','stones','wood','woods','hill','hills','field','fields','port','gate','path','yard','pool','bank','shop','store','mart','land','scape','view','side','top','bottom','front','back','step','steps','way','ways','line','lines','drop','drops','flake','flakes','storm','cloud','wave','waves','tide','shore','coast','rock','rocks','sand','dust','smoke','flame','flames','spark','glow','beam','ray','rays','bolt','thunder','lightning','frost','ice','cream','cheese','butter','honey','sugar','salt','pepper','spice','soup','salad','bread','toast','pie','tart','jam','jelly','candy','cookie','cookies','donut','muffin','waffle','pancake'].forEach(w=>_concatDict.add(w)); /* BUILD594 waterfall/jellyfish/fireworks/midnight/flashlight/notebook/pancake/mailbox/motorcycle/rowboat/dollhouse/milkshake/seagull/snowflake compound leak */ /* audit: sunshine(sun)/rainbow(rain)/firefly(fire)/bookcase(book) compound part pool-token dictionary me nahi tha, word broadcast ho jata tha */

/* BUILD590 emoji/reverse/braille/upside-down/NATO/morse/phonetic chat+naam
   leak: guesser '🐱'/'tac'/'⠉⠁⠞'/'ʇɐɔ'/'charlie alpha tango'/
   '-.-. .- -'/'see ay tee' broadcast karke word baaki guessers ko de
   deta tha, aur naam '🐱'/'tac' player-list me mask nahi hota tha.
   Decoded variant par wahi contains/part check chalega; innocent
   emoji (😂/👍) aur catalog/million/scream broadcast hi rahenge. */
const _emojiLabels={'🐶':'dog','🐕':'dog','🐩':'poodle dog','🐱':'cat','🐈':'cat','😺':'cat','😸':'cat','😹':'cat','😻':'cat','😼':'cat','😽':'cat','🙀':'cat','😿':'cat','😾':'cat','🐭':'mouse','🐹':'hamster','🐰':'rabbit','🐇':'rabbit','🦊':'fox','🐻':'bear','🐼':'panda bear','🐨':'koala bear','🐯':'tiger','🐅':'tiger','🦁':'lion','🐮':'cow','🐄':'cow','🐂':'ox cow','🐷':'pig','🐖':'pig','🐗':'boar pig','🐸':'frog','🐵':'monkey','🐒':'monkey','🦧':'orangutan monkey','🐔':'chicken','🐓':'rooster chicken','🐧':'penguin','🐦':'bird','🕊':'dove bird','🦆':'duck','🦅':'eagle','🦉':'owl','🦇':'bat','🐺':'wolf','🐴':'horse','🐎':'horse','🏇':'horse racing','🦄':'unicorn','🐝':'bee','🐛':'caterpillar','🦋':'butterfly','🐌':'snail','🐞':'ladybug','🐜':'ant','🕷':'spider','🦂':'scorpion','🐢':'turtle tortoise','🐍':'snake','🦎':'lizard','🐙':'octopus','🦑':'squid','🦐':'shrimp','🦀':'crab','🐡':'pufferfish fish','🐠':'fish','🐟':'fish','🦈':'shark','🐬':'dolphin','🐳':'whale','🐋':'whale','🐊':'crocodile','🐆':'leopard','🦓':'zebra','🦍':'gorilla','🐘':'elephant','🦛':'hippo hippopotamus','🦏':'rhinoceros rhino','🐪':'camel','🐫':'camel','🦒':'giraffe','🦘':'kangaroo','🐃':'buffalo','🐏':'ram sheep','🐑':'sheep','🐐':'goat','🦌':'deer','🦩':'flamingo','🦚':'peacock','🦜':'parrot','🦢':'swan','🦃':'turkey','🦤':'dodo bird','🦥':'sloth','🦦':'otter','🦨':'skunk','🦡':'badger','🦔':'hedgehog','🐿':'squirrel','🦫':'beaver','🦙':'llama','🦭':'seal','🐾':'paw print','🦴':'bone','🍎':'apple','🍏':'apple','🍐':'pear','🍊':'orange','🍋':'lemon','🍌':'banana','🍉':'watermelon','🍇':'grapes','🍓':'strawberry','🫐':'blueberry','🍈':'melon','🍒':'cherry','🍑':'peach','🥭':'mango','🍍':'pineapple','🥥':'coconut','🥝':'kiwi','🍅':'tomato','🍆':'eggplant','🥑':'avocado','🥦':'broccoli','🥬':'lettuce cabbage','🥒':'cucumber','🌶':'chili pepper','🫑':'pepper','🌽':'corn','🥕':'carrot','🫒':'olive','🧄':'garlic','🧅':'onion','🥔':'potato','🍠':'sweet potato','🥐':'croissant','🍞':'bread','🥖':'baguette bread','🥨':'pretzel','🧀':'cheese','🥚':'egg','🍳':'fried egg','🥞':'pancake','🧇':'waffle','🥓':'bacon','🍔':'burger hamburger','🍟':'french fries','🍕':'pizza','🌭':'hot dog','🥪':'sandwich','🌮':'taco','🌯':'burrito','🥗':'salad','🍿':'popcorn','🧂':'salt','🥫':'can','🍝':'spaghetti pasta','🍜':'noodles ramen','🍲':'soup stew','🍛':'curry','🍣':'sushi','🍱':'bento box','🥟':'dumpling','🍤':'fried shrimp','🍙':'rice ball','🍚':'rice','🍘':'rice cracker','🍥':'fish cake','🥠':'fortune cookie','🥮':'mooncake','🍢':'dango','🍡':'dango','🍧':'shaved ice','🍨':'ice cream','🍦':'ice cream cone','🥧':'pie','🧁':'cupcake','🍰':'cake','🎂':'birthday cake','🍮':'pudding custard','🍭':'lollipop','🍬':'candy','🍫':'chocolate','🍩':'donut','🍪':'cookie','🌰':'chestnut','🥜':'peanut','🍯':'honey','🥛':'milk','🍼':'baby bottle milk','☕':'coffee cup','🍵':'tea cup','🧃':'juice box','🥤':'soda cup','🧋':'bubble tea','🍺':'beer','🍷':'wine glass','🍸':'cocktail glass','🍹':'cocktail','🍾':'champagne bottle','🥂':'wine glasses','🥃':'whisky glass','☀':'sun','🌞':'sun','🌙':'moon','🌚':'moon','🌝':'moon','🌑':'moon','🌒':'moon','🌓':'moon','🌔':'moon','🌕':'moon','🌖':'moon','🌗':'moon','🌘':'moon','⭐':'star','🌟':'star','🌠':'shooting star','✨':'sparkles','☁':'cloud','⛅':'sun cloud','🌧':'rain cloud','⛈':'thunderstorm lightning','🌩':'lightning cloud','🌨':'snow cloud','❄':'snowflake snow','☃':'snowman','⛄':'snowman','🔥':'fire','💧':'water drop','🌊':'ocean wave','🌈':'rainbow','⚡':'lightning bolt','🌍':'earth globe','🌎':'earth globe','🌏':'earth globe','🪐':'planet saturn','🌋':'volcano','🏝':'desert island','🏖':'beach umbrella','🌲':'tree','🌳':'tree','🌴':'palm tree','🌵':'cactus','🌷':'tulip flower','🌸':'flower','🌺':'flower','🌻':'sunflower flower','🌼':'flower','🌹':'rose flower','🍄':'mushroom','🍂':'leaf','🍁':'maple leaf','🌿':'herb leaf','🌱':'seedling plant','🪴':'potted plant flower pot','🌪':'tornado','🌫':'fog','🌀':'cyclone spiral','☄':'comet','🌌':'galaxy stars','🚗':'car','🚕':'taxi car','🚙':'car','🚌':'bus','🚎':'trolley bus','🏎':'race car','🚓':'police car','🚑':'ambulance','🚒':'firetruck fire truck','🚚':'truck','🚛':'truck','🚜':'tractor','🛵':'scooter motorbike','🏍':'motorcycle motorbike','🚲':'bicycle cycle bike','🛴':'scooter','🛹':'skateboard','🚂':'train','🚆':'train','🚇':'metro train','🚊':'tram train','✈':'airplane plane jet','🛩':'airplane plane','🚁':'helicopter','🚀':'rocket ship','🛸':'ufo spaceship','⛵':'sailboat boat','🚤':'speed boat','🛳':'ship','🚢':'ship','⚓':'anchor','🛟':'life ring','⛽':'gas station fuel','🚦':'traffic light','🚥':'traffic light','🛑':'stop sign','🏠':'house home','🏡':'house home','🏢':'building office','🏥':'hospital','🏫':'school','🏰':'castle','🗼':'tower','🗽':'statue of liberty','⛪':'church','🕌':'mosque','🛕':'temple','⛲':'fountain','🎡':'ferris wheel','🎢':'roller coaster','🎠':'carousel','🎪':'circus tent','🌉':'bridge','⌚':'watch','📱':'mobile phone','💻':'laptop computer','⌨':'keyboard','🖥':'computer','🖨':'printer','📷':'camera','📸':'camera','📹':'video camera','📺':'television tv','📻':'radio','⏰':'alarm clock','🕐':'clock','🕑':'clock','🕒':'clock','🕓':'clock','🕔':'clock','🕕':'clock','🕖':'clock','🕗':'clock','🕘':'clock','🕙':'clock','🕚':'clock','🕛':'clock','⏳':'hourglass','⌛':'hourglass','🔋':'battery','🔌':'electric plug','💡':'light bulb','🔦':'flashlight','🕯':'candle','🧯':'fire extinguisher','💸':'money','💵':'money dollar','💴':'money yen','💶':'money euro','💷':'money pound','🪙':'coin','💰':'money bag','💳':'credit card','💎':'diamond gem','⚖':'balance scale','🧲':'magnet','🔧':'wrench','🔨':'hammer','⛏':'pickaxe','🔩':'nut bolt screw','⚙':'gear','🧱':'brick','⛓':'chain','🔫':'water gun pistol','💣':'bomb','🔪':'knife','🗡':'dagger knife','⚔':'swords','🛡':'shield','⚰':'coffin','🪦':'tombstone grave','🔮':'crystal ball','📿':'prayer beads necklace','🔭':'telescope','🔬':'microscope','💊':'pill medicine','💉':'syringe injection','🩸':'blood drop','🧬':'dna','🦠':'virus germ','🧪':'test tube','🌡':'thermometer','🧹':'broom','🧺':'basket','🧻':'toilet paper','🚽':'toilet','🚿':'shower','🛁':'bathtub bath','🪥':'toothbrush','🪒':'razor','🧼':'soap','🧽':'sponge','🔑':'key','🗝':'key','🚪':'door','🪑':'chair','🛏':'bed','🛋':'sofa couch','🧸':'teddy bear','🪆':'doll','🖼':'picture frame painting','🪞':'mirror','🪟':'window','🛍':'shopping bag','🛒':'shopping cart','🎁':'gift box present','🎈':'balloon','🎀':'ribbon bow','🎊':'confetti ball','🎉':'party popper','🪅':'pinata','🏮':'lantern','🧧':'red envelope','✉':'envelope mail','📩':'envelope mail','📦':'package box','📫':'mailbox','📬':'mailbox','📮':'postbox mailbox','📜':'scroll','📄':'page paper','📖':'book','📚':'books','📓':'notebook','📔':'notebook','📒':'notebook','📕':'book','📗':'book','📘':'book','📙':'book','🔖':'bookmark','🏷':'tag label','👓':'glasses eyeglasses','🕶':'sunglasses','🥽':'goggles','🦺':'vest life jacket','👔':'tie shirt','👕':'shirt','👖':'jeans pants','🧣':'scarf','🧤':'gloves','🧥':'coat jacket','🧦':'socks sock','👗':'dress','👘':'kimono','🥻':'sari','👙':'bikini swimsuit','👚':'blouse shirt','👛':'purse handbag','👜':'handbag bag','🎒':'backpack bag','👞':'shoe','👟':'shoe sneaker','🥾':'boot','👠':'high heel shoe','👡':'sandal shoe','🩰':'ballet shoe','👢':'boot','👑':'crown','👒':'hat','🎩':'top hat','🎓':'graduation cap','🧢':'cap hat','⛑':'helmet','🪖':'helmet','💄':'lipstick','💍':'ring','💼':'briefcase bag','☂':'umbrella','☔':'umbrella rain','🌂':'umbrella','👶':'baby','👦':'boy','👧':'girl','👨':'man','👩':'woman','👴':'old man','👵':'old woman','👮':'police officer','🕵':'detective','💂':'guard','🥷':'ninja','👷':'construction worker','🤴':'prince king','👸':'princess queen','👰':'bride wedding','🤵':'groom wedding','🦸':'superhero','🦹':'supervillain villain','🧙':'wizard mage','🧚':'fairy','🧛':'vampire','🧜':'mermaid','🧝':'elf','🧞':'genie','🧟':'zombie','🧌':'troll','👻':'ghost','💀':'skull skeleton','☠':'skull skeleton','👽':'alien','🤖':'robot','🎃':'pumpkin','👀':'eyes','👁':'eye','👂':'ear','👃':'nose','👄':'mouth lips','🦷':'tooth teeth','🧠':'brain','🫀':'heart','❤':'heart','🧡':'heart','💛':'heart','💚':'heart','💙':'heart','💜':'heart','🖤':'heart','🤍':'heart','🤎':'heart','💔':'broken heart','✋':'hand','🤚':'hand','🖐':'hand','✌':'peace hand','🤞':'fingers hand','👌':'ok hand','👈':'pointing hand finger','👉':'pointing hand finger','👆':'pointing hand finger','👇':'pointing hand finger','☝':'finger hand','👍':'thumbs up hand','👎':'thumbs down hand','✊':'fist hand','👊':'fist hand','👏':'clap hands','🙌':'hands','🤝':'handshake hands','🙏':'pray hands','💪':'muscle arm','🦵':'leg','🦶':'foot','👣':'footprints foot','🙂':'smile face','😀':'smile face','😄':'smile face','😊':'smile face','⚽':'soccer ball football','🏀':'basketball','🏈':'american football','⚾':'baseball','🥎':'softball baseball','🎾':'tennis ball','🏐':'volleyball','🏉':'rugby ball','🎱':'billiards pool ball','🪀':'yo-yo','🏓':'ping pong table tennis','🏸':'badminton','🥅':'goal net','🏒':'ice hockey','🏑':'field hockey','🥍':'lacrosse','🏏':'cricket','🪃':'boomerang','🥊':'boxing glove','🥋':'karate martial arts','🛼':'roller skate','⛸':'ice skate','🎿':'ski','⛷':'skier ski','🏂':'snowboard','🪂':'parachute','🏋':'weightlifting dumbbell','🤸':'gymnastics cartwheel','🤼':'wrestling','🤺':'fencing sword','🏌':'golf','🧘':'yoga meditation','🏄':'surfing surfboard','🏊':'swimming swimmer','🤽':'water polo','🚣':'rowboat rowing boat','🧗':'climbing climber','🚵':'mountain bike cycling','🚴':'bicycle cycling','🤹':'juggling','🎭':'theater masks','🎨':'art palette painting','🎬':'clapper board movie','🎤':'microphone mic','🎧':'headphones earphones','🎼':'music score','🎵':'music note','🎶':'music notes','🎹':'piano keyboard','🥁':'drum','🪘':'drum','🎷':'saxophone','🎺':'trumpet','🪗':'accordion','🎸':'guitar','🪕':'banjo','🎻':'violin','🎲':'dice','♟':'chess pawn','🎯':'target dartboard','🎳':'bowling','🎮':'video game controller','🎰':'slot machine','🧩':'jigsaw puzzle','🪁':'kite','🃏':'joker card','🀄':'mahjong','🧭':'compass','🗺':'map','🏆':'trophy','🥇':'gold medal','🥈':'silver medal','🥉':'bronze medal','🏅':'medal','🎖':'medal','🎗':'ribbon','🎫':'ticket','🎟':'ticket','💯':'hundred points','💥':'explosion boom','💫':'dizzy star','💦':'water drops sweat','💨':'wind dash','💬':'speech bubble chat','💭':'thought bubble','💤':'sleep zzz','✂':'scissors','📌':'pushpin pin','📍':'location pin','📎':'paperclip clip','📏':'ruler','📐':'triangle ruler','✏':'pencil','✒':'pen','🖋':'pen','🖊':'pen','🖌':'paintbrush brush','🖍':'crayon crayons','📝':'memo pencil paper','🔍':'magnifying glass','🔎':'magnifying glass','🔒':'lock','🔓':'unlock lock','🔐':'lock key','🛎':'bell','🔔':'bell','🔕':'bell','📣':'megaphone','📢':'megaphone speaker','🔊':'speaker volume','🔇':'mute speaker'};
const _brailleMap={'⠁':'a','⠃':'b','⠉':'c','⠙':'d','⠑':'e','⠋':'f','⠛':'g','⠓':'h','⠊':'i','⠚':'j','⠅':'k','⠇':'l','⠍':'m','⠝':'n','⠕':'o','⠏':'p','⠟':'q','⠗':'r','⠎':'s','⠞':'t','⠥':'u','⠧':'v','⠺':'w','⠭':'x','⠽':'y','⠵':'z'};
const _upsideMap={'ɐ':'a','q':'b','ɔ':'c','p':'d','ǝ':'e','ɟ':'f','ƃ':'g','ɥ':'h','ı':'i','ɾ':'j','ʞ':'k','ʅ':'l','ɯ':'m','u':'n','o':'o','d':'p','b':'q','ɹ':'r','s':'s','ʇ':'t','n':'u','ʌ':'v','ʍ':'w','x':'x','ʎ':'y','z':'z'};
const _revCommon=new Set(['god','rats','evil','live','ward','pets','pots','pool','read','dear','team','meat','doom','peek','keep','lips','grab','brag','warts','reward','drawer','desserts','stressed','snap','pans','loop','step','stop','draw','mood','slip','straw','time','emit','dine','edit','tide','wolf','flow','part','trap','star','all','ill','zoo','roo','lla','lli','ooz','oor']); /* audit: reverse+atbash composition innocent 'all' ko 'zoo' bana deta tha */
function _leakDecode(s){let t=String(s||'');t=[...t].map(ch=>_emojiLabels[ch]?' '+_emojiLabels[ch]+' ':(_brailleMap[ch]||ch)).join('');
  if(/[ɐɔǝɟƃɥıɾʞɯɹʇʌʍʎ]/.test(t))t=[...t].map(ch=>_upsideMap[ch]||ch).join('');return t}
function _leakVariants(text){
  const _base=_guessNorm(text);const _dec=_guessNorm(_leakFold(_leakDecode(text)));
  const _ae=_guessNorm(String(text||'').toLowerCase().replace(/æ/g,'ae').replace(/ß/g,'ss').replace(/œ/g,'oe')); /* BUILD594 æther(aether)/straße(strasse) leak; æ->a variant cæt ke liye barkarar */
  const _seeds=[_base,_guessNorm(_leakFold(text)),_guessNorm(_leakFoldL(text)),_dec,_ae];
  const _vars=new Set(_seeds);
  const _nato={alpha:'a',bravo:'b',charlie:'c',delta:'d',echo:'e',foxtrot:'f',golf:'g',hotel:'h',india:'i',juliett:'j',juliet:'j',kilo:'k',lima:'l',mike:'m',november:'n',oscar:'o',papa:'p',quebec:'q',romeo:'r',sierra:'s',tango:'t',uniform:'u',victor:'v',whiskey:'w',xray:'x',yankee:'y',zulu:'z'};
  const _ltrs={ay:'a',bee:'b',see:'c',sea:'c',dee:'d',ee:'e',ef:'f',gee:'g',aitch:'h',eye:'i',jay:'j',kay:'k',el:'l',em:'m',en:'n',oh:'o',pee:'p',cue:'q',queue:'q',ar:'r',ess:'s',tee:'t',tea:'t',you:'u',vee:'v',doubleyou:'w',ex:'x',why:'y',zee:'z',zed:'z'};
  const _atbashKeep=new Set(['all','ill','zoo','roo']); /* atbash(all)=zoo innocent chat band na ho */
  const _stretch=s=>s.split(' ').map(t=>t.replace(/(.)\1+/g,'$1')).join(' ');
  const _rot13=s=>s.split(' ').map(t=>t.replace(/[a-z]/g,c=>String.fromCharCode((c.charCodeAt(0)-84)%26+97))).join(' ');
  const _atbash=s=>s.split(' ').map(t=>_atbashKeep.has(t)?t:t.replace(/[a-z]/g,c=>String.fromCharCode(219-c.charCodeAt(0)))).join(' ');
  const _phon=s=>s.split(' ').map(t=>t.replace(/^k/,'c').replace(/ph/g,'f')).join(' ');
  const _transform=g=>{if(!g)return;const _toks=g.split(' ');
    /* Reverse ke baad phonetic/rot13/atbash (hsihp->phish->fish), par
       reverse+stretch NAHI — innocent 'good' ulta+stretch 'dog' ban jata. */
    const _revT=_toks.map(t=>_revCommon.has(t)?t:[...t].reverse().join('')).join(' ');
    _vars.add(_revT);_vars.add(_phon(_revT));_vars.add(_rot13(_revT));_vars.add(_atbash(_revT));
    const _flat=g.replace(/ /g,'');if(!_revCommon.has(_flat)){const _revF=[..._flat].reverse().join('');_vars.add(_revF);_vars.add(_phon(_revF));_vars.add(_rot13(_revF));_vars.add(_atbash(_revF))}
    _vars.add(_stretch(g));_vars.add(_phon(_stretch(g)));
    [_rot13(g),_atbash(g),_phon(g)].forEach(v=>{_vars.add(v);_vars.add(_stretch(v))}); /* BUILD590 rot13 'png'=cat, phonetic kat/phish; audit: atbash 'xzg'=cat, stretch ke saath 'pnnng'/'xzzzg'/'kaaat' bhi */
    _toks.forEach(t=>{if(t.length>3&&t.endsWith('ay')){const _stem=t.slice(0,-2);for(let k=1;k<=Math.min(3,_stem.length-1);k++)_vars.add(_stem.slice(-k)+_stem.slice(0,-k))}}); /* audit: pig-latin 'atcay'=cat/'ogday'=dog broadcast hota tha */
    [[_nato,2],[_ltrs,3]].forEach(([map,min])=>{let run='';const flush=()=>{if(run.length>=min)_vars.add(run);run=''};
      _toks.forEach(t=>{if(map[t])run+=map[t];else flush()});flush()})};
  /* audit: transform sirf _base par tha — fold ke baad phonetic/rot13/NATO
     (κat->kat, ρhish->phish, ρng->png, ch@rlie alpha tango), foldL ke baad
     reverse (n0i1->noil) aur reverse ke baad phonetic (hsihp->phish) sab
     broadcast ho jate the. Har seed par transform chalao (poora closure
     nahi — innocent 'good'/'hello all' composition se dog/zoo banta tha). */
  _seeds.forEach(_transform);
  const _preDecode=new Set(_vars);
  const _morse={'.-':'a','-...':'b','-.-.':'c','-..':'d','.':'e','..-.':'f','--.':'g','....':'h','..':'i','.---':'j','-.-':'k','.-..':'l','--':'m','-.':'n','---':'o','.--.':'p','--.-':'q','.-.':'r','...':'s','-':'t','..-':'u','...-':'v','.--':'w','-..-':'x','-.--':'y','--..':'z','.----':'1','..---':'2','...--':'3','....-':'4','.....':'5','-....':'6','--...':'7','---..':'8','----.':'9','-----':'0'};
  {let _run='';const _flushM=()=>{if(_run.length>=2)_vars.add(_run);_run=''};
    String(text||'').trim().split(/[\s]+/).flatMap(t=>t.split('/')).forEach(t=>{if(_morse[t])_run+=_morse[t];else _flushM()});_flushM()} /* BUILD590 'morse -.-. .- -' prefix ke saath bhi decode */
  String(text||'').trim().split(/[\s]+/).forEach(t=>{if(/^[a-z0-9+/]{4,}={0,2}$/i.test(t)&&t.length%4===0){try{const _d=atob(t);if(/^[a-z ]+$/i.test(_d))_vars.add(_d.toLowerCase())}catch(e){}}}); /* BUILD590 base64 'Y2F0'=cat */
  /* audit: numeric/escaped encoding broadcast hota tha — hex '63 61 74'/
     '636174', decimal '99 97 116', binary, octal '143 141 164',
     URL '%63%61%74', HTML entity '&#99;&#97;&#116;', escape '\u0063..'.
     Decoded variant sirf tab add hota hai jab saare byte letter/space hon,
     isliye 'deadbeef'/'2024' jaisi innocent chat broadcast hi rehti hai. */
  {const _raw=String(text||'');const _chr=v=>(v===32||(v>=65&&v<=90)||(v>=97&&v<=122))?String.fromCharCode(v).toLowerCase():null;
   const _seq=(vals,min)=>{let run='';const flush=()=>{if(run.replace(/ /g,'').length>=min)_vars.add(run.trim());run=''};
     vals.forEach(v=>{const c=v==null?null:_chr(v);if(c)run+=c;else flush()});flush()};
   const _toks=_raw.trim().split(/[\s,;]+/).filter(Boolean);
   _seq(_toks.map(t=>/^(?:0x)?[0-9a-f]{2}$/i.test(t)?parseInt(t.replace(/^0x/i,''),16):null),2);
   _seq(_toks.map(t=>/^[0-9]{2,3}$/.test(t)?parseInt(t,10):null),2);
   _seq(_toks.map(t=>/^[01]{8}$/.test(t)?parseInt(t,2):null),2);
   _seq(_toks.map(t=>/^[0-7]{3}$/.test(t)?parseInt(t,8):null),2);
   _toks.forEach(t=>{if(/^[0-9a-f]{4,}$/i.test(t)&&t.length%2===0){const _bs=[];for(let i=0;i<t.length;i+=2)_bs.push(parseInt(t.slice(i,i+2),16));if(_bs.every(v=>_chr(v)))_vars.add(_bs.map(v=>_chr(v)).join('').trim())}
     if(/^[01]{16,}$/.test(t)&&t.length%8===0){const _bs=[];for(let i=0;i<t.length;i+=8)_bs.push(parseInt(t.slice(i,i+8),2));if(_bs.every(v=>_chr(v)))_vars.add(_bs.map(v=>_chr(v)).join('').trim())}});
   const _grab=(re,fn)=>{const _vals=[];let m,_lastEnd=-1;while((m=re.exec(_raw))!==null){if(_lastEnd>=0&&!/^[\s,;]*$/.test(_raw.slice(_lastEnd,m.index)))_vals.push(null);_vals.push(fn(m));_lastEnd=m.index+m[0].length}_seq(_vals,2)};
   _grab(/%([0-9a-f]{2})/gi,m=>parseInt(m[1],16));
   _grab(/&#(x[0-9a-f]+|[0-9]+);/gi,m=>m[1][0].toLowerCase()==='x'?parseInt(m[1].slice(1),16):parseInt(m[1],10));
   _grab(/\\u([0-9a-f]{4})/gi,m=>parseInt(m[1],16));
   _grab(/\\x([0-9a-f]{2})/gi,m=>parseInt(m[1],16))}
  [..._vars].filter(v=>!_preDecode.has(v)).forEach(_transform); /* audit: decoded variant par bhi transform — hex/base64/morse me 'tac'/'kat'/'png' ulta/phonetic/rot13 leak band */
  return[..._vars].filter(Boolean).map(v=>v.replace(/^(?:a|an|the) (?=.)/,''));
}
function _nameLeaksWord(name){ /* BUILD 392 rename karke word player-list me leak band */
  if(!state||(state.phase!=='choosing'&&state.phase!=='drawing'))return false;
  const _ns=[_leakFold(name),_leakFoldL(name),..._leakVariants(name)].map(x=>x.replace(/[^a-z0-9]/g,''));if(!_ns.some(Boolean))return false;
  return [state.word,...(state.choices||[])].some(w=>[_leakFold(w),_leakFoldL(w)].some(_wf=>{const _w=_wf.replace(/^(?:a|an|the)\s+(?=.)/,'').replace(/[^a-z0-9]/g,'');return !!_w&&_ns.some(_n=>_n.includes(_w))})); /* BUILD537 naam sirf full word match par mask, Cream/Cake jaisa part naam nahi */ /* BUILD 411 custom 'the lion' rename 'lion' se leak band */
}
const _guessNorm=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(); /* BUILD 400 ápple/fullwidth guess word leak, points nahi */
function _displayName(name){return _nameLeaksWord(name)?'Player':name} /* BUILD 416 naam=word chat leak */
function _safeJoinName(name,fallback){const _n=String(name||fallback||'Player').slice(0,16);return _nameLeaksWord(_n)?String(fallback||'Player').slice(0,16):_n} /* BUILD 412 join/rejoin naam se word leak band */
function _pruneGraceRows(){while(state&&state.players.length>=16){const _g=state.players.find(x=>x.connected===false&&!x.host&&x.id!==state.drawerId);if(!_g)break;if((state.phase==='drawing'||state.phase==='choosing')&&state.turnPoints&&state.turnPoints[_g.id])_g.score+=state.turnPoints[_g.id]; /* BUILD 427 prune par pending points score me settle, rejoin par gayab na hon */ if(state._tpSettled&&state._tpSettled[_g.id]){state.turnPoints=state.turnPoints||{};state.turnPoints[_g.id]=(state.turnPoints[_g.id]||0)+state._tpSettled[_g.id];delete state._tpSettled[_g.id]} /* BUILD 469 prune par settled points summary/drawer-avg/rejoin se gayab the (hostOnLeave jaisa merge) */ if(state.turnPoints&&state.turnPoints[_g.id]>0){state._tpNames=state._tpNames||{};state._tpNames[_g.id]=_g.name;state._tpAvatars=state._tpAvatars||{};state._tpAvatars[_g.id]=_g.avatar} /* BUILD 421 prune par summary 'Player' dikhta tha */secretRevealKeys.delete(_g.friendCode);secretRevealKeys.delete(_g.id);secretRevealKeys.delete(normalizeShortCode(_g.friendCode)); /* BUILD565 prune hue grace player ka 12345 rejoin par khud wapas na aaye */rememberScore(state,_g);const _oi=state.order.indexOf(_g.id);state.players=state.players.filter(x=>x.id!==_g.id);state.order=state.order.filter(id=>id!==_g.id);if(_oi>=0&&_oi<=state.turnIdx&&state.phase!=='lobby'&&!(state._waitReconnect==='choosing'&&_oi===state.turnIdx))state.turnIdx--; /* BUILD 419 */ /* BUILD 417 reconnect-wait drawer repeat nahi */delete lastSeenAt[_g.id]; /* BUILD546 votes bache */if(graceTimers[_g.id]) /* audit: prune hue player ka lastSeenAt hamesha leak rehta tha */{clearTimeout(graceTimers[_g.id]);delete graceTimers[_g.id]}}} /* BUILD 412 grace rows 16 se upar = naye connected guest list se gayab */
function handleGuess(p,text,replyConn){
  if(state&&state._creatorReclaiming){const _rn=Date.now();if(!p._reclaimReplyAt||_rn-p._reclaimReplyAt>2500){p._reclaimReplyAt=_rn;sendTo(p.id,{type:'chat',msg:{kind:'system',text:'Host transfer in progress — please send your guess again in a moment.'}},replyConn)}return} /* BUILD554 reclaim reply flood band */
  text=String(text||'').trim().slice(0,60);if(!text.replace(/[\u200B-\u200D\uFEFF\u00AD\u2060\uFE00-\uFE0F]/g,''))return; /* BUILD762 invisible-only chat blank line/sound spam; text as-is (ZWJ emoji safe) */
  const _now=Date.now();
  if(Object.keys(_guessCooldown).length>256)Object.keys(_guessCooldown).forEach(k=>{if(_now-_guessCooldown[k]>=700)delete _guessCooldown[k]}); /* audit: join/leave spam se cooldown map poori room-life badhta tha */
  if(Object.keys(_secretCooldown).length>256)Object.keys(_secretCooldown).forEach(k=>{if(_now-_secretCooldown[k]>=700)delete _secretCooldown[k]});
  /* BUILD 213: sahi guess cooldown me silently drop nahi hoga —
     points/message hamesha turant. Secret codes bhi bypass. */
  const _gNorm=_guessNorm(text).replace(/^(?:a|an|the) (?=.)/,''); /* BUILD 404 'a cat'/'the cat' sahi guess hai, leak-warning nahi */
  const _wNorm=state.word?_guessNorm(state.word).replace(/^(?:a|an|the) (?=.)/,''):''; /* BUILD 409 custom 'the lion' guessable ho, leak na ho */
  const _pluralEq=(g,w)=>{ /* BUILD 404 plural niyam seedha: cates/buss/glasss/glasse galat, sunglass->sunglasses sahi */
    if(g===w)return true;
    if(g===w+'s')return !/s$/.test(w);
    if(g===w+'es')return /(?:s|x|z|ch|sh|o)$/.test(w);
    if(g.length<3)return false;
    if(/(?:ies)$/.test(g)&&w===g.slice(0,-3)+'y')return true;if(/(?:ies)$/.test(w)&&g===w.slice(0,-3)+'y')return true; /* BUILD 414 babies/baby */
    if(/ves$/.test(g)&&(w===g.slice(0,-3)+'f'||w===g.slice(0,-3)+'fe'))return true;if(/ves$/.test(w)&&(g===w.slice(0,-3)+'f'||g===w.slice(0,-3)+'fe'))return true; /* wolves/wolf, knives/knife */
    if((g==='children'&&w==='child')||(w==='children'&&g==='child'))return true;
    if(w===g+'es')return /(?:ss|us|x|z|ch|sh|o)$/.test(g); /* BUILD 470 bus->buses, octopus->octopuses ulta bhi sahi (bas->bases ab bhi nahi) */ /* tomato/tomatoes dono taraf */ /* bas->bases nahi, sunglass->sunglasses haan */
    if(w===g+'s')return !/s$/.test(g)&&!/(?:ies|ves)$/.test(w)&&!/(?:us|is|ws|as|ns)$/.test(w); /* BUILD 419 dres->dress, babie->babies, wolve->wolves non-word sahi guess bante the */
    return false}; /* BUILD 338/325 bu!=bus, new!=news, ga!=gas, len!=lens */
  const _isExact=_wNorm&&_pluralEq(_gNorm.replace(/ /g,''),_wNorm.replace(/ /g,''));
  const _gSecret=_gNorm.replace(/^(the|a|an) /,'');const _isSecret=['12345','6789','one two three four five','six seven eight nine'].includes(_gSecret)||['12345','6789'].includes(_gSecret.replace(/ /g,'')); /* BUILD478 */ /* BUILD 291: '12 345' variant cooldown me chup-chaap drop hota tha */
  if(_isSecret){const _sk=p.id+':'+((_gSecret.replace(/ /g,'')==='6789'||_gSecret==='six seven eight nine')?'6789':'12345'); /* BUILD487 spaced 6 7 8 9 alag cooldown */if(_secretCooldown[_sk]&&_now-_secretCooldown[_sk]<700){sendTo(p.id,{type:'secret-cooldown',code:_sk.endsWith(':6789')?'6789':'12345'},replyConn) /* BUILD556 6789 cooldown 12345 pending na ultaye */;if(!p._cdReplyAt||_now-p._cdReplyAt>2500){p._cdReplyAt=_now;sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🤫 Please wait a moment, then try again.'}},replyConn)}return} /* BUILD555 functional ack hamesha, chat throttle */ /* BUILD 402 chup-chaap drop */_secretCooldown[_sk]=_now} /* BUILD 330 12345 ke turant baad 6789 (ya ulta) drop na ho */ /* BUILD 317 secret spam ka apna cooldown */
  const _exactEligible=_isExact&&state.phase==='drawing'&&p.id!==state.drawerId&&!state.guessed.includes(p.id)&&!(state.endsAt&&_now>=state.endsAt); /* BUILD 400 drawer/guessed exact spam cooldown bypass */
  if(_guessCooldown[p.id]&&_now-_guessCooldown[p.id]<700&&!_exactEligible&&!_isSecret){/* BUILD640 drop par cooldown reset nahi — tez chat har 300ms par hamesha drop hota tha (starvation), cooldown sirf accepted message se */if(!p._cdReplyAt||_now-p._cdReplyAt>2500){p._cdReplyAt=_now;sendTo(p.id,{type:'chat',msg:{kind:'system',text:'⏳ Please wait a moment…'}},replyConn)}return} /* BUILD554 */ /* BUILD 417 spam par private feedback, sahi guess hamesha bypass */
  if(!_isSecret)_guessCooldown[p.id]=_now; /* BUILD 414 12345 ke turant baad wala guess chup-chaap drop hota tha */
  /* Secret reveal (Mohit): chat me exact '12345' (ya 'one two three four five')
     likhne wale ko SIRF usi ki screen par current word private dikhega.
     Code wali line chat me broadcast NAHI hoti, word kisi aur ko
     nahi jata (sanitizedState guessers se word pehle hi chhupata hai). */
  const _norm=_gSecret; /* BUILD566 double-article 'the the 12345'/'the a 6789' host toggle miss karke chat broadcast ho jata tha, client double-strip se desync — _gSecret hi dono toggle ka norm hai */
  if(_norm==='12345'||_norm.replace(/ /g,'')==='12345'||_norm==='one two three four five'){
    /* Toggle: pehli baar ON, dobara likhne par OFF. Dono haal me code
       chat me broadcast nahi hota, asar sirf likhne wale ki screen par. */
    const _key=p.friendCode||p.id;
    if(replyConn){ /* BUILD 246: mirror tab par likha 12345 primary tab par leak hota tha */
      if(secretMirrorConns.has(replyConn)){secretMirrorConns.delete(replyConn);if(replyConn._mirrorSession)secretMirrorWanted.delete(replyConn._mirrorSession);sendTo(p.id,{type:'secret-word-off'},replyConn)}
      else{secretMirrorConns.add(replyConn);if(replyConn._mirrorSession)secretMirrorWanted.add(replyConn._mirrorSession);while(secretMirrorWanted.size>8)secretMirrorWanted.delete(secretMirrorWanted.values().next().value);secretEverKeys.add(_key); /* BUILD513 */
        if(!sendSecretTo(p,replyConn))
          sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🤫 You will see the word here as soon as it is chosen.'}},replyConn)}
    }else if(_hasSecretKey(p)){
      _secretKeyVariants(p).forEach(k=>secretRevealKeys.delete(k)); /* audit: variant key par typed toggle OFF hi kare, dobara ON nahi */
      sendTo(p.id,{type:'secret-word-off'});
    }else{
      secretRevealKeys.add(_key);secretEverKeys.add(_key);{const _connKeys=new Set(state.players.filter(x=>x.connected!==false).flatMap(x=>[x.friendCode||x.id,normalizeShortCode(x.friendCode)||x.id]));const _prune=set=>{while(set.size>32){const _old=[...set].find(k=>!_connKeys.has(k));if(_old===undefined)break;set.delete(_old)}};_prune(secretRevealKeys);_prune(secretEverKeys)} /* BUILD538 connected 12345 holder cap se evict na ho */
      if(!sendSecretTo(p))
        sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🤫 You will see the word here as soon as it is chosen.'}});
    }
    broadcastState(); /* BUILD 378 12345 toggle par successor backup turant fresh */
    return;
  }
  /* Secret 6789 (Mohit): sirf current drawer ko, sirf drawing phase me,
     blueprint private jata hai. Non-drawer likhe to kuch nahi hota.
     Code dono haal me chat me broadcast NAHI hota. */
  if(_norm==='6789'||_norm.replace(/ /g,'')==='6789'||_norm==='six seven eight nine'){
    /* BUILD 321 mirror tab se 6789: blueprint mirror par jaakar gir
       jata tha (canDraw false), queue bhi kha jata tha. Primary tab
       ko bhejo (replyConn null = guestConns/host local). */
    if(replyConn&&mirrorConns.includes(replyConn))replyConn=null;
    if(state.phase==='drawing'&&state.word&&p.id===state.drawerId)
      sendTo(p.id,{type:'blueprint',word:state.word,gameId:state.gameId||null,turnSeq:state.turnSeq||0},replyConn); /* BUILD 474 */
    else if(state.phase==='choosing'&&p.id===state.drawerId){
      /* BUILD 277: word choose karne se pehle 6789 likha to pehle chup-chaap
         swallow ho jata tha; ab queue — word choose hote hi blueprint jayega. */
      if(pendingBlueprintDrawer===p.id){pendingBlueprintDrawer=null;pendingBlueprintConn=null; /* BUILD 318 choosing me dobara 6789 = cancel */
        sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🎨 Drawing suggestion cancelled.'}},replyConn)}
      else{pendingBlueprintDrawer=p.id;pendingBlueprintConn=replyConn||null;
      sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🎨 Drawing suggestion will appear as soon as you pick a word.'}},replyConn)}
    }
    else if(!(state.phase==='drawing'&&p.id===state.drawerId))sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🎨 6789 works on your drawing turn (choosing/drawing).'}},replyConn); /* BUILD498 lobby/summary me chup-chaap swallow band */
    if(state.phase==='choosing'&&p.id===state.drawerId)broadcastState(); /* BUILD 416 no-op/drawing 6789 spam par full broadcast nahi; queue/cancel par backup fresh */
    return;
  }
  const inGame=state.phase==='drawing';
  const isDrawer=p.id===state.drawerId;
  const _normGuess=_guessNorm(text).replace(/^(?:a|an|the) (?=.)/,''); /* BUILD 404 article wala sahi guess */
  const _wordNorm=state.word?_guessNorm(state.word).replace(/^(?:a|an|the) (?=.)/,''):''; /* BUILD 409 */
  const _wFlat=_wordNorm.replace(/ /g,'');
  /* BUILD 317 chhota word (cat/egg) 'cats'/'catx' likh kar chat me leak
     hota tha — token word se shuru + <=2 extra letters bhi block.
     audit: wahi check leet/homoglyph-fold par bhi ('c@t','c4t',Cyrillic-а). */
  const _containsNorm=(g,w)=>{if(!g||!w)return false;const f=w.replace(/ /g,'');
    const _toks=g.split(' ');let _sp=false; /* BUILD563 'c a t is cute' spaced leak normal word jodkar filter bypass karta tha — short-token runs ka concat check */
    for(let i=0;i<_toks.length&&!_sp;i++){if(_toks[i].length>2)continue;let c='';
      for(let j=i;j<_toks.length&&_toks[j].length<=2;j++){c+=_toks[j];
        if(j>i&&(c===f||c===f+'s'||c===f+'es'||(c.startsWith(f)&&c.length<=f.length+2))){_sp=true;break}
        if(c.length>f.length+2)break}}
    const _concat=t=>f.length>=3&&t.length>f.length+2&&((t.startsWith(f)&&_concatDict.has(t.slice(f.length)))||(t.endsWith(f)&&_concatDict.has(t.slice(0,-f.length)))); /* BUILD588 'catdog'/'dogcat'/'icecreamcone' concat leak; 'catalog'/'million' innocent rahenge */
    const _pad=t=>f.length>=3&&t.length>f.length&&t.length<=f.length+3&&t.includes(f)&&/^[xzq]+$/.test(t.replace(f,'')); /* BUILD590 xcat/xcatx padding leak; scream/scarf innocent */
    const _morph=t=>f.length>=3&&new RegExp('^'+f+'(ess|ers|er|ing|ed|ly|ish|ine|ness|ful|less|ous|ic|ical|ity|esque|phobia|mania|ology|ist|ism|hood|ship|dom|wise|proof|shaped|sized|looking|themed|styled|style|type|based|related|friendly|erman|ermen|erwoman|erwomen|let|ling|fest|athon|ette|kin|ian|ese|ary|ory|ive|ent|ance|ence|ment|age|ure|ster|borne|bound|wards|fold|some|scape|verse|core|punk)$' /* BUILD594 piglet/duckling/catfest/dogathon derivative leak */).test(t); /* BUILD590 lioness/fishy; audit: elephantine/fisherman/kingdom jaisi derivative form word broadcast kar deti thi — business(bus+iness)/catalog/million innocent hi rahenge */
    return _sp||(' '+g+' ').includes(' '+w+' ')||_toks.some(t=>t===f||t===f+'s'||t===f+'es'||(t.startsWith(f)&&t.length<=f.length+2)||_concat(t)||_pad(t)||_morph(t))||(_toks.length>1&&_toks.every(t=>t.length<=2)&&g.replace(/ /g,'').startsWith(f))}; /* BUILD513 'million' me 'lion' innocent block + oracle band; token-prefix leak ab bhi band */ /* BUILD 414 'nice drawing'/'my catalog' innocent chat block + oracle */ /* BUILD 311 icecreamcone; BUILD 335 'c a t s' spaced leak */
  const _containsParts=(g,w)=>{const _parts=String(w||'').split(' ').filter(t=>t.length>=3&&!['the','and','for'].includes(t));if(_parts.length<2)return false;if(_parts.some(t=>_containsNorm(g,t)))return true; /* BUILD587 'icecream'/'creamcone'/'icecone' space hata kar part-leak broadcast hota tha — token exact ordered-subsequence concat (plural s/es samet) bhi restricted; substring nahi, 'scream'/'catalog' innocent broadcast rahenge */ const _toks=String(g||'').split(' ');const _cat=new Set();for(let m=1;m<(1<<_parts.length);m++){let c='',n=0;for(let j=0;j<_parts.length;j++)if(m>>j&1){c+=_parts[j];n++}if(n>1)_cat.add(c)}return _toks.some(t=>_cat.has(t)||(t.endsWith('es')&&_cat.has(t.slice(0,-2)))||(t.endsWith('s')&&_cat.has(t.slice(0,-1)))||[..._cat].some(c=>t.length>c.length+2&&((t.startsWith(c)&&_concatDict.has(t.slice(c.length)))||(t.endsWith(c)&&_concatDict.has(t.slice(0,-c.length))))))}; /* BUILD588 'icecreamtruck' part-concat+word restricted */ /* BUILD535 'cream'/'cake' jaisa answer-part chat leak band */
  const _leakGuess=_guessNorm(_leakFold(text)).replace(/^(?:a|an|the) (?=.)/,'');
  const _leakWord=state.word?_guessNorm(_leakFold(state.word)).replace(/^(?:a|an|the) (?=.)/,''):'';
  const _leakGuessL=_guessNorm(_leakFoldL(text)).replace(/^(?:a|an|the) (?=.)/,''); /* BUILD588 1=l variant */
  const _leakWordL=state.word?_guessNorm(_leakFoldL(state.word)).replace(/^(?:a|an|the) (?=.)/,''):'';
  const _variants=_leakVariants(text); /* BUILD590 emoji/reverse/braille/NATO/morse/phonetic decoded variants */
  const _containsFull=_containsNorm(_normGuess,_wordNorm)||_containsNorm(_leakGuess,_leakWord)||_containsNorm(_leakGuessL,_leakWordL)||_variants.some(v=>_containsNorm(v,_wordNorm));const _containsPart=_containsParts(_normGuess,_wordNorm)||_containsParts(_leakGuess,_leakWord)||_containsParts(_leakGuessL,_leakWordL)||_variants.some(v=>_containsParts(v,_wordNorm));const _containsWord=_containsFull; /* BUILD537 part-only oracle band: warning nahi, restricted chat */
  const _exactGuess=_wordNorm&&_pluralEq(_normGuess.replace(/ /g,''),_wFlat);
  if(inGame&&_containsWord&&!_exactGuess){
    sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🤫 Do not write the word in chat!'}},replyConn);return;
  }
  if(inGame&&_exactGuess&&(isDrawer||state.guessed.includes(p.id))){
    sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🤫 Do not write the word in chat!'}},replyConn);return;
  }
  const _choiceFull=state.phase==='choosing'&&(state.choices||[]).some(w=>{const _cw=String(w).toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim().replace(/^(?:a|an|the) (?=.)/,'');return _containsNorm(_normGuess,_cw)||_containsNorm(_leakGuess,_guessNorm(_leakFold(w)).replace(/^(?:a|an|the) (?=.)/,''))||_containsNorm(_leakGuessL,_guessNorm(_leakFoldL(w)).replace(/^(?:a|an|the) (?=.)/,''))||_variants.some(v=>_containsNorm(v,_cw))}); /* BUILD588 1=l choice leak; BUILD590 decoded choice leak */
  const _choicePart=state.phase==='choosing'&&(state.choices||[]).some(w=>{const _cw=String(w).toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim().replace(/^(?:a|an|the) (?=.)/,'');return _containsParts(_normGuess,_cw)||_containsParts(_leakGuess,_guessNorm(_leakFold(w)).replace(/^(?:a|an|the) (?=.)/,''))||_containsParts(_leakGuessL,_guessNorm(_leakFoldL(w)).replace(/^(?:a|an|the) (?=.)/,''))||_variants.some(v=>_containsParts(v,_cw))}); /* BUILD537 part-only choice oracle band; BUILD590 decoded part */
  if(_choiceFull){sendTo(p.id,{type:'chat',msg:{kind:'system',text:'🤫 Do not write the word in chat!'}},replyConn);return}
  if(inGame&&_exactGuess&&state.endsAt&&Date.now()>=state.endsAt){ /* BUILD 299: deadline ke baad exact guess chat me broadcast hokar word leak karta tha */
    sendTo(p.id,{type:'chat',msg:{kind:'system',text:'⏰ Time is up!'}},replyConn);return}
  if(inGame&&!isDrawer&&!state.guessed.includes(p.id)&&_exactGuess&&!(state.endsAt&&Date.now()>=state.endsAt)){ /* BUILD 294: deadline ke baad guess par points nahi */
    state.guessed.push(p.id);
    const _rem=state.endsAt?Math.max(0,(state.endsAt-Date.now())/1000):Math.max(0,state.timeLeft);
    const _orderBonus=state.guessed.length<=7?[100,50,25,12,6,3,1][state.guessed.length-1]:-(state.guessed.length-8); /* BUILD590 grace/churn se 9th+ guesser par bonus 0 tie tha (400/400) — har agla strictly kam */
    const pts=Math.max(1,50+Math.round(350*Math.min(1,_rem/state.settings.drawTime))+_orderBonus); /* BUILD 332 Skribbl: 50-500, jaldi+pehle = zyada; audit: churn se 59th late guesser ko -1 pts milta tha aur drawer (0) lowest guesser se zyada ho jata tha — sahi guess par kam se kam 1 */
    state.turnPoints[p.id]=(state.turnPoints[p.id]||0)+pts;
    broadcastChat({kind:'correct',text:_displayName(p.name)+' has guessed the word!',pointsSuffix:' +'+pts+' pts!',announceName:_displayName(p.name),guesserId:p.id}); /* BUILD 316 guessed message me points dikhein */
    broadcastState();
    if(allGuessed()){ /* BUILD 410 grace guesser disconnect pehle, sahi guess baad me — turn turant mar jata tha, wapas aane ka mauka nahi (409 grace ka ulta order bypass) */
      if(state.players.some(x=>x.id!==state.drawerId&&x.connected===false&&!state.guessed.includes(x.id))){
        const _ts3=state.turnSeq,_st3=state;clearTimeout(state._allGuessedTimer);state._allGuessedDeadline=Date.now()+12000;state._allGuessedTimer=setTimeout(()=>{_st3._allGuessedTimer=null;if(isHost&&state===_st3&&state.phase==='drawing'&&state.turnSeq===_ts3&&allGuessed()&&Date.now()>=state._allGuessedDeadline-50)endTurn();else _st3._allGuessedDeadline=null /* audit: grace timer bina endTurn fire ho (guesser wapas aaya, guess nahi kiya) to purani deadline stale rehkar agle disconnect/sahi-guess par turn turant kaat deti thi, 12s grace milta hi nahi tha */},12000); /* BUILD491 grace timer stack band */
      }else endTurn();
    }
    return;
  }
  /* BUILD 286: drawer/guessed player ki chat hint ban sakti thi
     ('animal hai, C se shuru') — drawing ke dauran unki chat sirf
     drawer+guessed ko jaye, baaki guessers ko nahi. */
  const _fb=inGame&&!isDrawer&&!state.guessed.includes(p.id)&&state.word&&!(state.endsAt&&Date.now()>=state.endsAt); /* BUILD 423 galat/close par chat-beep + wrong/close dono bajte the */
  const _isSecretHolder=_isEverSecret(p,p.friendCode||p.id)||(replyConn&&secretMirrorConns.has(replyConn)); /* BUILD513 */ /* BUILD 408: 12345 holder ko word pata hai, uski chat hint leak thi */
  if((inGame||state.phase==='choosing')&&(isDrawer||state.guessed.includes(p.id)||_isSecretHolder||_containsPart||_choicePart)){ /* BUILD537 part-only chat restricted, sender ko apni dikhegi guessers ko nahi */
    const _ids=[p.id,state.drawerId,...state.guessed,...state.players.filter(pl=>_isEverSecret(pl,pl.friendCode||pl.id)).map(pl=>pl.id)]; /* BUILD513 */
    const _msg={kind:'guess',name:p.name,text:text,fromId:p.id,quietFor:_fb?p.id:undefined};
    Object.entries(guestConns).forEach(([id,c])=>{if(_ids.includes(id)){try{c.send({type:'chat',msg:_msg})}catch(e){}}});
    secretMirrorConns.forEach(c=>{try{c.send({type:'chat',msg:_msg})}catch(e){}}); /* BUILD 423 secret mirror ko sirf apni chat milti thi, drawer/guessed ki nahi */
    if(replyConn&&!secretMirrorConns.has(replyConn)){try{replyConn.send({type:'chat',msg:_msg})}catch(e){}} /* audit: non-secret mirror (drawer/guessed host ki dusri tab) ko apni bheji restricted chat hi nahi dikhti thi */
    if(_ids.includes(myId))addChat(_msg); /* audit: restricted drawer/guessed/secret chat non-secret mirror (guesser spectator) ko leak hoti thi; secret mirror ko upar wala loop pehle hi bhejta hai */
  }else broadcastChat({kind:'guess',name:_displayName(p.name),text:text,fromId:p.id,quietFor:_fb?p.id:undefined});
  if(inGame&&!isDrawer&&!state.guessed.includes(p.id)&&state.word&&!(state.endsAt&&Date.now()>=state.endsAt)&&
     editDistance(_normGuess.replace(/ /g,''),_wordNorm.replace(/ /g,''))===1){
    sendTo(p.id,{type:'chat',msg:{kind:'close',text:'"'+text+'" is close!'}},replyConn);
  }else if(inGame&&!isDrawer&&!state.guessed.includes(p.id)&&state.word&&!(state.endsAt&&Date.now()>=state.endsAt)){
    sendTo(p.id,{type:'sfx',name:'wrong'},replyConn); /* BUILD 417 galat guess ka alag sound (sfx.wrong dead code tha, chat sound bajta tha) */
  }
}
function allGuessed(){
  const guessers=state.players.filter(p=>p.id!==state.drawerId&&p.connected!==false);
  return guessers.length>0&&guessers.every(p=>state.guessed.includes(p.id));
}
function armAllGuessedGrace(){ /* BUILD495 restore/rejoin par 12s grace kho jata tha, turn full timer atka */
  if(!isHost||!state||state.phase!=='drawing')return;
  /* audit: saare guesser disconnect ho jayein (promote/reclaim ke baad
     sab connected=false) to allGuessed() false rehta tha, grace arm hi
     nahi hoti thi aur drawer akela poora draw-time atka rehta tha.
     Connected guesser ek bhi na ho + disconnected guesser row ho to
     wahi 12s reconnect grace chalao. */
  const _noConnGuesser=!state.players.some(x=>x.id!==state.drawerId&&x.connected!==false);
  const _discGuesser=state.players.some(x=>x.id!==state.drawerId&&x.connected===false);
  if(!allGuessed()&&!(_noConnGuesser&&_discGuesser))return;
  if(allGuessed()&&!state.players.some(x=>x.id!==state.drawerId&&x.connected===false&&!state.guessed.includes(x.id)))return;
  if(state._allGuessedTimer)return; /* audit: pending timer hi deadline ka malik hai — broadcast deadline ke baad aaye to grace dobara 12s na badhe */
  const _now=Date.now();
  if(state._allGuessedDeadline&&state._allGuessedDeadline<=_now){endTurn();return} /* BUILD500 grace deadline guzar chuka (restore/timer khoya) to dobara poora 12s nahi, turn turant khatam */
  const _remain=state._allGuessedDeadline?Math.min(12000,state._allGuessedDeadline-_now):0;
  const _delay=_remain>0?_remain:12000; /* audit: restore par deadline future tha par timer kho chuka tha — purana code return karke kabhi arm hi nahi karta tha */
  const _ts=state.turnSeq,_st=state;state._allGuessedDeadline=_now+_delay;
  state._allGuessedTimer=setTimeout(()=>{_st._allGuessedTimer=null;if(isHost&&state===_st&&state.phase==='drawing'&&state.turnSeq===_ts&&Date.now()>=state._allGuessedDeadline-50&&(allGuessed()||!state.players.some(x=>x.id!==state.drawerId&&x.connected!==false)))endTurn();else _st._allGuessedDeadline=null /* audit: grace timer bina endTurn fire ho (guesser wapas aaya, guess nahi kiya) to purani deadline stale rehkar agle disconnect/sahi-guess par turn turant kaat deti thi, 12s grace milta hi nahi tha */},_delay);
}
/* BUILD 332 Skribbl jaisa point system (Mohit):
   Guesser: time bacha + order — pehla guesser max 500, der se guess kam.
   Drawer: guessers ke average points x kitne logo ne guess kiya (fraction),
   cap 400. Sab guess karein to drawer ko bhi achhe points, koi na kare to 0. */
let _drawerTotalOverride=null; /* BUILD 364 promote par sab disconnected — drawer fraction ka denominator purana connected count */
function drawerPoints(){
  if(!state||!state.guessed.length)return 0;
  const _sum=state.guessed.reduce((a,id)=>a+((state.turnPoints&&state.turnPoints[id])||0)+((state._tpSettled&&state._tpSettled[id])||0),0); /* BUILD 334 rejoin guesser ke settled points bhi drawer avg me */
  const _avg=_sum/state.guessed.length;
  const _connIds=new Set(state.players.filter(p=>p.connected!==false).map(p=>p.id));const _curTotal=state.players.filter(p=>p.id!==state.drawerId&&p.connected!==false).length+state.guessed.filter(id=>!_connIds.has(id)).length;const _total=Math.max(state.guessed.length,_drawerTotalOverride!=null?Math.max(_drawerTotalOverride,Math.min(16,Number(state._turnGuesserTotal)||0)):Math.max(_curTotal,Math.min(16,Number(state._turnGuesserTotal)||0)) /* BUILD 419 host-transfer override frozen total bypass karke drawer points inflate karta tha */); /* BUILD 418 turn-start total se kam nahi (late joiner par _curTotal badhega) */
  const _minG=Math.min.apply(null,state.guessed.map(id=>((state.turnPoints&&state.turnPoints[id])||0)+((state._tpSettled&&state._tpSettled[id])||0)));
  return Math.max(0,Math.min(200,_minG-1,Math.round(_avg*0.5*(state.guessed.length/_total)))); /* BUILD 362 drawer har guesser se kam (Mohit), late guesser se zyada nahi */
}
function endTurn(reason){
  if(state._creatorReclaiming)return; /* audit: freeze me drawer-grace/all-guessed/hostOnLeave timer endTurn karke points/phase badal deta tha, creator snapshot promote par poora turn rollback hota tha; promote/timeout par turn band hoga */
  if(state.phase!=='choosing'&&state.phase!=='drawing')return; /* audit: stale timer lobby me endTurn karke podium/points kharab na kare */
  _choosingWaitTries=0; /* audit: reconnect-wait tries turn ke paar cumulative the — ek turn 57s wait ke baad agle turn naya disconnect sirf ~3s wait par lobby bhej deta tha, har turn fresh 60s wait */
  state.players.forEach(p=>{if(p._pendingProfile){const _n=String(p._pendingProfile.name||'').trim().slice(0,16);if(_n)p.name=_n;if(p._pendingProfile.avatar)p.avatar=cleanAvatar(p._pendingProfile.avatar);delete p._pendingProfile}}); /* BUILD 317 deferred rename turn ke baad lage */
  pendingBlueprintDrawer=null;pendingBlueprintConn=null;delete state._repairDrawerId;delete state._repairWaitTries; /* BUILD 284: bina word choose kiye turn khatam ho to stale 6789 queue agle turn par auto-blueprint na de; audit: turn khatam = repair bhi khatam, stale repair agle round na ghuse */
  if(state.phase==='choosing')(state.choices||[]).forEach(w=>{state.usedWords=state.usedWords||[];if(!state.usedWords.includes(w))state.usedWords.push(w)}); /* BUILD 416 drawer choosing me gaya to choices agle drawer ko repeat/secret fayda nahi */
  const timedOut=reason==='timeout'&&state.phase==='drawing';
  // drawer bonus
  const drawer=playerById(state.drawerId);
  if(drawer&&state.guessed.length)
    state.turnPoints[drawer.id]=(state.turnPoints[drawer.id]||0)+drawerPoints(); /* BUILD 332 */
  _drawerTotalOverride=null; /* BUILD 364 one-shot */
  Object.entries(state.turnPoints).forEach(([id,pts])=>{const p=playerById(id);if(p)p.score+=pts});
  state.players.forEach(p=>rememberScore(state,p));
  /* secretRevealKeys clear NAHI: 12345 ek baar likhne par har turn ke
     words sirf usi ko pehle se dikhte rahenge (Mohit). */
  state.lastWord=state.word;state.turnEndReason=reason||'';state.phase='turnEnd'; /* BUILD 294 */
  state.endsAt=Date.now()+3500;state.timeLeft=4;
  if(timedOut)broadcastChat({kind:'system',text:"⏰ Time up!"});
  else if(state.word)broadcastChat({kind:'system',text:"✅ Turn complete!"});
  if(!timedOut)sfx.end();
  broadcastActions(true,true); /* BUILD493/510 final stroke summary me pakka QoS1 */
  broadcastState();
}
function nextTurn(){
  state.turnIdx++;
  if(state.turnIdx>=state.order.length){nextRoundOrPodium();return}
  startChoosing();
}
function nextRoundOrPodium(){
  if(state._creatorReclaiming)return; /* audit: podium-wait timer freeze me podium/lobby le jata tha, snapshot rollback */
  if(state.round>=state.settings.rounds){
    /* BUILD 285: final round me akela bacha player podium/win le leta tha
       (BUILD 261 solo guard sirf startChoosing me tha). Rows bache hon to
       reconnect wait, phir lobby — solo winner kabhi nahi. */
    if(state.players.filter(p=>p.connected!==false&&((state.order||[]).includes(p.id)||(p.score||0)>0||(state.participantKeys||[]).includes(normalizeShortCode(p.friendCode)||p.id))).length<2 /* BUILD 416 */){ /* BUILD 409 podium-wait fresh joiner solo winner trigger na kare */
      if(state.players.some(p=>p.connected===false&&((state.order||[]).includes(p.id)||(p.score||0)>0||(state.participantKeys||[]).includes(normalizeShortCode(p.friendCode)||p.id)))&&_choosingWaitTries<20&&(!state._waitUntil||Date.now()<state._waitUntil)&&!_skipReconnectWait){ /* BUILD 421 fresh joiner akela 60s wait zinda rakhta tha; host migration par deadline reset */ if(!state._waitUntil)state._waitUntil=Date.now()+60000;
        _choosingWaitTries++;state._waitReconnect='podium'; /* BUILD 301 */
        if(_choosingWaitTries===1)broadcastChat({kind:'system',text:'Waiting for players to reconnect…'});
        state.endsAt=Date.now()+3200;state.timeLeft=3;broadcastState();
        clearTimeout(_choosingWaitTimer);
        _choosingWaitTimer=setTimeout(()=>{if(isHost&&state&&state.phase!=='lobby'&&state.phase!=='podium')nextRoundOrPodium()},3000);
        return}
      _choosingWaitTries=0;_skipReconnectWait=false;
      broadcastChat({kind:'system',text:'Not enough players — back to lobby. Waiting for more players…'});
      backToLobby();return}
    _choosingWaitTries=0;_skipReconnectWait=false;state._waitReconnect=null;state._waitUntil=null;clearTimeout(_choosingWaitTimer);showPodium();return} /* BUILD 305 */
  state.round++;state.turnIdx=0;state.drawnKeys=[]; /* BUILD 294 */
  state.order=state.order.filter(id=>playerById(id));
  // include anyone who joined mid-game at the end of order
  state.players.forEach(p=>{if(!state.order.includes(p.id))state.order.push(p.id)});
  broadcastChat({kind:'system',text:'Round '+state.round+' of '+state.settings.rounds});
  startChoosing();
}
function showPodium(){
  state.phase='podium';state.endsAt=Date.now()+15000;state.timeLeft=15;
  /* BUILD 261: winner sirf present (connected) players me se — departed/
     disconnected player kabhi winner nahi, chahe score sabse zyada ho. */
  const _pool=state.players.filter(p=>p.connected!==false&&((state.order||[]).includes(p.id)||(p.score||0)>0||(state.participantKeys||[]).includes(normalizeShortCode(p.friendCode)||p.id))); /* BUILD 416 */ /* BUILD 405 podium-wait joiner podium par na aaye */
  const sorted=_pool.slice() /* BUILD 407 pool khaali ho to departed/fresh joiner podium par nahi */.sort((a,b)=>b.score-a.score);
  const _seenTop=new Set();
  const _tops=sorted.filter(p=>{if(!sorted[0]||p.score!==sorted[0].score)return false;
    const k=normalizeShortCode(p.friendCode)||p.id;if(_seenTop.has(k))return false;_seenTop.add(k);return true}); // BUILD 224: duplicate naam winner chat me nahi
  /* BUILD 286: sab zero score hon to koi winner nahi (pehle 'won with
     a score of 0' + wins+1 hota tha, Your Record se inconsistent). */
  /* BUILD 293: podium order freeze — podium ke beech disconnect/rejoin par
     overlay winner flip ho jata tha (chat/wins purane, crown naya). */
  state.podiumSnapshot=sorted.map(p=>({id:p.id,name:p.name,score:p.score,style:p.avatar&&typeof p.avatar.style==='number'?p.avatar.style:0,photo:p.avatar?cleanAvatar(p.avatar).photo:'',friendCode:p.friendCode||''})); /* BUILD 470 photo wala winner podium par style avatar na bane */ /* BUILD 306 winner rejoin/leave par podium avatar viewer ka apna ban jata tha */
  state._lastPodium={gameId:state.gameId,snapshot:state.podiumSnapshot.map(x=>({id:x.id,score:x.score,friendCode:x.friendCode})),keys:(state.participantKeys||[]).slice()}; /* BUILD 421 backToLobby/startGame ise clear nahi karte, agla podium replace karega */
  if(_tops.length&&sorted[0].score>0){
    if(!state.winnerCounted){state.winnerCounted=true;_tops.forEach(p=>p.wins=(p.wins||0)+1)}
    broadcastChat({kind:'winner',text:_tops.map(p=>p.name).join(' & ')+' won with a score of '+sorted[0].score+'!'});
  }else broadcastChat({kind:'system',text:'Game over — nobody scored this time!'});
  broadcastState();
}
function backToLobby(){
  if(state&&state._creatorReclaiming){toast('Host transfer in progress — one moment…');return} /* BUILD 427 */
  try{clearTimeout(_choosingWaitTimer)}catch(e){} /* BUILD 314 */
  _skipReconnectWait=false;_choosingWaitTries=0;pendingBlueprintDrawer=null;pendingBlueprintConn=null; /* BUILD 315/321 stale flag/6789 queue agli game me na aaye */
  delete state._creatorReclaiming;creatorMigratePayload=null; /* BUILD 417 */ state.phase='lobby';state.round=0;state.drawerId=null;state.word=null;state.guessed=[];state.turnPoints={};
  state._waitReconnect=null;state._waitUntil=null;delete state._repairDrawerId;delete state._repairWaitTries;state.players.forEach(p=>{p.score=0;p.wins=0;p.likes=0;p.dislikes=0});state.scoreMemory={}; /* BUILD 301 */state.podiumSnapshot=null;state.drawnKeys=[];state.participantKeys=[];kickVotes={};state.gameId=null; /* BUILD 416 */actions=[];redoStack=[];/* audit: lobby wapas aane par chat history clear ho jati thi — history room/session me bachi rahe (200-msg cap addChat me hai); clear sirf nayi game start par, purana word nayi game me leak na ho */broadcastActions();broadcastState();
}
/* heartbeat: detect drops fast, auto-reconnect instead of kicking */
setInterval(()=>{
  if(window.__dgTestMode)return; /* test mode: koi heartbeat/session save nahi */
  if(!inRoom||intentionalLeave)return;
  if(roomConfirmed&&roomCode&&!isMirrorTab)saveActiveRoomSession(isHost); /* BUILD628 mirror shared session me host flag flip na kare */ /* BUILD 427 2h lobby wait ke baad refresh home na gire */
  if(isHost){
    if(roomConfirmed&&!mqttHostClients.length)startMqttHost(); /* BUILD636 MQTT lib load fail par host clients khaali reh jate the aur kuch dobara start nahi karta tha — Quick Play solo public room network wapas aane par bhi kabhi announce nahi hota tha; roomConfirmed guard create-probe ke dauraan duplicate host rokta hai */
    publishHostHeartbeat();
    if(peer&&!peer.disconnected&&roomConfirmed)setConnStatus('');
    Object.entries(guestConns).forEach(([id,conn])=>{
      try{conn.send({type:'ping'})}catch(e){}
      const p=playerById(id);
      if(p&&p.connected!==false&&lastSeenAt[id]&&Date.now()-lastSeenAt[id]>30000)hostOnLeave(id);
    });
    mirrorConns=mirrorConns.filter(c=>{const _alive=c&&!c._closed&&(!c._mirrorLastSeen||Date.now()-c._mirrorLastSeen<=90000);if(!_alive)secretMirrorConns.delete(c);return _alive}); /* BUILD493 dead mirror ko state/secret/backup bhejna band */
  }else if(roomConfirmed){
    if(hostConn&&hostConn.open){try{hostConn.send({type:'ping',mic:micOn,deafened:deafened,voiceId:(peer&&peer.id)||''})}catch(e){}} /* audit: mic/deafen badge self-heal */
    /* BUILD 224: host heartbeat aa raha ho par state/tick band ho
       (rejoin ke baad host ki conn mapping purani tab par atki) to
       screen freeze ho jati thi — confirm-join resend karke host ko
       row isi conn par switch + fresh state bhejne par majboor karo. */
    if(state&&['choosing','drawing','turnEnd','podium'].includes(state.phase)&&
       lastStateAt&&Date.now()-lastStateAt>9000&&hostConn&&hostConn._sendJoin)
      hostConn._sendJoin(true);
    /* Host net gaya / leave ho gaya: room band nahi hoga, ownership
       agle player ke paas jayegi (checkHostLost election karta hai).
       BUILD 224: 20s->14s (heartbeat/ping har 5s, 3 miss = gaya). */
    if(lastHostPong&&Date.now()-lastHostPong>35000)checkHostLost(); /* BUILD 282: 14s par phone app-switch/screenshot (iOS Safari background timers+socket suspend) par guest khud host bankar room orphan kar deta tha — 35s grace */
  }
},5000);
/* BUILD 228: host-lost election har 1s check karo. Upar wala 5s interval
   har tab me alag phase par chalta hai, isliye rank-1 guest (6s timer)
   rank-0 (2.5s) se pehle promote ho sakta tha — dono host, split-brain.
   1s check se sab guests ki election ~1s ke andar start hoti hai aur
   rank delay (3.5s) hamesha sahi order deta hai. */
setInterval(()=>{
  if(!inRoom||intentionalLeave||isHost||!roomConfirmed)return;
  if(lastHostPong&&Date.now()-lastHostPong>35000)checkHostLost(); /* BUILD 282: 14s par phone app-switch/screenshot (iOS Safari background timers+socket suspend) par guest khud host bankar room orphan kar deta tha — 35s grace */
  /* BUILD 230: stale-state heal tez karo — pehle 9s threshold + 5s
     interval = freeze 14s tak dikhta tha. Active phase me tick har
     second aata hai, 4.5s band matlab conn mapping atki hai:
     confirm-join resend (3s throttle) host ko row isi conn par
     switch + fresh state bhejne par majboor karega. */
  if(state&&['lobby','choosing','drawing','turnEnd','podium'].includes(state.phase)&&
     lastStateAt&&Date.now()-lastStateAt>(state.phase==='lobby'?15000:4500)&&hostConn&&hostConn._sendJoin&&
     Date.now()-(hostConn._staleJoinAt||0)>3000){
    hostConn._staleJoinAt=Date.now();hostConn._sendJoin(true);
    /* BUILD543 winner transport chup-chaap mar jaye (MQTT broker drop par
       adapter open hi rehta hai, PeerJS conn band ho chuka hota hai) to
       confirm-join usi mare transport par ghumta rehta tha aur fallback
       election (35s) tak start hi nahi hota tha — rank-0 guest host
       zinda hote hue bhi promote ho sakta tha. Stale state par dusra
       transport bhi chalao; host confirm-join se row zinda conn par
       switch kar dega. Lobby me host resync 12s ka hai, isliye 15s. */
    if(hostConn===mqttGuestConn){if(peerGuestConn&&peerGuestConn.open&&!peerGuestConn._closed&&peerGuestConn._sendJoin)peerGuestConn._sendJoin(true);else connectToHost(false)}
    else if(hostConn===peerGuestConn){if(mqttGuestConn&&mqttGuestConn.open&&!mqttGuestConn._closed&&mqttGuestConn._sendJoin)mqttGuestConn._sendJoin(true);else startMqttGuest(true)}
  }
},1000);
/* BUILD 207: guest tab band/refresh ho to host ko turant batao taaki
   ghost player list me na dikhe. Session clear NAHI karte — refresh
   par wahi room/score rejoin hota rahega. Host ke liye nahi: host
   refresh par apna room reclaim karta hai, transfer heartbeat se. */
const _tabClosing=()=>{
  if(!inRoom||intentionalLeave)return;
  if(isHost){saveHostSnapshotNow();return}
  /* BUILD 208: dono transport par bhejo — ek par pagehide ka message
     drop ho jaye to dusra pahunche. Live test me sirf hostConn wala
     message ~15s late/ghost raha tha. */
  [hostConn,peerGuestConn,mqttGuestConn].forEach((c,i,a)=>{
    if(c&&c.open&&a.indexOf(c)===i){try{c.send({type:'tab-closing'})}catch(e){}}
  });
};
window.addEventListener('pagehide',_tabClosing);
window.addEventListener('beforeunload',_tabClosing);
/* bfcache se wapas aaye to pagehide wala disconnect undo karo:
   dobara join bhejo, host wahi row/score reclaim kar dega. */
window.addEventListener('pageshow',e=>{
  if(!e.persisted||!inRoom||isHost||intentionalLeave)return;
  if(hostConn&&hostConn._sendJoin)hostConn._sendJoin(true);
  else if(hostConn&&hostConn.open){try{hostConn.send({type:'ping'})}catch(_){}}
});
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState!=='visible')return;
  if(!inRoom||intentionalLeave)return;
  if(peer&&peer.disconnected)try{peer.reconnect()}catch(e){}
  /* BUILD 282: background se wapas — host turant heartbeat+state bheje
     taaki guest election na kare; guest apna background time host-lost
     me na gine. */
  if(isHost){publishHostHeartbeat();if(state)broadcastState()}
  else{const _staleBg=lastHostPong&&Date.now()-lastHostPong>15000;if(_staleBg){lastHostPong=Math.min(lastHostPong,Date.now()-25000);lastStateAt=Math.min(lastStateAt||Date.now(),Date.now()-4000)}else{lastHostPong=Date.now();lastStateAt=Date.now()} /* BUILD502 background me host mara ho to election 35s aur na tale */
    /* BUILD 338 pehle reset karke phir >15000 check dead tha — background se wapas aaya lobby guest freeze rehta tha */
    if(_staleBg&&hostConn&&hostConn.open&&hostConn._sendJoin)hostConn._sendJoin(true)}
  if(!isHost&&(!hostConn||!hostConn.open)){reconnectAttempts=0;scheduleGuestReconnect()}
});
/* BUILD628 checker resize/session: visible frame mirror ban jaye to
   drawer toolbar gayab + lobby Start/settings disabled atke rehte the.
   Jis tab/frame me user focus/gesture kare (ya focused resize ho),
   wahi creator tab host reclaim kare; hidden frame chup rahe.
   Host side pehle se createIntent par same-UID reclaim deta hai,
   purana host mirror-demote ho jayega — split-brain nahi. */
function _mirrorReclaim(force){
  if(!isMirrorTab||isHost||!inRoom||intentionalLeave||!state)return;
  if(roomCode!==roomCodeForUid(friendCode)&&normalizeShortCode(state.creatorCode||'')!==normalizeShortCode(friendCode))return;
  const _now=Date.now();if(!force&&_now-_lastMirrorReclaimAt<10000)return;_lastMirrorReclaimAt=_now;
  _reclaimIntent=true;setTimeout(()=>{_reclaimIntent=false},15000);
  /* BUILD667 stale/closed conn par reclaim join chup-chaap girta tha,
     _conns.length>0 isliye reconnect bhi nahi — Start dead. Sirf zinda conn. */
  const _conns=[hostConn,mqttGuestConn,peerGuestConn].filter((c,i,a)=>c&&c._sendJoin&&c.open!==false&&!c._closed&&!c._dgStale&&a.indexOf(c)===i);
  if(_conns.length){_conns.forEach(c=>{try{c._sendJoin(true)}catch(e){}});
    /* BUILD630 stale-bg/pageshow mirror confirm-join ke turant baad reclaim
       join host ke 900ms throttle me drop ho jata tha aur retry nahi tha —
       visible frame mirror atka rehta tha. 1.1s baad ek retry, sirf tab
       jab reclaim abhi tak na hua ho (host ban gaye to no-op). */
    setTimeout(()=>{if(isMirrorTab&&!isHost&&inRoom&&!intentionalLeave&&_reclaimIntent&&document.visibilityState==='visible')_conns.forEach(c=>{try{if(c.open!==false&&!c._dgStale&&!c._closed)c._sendJoin(true)}catch(e){}})},1100) /* BUILD690 checker iframe focus nahi deta; _reclaimIntent + visible guard hi retry ko usi frame tak rakhta hai, hidden tab retry nahi karega */}
  else if(typeof scheduleGuestReconnect==='function')scheduleGuestReconnect();
}
window.addEventListener('focus',_mirrorReclaim);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')_mirrorReclaim()});
window.addEventListener('pointerdown',_mirrorReclaim,{capture:true,passive:true});
window.addEventListener('keydown',_mirrorReclaim,{capture:true});
{let _rzT=null;window.addEventListener('resize',()=>{clearTimeout(_rzT);_rzT=setTimeout(()=>{if(document.visibilityState==='visible')_mirrorReclaim()},350)})} /* BUILD690 checker iframe resize par document focus nahi milta tha, visible drawer frame mirror atka reh kar toolbar gayab kar deta tha; hidden tab visibility guard se chup rahega */
window.addEventListener('online',()=>{
  if(!inRoom||intentionalLeave)return;
  if(peer&&peer.disconnected)try{peer.reconnect()}catch(e){}
  if(!isHost&&(!hostConn||!hostConn.open)){reconnectAttempts=0;scheduleGuestReconnect()}
  else if(!isHost&&hostConn&&hostConn._sendJoin)hostConn._sendJoin(true);
});
/* FINAL guest timer: host tick ruk jaye (reconnect) to timer freeze nahi, local countdown chale; tick aate hi sync */
setInterval(()=>{if(isHost||!inRoom||!state)return;if(!['choosing','drawing','turnEnd','podium'].includes(state.phase))return;const _lt=Math.max(window._lastTickAt||0,lastStateAt||0);if(!_lt||Date.now()-_lt<1500)return;const _el=$('timerText');const _p=String(_el.textContent).split(':');const _v=_p.length===2?(parseInt(_p[0],10)||0)*60+(parseInt(_p[1],10)||0):(parseInt(_el.textContent,10)||0);if(_v>0){_el.textContent=fmtTimer(_v-1);timerTickSound(_v-1,state.phase)} /* BUILD 416 guest fallback last-10 tick */},1000);
/* host clock */
let _lastResyncAt=0;
setInterval(()=>{
  if(window.__dgTestMode)return; /* test mode: timer freeze, turn khud na badle */
  if(!isHost||!state||!inRoom)return;
  if(state._creatorReclaiming)return; /* BUILD 420 reclaim snapshot ke baad turn/points badle to creator promote par rollback */
  /* BUILD 213: periodic resync — ek state message kho jaye to guest
     lobby me atka nahi rahega; 12s me fresh state mil jayega. */
  if(Date.now()-_lastResyncAt>12000){_lastResyncAt=Date.now();broadcastState()}
  if(['choosing','drawing','turnEnd','podium'].includes(state.phase)){
    const left=Math.max(0,Math.ceil((state.endsAt-Date.now())/1000));
    if(left!==state.timeLeft){
      state.timeLeft=left;
      const revealedBefore=state.revealed.length;
      timerTickSound(left,state.phase);if(state.phase==='drawing')hintSchedule();
      if(state.revealed.length!==revealedBefore){broadcastState();
        /* BUILD 213: hint wale second guest ka timer tick miss hota tha */
        Object.values(guestConns).forEach(c=>{try{c.send({type:'tick',timeLeft:left,phase:state.phase,seq:state._seq||0})}catch(e){}});
        mirrorConns.forEach(c=>{try{c.send({type:'tick',timeLeft:left,phase:state.phase,seq:state._seq||0})}catch(e){}});}
      else{
        // Lightweight tick instead of full state every second.
        Object.values(guestConns).forEach(c=>{try{c.send({type:'tick',timeLeft:left,phase:state.phase,seq:state._seq||0})}catch(e){}});
        mirrorConns.forEach(c=>{try{c.send({type:'tick',timeLeft:left,phase:state.phase,seq:state._seq||0})}catch(e){}});
        $('timerText').textContent=fmtTimer(left);
      }
    }
    if(Date.now()>=state.endsAt){
      if(state.phase==='choosing'){if(state._waitReconnect==='choosing'){startChoosing(true);return} /* BUILD481 repair wait false drawerLeft summary */
        const drawer=playerById(state.drawerId);
        if(drawer&&drawer.connected===false&&graceTimers[drawer.id+'-drawer']){state.endsAt=Date.now()+1000;state.timeLeft=1;broadcastState()} /* BUILD635 choosing expiry drawer ki 10s grace kaat deti thi — grace timer hi endTurn karega, wapas aaye to choose kar sake */
        else if(drawer&&drawer.connected!==false&&state.choices.length)chooseWord(drawer,state.choices[ri(state.choices.length)],true);else endTurn(drawer&&drawer.connected===false?'drawerLeft':undefined); /* BUILD 299/301: absent drawer ke liye auto-pick = blank drawing turn */
      }
      else if(state.phase==='drawing')endTurn('timeout');
      else if(state.phase==='turnEnd'){if(state._waitReconnect==='choosing')startChoosing();else if(state._waitReconnect==='podium')nextRoundOrPodium();else nextTurn()} /* BUILD 301: reconnect-wait me clock nextTurn karke agle drawer ka turn skip karta tha */
      else if(state.phase==='podium')backToLobby();
    }
  }
},250);
function handleRate(p,up){
  if(state._creatorReclaiming)return; /* BUILD 420 */
  if(state.phase!=='drawing'||p.id===state.drawerId)return;
  if(state.endsAt&&Date.now()>=state.endsAt)return; /* BUILD 294 late rate */
  const _rn=Date.now();if(p._rateAt&&_rn-p._rateAt<800)return;p._rateAt=_rn; /* BUILD 294: like toggle spam = har flip full broadcast */
  const _vote=up?'up':'down',_prev=state.rated[p.id];
  if(_prev===_vote)return; /* ek vote per player per turn, same vote dobara nahi */
  state.rated[p.id]=_vote;
  const _drawer=playerById(state.drawerId);
  if(_drawer){
    if(_prev==='up')_drawer.likes=Math.max(0,(_drawer.likes||0)-1);
    if(_prev==='down')_drawer.dislikes=Math.max(0,(_drawer.dislikes||0)-1);
    if(up)_drawer.likes=(_drawer.likes||0)+1;else _drawer.dislikes=(_drawer.dislikes||0)+1;
  }
  /* BUILD 265: pehle message sirf drawer ko sendTo se jata tha, isliye
     like/dislike karne wale ko aur baaki players ko koi message nahi
     dikhta tha (Mohit). Ab chat message SAB ko broadcast hota hai aur
     state bhi broadcast hota hai taaki drawer ke likes/dislikes count
     har screen par sync ho aur Your Record me jud jaye. */
  /* BUILD 324 flip par bhi message sabko (Mohit rule: like/dislike
     message sabko jaye); 800ms rate-limit spam rokta hai. */
  /* BUILD 345 like/dislike toggle spam: vote count hamesha update,
     chat message pehli baar ya 5s baad hi — 30 flip = 30 chat lines nahi. */
  p._rateChatAt=_rn;broadcastChat({kind:'system',fromId:p.id,text:(up?'👍 ':'👎 ')+_displayName(p.name)+(up?' liked':' disliked')+' the drawing'}); /* BUILD 362 har like/dislike flip par message sabko (Mohit), 800ms limit spam rokta hai */
  broadcastState();
}
let kickVotes={};let kickedKeys=new Set();let _kickRecheckTimer=null; /* BUILD 474 */ /* BUILD 299: kick ke baad turant rejoin band */
function handleVoteKick(voter,targetId){
  if(state&&state._creatorReclaiming)return 'host-transfer'; /* BUILD520 freeze me jhootha Already voted band */
  const target=playerById(targetId);
  if(!target||target.host||voter.id===targetId)return false;
  if(normalizeShortCode(target.friendCode)&&normalizeShortCode(target.friendCode)===normalizeShortCode(state.creatorCode||''))return 'creator-immune'; /* BUILD545 creator kick nahi, sahi reason */
  const _tk=normalizeShortCode(target.friendCode)||targetId; /* BUILD546 votes target friendCode par, leave+rejoin nayi id se evade band */ _mergeKickVoteEntry(targetId,_tk);
  if(kickedKeys.has(targetId)||kickedKeys.has(normalizeShortCode(target.friendCode))){delete kickVotes[_tk];delete kickVotes[targetId];return false} /* BUILD 477 300ms removal window me dobara kick band */ /* BUILD 405 jhootha kicked toast band */
  kickVotes[_tk]=kickVotes[_tk]||new Set();
  /* BUILD 301: chale gaye voters ke vote hamesha gine jate the — 4 vote
     karke sab leave kar dein to bache hue 4 me 1 naya vote hi kick kar
     deta tha. Sirf abhi connected players ke vote rakho. */
  {const _live=new Set(state.players.map(x=>normalizeShortCode(x.friendCode)||x.id)); /* BUILD 467 grace voter ka vote disconnect par delete nahi, sirf chala gaya voter prune */
   kickVotes[_tk]=new Set([...kickVotes[_tk]].filter(k=>_live.has(k)))}
  const _vk=normalizeShortCode(voter.friendCode)||voter.id; /* BUILD 299: leave+rejoin nayi id se dusra vote nahi */
  const _dupVote=kickVotes[_tk].has(_vk)&&!voter.host;
  kickVotes[_tk].add(_vk);
  const _elig=state.players.filter(x=>!x.host&&x.id!==targetId).length;const need=voter.host?1:Math.max(state.players.length>=3?2:1,Math.floor(_elig/2)+1); /* BUILD502 target disconnect par threshold girkar 3p single-guest kick band */ /* BUILD 417 3-player me akela guest dusre ko akele kick nahi karega */ /* BUILD 392: need eligible guest voters se — pehle host+target ginne se 3-4p me vote-kick namumkin tha */ /* BUILD 348 host direct kick */
  if(_dupVote&&kickVotes[_tk].size<need)return false; /* BUILD 412 leaves ke baad threshold pura ho to duplicate vote kick fire kare, warna duplicate silent */
  if(!_dupVote)broadcastChat({kind:'system',text:voter.host?('👑 Host kicked '+_displayName(target.name)):(_displayName(voter.name)+' is voting to kick '+_displayName(target.name)+' ('+kickVotes[_tk].size+'/'+need+')')});
  if(!voter.host&&Date.now()<_migrationPendingUntil){recheckKickVotes();if(isHost&&state)broadcastState();return true} /* BUILD487 migration me ek vote se reconnecting player kick band, vote record + grace baad recheck */
  if(kickVotes[_tk].size>=need){
    kickedKeys.add(normalizeShortCode(target.friendCode)||targetId);kickedKeys.add(targetId);if(target.legacyCode)kickedKeys.add(normalizeShortCode(target.legacyCode));while(kickedKeys.size>512)kickedKeys.delete(kickedKeys.values().next().value); /* BUILD505 legacy ban; BUILD525 cap backup jaisa */
    sendTo(targetId,{type:'kicked',reason:voter.host?'host':'vote'}); /* BUILD 405 direct kick par voted-out wording galat thi */
    const conn=guestConns[targetId];
    {const _ks=state;setTimeout(()=>{if(conn)try{conn.close()}catch(e){}if(state===_ks){if(playerById(targetId)===target)hostOnLeave(targetId,true);forgetScore(state,target);broadcastState()}},300)} /* BUILD 469 kick ke 300ms me room badal jaye to nayi room ka score/row na ude; audit: kicked guest ka leave pehle aa jaye to row gayab hone se forgetScore skip ho jata tha */
    delete kickVotes[_tk];
  }
  if(isHost&&state)broadcastState(); /* BUILD 472 vote backup fresh */
  return true; /* BUILD 405 */
}


function recheckKickVotes(){ /* BUILD 474 migration grace me sab connected=false hote hain, threshold 1 par girkar ek vote se reconnecting player kick ho jata tha — grace khatam hone tak freeze, phir dobara recheck */
  if(isHost&&state&&(Date.now()<_migrationPendingUntil||state._creatorReclaiming)){clearTimeout(_kickRecheckTimer);_kickRecheckTimer=setTimeout(()=>{_kickRecheckTimer=null;recheckKickVotes()},Math.max(250,_migrationPendingUntil-Date.now()+250,1000));return} /* BUILD554 reclaim freeze me vote-kick snapshot resurrect band */
  /* BUILD 418 player leave/disconnect par threshold dobara check — pehle votes pure hone par bhi kick dobara click bina nahi hota tha, stale voter votes bhi bache rehte the */
  if(!isHost||!state)return;
  const _live=new Set(state.players.map(x=>normalizeShortCode(x.friendCode)||x.id)); /* BUILD 467 */
  Object.keys(kickVotes).forEach(k=>{const _t=playerById(k)||(k.length===5?state.players.find(x=>normalizeShortCode(x.friendCode)===normalizeShortCode(k)):null);if(_t)_mergeKickVoteEntry(k,normalizeShortCode(_t.friendCode)||_t.id)}); /* audit: id/lowercase-key votes friendCode entry me merge, split threshold band */
  Object.keys(kickVotes).forEach(targetId=>{
    const target=playerById(targetId)||state.players.find(x=>normalizeShortCode(x.friendCode)===targetId); /* BUILD546 friendCode key */
    if(!target){kickVotes[targetId]=new Set([...kickVotes[targetId]].filter(k=>_live.has(k)));if(!kickVotes[targetId].size)delete kickVotes[targetId];return} /* BUILD554 absent cap neeche */ /* BUILD546 leave par votes bache, rejoin par recheck; voter prune */
    if(target.host||(normalizeShortCode(target.friendCode)&&normalizeShortCode(target.friendCode)===normalizeShortCode(state.creatorCode||''))){delete kickVotes[targetId];return} /* BUILD544 creator kick nahi */
    /* BUILD 472 grace target vote threshold pura ho to kick ban, evade nahi */
    kickVotes[targetId]=new Set([...kickVotes[targetId]].filter(k=>_live.has(k)));
    if(!kickVotes[targetId].size){delete kickVotes[targetId];return}
    const _elig=state.players.filter(x=>!x.host&&x.id!==target.id).length;
    const need=Math.max(state.players.length>=3?2:1,Math.floor(_elig/2)+1); /* BUILD502 grace rows samet threshold */
    if(kickVotes[targetId].size>=need){
      delete kickVotes[targetId];
      kickedKeys.add(normalizeShortCode(target.friendCode)||targetId);kickedKeys.add(target.id);if(target.legacyCode)kickedKeys.add(normalizeShortCode(target.legacyCode));while(kickedKeys.size>512)kickedKeys.delete(kickedKeys.values().next().value); /* BUILD505 legacy ban; BUILD525 cap backup jaisa */
      broadcastChat({kind:'system',text:'🗳️ Vote passed — '+_displayName(target.name)+' was kicked'});
      sendTo(target.id,{type:'kicked',reason:'vote'});
      const conn=guestConns[target.id];
      {const _ks=state;setTimeout(()=>{if(conn)try{conn.close()}catch(e){}if(state===_ks){if(playerById(target.id)===target)hostOnLeave(target.id,true);forgetScore(state,target);broadcastState()}},300)} /* BUILD 469 kick ke 300ms me room badal jaye to nayi room ka score/row na ude; audit: kicked guest ka leave pehle aa jaye to forgetScore skip ho jata tha */
    }
  });
  {const _abs=Object.keys(kickVotes).filter(k=>!playerById(k)&&!state.players.some(x=>normalizeShortCode(x.friendCode)===k));while(_abs.length>8)delete kickVotes[_abs.shift()]} /* BUILD555 absent cap asal me chale, live votes 16-truncation me na khoyein */
}
/* ---------- host migration ---------- */
function stopMigrationReconnect(){
  if(migrationReconnectTimer){clearInterval(migrationReconnectTimer);migrationReconnectTimer=null}
}
function startMigrationReconnect(targetEpoch){
  if(isHost||!inRoom||intentionalLeave)return;
  if(targetEpoch)migrationTargetEpoch=Math.max(migrationTargetEpoch,targetEpoch);
  if(migrationReconnectTimer)return;
  reconnectAttempts=0;
  setConnStatus('🔄 Connecting to the new host…');
  /* Purana PeerJS conn dead host ki taraf hai: band karke naye host
     (usi room id) se fresh connect karo. MQTT guest bhi dobara chalao,
     join har 2.5s resend hoga jab tak naye epoch ka state na aaye. */
  if(peerGuestConn){clearInterval(peerGuestConn._joinTimer);try{peerGuestConn.close()}catch(e){}peerGuestConn=null} /* audit: migration par purane peer conn ka join-resend interval leak hokar band conn par hamesha send karta tha */
  if(hostConn&&hostConn!==mqttGuestConn)hostConn=mqttGuestConn;
  try{const _hp=roomPeerId(roomCode);closeVoiceOut(_hp); /* BUILD 406 purane host ki voice naye host call block karti thi */
    if(voiceIn[_hp]){try{voiceIn[_hp].close()}catch(e){}delete voiceIn[_hp];removeRemoteAudio(_hp)}}catch(e){}
  const attempt=()=>{
    if(isHost||!inRoom||intentionalLeave){stopMigrationReconnect();return}
    if(!mqttGuestActive)startMqttGuest(true);
    if(mqttGuestConn&&mqttGuestConn._sendJoin)mqttGuestConn._sendJoin(true);
    else if(hostConn&&hostConn.open&&hostConn._sendJoin)hostConn._sendJoin(true);
    connectToHost(false);
  };
  attempt();
  migrationReconnectTimer=setInterval(attempt,2500);
}
function checkHostLost(){
  if(isHost||!inRoom||intentionalLeave||hostLostSince)return;
  /* BUILD 372: mirror tab (host ki dusri tab) pehle election se bahar
     thi — host tab band hote hi bachi hui tab dead lobby me atak
     jati thi ('Host controls are in your other tab', sab disabled),
     phir reconnect attempts khatam hokar home gir jati thi aur room
     kho jata tha (live test room 15064). Ab mirror election me sabse
     aakhri rank par hai: asli guests pehle promote honge, koi guest
     na ho to creator ki bachi tab khud host bankar room sambhalegi.
     Explicit Leave par room-closed aakar mirror home jati hai, wahan
     koi badlav nahi. */
  hostLostSince=Date.now();
  /* Election: players list me host ke baad pehla connected player
     successor hai — sab guests ek hi hisaab lagate hain. Successor
     bhi gaya ho to agla rank thodi der baad promote hoga. */
  const eligible=state?state.players.filter(p=>!p.host&&p.connected!==false):[];
  let rank=eligible.findIndex(p=>p.id===myId);
  if(rank<0)rank=eligible.length; /* BUILD 372 mirror/unknown = aakhri rank */
  startMigrationReconnect(knownHostEpoch+1);
  clearTimeout(migrationTimer);
  migrationTimer=setTimeout(()=>{
    migrationTimer=null;
    if(isHost||!inRoom||intentionalLeave)return;
    if(Date.now()-lastHostPong<=35000){cancelHostLost();return} // BUILD500 host wapas: migration reconnect bhi band, warna confirm-join har 2.5s hamesha
    promoteToHost();
  },2500+rank*3500); // BUILD 224: rank delay 8s->3.5s, blank-canvas wait kam
}
function cancelHostLost(){
  if(!hostLostSince)return;
  hostLostSince=0;clearTimeout(migrationTimer);migrationTimer=null;
  stopMigrationReconnect();setConnStatus('');
}
function promoteToHost(fullState,secretKeys,epoch,fullActions,pendingBp,kicked,kv,secretEver,mirrorWanted){ /* BUILD565 mirrorWanted migrate payload se */
  if(isHost||!inRoom||intentionalLeave)return;
  if(!state&&!fullState){hostLostSince=0;return} /* BUILD 309 state hi nahi aaya to election dobara try ho, guest hamesha atka rehta tha */
  /* audit: host-migrate payload bina jaanch ke authoritative state ban jata tha
     (null players crash, nakli actions/secretKeys, string epoch) */
  if(fullState){fullState=sanitizeState(fullState);if(!fullState.players.length){hostLostSince=0;return}} /* BUILD482 malformed migrate election hamesha atka deta tha */
  if(fullActions)fullActions=_cleanActionList(fullActions,250);
  if(secretKeys)secretKeys=_cleanSecretKeys(secretKeys);if(secretEver)secretEver=_cleanSecretKeys(secretEver);
  if(kicked)kicked=Array.isArray(kicked)?kicked.filter(k=>typeof k==='string').slice(-512):[]; /* BUILD537 migrate par newest bans, purane 64 nahi */
  if(pendingBp)pendingBp=typeof pendingBp==='string'?pendingBp.slice(0,64):null;
  epoch=Number(epoch);if(!isFinite(epoch)||epoch<0)epoch=0;
  /* BUILD 275: guest ka actionsSeq ~0 rehta hai; promoted host wahi seq
     bheje to guests purane host ke bade seq ke kaaran strokes/snapshot
     drop kar dete the — canvas blank/freeze. Seq aage se shuru karo. */
  actionsSeq=Math.max(actionsSeq,lastActionsSeq);
  /* BUILD 226: apne hi deterministic code par guest se host bane ho to
     stored guest UID effective identity rakho (heartbeat/demote ke liye). */
  const _creatorReclaim=!!(fullState&&fullState.players&&fullState.players.some(p=>p.host&&normalizeShortCode(p.friendCode)===normalizeShortCode(friendCode)));
  if(_creatorReclaim){joinFriendCodeOverride='';
    /* BUILD 328: reclaim jis transport se trigger hua wahi row id hai;
       myId dusre transport ka ho to apni host row connected=false reh
       jati thi aur drawer hone par word-choice UI hi nahi aata tha. */
    if(fullState.hostId)myId=fullState.hostId;
  } /* BUILD 327 creator apni asli UID se host */
  else if(roomCode===roomCodeForUid(friendCode)&&
     (!isNumericUid(joinFriendCodeOverride)||joinFriendCodeOverride===friendCode)){
    try{const _g=sessionStorage.getItem('dg2_guestUid_'+roomCode)||'';
      if(isNumericUid(_g)&&_g!==friendCode)joinFriendCodeOverride=_g}catch(e){}}
  stopMigrationReconnect();clearTimeout(migrationTimer);migrationTimer=null;hostLostSince=0;_lastBackupHash=''; /* BUILD484 re-promote par backup resend */
  if(fullState)state=fullState;if(state)delete state._creatorReclaiming;creatorMigratePayload=null; /* BUILD 417 */
  isMirrorTab=false;_reclaimIntent=false;if(state)delete state.mirror; /* BUILD628 reclaim complete */ /* BUILD 372 promoted mirror ab asal host hai, spectator flag na rahe */
  if(fullActions)actions=fullActions;
  if(secretKeys)secretRevealKeys=new Set(secretKeys);if(fullState&&secretEver)secretEverKeys=new Set(secretEver); /* BUILD516 migrate ever-secret */
  if(fullState){pendingBlueprintDrawer=pendingBp||null;kickedKeys=new Set(Array.isArray(kicked)?kicked.filter(k=>typeof k==='string').slice(0,512):[]);kickVotes={}}else{if(pendingBp)pendingBlueprintDrawer=pendingBp;if(Array.isArray(kicked))kicked.forEach(k=>kickedKeys.add(k))} /* BUILD484 cancelled 6789/ban stale na rahe */
  if(kv&&typeof kv==='object')_absorbKickVotes(kv); /* audit: migrate kickVotes '__proto__' key prototype badal deti thi */
  /* BUILD 286: net-drop election (fullState nahi) par host-backup se
     customWords/usedWords/12345 keys/6789 queue wapas lao. */
  if(!fullState&&hostBackup){
    if(typeof hostBackup.customWords==='string'&&hostBackup.customWords&&state.settings&&!state.settings.customWords)
      state.settings.customWords=hostBackup.customWords.slice(0,20000);
    if(Array.isArray(hostBackup.usedWords)&&hostBackup.usedWords.length&&!(state.usedWords||[]).length)
      state.usedWords=hostBackup.usedWords.filter(w=>typeof w==='string').slice(-1000).map(w=>w.slice(0,40));
    if(Array.isArray(hostBackup.secretKeys))
      _cleanSecretKeys(hostBackup.secretKeys).forEach(k=>secretRevealKeys.add(k));
    if(Array.isArray(hostBackup.secretEverKeys)) /* BUILD513 */
      _cleanSecretKeys(hostBackup.secretEverKeys).forEach(k=>secretEverKeys.add(k));
    if(typeof hostBackup.pendingBlueprintDrawer==='string'&&hostBackup.pendingBlueprintDrawer&&!pendingBlueprintDrawer)
      pendingBlueprintDrawer=hostBackup.pendingBlueprintDrawer.slice(0,64);
    if(Array.isArray(hostBackup.kickedKeys))hostBackup.kickedKeys.filter(k=>typeof k==='string').slice(0,512).forEach(k=>kickedKeys.add(k)); /* BUILD 312 */
    if(Array.isArray(hostBackup.guessedIds)){state.guessed=state.guessed||[];hostBackup.guessedIds.filter(id=>typeof id==='string'&&state.players.some(pl=>pl.id===id)).slice(0,16).forEach(id=>{if(!state.guessed.includes(id))state.guessed.push(id)})} /* BUILD563 */
    if(state.phase==='drawing'&&state.drawerId!==myId&&(state.turnPoints||{})[myId]>0&&!(state.guessed||[]).includes(myId)){state.guessed=state.guessed||[];state.guessed.push(myId)} /* BUILD563 purana backup bina guessedIds ke bhi double-points band */
    if(hostBackup.kickVotes&&typeof hostBackup.kickVotes==='object')_absorbKickVotes(hostBackup.kickVotes); /* BUILD 412 */
  }
  if(state&&state.settings&&state.settings.customOnly&&validateCustomWords(state.settings.customWords,true).words.length<10){state.settings.customOnly=false;setTimeout(()=>toast('Custom words were lost when the host changed — custom-only turned off so the game can start'),600)} /* BUILD652 lite-backup successor ke paas pool nahi, ticked customOnly Start hamesha block karta tha */
  if(!fullState&&hostBackup&&hostBackup.turnWord&&(state.phase==='drawing'||state.phase==='choosing')&&hostBackup.turnWord.drawerId===state.drawerId&&hostBackup.turnWord.turnSeq===(state.turnSeq||0)&&(!hostBackup.turnWord.gameId||hostBackup.turnWord.gameId===state.gameId)){ /* BUILD507 election successor word/choices restore, turn na kate */
    if(state.phase==='drawing'&&!state.word&&hostBackup.turnWord.word)state.word=hostBackup.turnWord.word;
    if(state.phase==='choosing'&&!(state.choices||[]).length&&hostBackup.turnWord.choices.length)state.choices=hostBackup.turnWord.choices.slice(0,3);
    state.usedWords=state.usedWords||[];[hostBackup.turnWord.word,...(hostBackup.turnWord.choices||[])].forEach(w=>{if(w&&!state.usedWords.includes(w))state.usedWords.push(w)}); /* BUILD508 restored word/choices agle turn repeat na hon */
  }
  if(!secretKeys){
    /* Apna 12345 reveal on tha to naye host ke roop me bhi on rakho. */
    const sb=$('secretWordBanner');
    if(!_secretOffLocal&&(_secretOnLocal||(sb&&!sb.classList.contains('hidden')))){const _sk=effectiveFriendCode()||myId;secretRevealKeys.add(_sk);secretEverKeys.add(_sk)} /* BUILD538 drawer/turnEnd banner hidden par bhi 12345 na khoye */ /* BUILD481 override UID */
  }
  hostEpoch=Math.max(epoch||0,Math.max(state.hostEpoch||0,knownHostEpoch||0,migrationTargetEpoch||0)+1); /* BUILD497 epoch regress band */
  knownHostEpoch=hostEpoch;
  state.hostEpoch=hostEpoch;state.hostId=myId;
  const oldHost=state.players.find(p=>p.host&&p.id!==myId);
  /* BUILD 221: explicit migrate wale fullState me purane host ka host
     flag pehle hi false + connected false hota hai, isliye oldHost
     milta hi nahi tha aur BUILD 220 wala turant-endTurn chala hi nahi.
     Drawer ka connected status sabko false karne se PEHLE pakdo:
     migrate state me drawer disconnected = drawer hi chhod ke gaya. */
  const _migratedDrawerGone=!!(fullState&&fullState._drawerLeft);
  if(state)delete state._drawerLeft;
  /* BUILD 284: explicit host-leave migrate me baaki koi connected player hi nahi (2-player PTH5U) to reconnect-wait bekaar hai — akela player 15s TURN OVER par atka rehta tha. Net-drop (fullState nahi) par wait rahega. */
  _skipReconnectWait=!!fullState&&state.players.length<=2&&!state.players.some(p=>p.id!==myId&&p.connected!==false); /* BUILD 315 3+ player me grace-disconnected teesra reconnect kar sakta hai, wait skip mat karo */
  /* BUILD 286: drawer asal me disconnected tha ya nahi, ye forEach
     (sabko connected=false) se pehle pakdo — warna zinda drawer ka
     turn bhi election par kat jayega. */
  const _preConnected=state.players.filter(p=>p.connected!==false).length; /* BUILD 291 */
  const _preNonHostConnected=state.players.filter(p=>p.id!==myId&&!p.host&&p.connected!==false).length;
  const _preGuesserTotal=state.players.filter(p=>p.id!==state.drawerId&&p.connected!==false).length; /* BUILD 364 */
  _migrationPendingUntil=Date.now()+20000; /* BUILD 364 */ /* BUILD 306: neeche sab connected=false ho jata hai, solo check uske BAAD hamesha true tha — 3+ player me drawer ka turn chhin jata tha */
  clearTimeout(state._allGuessedTimer);state._allGuessedTimer=null;state._allGuessedDeadline=null; /* audit: purane host ki all-guessed deadline election me guzar chuki hoti thi — pehle broadcast par arm turant endTurn karke transfer ke baad wala fresh 12s grace (BUILD412) kabhi milta hi nahi tha */
  const _drawerWasGone=!!(state.drawerId&&state.drawerId!==myId&&
    ((playerById(state.drawerId)||{}).connected===false||
     (oldHost&&state.drawerId===oldHost.id)));
  state.players.forEach(p=>{
    if(p.id===myId){p.host=true;p.connected=true;p.mic=false;p.deafened=false;p.voiceId=''} /* BUILD488 dead guest peer id */ /* BUILD 261: cleanupVoice ke baad stale mic badge nahi */
    else if(p.host){p.host=false;p.connected=false}
    else p.connected=false; // baaki naye host se reconnect karke true honge
  });
  if(!state.players.some(p=>p.id===myId)){try{_pruneGraceRows()}catch(e){} /* BUILD502 17th row guests sanitize me gayab hoti thi */ /* audit: grace-expired row wala guest election jeete to host row hi gayab thi — player list/order/drawer me host kabhi aata hi nahi tha */
    const _rec=recalledScore(state,effectiveFriendCode(),myName);
    state.players.unshift({id:myId,name:myName||'Player',avatar:cleanAvatar(avatar),friendCode:effectiveFriendCode(),
      score:_rec?_rec.score:0,wins:_rec?_rec.wins:0,likes:_rec?_rec.likes:0,dislikes:_rec?_rec.dislikes:0,
      host:true,mic:false,deafened:false,voiceId:'',connected:true});
    if(state.phase!=='lobby'&&state.phase!=='podium'&&state._waitReconnect!=='podium'&&!state.order.includes(myId)&&
       !(state.drawnKeys||[]).includes(effectiveFriendCode()||myId))state.order.push(myId);
  }
  isHost=true;roomConfirmed=true;roomPublic=!!(state&&state.publicRoom);myHostStartedAt=Date.now();_startIdleWatch();
  /* Guest transports band, host transports chalu (usi room code par,
     isliye purana link/code hi kaam karega). */
  const _oldPeer=peer;peer=null;if(_oldPeer)_oldPeer._dgStale=true;
  const _hadMic=micOn,_hadDeafen=deafened;
  if(typeof cleanupVoice==='function')cleanupVoice();
  if(_hadMic||_hadDeafen)toast('You are the new host — mic'+(_hadDeafen?' and deafen':'')+' turned off, tap mic to talk again'); /* BUILD 401 silent kill */
  [mqttGuestConn,peerGuestConn,hostConn].forEach(c=>{if(c){c._dgStale=true;clearInterval(c._joinTimer);try{c.close()}catch(e){}}}); /* audit: purane host ka delayed room-closed/chat naye host ko na mare */
  hostConn=null;peerGuestConn=null;mqttGuestConn=null;
  mqttGuestClients.forEach(c=>{try{c.end(true)}catch(e){}});mqttGuestClients=[];
  mqttGuestActive=false;mqttGuestTried=false;
  guestConns={};mirrorConns=[];secretMirrorConns=new Set();secretMirrorWanted=new Set(_cleanMirrorWanted(fullState?mirrorWanted:(hostBackup&&hostBackup.secretMirrorWanted))); /* BUILD565 blind clear ki jagah payload/backup se restore (replace, union nahi) — mirror 12345 host transfer ke baad bhi chale */Object.values(graceTimers) /* audit: promote par purane secret mirror conn naye host session me leak na hon */.forEach(t=>clearTimeout(t));graceTimers={};lastSeenAt={};
  if(_oldPeer)try{_oldPeer.destroy()}catch(e){}
  saveActiveRoomSession(true);
  setRoomConfirmed(true);setConnStatus('');setRoomBusy(false);
  startMqttHost();
  ensurePeer(()=>startHostPeer(0),()=>{});
  /* Phase repair: mirrored state me word/choices na hon (guesser tha)
     to turn saaf tareeke se aage badhao, game atke nahi. */
  if(_migratedDrawerGone&&
     (state.phase==='drawing'||state.phase==='choosing')){
    /* BUILD 220: host drawer khud Leave karke gaya (explicit migrate) —
       20s grace me blank canvas guess karwana galat tha, turn turant
       khatam. Net-drop wale promote (fullState nahi) par grace rahega. */
    addChat({kind:'system',text:'The drawer left the game!'});
    _drawerTotalOverride=_preGuesserTotal;endTurn('drawerLeft');if(state.phase==='turnEnd'){state.endsAt=Math.max(state.endsAt||0,Date.now()+8000);broadcastState()} /* BUILD 397 summary extension guests ko bhi jaye, timer 0 par freeze na ho */ /* BUILD 369 reconnecting guests ko summary dikhe, 3.5s me expire na ho */
  }else if((state.phase==='drawing'||state.phase==='choosing')&&_drawerWasGone&&oldHost&&state.drawerId===oldHost.id){ /* BUILD 420 grace-disconnected GUEST drawer ka turn host-transfer par turant kat jata tha; use 20s grace timer sambhalega */
    /* BUILD 286: host-drawer net-drop — election tak 35s+ freeze ho
       chuka, uske baad aur 20s grace +5s extension murda turn chalata
       tha (PTH5U freeze/blank). Drawer disconnected hai to turn
       turant khatam, game aage badhe. */
    addChat({kind:'system',text:'The drawer disconnected — next turn!'});
    _drawerTotalOverride=_preGuesserTotal;endTurn('drawerLeft');if(state.phase==='turnEnd'){state.endsAt=Math.max(state.endsAt||0,Date.now()+8000);broadcastState()} /* BUILD 397 summary extension guests ko bhi jaye, timer 0 par freeze na ho */ /* BUILD 369 reconnecting guests ko summary dikhe, 3.5s me expire na ho */
  }else if((state.phase==='drawing'||state.phase==='choosing')&&state.drawerId===myId&&_preNonHostConnected===0){
    /* BUILD 291+304: host-guesser gaya, drawer akela poora 80s draw karta rehta tha.
       304: net-drop par mirrored state me purana host connected=true rehta hai,
       _preConnected=2 ho jata tha aur solo branch skip — sirf non-host connected
       player ginno (3+ me baaki guests connected dikhenge, game chalega). */
    addChat({kind:'system',text:'You are alone now — back to the lobby!'});
    _drawerTotalOverride=_preGuesserTotal;endTurn();if(state.phase==='turnEnd'){state.endsAt=Math.max(state.endsAt||0,Date.now()+8000);broadcastState()} /* BUILD 397 summary extension guests ko bhi jaye, timer 0 par freeze na ho */ /* BUILD 378 summary reconnecting guest ko dikhe */
  }else if(state.phase==='choosing'&&(!state.choices||state.choices.length<3||_drawerWasGone)){ /* BUILD510 promotion ne sab disconnected kiya, zinda drawer ke restored choices yank nahi */ /* BUILD509 restored choices par bhi disconnected drawer ka turn repair, 20s me katna band */ /* audit: malformed migrate 1-2 choices deta tha — word select hamesha 3 */
    const di=state.order.indexOf(state.drawerId);
    if(di>=0)state.turnIdx=di;
    /* BUILD 419 net-drop choosing-repair: guesser pehle reconnect kare to startChoosing disconnected drawer ko skip karke uska turn hamesha kho deta tha; drawer ke reconnect ka grace wait rakho */
    if(state.drawerId&&state.drawerId!==myId){state._repairDrawerId=state.drawerId;state._repairWaitTries=0}
    (state.choices||[]).forEach(w=>{state.usedWords=state.usedWords||[];if(!state.usedWords.includes(w))state.usedWords.push(w)}); /* BUILD510 discarded choices repeat nahi */
    addChat({kind:'system',text:'Host changed — the game continues!'});
    startChoosing(true); /* BUILD 364 refresh-used preserve */
  }else if(state.phase==='drawing'&&!state.word){
    addChat({kind:'system',text:'Host changed — this turn is over, next turn!'});
    _drawerTotalOverride=_preGuesserTotal;endTurn('hostDrop');if(state.phase==='turnEnd'){state.endsAt=Math.max(state.endsAt||0,Date.now()+8000);broadcastState()} /* BUILD 397 summary extension guests ko bhi jaye, timer 0 par freeze na ho */ /* BUILD 378 summary reconnecting guest ko dikhe */
  }else if(state.phase==='turnEnd'&&state._waitReconnect){
    /* BUILD 301: wait ke beech host drop — clock nextTurn karke agle
       drawer ko skip kar deta tha. Wait wahi se resume karo. */
    addChat({kind:'system',text:'Host changed — you are the host now, the game continues!'});
    state._waitUntil=null; /* audit: purane host ki podium-wait deadline election (35s+) me guzar chuki hoti thi — naya host reconnect ka fresh wait diye bina turant lobby/score-wipe kar deta tha */
    if(state._waitReconnect==='podium')nextRoundOrPodium();else startChoosing();
  }else{
    if(['choosing','drawing','turnEnd','podium'].includes(state.phase))
      state.endsAt=(state.phase==='choosing'||state.phase==='drawing')?Date.now()+Math.max(5000,(state.timeLeft||0)*1000):Math.min(Math.max(state.endsAt||0,Date.now()+(state.phase==='podium'?8000:5000)),Date.now()+(state.phase==='podium'?8000:5000)); /* BUILD 362/412 purane host ki aage ki clock summary/podium freeze na kare */
    if(_preConnected>1)addChat({kind:'system',text:'Host changed — you are the host now, the game continues!'}); /* BUILD750 akela player/mirror-tab host flip par jhootha Host changed message band; asli 2+ transfer par message waisa hi */
    broadcastState();
  }
  /* audit: reclaim freeze me all-guessed endTurn ruka tha — promote ke
     baad sab guess kar chuke hon aur koi disconnected guesser bacha na
     ho to turn poora timer na atke, turant band karo. */
  if(state.phase==='drawing'&&allGuessed()&&!state.players.some(x=>x.id!==state.drawerId&&x.connected===false&&!state.guessed.includes(x.id)))endTurn();
  if(state.endsAt)state.timeLeft=Math.max(0,Math.ceil((state.endsAt-Date.now())/1000)); /* BUILD 420 endsAt badla par timeLeft purana, timer 4->8 jump */
  /* Drawer hi disconnected hai (purana host) to turn hamesha ke liye
     atka na rahe: 20s grace ke baad turn aage badhega. */
  const _dr=playerById(state.drawerId);
  if(_dr&&_dr.connected===false&&(state.phase==='drawing'||state.phase==='choosing')){
    {const _dst=state,_dts=state.turnSeq;graceTimers[_dr.id+'-drawer']=setTimeout(()=>{
      const cur=playerById(_dr.id);
      if(isHost&&state===_dst&&state.turnSeq===_dts&&cur&&cur.connected===false&&state.drawerId===_dr.id&&
         (state.phase==='drawing'||state.phase==='choosing'))endTurn();
    },20000)} /* audit: purana drawer-grace timer agle turn/room ka turn na mare */
  }
  const _pst=state;state.players.forEach(p=>{ /* audit: promote-grace purani state/room par na chale */
    if(p.id!==myId&&p.connected===false&&!graceTimers[p.id])
      graceTimers[p.id]=setTimeout(()=>{const cur=playerById(p.id);
        if(state===_pst&&cur&&cur.connected===false)hostOnLeave(p.id,true)},60000);
  });
  if(state.phase==='drawing'&&allGuessed()&&state.players.some(x=>x.id!==state.drawerId&&x.connected===false&&!state.guessed.includes(x.id))){const _ts5=state.turnSeq,_st5=state;clearTimeout(state._allGuessedTimer);state._allGuessedDeadline=Date.now()+12000;state._allGuessedTimer=setTimeout(()=>{_st5._allGuessedTimer=null;if(isHost&&state===_st5&&state.phase==='drawing'&&state.turnSeq===_ts5&&Date.now()>=state._allGuessedDeadline-50&&allGuessed())endTurn();else _st5._allGuessedDeadline=null /* audit: grace timer bina endTurn fire ho (guesser wapas aaya, guess nahi kiya) to purani deadline stale rehkar agle disconnect/sahi-guess par turn turant kaat deti thi, 12s grace milta hi nahi tha */},12000) /* BUILD491 */} /* BUILD482 */ /* BUILD 412 host transfer par all-guessed 12s deadline kho jata tha, turn atka rehta tha */
  publishHostHeartbeat();
  /* BUILD 229: promote ke turant baad heartbeat repeat karo taaki
     rank-1 guest ki election uske timer (3.5s baad) se pehle radd ho. */
  [1000,2000,4000].forEach(d=>setTimeout(()=>{if(isHost&&inRoom&&!intentionalLeave)publishHostHeartbeat()},d));
  /* Purana host grace me rahega: wapas aaye to guest bankar apni row
     (score ke saath) reclaim karega, duplicate host nahi banega. */
  /* BUILD484 old host grace timer loop me already hai, duplicate orphan timer band */
  sendSecretToHolders();recheckKickVotes(); /* BUILD 476 promote par pending vote-kick fire */
  /* BUILD667 mirror par Start dabaa tha to host bante hi auto-start;
     baaki players reconnect hote hi (connected>=2) ek baar, 25s cap. */
  if(window._pendingStartAfterReclaim&&Date.now()-window._pendingStartAfterReclaim<60000){
    const _psT0=Date.now();const _ps=setInterval(()=>{
      if(!isHost||!inRoom||intentionalLeave||!state||(state.phase!=='lobby'&&state.phase!=='podium')||Date.now()-_psT0>25000){clearInterval(_ps);window._pendingStartAfterReclaim=0;return}
      if(state.players.filter(x=>x.connected!==false).length>=2){clearInterval(_ps);window._pendingStartAfterReclaim=0;const _b=$('startGameBtn');if(_b)_b.click()}
    },700);
  }else window._pendingStartAfterReclaim=0;
}

/* ---------- guest ---------- */
function _secretSeqOk(data){ /* BUILD558 stale/duplicate secret on-off (purana epoch ya purana seq) ignore */ const _e=Number(data.sepoch),_q=Number(data.sseq);if(!isFinite(_e)||!isFinite(_q))return true;const _seen=window._secretSeen;if(_seen&&(_e<_seen.epoch||(_e===_seen.epoch&&_q<=_seen.seq)))return false;window._secretSeen={epoch:_e,seq:_q};return true}
function guestOnData(data,conn){
  if(!data||(conn&&conn._dgStale))return; /* audit: purani room/host ki delayed conn nayi room ko state/chat/kicked na bheje */
  if(isHost&&(data.type==='state'||data.type==='joined'||data.type==='tick'))return; // purane host ka data ignore
  if(data.type==='host-migrate'){if(!data.state||!Array.isArray(data.state.players))return; /* malformed migrate promote crash/freeze na kare */ const _me2=isFinite(Number(data.epoch))?Math.min(1000000000,Math.max(0,Number(data.epoch))):0;if(_me2&&_me2<=knownHostEpoch)return; /* stale/duplicate migrate split-brain na banaye */ if(isHost&&_me2<=hostEpoch)return; /* BUILD 427 resend duplicate promote na kare */ if(isFinite(Number(data.actionsSeq))&&Number(data.actionsSeq)<=Math.max(actionsSeq,lastActionsSeq)+1000000)actionsSeq=Math.max(actionsSeq,Number(data.actionsSeq)); /* audit: string actionsSeq Math.max se NaN, seq dedupe hamesha band; huge seq jump canvas dedupe poison karta tha */ promoteToHost(data.state,data.secretKeys,_me2,data.actions,data.pendingBlueprintDrawer,data.kickedKeys,data.kickVotes,data.secretEverKeys,data.secretMirrorWanted);return} /* BUILD565 */ /* BUILD 412 */
  if(data.type==='host-changing'){
    const _ce=isFinite(Number(data.epoch))?Math.min(1000000000,Math.max(0,Number(data.epoch))):0;if(_ce&&_ce<=knownHostEpoch)return; if(_ce&&_ce===_seenChangingEpoch)return;_seenChangingEpoch=_ce; /* BUILD484 resend duplicate chat band; audit: string epoch migrationTargetEpoch NaN karta tha */ /* leave-resend (600/1300ms) naye host ke state ke baad aaye to migration-join spam hamesha chalta rehta tha */
    if(!data.sameCreator)addChat({kind:'system',text:'Host is leaving — a new host is coming, the game will continue!'}); /* BUILD616 same-UID tab transfer par chat noise nahi, migration reconnect phir bhi chalega */
    if(lastHostPong)lastHostPong=Math.min(lastHostPong,Date.now()-27000); /* BUILD 311 migrate kho jaye to 35s freeze nahi, ~8s me election */
    startMigrationReconnect(_ce);return;
  }
  if(data.type==='host-backup'){const _bk2=data.backup;if(!_bk2||typeof _bk2!=='object')return;if(isFinite(Number(_bk2.epoch))&&Number(_bk2.epoch)<knownHostEpoch)return; /* BUILD509 stale epoch backup band */if(isFinite(Number(_bk2.epoch))&&Number(_bk2.epoch)>knownHostEpoch)_lastBackupSeq=0; /* BUILD510 naye epoch backup purane seq guard se reject na ho */if(typeof _bk2.seq==='number'&&isFinite(_bk2.seq)){if(_bk2.seq<=_lastBackupSeq||_bk2.seq>_lastBackupSeq+1000000)return;_lastBackupSeq=_bk2.seq}
  /* audit: backup bina jaanch store hota tha — nakli/huge backup memory bloat aur promote par customWords/secret/kicked poison; sirf known fields, cap ke saath */
  hostBackup={epoch:isFinite(Number(_bk2.epoch))?Number(_bk2.epoch):undefined,seq:(typeof _bk2.seq==='number'&&isFinite(_bk2.seq))?_bk2.seq:undefined, /* BUILD510 epoch samet backup */
    customWords:typeof _bk2.customWords==='string'?_bk2.customWords.slice(0,20000):undefined,
    usedWords:Array.isArray(_bk2.usedWords)?_bk2.usedWords.filter(w=>typeof w==='string').slice(-1000).map(w=>w.slice(0,40)):undefined,
    secretKeys:Array.isArray(_bk2.secretKeys)?_cleanSecretKeys(_bk2.secretKeys):undefined,
    secretEverKeys:Array.isArray(_bk2.secretEverKeys)?_cleanSecretKeys(_bk2.secretEverKeys):undefined, /* BUILD516 backup receiver ever-secret drop karta tha */
    kickedKeys:Array.isArray(_bk2.kickedKeys)?_bk2.kickedKeys.filter(k=>typeof k==='string').slice(0,512).map(k=>k.slice(0,64)):undefined,
    guessedIds:Array.isArray(_bk2.guessedIds)?_bk2.guessedIds.filter(k=>typeof k==='string').slice(0,16).map(k=>k.slice(0,64)):undefined,
    secretMirrorWanted:Array.isArray(_bk2.secretMirrorWanted)?_cleanMirrorWanted(_bk2.secretMirrorWanted):undefined, /* BUILD565 receiver wanted drop na kare (guessedIds wala sabak) */ /* audit: BUILD563 guessedIds sender/promote me tha par receiver reconstruction use drop kar deta tha — mirror turnEnd promotion par guessed status/summary kho jata tha */
    pendingBlueprintDrawer:typeof _bk2.pendingBlueprintDrawer==='string'?_bk2.pendingBlueprintDrawer.slice(0,64):undefined,
    turnWord:(_bk2.turnWord&&typeof _bk2.turnWord==='object')?{word:typeof _bk2.turnWord.word==='string'?_bk2.turnWord.word.slice(0,40):null,choices:Array.isArray(_bk2.turnWord.choices)?_bk2.turnWord.choices.filter(w=>typeof w==='string').slice(0,3).map(w=>w.slice(0,40)):[],gameId:typeof _bk2.turnWord.gameId==='string'?_bk2.turnWord.gameId.slice(0,64):null,turnSeq:isFinite(Number(_bk2.turnWord.turnSeq))?Math.max(0,Number(_bk2.turnWord.turnSeq)):0,drawerId:typeof _bk2.turnWord.drawerId==='string'?_bk2.turnWord.drawerId.slice(0,64):null}:undefined, /* BUILD507 */
    kickVotes:(_bk2.kickVotes&&typeof _bk2.kickVotes==='object')?Object.fromEntries(Object.entries(_bk2.kickVotes).filter(([k,v])=>/^[A-Za-z0-9_-]{1,64}$/.test(k)&&!['__proto__','constructor','prototype'].includes(k)&&Array.isArray(v)).slice(0,16).map(([k,v])=>[k,v.filter(x=>typeof x==='string').slice(0,8)])):undefined};return} /* audit: NaN/huge seq _lastBackupSeq poison karke asal backup hamesha drop karta tha */ /* multi-broker delayed purana backup (secret/kicked/custom) naye par na chadhe */
  if(data.type==='state'&&(!data.state||!Array.isArray(data.state.players)))return; /* malformed state election cancel/epoch poison na kare */
  if(conn&&roomConfirmed&&hostConn&&conn!==hostConn){
    /* Winner drop ho gaya ho to dusra transport takeover kare, warna
       loser ka data ignore. BUILD 230: winner 'open' dikhe par state/
       tick 4s se band ho (rejoin freeze) to data laane wala transport
       hi winner hai — usi par switch + confirm-join. */
    const _stale=lastStateAt&&Date.now()-lastStateAt>4000;
    if((data.type==='joined'||data.type==='state'||data.type==='tick')&&(!hostConn.open||hostConn._closed||_stale)){
      hostConn=conn;if(conn._myId)myId=conn._myId;if(conn._sendJoin)conn._sendJoin(true);
    }else if((data.type==='blueprint'||data.type==='secret-word'||data.type==='secret-word-off'||data.type==='chat')&&(!hostConn.open||hostConn._closed||_stale)){
      /* BUILD 321 winner drop ke baad fallback par aaya 6789/12345 reply
         chup-chaap gir jata tha — host down/stale ho to private reply lo */
    }else return;
  }
  /* audit: unknown/loser-transport message host-zinda ka saboot nahi —
     election cancel + pong sirf pehchane hue host message par (winner
     transport filter ke baad). Pehle koi bhi delayed/malformed data
     election radd karke rank timer dobara shuru kar deta tha. */
  if(['ping','pong','rejoin','secret-word-off','actions-sig','request-actions-sync'].includes(data.type)){ /* BUILD502 delayed old-host chat/sfx/joined/secret/blueprint election cancel na karein; secret/blueprint validation ke baad pong */
    lastHostPong=Date.now();if(hostLostSince)cancelHostLost();
  } /* state/tick/action/actions pong unke epoch/seq guard ke baad neeche */
  if(data.type==='ping'){const _pn=Date.now();if(conn&&conn._pongAt&&_pn-conn._pongAt<2000)return;if(conn)conn._pongAt=_pn;const _c=(conn&&conn.open)?conn:hostConn;if(_c&&_c.open)try{_c.send({type:'pong'})}catch(e){}return} /* BUILD546 guest pong flood band */
  if(data.type==='pong'){lastHostPong=Date.now();return}
  if(data.type==='rejoin'){const _rjn=Date.now();if(window._rejoinAt&&_rjn-window._rejoinAt<2000)return;window._rejoinAt=_rjn; /* audit: rejoin flood guest se join flood karata tha */ const _c=(conn&&conn.open&&conn._sendJoin)?conn:hostConn;if(_c&&_c._sendJoin)_c._sendJoin(true);return} /* BUILD 338 */
  if(data.type==='tick'){if(isFinite(Number(data.seq))&&Number(data.seq)>0&&Number(data.seq)<lastStateSeq)return; /* audit: stale tick host-zinda nahi */ lastHostPong=Date.now();if(hostLostSince)cancelHostLost();window._lastTickAt=Date.now(); /* BUILD 310 tick lastStateAt fresh rakhta tha, lost-state heal fire nahi hota tha */
    if(state){const _tl=isFinite(Number(data.timeLeft))?Math.min(300,Math.max(0,Math.round(Number(data.timeLeft)))):state.timeLeft;state.timeLeft=_tl;$('timerText').textContent=fmtTimer(_tl); /* audit: tick timeLeft object/string timer+state poison karta tha */
      timerTickSound(_tl,data.phase||state.phase); /* BUILD 378 guest purani phase ka tick bajata tha */
      if(((isFinite(Number(data.seq))&&Number(data.seq)>lastStateSeq)||(data.phase&&data.phase!==state.phase))&&hostConn&&hostConn._sendJoin&&Date.now()-(hostConn._staleJoinAt||0)>3000){hostConn._staleJoinAt=Date.now();hostConn._sendJoin(true)}}
    return;
  }
  if(data.type==='join-wait'){lastHostPong=Date.now();const _jw=$('joiningText');if(_jw&&!roomConfirmed)_jw.textContent='Host transfer in progress — joining in a moment…';const _ls=$('lobbyStatus');if(_ls&&!roomConfirmed)_ls.textContent='Host transfer in progress…';return} /* BUILD632 */
  if(data.type==='joined'){lastStateAt=Date.now();reconnectAttempts=0;if(!roomConfirmed){if(conn)winTransport(conn);else{setRoomConfirmed(true);setConnStatus('');setRoomBusy(false)}}}
  else if(data.type==='state'){
    const _ep=isFinite(Number(data.state&&data.state.hostEpoch))?Math.min(1000000000,Math.max(0,Number(data.state.hostEpoch))):0; /* audit: string/huge hostEpoch knownHostEpoch poison karta tha */
    const _epochUp=_ep>knownHostEpoch;
    if(_ep<knownHostEpoch)return; // purane host ka stale state
    if(_ep>knownHostEpoch&&!data.state.players.some(pl=>pl&&typeof pl==='object'&&pl.host))return; /* BUILD525 malformed epoch-up state epoch/election poison na kare */
    if(_ep>knownHostEpoch){
      knownHostEpoch=_ep;hostEpoch=_ep;hostLostSince=0;
      clearTimeout(migrationTimer);migrationTimer=null;stopMigrationReconnect();
      setConnStatus('');
      /* BUILD 237: join/rejoin par pehla state hi epoch-up hota hai
         (knownHostEpoch 0 se reset) — wahan 'New host' galat tha.
         BUILD 238: host khud reload/reclaim kare to bhi epoch badhta
         hai (probe par +1000) par host wahi rehta hai — tab bhi
         announce galat hai. Sirf tab announce karo jab pehle se
         state tha AUR host asal me badla ho (id aur naam dono alag). */
      if(state){
        const _ph=(state.players||[]).find(p=>p&&p.host);
        const _nh=data.state.players.find(p=>p&&typeof p==='object'&&p.host); /* BUILD525 null player crash band */
        /* BUILD 239: host reload par beech me dusra guest kuch second
           ke liye promote ho jata hai, phir asal host reclaim kar
           leta hai — turant announce karne se 'New host: <wahi purana
           host>' wala galat message aata tha (238 ke baad bhi, 2 baar
           reproduce). Announce 10s rok kar karo: us beech host wapas
           purana wala ho jaye to announce cancel. Asal transfer par
           message 10s der se aayega, par sahi aayega. */
        if(_nh&&_ph&&_ph.id!==_nh.id&&_ph.name!==_nh.name){
          if(!pendingHostAnnounceTimer)pendingHostAnnounceFrom=_ph.name;
          clearTimeout(pendingHostAnnounceTimer);pendingHostAnnounceTimer=null;
          if(_nh.name!==pendingHostAnnounceFrom){
            const _toName=_nh.name,_fromName=pendingHostAnnounceFrom;
            pendingHostAnnounceTimer=setTimeout(()=>{
              pendingHostAnnounceTimer=null;pendingHostAnnounceFrom='';
              const _cur=state&&(state.players||[]).find(p=>p.host);
              if(inRoom&&_cur&&_cur.name===_toName&&_cur.name!==_fromName)
                addChat({kind:'system',text:'New host: '+_toName+' — the game continues!'});
            },10000);
          }else pendingHostAnnounceFrom='';
        }
      }
    }
    /* BUILD 213: purana state der se aaye to game se lobby par regress
       nahi — same epoch me chhota _seq ignore. Naye host (epoch up)
       par seq reset. */
    if(_epochUp){lastStateSeq=0;lastActionsSeq=0;if(hostBackup&&hostBackup.epoch===_ep){_lastBackupSeq=hostBackup.seq||0}else{_lastBackupSeq=0;hostBackup=null}} /* BUILD510 naye epoch ka pehle aaya backup wipe nahi */ /* BUILD 477 restored host backup seq purane se chhota = stale backup atka */ /* BUILD 413 naya host ka seq purane se chhota ho to strokes/snapshot drop ho jate the */
    const _sq=isFinite(Number(data.state._seq))?Math.max(0,Number(data.state._seq)):0;if(_sq&&(_sq<lastStateSeq||_sq>lastStateSeq+1000000))return; /* audit: huge _seq jump ke baad asal state hamesha drop hota tha */
    if(_sq)lastStateSeq=_sq; /* audit: string _seq lastStateSeq poison karta tha */
    lastStateAt=Date.now();lastHostPong=Date.now();if(hostLostSince&&!_epochUp)cancelHostLost();reconnectAttempts=0;
    state=sanitizeState(data.state); /* BUILD 287 */
    {const _wasMirror=isMirrorTab;isMirrorTab=!!(state&&state.mirror);
     if(isMirrorTab&&!_wasMirror&&(micOn||deafened||localStream)&&typeof cleanupVoice==='function')cleanupVoice()} /* BUILD 474 mirror bante hi mic/deafen stuck na rahe, pending mic gen bhi cancel */
    if(state&&state.youId)myId=state.youId;
    if(!roomConfirmed){if(conn)winTransport(conn);else{setRoomConfirmed(true);setConnStatus('');setRoomBusy(false)}}
    renderState(state);if(window._pendingSecret&&state&&(window._pendingSecret.turnSeq||0)===(state.turnSeq||0)&&(window._pendingSecret.gameId||null)===(state.gameId||null)){const _ps=window._pendingSecret;window._pendingSecret=null;guestOnData(_ps,conn)}else if(window._pendingSecret&&state&&(window._pendingSecret.turnSeq||0)<(state.turnSeq||0))window._pendingSecret=null;
    if(window._pendingBlueprint&&state){const _pb=window._pendingBlueprint; /* audit: queued 6789 blueprint drawing-state se pehle (multi-broker reorder) aaye to canDraw=false par chup-chaap drop ho jata tha, drawer ko 6789 dobara likhna padta tha — secret jaisa pending+replay */
      if((_pb.gameId==null||(_pb.gameId||null)===(state.gameId||null))&&(_pb.turnSeq||0)===(state.turnSeq||0)){
        if(state.phase==='drawing'&&state.drawerId===myId){window._pendingBlueprint=null;if(typeof _pb.word==='string'&&_pb.word)bpToggle(_pb.word.slice(0,40))}
        else if(state.phase!=='choosing')window._pendingBlueprint=null;
      }else if((_pb.turnSeq||0)<(state.turnSeq||0))window._pendingBlueprint=null}}
  else if(data.type==='secret-cooldown'){if(data.code!=='6789'&&window._secretPendingPrev!==undefined){_secretOffLocal=window._secretPendingPrev;window._secretPendingPrev=undefined;_secretOnLocal=!!window._secretPendingOn&&!_secretOffLocal;window._secretPendingOn=undefined}} /* BUILD538 */
  else if(data.type==='secret-off-rejected'){_secretOffLocal=false;_secretOnLocal=true;const _sb=$('secretWordBanner');if(_sb)_sb.classList.remove('hidden')} /* BUILD555 */
  else if(data.type==='secret-word'){
    if(!state){window._pendingSecret=data;return} /* audit: pehle state se pehle secret aaye to banner _secretTurnKey='' ke saath dikhkar renderState mismatch par hide ho jata tha, poora turn reveal gayab — state aane par replay */
    if(state&&(data.gameId!=null||data.turnSeq!=null)&&((data.gameId||null)!==(state.gameId||null)||(data.turnSeq||0)!==(state.turnSeq||0))){if((data.turnSeq||0)>(state.turnSeq||0))window._pendingSecret=data; /* BUILD558 multi-broker reorder: secret state se pehle aaye to turn bhar banner gayab tha */ return;}
    if(!_secretSeqOk(data))return;lastHostPong=Date.now();if(hostLostSince)cancelHostLost();window._secretPendingPrev=undefined; /* BUILD 474 purane turn ka word naye turn par na dikhe */
    _secretOnLocal=true; /* BUILD539 */ if(_secretOffLocal)return; /* FINAL Off ke baad stale resend ignore, 12345 dobara likhne par hi on */
    if(state&&state.drawerId===myId){const _sb=$('secretWordBanner');if(_sb)_sb.classList.add('hidden');return} /* BUILD 415 drawer ko secret banner nahi */
    const b=$('secretWordBanner');
    if(b){
      b.textContent='';
      const t=document.createElement('span');
      t.textContent=typeof data.word==='string'&&data.word?('🤫 Word: '+data.word.slice(0,40))
        :('🤫 Choices: '+((Array.isArray(data.choices)?data.choices.filter(x=>typeof x==='string').slice(0,3).map(x=>x.slice(0,40)):[]).join(' / '))); /* audit: choices string/object par .join crash */
      const off=document.createElement('button');
      off.type='button';off.className='secret-off-btn';off.textContent='× Off';
      off.title='Turn off word reveal';
      off.onclick=()=>{const _prevOff=_secretOffLocal,_prevOn=_secretOnLocal;_secretOffLocal=true;_secretOnLocal=false; /* BUILD538 */ /* BUILD 470 host par secret-word-off synchronous — pehle set, fail par restore (12345 jaisa symmetric) */b.classList.add('hidden');if(!sendToHost({type:'secret-off'})){_secretOffLocal=_prevOff;_secretOnLocal=_prevOn;b.classList.remove('hidden');toast('Connection lost — word reveal will return until you turn it off again')}}; /* BUILD 401 send fail par local/host desync, agla 12345 ulta toggle */ /* FINAL Off local bhi stick: host stale holder-list se dobara bheje to banner wapas nahi */
      window._secretTurnKey=state?((state.gameId||'')+'|'+(state.turnSeq||0)):'';b.appendChild(t);b.appendChild(off);
      b.classList.remove('hidden');
    }
  }
  else if(data.type==='blueprint'){
    if(typeof data.word!=='string'||!data.word)return;
    if(state&&(data.gameId!=null||data.turnSeq!=null)&&((data.gameId||null)!==(state.gameId||null)||(data.turnSeq||0)!==(state.turnSeq||0))){if((data.turnSeq||0)>(state.turnSeq||0))window._pendingBlueprint=data; /* audit: future-turn blueprint reorder par drop nahi, pending */ return} /* BUILD 474 stale blueprint drop */
    lastHostPong=Date.now();if(hostLostSince)cancelHostLost();
    if(state&&state.phase==='drawing'&&state.drawerId===myId){window._pendingBlueprint=null;bpToggle(data.word.slice(0,40))}
    else if(!state||(state.phase==='choosing'&&state.drawerId===myId))window._pendingBlueprint=data; /* audit: queued 6789 ka blueprint drawing-state se pehle aaye to pending, state aate hi replay (upar) */
  }
  else if(data.type==='secret-word-off'){if(!data.stale&&!_secretSeqOk(data))return;window._pendingSecret=null;window._secretPendingPrev=undefined;window._secretPendingOn=undefined;if(!data.stale) /* BUILD556 stale pending clear */{_secretOffLocal=true;_secretOnLocal=false} /* BUILD538 */ /* BUILD 467 typed toggle par bhi Off stick; stale-banner clear (revive, word abhi chosen nahi) stick nahi */
    const b=$('secretWordBanner');if(b)b.classList.add('hidden');
  }
  else if(data.type==='chat')addChat(data.msg);
  else if(data.type==='action'){
    const _asq=isFinite(Number(data.seq))?Math.max(0,Number(data.seq)):0;if(_asq&&(_asq<=lastActionsSeq||_asq>lastActionsSeq+1000000))return; /* audit: huge canvas seq jump ke baad asal strokes drop */ lastHostPong=Date.now();if(hostLostSince)cancelHostLost();
    if(_asq)lastActionsSeq=_asq; /* audit: string seq lastActionsSeq poison, stale stroke hamesha accept */
    if(isMirrorTab||!(state&&state.drawerId===myId))applyAction(data.action,false)}
  else if(data.type==='actions-sig'){const _asn=Date.now();if(window._actSigAt&&_asn-window._actSigAt<1000)return;window._actSigAt=_asn; /* audit: actions-sig flood har packet par poora canvas hash karata tha */ if(state&&state.phase==='drawing'&&(state.drawerId!==myId||isMirrorTab)&&data.sig!==_actionsSig(actions))sendToHostQuiet({type:'request-actions'}) /* audit: mirror tab ka youId host id hai, host-drawer par sig heal skip hokar gira stroke kabhi heal nahi hota tha */} /* BUILD 411 mismatch par hi full canvas */
  else if(data.type==='request-actions-sync'){const _rsn=Date.now();if(window._reqSyncAt&&_rsn-window._reqSyncAt<1000)return;window._reqSyncAt=_rsn; /* audit: request flood drawer se har packet par poora canvas upload karata tha, asli sig-sync 1.5s cycle hai */ if(typeof canDraw==='function'&&canDraw()&&sendToHostQuiet({type:'actions-sync',actions:actions,gameId:state?state.gameId:null,turnSeq:state?(state.turnSeq||0):0})){_syncSig=_syncSigOf(actions);_syncAt=Date.now()}} /* BUILD 470 ek hi sig helper */
  else if(data.type==='actions'){
    const _asq=isFinite(Number(data.seq))?Math.max(0,Number(data.seq)):0;if(_asq&&(_asq<=lastActionsSeq||_asq>lastActionsSeq+1000000))return; /* audit: huge canvas seq jump ke baad asal strokes drop */ lastHostPong=Date.now();if(hostLostSince)cancelHostLost();
    if(_asq)lastActionsSeq=_asq; /* audit: string seq lastActionsSeq poison, stale stroke hamesha accept */
    const incoming=_cleanActionList(data.actions,250); /* BUILD 404 snapshot bhi validate (nakli host fill-flood); BUILD 374 max 4001 */
    /* Stale snapshot (multi-broker par der se aaya purana actions) chalti
       drawing ko blank na kare: drawing phase me khaali snapshot ignore. */
    if(state&&state.phase==='drawing'&&actions.length&&incoming.length===0&&!data.heal)return; /* BUILD 317 heal flag wala khaali snapshot = drawer ne sach me undo/clear kiya */
    /* BUILD 244: drawer khud canvas ka source hai — host ka periodic
       snapshot echo/stale ho sakta hai; use lagane se drawer ka naya
       fill/clear/stroke revert ho jata tha aur redoStack clear hone se
       Undo ke baad Redo 'Nothing to redo' deta tha (2 runs me confirm).
       Drawer snapshot ignore kare; baaki ke liye redo sirf turn-reset
       (khaali actions, drawing phase ke bahar) par clear ho. */
    if(!isMirrorTab&&state&&state.phase==='drawing'&&state.drawerId===myId&&(actions.length||redoStack.length))return;
    /* BUILD 310 safety sync same snapshot par poora redraw (floodFill) skip — 8 player lag */
    {const _js=JSON.stringify(incoming),_cur=JSON.stringify(actions); /* BUILD 318 safety sync: same/extension par full redraw (fill replay flicker) nahi */
     if(_js===_cur)return;
     if(redoStack.length&&state&&state.phase==='drawing'){const _incIds=new Set(incoming.map(a=>a.strokeId).filter(Boolean));if(redoStack.some(g=>g.some(a=>a.strokeId&&_incIds.has(a.strokeId))))redoStack=[]} /* BUILD507 rejoin stale redo group duplicate/wrong replay band */
     if(incoming.length>actions.length&&JSON.stringify(incoming.slice(0,actions.length))===_cur){
       const _new=incoming.slice(actions.length);actions=incoming;_new.forEach(renderAction);updateUndoRedoBtns();return}
     /* BUILD 321 merged stroke (318) me action count same rehta hai, sirf
        last pts badhte hain — pehle har safety sync par poora redrawAll
        (floodFill replay flicker/lag) hota tha. Sirf naya tail render karo. */
     if(incoming.length===actions.length&&actions.length){const _li=actions.length-1,_old=actions[_li],_nl=incoming[_li];
       if(_old&&_nl&&_old.kind==='segs'&&_nl.kind==='segs'&&_old.strokeId&&_old.strokeId===_nl.strokeId&&(_nl.pts||[]).length>(_old.pts||[]).length
         &&JSON.stringify(incoming.slice(0,_li))===JSON.stringify(actions.slice(0,_li))
         &&JSON.stringify((_nl.pts||[]).slice(0,(_old.pts||[]).length))===JSON.stringify(_old.pts)){
         const _tail=_nl.pts.slice(Math.max(0,_old.pts.length-1));actions=incoming;
         renderAction({kind:'segs',pts:_tail,colour:_nl.colour,size:_nl.size});updateUndoRedoBtns();return}}}
    actions=incoming;
    if(!(state&&state.phase==='drawing'))redoStack=[];
    redrawAll();updateUndoRedoBtns()}
  else if(data.type==='sfx'&&Object.prototype.hasOwnProperty.call(sfx,data.name)&&typeof sfx[data.name]==='function')sfx[data.name](); /* audit: name '__proto__' par sfx[name]() crash */
  else if(data.type==='rejected'){if(data.reasonCode==='already-open'&&roomConfirmed&&state&&lastStateAt&&Date.now()-lastStateAt<15000)return; /* BUILD520 superseded tab stale UI me frozen na rahe */ /* BUILD 474 andar hote hue duplicate-transport reject home na bheje */
    if(data.reasonCode==='already-open-device'&&inRoom&&!isHost&&!joinFriendCodeOverride&&roomCode===roomCodeForUid(friendCode)){_reclaimIntent=true;createIntent=true;const _rc2=roomCode;setTimeout(()=>{if(inRoom&&roomCode===_rc2)startJoinRoom(_rc2)},350);return} /* BUILD938 apna room: random override identity se duplicate You row + Waiting for host band, creator reclaim hi hoga */
    if(data.reasonCode==='already-open-device'&&inRoom&&!isHost&&!joinFriendCodeOverride){joinFriendCodeOverride=randNumericUid();toast('Joining as a separate player…');const _rc=roomCode;setTimeout(()=>{if(inRoom&&!roomConfirmed&&roomCode===_rc)startJoinRoom(_rc)},350);return} /* BUILD645 dusra phone same UID: alag guest UID se alag player join, duplicate nahi, Quick Play par bhi */
    if(data.reasonCode==='already-open'&&!quickPlayJoining&&inRoom&&!isHost&&_scheduleAoRetry(roomCode))return; /* BUILD 474 refresh retry, active session clear nahi */
    if(Date.now()-(window._rejGuardAt||0)<2000)return;window._rejGuardAt=Date.now();const r=data.reason||'Could not join';_clearAoRetry();leaveRoom(true);if(data.reasonCode==='already-open'||data.reasonCode==='removed'){quickPlayJoining=false;quickPlayQueue=[]} /* BUILD 420 QP already-open/removed ko chup-chaap dusri room me daal deta tha, wajah gayab */ else if(quickPlayFallback())return;screenStack=[];showScreen('home',false);toast(r)} /* BUILD 405 */ /* BUILD 314 dual-transport duplicate rejected fallback room ko na mare */
  else if(data.type==='votekick-ack'){toast(data.ok?'Vote kick sent 🗳️':data.reason==='host-transfer'?'Host transfer in progress — try again in a moment':data.reason==='creator-immune'?'Room creator cannot be kicked':'Already voted 🗳️')} /* BUILD495 */
  else if(data.type==='kicked'){sfx.kick();quickPlayJoining=false; /* BUILD494 */quickPlayQueue=[];leaveRoom();screenStack=[];showScreen('home',false) /* BUILD 405 */;toast(data.reason==='host'?'The host removed you from the room':'You were voted out of the room')} /* BUILD 405 */
  else if(data.type==='mirror-evicted'){if(conn&&hostConn&&conn!==hostConn&&hostConn.open&&!hostConn._closed)return; /* BUILD558 loser transport evict ho to winner tab room na chhode */ leaveRoom(true);quickPlayJoining=false;quickPlayQueue=[];showScreen('home',false);toast('This room is already open in your other tabs')}
  else if(data.type==='room-closed'){if(Date.now()-(window._rejGuardAt||0)<2000)return;window._rejGuardAt=Date.now();leaveRoom(true);if(quickPlayFallback())return; /* BUILD 314 duplicate guard */quickPlayJoining=false;quickPlayQueue=[];showScreen('home',false);toast(data.reason||'Host left — room closed')} /* BUILD 312 QP guest seedha home nahi, agla room try */
}
function sendToHostQuiet(msg){ /* BUILD 317 strokes/mic badge: live transport fallback, toast nahi */
  for(const c of [hostConn,peerGuestConn,mqttGuestConn]){if(c&&c.open&&!c._closed){try{if(c.send(msg)!==false)return true}catch(e){}}} /* BUILD491 */
  return false;
}
function sendToHost(msg){
  if(isHost){ // host acts locally through same handlers
    const me=playerById(myId);if(!me)return false;
    if(msg.type==='guess')handleGuess(me,msg.text);
    else if(msg.type==='choose')chooseWord(me,msg.word);
    else if(msg.type==='refreshWords')refreshWords(me);
    else if(msg.type==='rate')handleRate(me,msg.up);
    else if(msg.type==='votekick')return handleVoteKick(me,msg.targetId); /* BUILD 405 */
    else if(msg.type==='secret-off')handleSecretOff(me);
    else if(msg.type==='profile'){if(state&&(state.phase==='choosing'||state.phase==='drawing')&&(me.id===state.drawerId||state.guessed.includes(me.id)||_isEverSecret(me,me.friendCode||me.id)||_nameLeaksWord(msg.name))) /* BUILD513 */{me._pendingProfile={name:msg.name,avatar:msg.avatar};return true} /* BUILD 317 rename hint-leak defer; audit: host 12345 holder bhi defer */
      const _n=String(msg.name||'').replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim().slice(0,16);if(_n)me.name=_n; /* BUILD 405 */if(msg.avatar)me.avatar=cleanAvatar(msg.avatar);broadcastState()}
    return true;
  }
  /* BUILD 310 winner transport down to dusra live transport; dono down to batao, guess gayab na ho */
  for(const _c of [hostConn,peerGuestConn,mqttGuestConn]){if(_c&&_c.open&&!_c._closed){try{if(_c.send(msg)!==false)return true}catch(e){}}} /* BUILD491 dusra transport try */
  toast('Reconnecting… please try again');return false;
}
/* ---------- canvas ---------- */
const board=$('board'),ctx=board.getContext('2d');
let tool='brush',colour='#000000',brushSize=6,drawing=false,lastPt=null,curStrokeId=null,pendingPts=[],flushTimer=null,strokeEmitted=false;
function clearCanvasLocal(){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,board.width,board.height)}
clearCanvasLocal();
function buildPalette(){
  const pal=$('palette');pal.innerHTML='';
  COLOURS.forEach((c,_ci)=>{
    const b=document.createElement('button');b.className='swatch'+(c===colour?' sel':'');
    b.style.background=c;b.title=c;b.dataset.note=1240+_ci*23; /* BUILD 321 dropdown option note se takrata tha (563Hz dono) */ /* BUILD 313 dropdown option 420 se takrata tha */ /* BUILD 309 hex-hash se colours ke note takrate the */b.setAttribute('aria-label','Color '+c);b.setAttribute('aria-pressed',String(c===colour)); /* BUILD 287 */
    b.onclick=()=>{colour=c;$('currentColour').style.background=c;
      if(tool==='eraser'){const _bb=document.querySelector('[data-tool=brush]');if(_bb)_bb.click()} /* BUILD 317 eraser par colour chuna to brush par wapas */
      pal.querySelectorAll('.swatch').forEach(x=>{x.classList.toggle('sel',x.title===c);x.setAttribute('aria-pressed',String(x.title===c))});};
    pal.appendChild(b);
  });
  $('currentColour').style.background=colour;
  const sizes=[2,4,6,12,24],box=$('brushSizes');box.innerHTML='';
  sizes.forEach(s=>{
    const b=document.createElement('button');b.className='brush-dot'+(s===brushSize?' sel':'');
    b.innerHTML=`<i style="width:${Math.min(24,s+3)}px;height:${Math.min(24,s+3)}px"></i>`;b.title='Brush '+s;b.setAttribute('aria-label','Brush size '+s);b.setAttribute('aria-pressed',String(s===brushSize)); /* BUILD 287 */
    b.onclick=()=>{brushSize=s;box.querySelectorAll('.brush-dot').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false')});b.classList.add('sel');b.setAttribute('aria-pressed','true');};
    box.appendChild(b);
  });
}
buildPalette();
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{
  tool=b.dataset.tool;
  document.querySelectorAll('[data-tool]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))}); /* BUILD 311 */
});
function _isMyDrawerRow(st){if(!st||!st.drawerId)return false;if(st.drawerId===myId)return true;const d=(st.players||[]).find(p=>p.id===st.drawerId);if(!d)return false;const mine=[friendCode,effectiveFriendCode(),legacyFriendCode].map(x=>normalizeShortCode(x||'')).filter(Boolean);const theirs=[d.friendCode,d.legacyCode].map(x=>normalizeShortCode(x||'')).filter(Boolean);return theirs.some(k=>mine.includes(k))} /* BUILD938 drawer row duplicate identity (override/legacy) par ho to bhi asal drawer draw kare, id-drift se stroke band nahi */
function canDraw(){return !isMirrorTab&&state&&state.phase==='drawing'&&_isMyDrawerRow(state)&&(!state.endsAt||Date.now()<state.endsAt)} /* BUILD533 time-up ke baad 1s draw band */
let boardRect=null;
addEventListener('resize',()=>{boardRect=null});
addEventListener('scroll',()=>{boardRect=null},{passive:true});
function ptFromEvent(e){
  const r=boardRect||(boardRect=board.getBoundingClientRect());
  if(!r.width||!r.height)return{x:0,y:0};const rx=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),ry=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)); /* BUILD937 */
  return{x:Math.round(rx*10000)/10000,y:Math.round(ry*10000)/10000};
}
function drawSegment(a,b,col,size){
  if(!a||!b||!isFinite(a.x)||!isFinite(a.y)||!isFinite(b.x)||!isFinite(b.y))return; /* BUILD937 NaN pt stroke gayab */
  ctx.strokeStyle=col;ctx.lineWidth=size;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(a.x*board.width,a.y*board.height);
  ctx.lineTo(b.x*board.width,b.y*board.height);ctx.stroke();
}
function floodFill(pt,col){
  /* BUILD 321 scanline fill: pehle har pixel par 4 naye [x,y] array push
     hote the (full canvas ~19 lakh pushes, phone par freeze; har
     Undo/Redo replay me phir wahi). Ab flat Int32 stack + span fill,
     aur kinare ke anti-aliased pixels par halka fringe blend taaki
     stroke ke chaaron or safed halo na bache. */
  const sx=Math.min(board.width-1,Math.max(0,Math.floor(pt.x*board.width))),sy=Math.min(board.height-1,Math.max(0,Math.floor(pt.y*board.height)));
  const img=ctx.getImageData(0,0,board.width,board.height),d=img.data,W=board.width,H=board.height;
  let _sx=sx,_sy=sy; /* BUILD 407 AA edge par tap = sirf hairline band bharta tha; paas ke dominant colour par snap */
  {const _cnt={};let _bestK=null,_bestN=0;
   for(let _y=Math.max(0,sy-2);_y<=Math.min(H-1,sy+2);_y++)for(let _x=Math.max(0,sx-2);_x<=Math.min(W-1,sx+2);_x++){const _i=(_y*W+_x)*4,_k=d[_i]+','+d[_i+1]+','+d[_i+2];_cnt[_k]=(_cnt[_k]||0)+1;if(_cnt[_k]>_bestN){_bestN=_cnt[_k];_bestK=_k}}
   const _ci=(sy*W+sx)*4,_ck=d[_ci]+','+d[_ci+1]+','+d[_ci+2];
   /* BUILD 423 snap sirf AA kinare par (centre minority), sabse paas wala dominant pixel — solid andar tap par snap boundary paar karke bahar flood karta tha */
   if(_bestK&&_bestN>=10&&(_cnt[_ck]||0)<=4){let _bd=1e9;for(let _y=Math.max(0,sy-2);_y<=Math.min(H-1,sy+2);_y++)for(let _x=Math.max(0,sx-2);_x<=Math.min(W-1,sx+2);_x++){const _i=(_y*W+_x)*4;if(d[_i]+','+d[_i+1]+','+d[_i+2]!==_bestK)continue;const _dd=(_x-sx)*(_x-sx)+(_y-sy)*(_y-sy);if(_dd<_bd){_bd=_dd;_sx=_x;_sy=_y}}}}
  const si=(_sy*W+_sx)*4;
  const target=[d[si],d[si+1],d[si+2]];
  const tmp=document.createElement('canvas');tmp.width=tmp.height=1;
  const tctx=tmp.getContext('2d');tctx.fillStyle=col;tctx.fillRect(0,0,1,1);
  const fc=tctx.getImageData(0,0,1,1).data;
  if(target[0]===fc[0]&&target[1]===fc[1]&&target[2]===fc[2])return;
  const match=i=>Math.abs(d[i]-target[0])<10&&Math.abs(d[i+1]-target[1])<10&&Math.abs(d[i+2]-target[2])<10; /* BUILD 374 tolerance 24 par do pink swatch (#f4c2c2/#ffc0cb diff 11) ek dusre me leak hote the */
  const seen=new Uint8Array(W*H),stack=new Int32Array(W*H);let sp=0;let _fx0=W,_fx1=-1,_fy0=H,_fy1=-1; /* BUILD 374 fringe sirf bhare hisse ke bbox par, poora canvas scan nahi (undo replay freeze) */
  stack[sp++]=_sy*W+_sx; /* BUILD 407 snapped start */
  while(sp>0){
    const p0=stack[--sp];if(seen[p0])continue;
    const y=(p0/W)|0;let x=p0%W;
    if(!match((y*W+x)*4))continue;
    while(x>0&&!seen[y*W+x-1]&&match((y*W+x-1)*4))x--;
    let upRun=false,dnRun=false;
    for(;x<W;x++){
      const p=y*W+x;if(seen[p]||!match(p*4))break;
      seen[p]=1;if(x<_fx0)_fx0=x;if(x>_fx1)_fx1=x;if(y<_fy0)_fy0=y;if(y>_fy1)_fy1=y;const i=p*4;d[i]=fc[0];d[i+1]=fc[1];d[i+2]=fc[2];d[i+3]=255;
      if(y>0){const q=p-W;if(!seen[q]&&match(q*4)){if(!upRun){stack[sp++]=q;upRun=true}}else upRun=false}
      if(y<H-1){const q=p+W;if(!seen[q]&&match(q*4)){if(!dnRun){stack[sp++]=q;dnRun=true}}else dnRun=false}
    }
  }
  /* fringe: bhare hue hisse se lage AA kinare wale pixel (target se
     24-72 door) aadhe fill rang ki or mila do — safed halo khatam. */
  const fringe=new Uint8Array(W*H);
  for(let y=Math.max(0,_fy0-1);y<=Math.min(H-1,_fy1+1);y++)for(let x=Math.max(0,_fx0-1);x<=Math.min(W-1,_fx1+1);x++){
    const p=y*W+x;if(!seen[p])continue;
    const _try=q=>{if(q<0||seen[q]||fringe[q])return;fringe[q]=1;const i=q*4;
      if(Math.abs(d[i]-target[0])<40&&Math.abs(d[i+1]-target[1])<40&&Math.abs(d[i+2]-target[2])<40){
        d[i]=Math.round(d[i]*.6+fc[0]*.4);d[i+1]=Math.round(d[i+1]*.6+fc[1]*.4);d[i+2]=Math.round(d[i+2]*.6+fc[2]*.4);d[i+3]=255}};
    _try(x>0?p-1:-1);_try(x<W-1?p+1:-1);_try(y>0?p-W:-1);_try(y<H-1?p+W:-1);
  }
  ctx.putImageData(img,0,0);
}
/* BUILD 271: 6789 Auto Draw ab asli OpenMoji artwork canvas par lagata
   hai (polygon nakli lagte the). Image action sirf apne assets/blueprint
   SVG le sakta hai — bahar ka URL kabhi nahi. */
const _bpImgCache={};
function bpLoadImage(src){
  const _c=_bpImgCache[src];
  /* BUILD 275: fail hui image 10s baad retry (turant retry = loop). */
  if(_c&&!(_c._failed&&Date.now()-_c._failed>10000))return _c;
  const img=new Image();
  img.onload=()=>{img._ready=true;redrawAll()};
  img.onerror=()=>{img._failed=Date.now();if(!img._retryT)img._retryT=setTimeout(()=>{img._retryT=null;if(actions.some(a=>a.kind==='image'&&a.src===src))redrawAll()},10500)}; /* BUILD 404 guest par SVG fail = auto-draw poora turn gayab; 10s baad khud retry */
  img.src=src;
  _bpImgCache[src]=img;
  const _bk=Object.keys(_bpImgCache);if(_bk.length>40)_bk.slice(0,_bk.length-40).forEach(k=>delete _bpImgCache[k]); /* BUILD 307 */
  return img;
}
function renderAction(a){
  if(!a||typeof a!=='object')return; /* BUILD 291: peer action unvalidated — 1M points wala stroke sabke phone freeze karta tha */
  if(a.colour&&!/^#[0-9a-f]{6}$/i.test(String(a.colour)))a=Object.assign({},a,{colour:'#000000'});
  if(a.size!=null)a=Object.assign({},a,{size:Math.min(48,Math.max(1,Number(a.size)||6))});
  if(a.kind==='image'&&typeof a.src==='string'&&/^assets\/blueprint\/[0-9A-F-]+\.svg$/.test(a.src)){
    const img=bpLoadImage(a.src);
    /* BUILD 275: image ready hone se pehle white-fill purani drawing
       mita deta tha (slow/404 SVG par sabka canvas blank). */
    if(img._ready){ /* BUILD 305 manual drawing wipe nahi (pehle 6789 auto-draw sab mita deta tha) */
      const sc=Math.min(1.15,Math.max(0.5,Number(a.scale)||1));
      const size=Math.min(board.width,board.height)*0.92*sc;
      ctx.save();
      ctx.translate(board.width/2,board.height/2);
      if(a.flip)ctx.scale(-1,1);
      ctx.drawImage(img,-size/2,-size/2,size,size);
      ctx.restore();
    }
  }
  else if(a.kind==='segs'&&Array.isArray(a.pts)){
    /* BUILD 321 cap 600 tha, merged stroke 1200 tak jata hai (318) —
       redraw par dusra aadha stroke hamesha ke liye kat jata tha, aur
       a.pts mutate hone se stored action bhi kharab. Ab local copy. */
    const _pts=a.pts.slice(0,1200).filter(pt=>Array.isArray(pt)&&isFinite(pt[0])&&isFinite(pt[1]));
    for(let i=1;i<_pts.length;i++)
      drawSegment({x:_pts[i-1][0],y:_pts[i-1][1]},{x:_pts[i][0],y:_pts[i][1]},a.colour,a.size);
    if(_pts.length===1)drawSegment({x:_pts[0][0],y:_pts[0][1]},{x:_pts[0][0],y:_pts[0][1]},a.colour,a.size);
  }
  else if(a.kind==='seg'&&a.a&&a.b&&isFinite(a.a.x)&&isFinite(a.a.y)&&isFinite(a.b.x)&&isFinite(a.b.y))drawSegment(a.a,a.b,a.colour,a.size); /* BUILD 299 poisoned action canvas crash */
  else if(a.kind==='fill'&&a.pt&&isFinite(a.pt.x)&&isFinite(a.pt.y))floodFill(a.pt,a.colour);
  else if(a.kind==='clear')clearCanvasLocal();
}
let _snapCache=[]; /* BUILD 418 undo/redo/heal par saare flood-fill scratch se replay = phone freeze; prefix snapshots se replay sirf aakhri hisse ka */
function _storeSnap(len){if(!len||len>actions.length)return;const ref=actions[len-1];if(!ref||ref.kind==='image')return;
  const c=document.createElement('canvas');c.width=board.width;c.height=board.height;
  try{c.getContext('2d').drawImage(board,0,0)}catch(e){return}
  _snapCache=_snapCache.filter(x=>x.len!==len);_snapCache.push({len:len,ref:ref,pts:(ref.pts||[]).length,canvas:c});
  if(_snapCache.length>12)_snapCache.splice(0,_snapCache.length-12)}
function redrawAll(){
  let _start=0;for(let i=actions.length-1;i>=0;i--)if(actions[i].kind==='clear'){_start=i;break} /* BUILD 418 clear se pehle ka hissa invisible hai, replay waste tha (undo-clear par clear hat jata hai, tab poora replay hoga) */
  const _hasImage=actions.some(a=>a.kind==='image'); /* image async load snapshot me adhoora cache na ho */
  let _from=_start;
  if(!_hasImage){
    let _best=null;for(const sn of _snapCache){if(sn.len>_start&&sn.len<=actions.length&&actions[sn.len-1]===sn.ref&&((sn.ref.pts||[]).length)===sn.pts&&(!_best||sn.len>_best.len))_best=sn}
    if(_best){ctx.drawImage(_best.canvas,0,0);_from=_best.len}else clearCanvasLocal();
    for(let i=_from;i<actions.length;i++){renderAction(actions[i]);if(actions.length-i<=60&&(actions[i].kind==='fill'||(i+1)%20===0))_storeSnap(i+1)} /* BUILD 423 pehle redraw par har fill/20 par full-canvas snapshot freeze */
    _storeSnap(actions.length);
  }else{clearCanvasLocal();for(let i=_start;i<actions.length;i++)renderAction(actions[i])}
  if(typeof drawing!=='undefined'&&drawing&&pendingPts&&pendingPts.length>1)for(let i=1;i<pendingPts.length;i++)drawSegment(pendingPts[i-1],pendingPts[i],_strokeColour||colour,_strokeSize||brushSize); /* BUILD 423 blueprint load redraw drawer ka chal raha stroke mita deta tha */
}
function _countSinceClear(kind){let n=0;for(let i=actions.length-1;i>=0;i--){if(actions[i].kind==='clear')break;if(!kind||actions[i].kind===kind)n++}return n} /* BUILD 418 Clear ke baad bhi fill/drawing cap blocked rehta tha */
function _compactActions(){if(actions.length<=8000)return;let i=actions.length-1;while(i>0&&actions[i].kind!=='clear')i--;if(actions[i].kind==='clear'&&i>0){actions=actions.slice(i);_snapCache=[]}} /* BUILD 418 list unbounded na badhe; 8000+ par clear-undo purani drawing nahi layega */
function broadcastActions(skipRedraw,final){
  if(isHost)scheduleHostSnapshot();
  actionsSeq++;
  const _heal=!actions.length&&state&&state.phase==='drawing'; /* BUILD 317 */
  Object.values(guestConns).forEach(c=>{try{c.send({type:'actions',actions:actions,seq:actionsSeq,heal:_heal,final:!!final})}catch(e){}});
  mirrorConns.forEach(c=>{try{c.send({type:'actions',actions:actions,seq:actionsSeq,heal:_heal,final:!!final})}catch(e){}});
  /* BUILD 283 load fix: periodic safety sync par poora canvas redraw
     (clear + saare strokes/fills replay) har 1.5s hota tha — 8 player
     room me host phone par lag/flicker. Canvas pehle se drawn hai,
     sync ke liye redraw zaroori nahi. */
  if(!skipRedraw)redrawAll();
}
function updateUndoRedoBtns(){
  const u=$('undoBtn'),r=$('redoBtn');if(!u||!r)return;
  const can=typeof canDraw==='function'&&canDraw();
  u.disabled=!can;r.disabled=!can;
  u.style.opacity=actions.length?'1':'.55';r.style.opacity=redoStack.length?'1':'.55';
}
function _pushActionMerged(a){ /* BUILD 318 ek stroke ke batches ek action me merge — 4000 cap par desync nahi, snapshot chhota */
  const last=actions[actions.length-1];
  if(a.kind==='segs'&&last&&last.kind==='segs'&&last.strokeId&&last.strokeId===a.strokeId&&last.colour===a.colour&&last.size===a.size&&(last.pts||[]).length+(a.pts||[]).length<=1200){
    last.pts=(last.pts||[]).concat(a.pts||[]);return}
  actions.push(a)}
function _validStoredAction(a){ /* BUILD 404 sync/redo/snapshot ke har action ki jaanch — nakli fill-bhari group sabke phone freeze karta tha */
  if(!a||typeof a!=='object')return false;
  const _f=v=>v&&isFinite(v.x)&&isFinite(v.y)&&Math.abs(v.x)<=2&&Math.abs(v.y)<=2;
  if(a.kind==='seg')return _f(a.a)&&_f(a.b);
  if(a.kind==='segs')return Array.isArray(a.pts)&&a.pts.length<=1200&&a.pts.every(pt=>Array.isArray(pt)&&isFinite(pt[0])&&isFinite(pt[1])&&Math.abs(pt[0])<=2&&Math.abs(pt[1])<=2); /* BUILD 470 per-point bound, seg/fill jaisa */
  if(a.kind==='fill')return _f(a.pt);
  if(a.kind==='image')return /^assets\/blueprint\/[0-9A-F-]+\.svg$/.test(String(a.src||''));
  return a.kind==='clear';
}
function _cleanStoredAction(a){ /* audit: action ke unknown/huge extra fields (pts ke extra elements samet) host store+relay+snapshot+sync me persist hote the — nakli drawer memory/JSON bloat; sirf known fields rakho */
  if(!a||typeof a!=='object')return null;
  const _col=/^#[0-9a-f]{6}$/i.test(String(a.colour||''))?String(a.colour).toLowerCase():'#000000';
  const _sz=Math.min(48,Math.max(1,Number(a.size)||6));
  const _pt=p=>({x:p.x,y:p.y});
  let o=null;
  if(a.kind==='seg')o={kind:'seg',a:_pt(a.a),b:_pt(a.b),colour:_col,size:_sz};
  else if(a.kind==='segs')o={kind:'segs',pts:a.pts.map(pt=>[pt[0],pt[1]]),colour:_col,size:_sz};
  else if(a.kind==='fill')o={kind:'fill',pt:_pt(a.pt),colour:_col};
  else if(a.kind==='image')o={kind:'image',src:String(a.src||''),flip:!!a.flip,scale:Math.min(1.15,Math.max(0.5,Number(a.scale)||1))};
  else if(a.kind==='clear')o={kind:'clear'};
  else if(a.kind==='undo'||a.kind==='undo-bp')o={kind:a.kind};
  else if(a.kind==='redo'){o={kind:'redo'};if(Array.isArray(a.group)&&a.group.length&&a.group.length<=600)o.group=_cleanActionList(a.group,20);if(typeof a.idx==='number'&&isFinite(a.idx))o.idx=Math.max(0,Math.min(4001,Math.round(a.idx)))}
  else return null;
  if(o.kind!=='undo'&&o.kind!=='undo-bp'&&o.kind!=='redo'){
    if(a.strokeId!=null)o.strokeId=String(a.strokeId).slice(0,64);
    if(a.bp)o.bp=1;
    if(a.bpGroup!=null)o.bpGroup=String(a.bpGroup).slice(0,64);}
  return o;
}
function _cleanActionList(list,_maxFills){
  /* audit: clear se pehle 3999 actions hon to 4001 cap post-clear drawing
     ka sirf 1 stroke rakhta tha — late joiner/sync/snapshot par nayi
     drawing gayab, host actions-sync par sabka canvas kat jata tha.
     Oversized list me aakhri clear se shuru karo (post-clear cap 4000 hai,
     isliye clear+post hamesha 4001 ke andar fit hai). */
  if(Array.isArray(list)&&list.length>12000)list=list.slice(-12000); /* audit: huge malformed actions list scan/filter se tab freeze na ho (legit list ~8k max) */
  if(Array.isArray(list)&&list.length>4001){let _lc=-1;for(let i=list.length-1;i>=0;i--)if(list[i]&&list[i].kind==='clear'){_lc=i;break}if(_lc>0)list=list.slice(_lc)}
  const out=[];let _fills=0,_ptsBudget=250000; /* BUILD525 total points budget, huge pts scan freeze band */
  for(const a of (Array.isArray(list)?list:[])){if(a&&Array.isArray(a.pts)){_ptsBudget-=a.pts.length;if(_ptsBudget<0)break}if(!_validStoredAction(a))continue;
    if(a.kind==='clear'){_fills=0;if(out.length>=4000){out.length=0;out.push(_cleanStoredAction(a));continue}} /* BUILD 423 clear 4001st ho to post-clear strokes sync me kat jate the */ /* BUILD 418 clear ke baad ke fills sync-clean me na katein */
    if(out.length>=4001)break;
    if(a.kind==='fill'&&++_fills>_maxFills)continue;out.push(_cleanStoredAction(a))} /* BUILD491 sync colour/size normalize; audit: extra fields strip */
  return out;
}
function applyAction(action,fromGuest,localOnly){ /* BUILD518 host drawer ke apne strokes reclaim me local preserve, relay/snapshot nahi */
  if(state&&state._creatorReclaiming&&isHost&&!localOnly)return false; /* BUILD563 accepted bool 6789 cap false-success band */ /* BUILD 420 host snapshot ke baad ke strokes rollback na hon; guest relay chale */
  if(!action||typeof action!=='object')return false;
  /* BUILD 299: kharab action (fill bina pt / seg bina a-b) actions me ghus kar har redrawAll crash karta tha — pehle validate, phir push/relay */
  if(!['seg','segs','fill','clear','undo','redo','image','undo-bp'].includes(action.kind))return false; /* BUILD 470 unknown kind drop; BUILD 312 */
  if(['seg','segs','fill','image'].includes(action.kind)&&!_validStoredAction(action))return false; /* BUILD 470 stored-action jaanch: per-point |x|,|y|<=2, pts cap, image sirf apna SVG */
  action=_cleanStoredAction(action);if(!action)return false; /* BUILD 470 colour/size/id normalize ('#000' sig mismatch samet); audit: unknown extra fields store/relay/snapshot me na ghusein */
  const _mergeable=action.kind==='segs'&&action.strokeId&&actions.length&&actions[actions.length-1].kind==='segs'&&actions[actions.length-1].strokeId===action.strokeId /* audit: bina strokeId wale do alag stroke merge hokar ek Undo me dono ud jate the */&&actions[actions.length-1].colour===action.colour&&actions[actions.length-1].size===action.size&&(actions[actions.length-1].pts||[]).length+(action.pts||[]).length<=1200; /* BUILD497 colour/size merge cap */ /* BUILD 374 merge 1200 cross karke 4001st action banata tha */
  if(action.kind==='fill'&&_countSinceClear('fill')>=250)return false; /* BUILD 418 clear ke baad fill khule */
  if(_countSinceClear()>=4000&&!_mergeable&&action.kind!=='undo'&&action.kind!=='redo'&&action.kind!=='clear'&&action.kind!=='undo-bp'){if(state&&state.drawerId===myId){redrawAll();if(!applyAction._capAt||Date.now()-applyAction._capAt>3000){applyAction._capAt=Date.now();toast('Drawing is full — undo or clear to draw more')}}return false} /* BUILD 407 cap par local-only stroke canvas par atka rehta tha */ /* BUILD 374 undo-bp actions ghataata hai, cap par block nahi */ /* BUILD 364 cap har jagah ek: pehle host 4001 rakh leta, guest snapshot/sync aakhri action kaat deta */
  // host receives drawer actions; guests receive relayed actions.
  // Undo/redo are relayed like any action, so every canvas stays in sync.
  if(action.kind==='undo-bp'){ /* BUILD 312 Draw Again sirf purani auto drawing hataye, manual strokes bachein */
    actions=actions.filter(x=>!x.bp&&!(x.strokeId&&String(x.strokeId).startsWith('auto-')));
    redoStack=[];redrawAll();
  }else if(action.kind==='undo'){
    // remove last stroke group / fill / clear, keep it for redo
    if(actions.length){
      const last=actions[actions.length-1];
      if(last.bp||(last.strokeId&&String(last.strokeId).startsWith('auto-'))){ /* BUILD 318 template auto-draw ek Undo me poora hate; BUILD 321 sirf aakhri auto-draw group (pehle saare bp hat jate the, manual ke neeche wale bhi) */
        const _isBp=last.bpGroup?x=>x.bpGroup===last.bpGroup:x=>(x.bp||(x.strokeId&&String(x.strokeId).startsWith('auto-')));
        const removed=actions.filter(_isBp);removed._redoIndex=actions.findIndex(_isBp);
        actions=actions.filter(x=>!_isBp(x));
        redoStack.push(removed);
      }else if((last.kind==='seg'||last.kind==='segs')&&last.strokeId){
        const removed=actions.filter(x=>x.strokeId===last.strokeId);removed._redoIndex=actions.findIndex(x=>x.strokeId===last.strokeId);
        actions=actions.filter(x=>x.strokeId!==last.strokeId);
        redoStack.push(removed);
      }else{const _one=[actions.pop()];_one._redoIndex=actions.length;redoStack.push(_one)}
    }
    redrawAll();
  }else if(action.kind==='redo'){
    const _local=redoStack.pop(); /* BUILD 374 group action ke saath aaye to wahi use karo — undo ke baad join karne wale ke paas redoStack khaali hota tha, canvas desync rehta tha */
    /* BUILD 404 group cap+validate: asli group (stroke/clear/bp) chhota hota hai; 500 fill wala nakli group replay freeze karta tha */
    let group=_local||((Array.isArray(action.group)&&action.group.length&&action.group.length<=600)?_cleanActionList(action.group,20):null); /* BUILD497 local redo pehle, nakli group sirf khaali stack par */
    if(group&&group!==_local){const _ids=new Set(actions.map(a=>a.strokeId).filter(Boolean));let _fa=Math.max(0,250-_countSinceClear('fill'));group=group.filter(a=>{if(a.kind==='clear'){_fa=250;return true}if(a.strokeId&&_ids.has(a.strokeId))return false;if(a.kind==='fill')return _fa-->0;return true})} /* BUILD497 redo fill cap + duplicate band */
    if(group&&group!==_local){let _rp=0;group=group.filter(a=>{_rp+=(a.pts?a.pts.length:1);return _rp<=6000})} /* BUILD498 local redo poora stroke, cap sirf bahar wale group par */
    if(group&&_countSinceClear()+group.length>4001)group.length=Math.max(0,4001-_countSinceClear()); /* BUILD 418 */
    if(group&&group.length){actions.splice(Math.max(0,Math.min((group._redoIndex==null?action.idx:group._redoIndex)==null?actions.length:(group._redoIndex==null?action.idx:group._redoIndex),actions.length)),0,...group);redrawAll()} /* BUILD 321 redo purani jagah par, manual strokes ke upar nahi */
  }else{
    redoStack=[]; // a new stroke/fill/clear clears the redo stack
    _pushActionMerged(action);if(action.kind==='clear')_compactActions(); /* BUILD 418 */
    // Drawer already drew these points locally — don't draw twice.
    if(!(action.kind==='segs'&&state&&state.drawerId===myId))renderAction(action);
  }
  updateUndoRedoBtns();
  if(isHost&&!localOnly){ /* BUILD518 reclaim local action baad me sync heal karega */
    /* BUILD 213: guest-drawer ke strokes par bhi snapshot schedule —
       pehle host refresh par canvas purana/blank restore hota tha. */
    scheduleHostSnapshot();
    actionsSeq++;
    Object.entries(guestConns).forEach(([id,c])=>{
      if(state&&id===state.drawerId)return; /* BUILD 293: drawer ko apna hi stroke echo download/parse waste tha */
      try{c.send({type:'action',action:action,seq:actionsSeq})}catch(e){}
    });
    mirrorConns.forEach(c=>{try{c.send({type:'action',action:action,seq:actionsSeq})}catch(e){}});
  }
  return true; /* BUILD563 */
}
function emitAction(action){
  if(action.kind==='fill'&&_countSinceClear('fill')>=250){toast('Fill limit reached — undo or clear to fill more');return false} /* BUILD 418 */ /* BUILD 407 251st fill sync par guessers se gayab ho jata tha */
  if(isHost)return applyAction(action,false,!!(state&&state._creatorReclaiming&&state.drawerId===myId)); /* BUILD518/563 */
  else{ // guest drawer: draw locally now, host relays (host echo would double-draw segments harmlessly; skip echo by stroke id check not needed for lines)
    if(action.kind==='undo'||action.kind==='redo'||action.kind==='undo-bp'){const _ok=applyAction(action,false);if(_ok)sendToHostQuiet({type:'action',action:Object.assign({},action,{afterSig:_actionsSig(actions)}),gameId:state?state.gameId:null,turnSeq:state?(state.turnSeq||0):0});return _ok} /* audit: guest undo/redo/undo-bp sirf local tha, host/guessers ko 1.5-3s baad sync se pata chalta tha (Draw Again par purani+nayi drawing overlap) */ /* BUILD 312/563 */
    else{ /* BUILD 364 guest drawer cap ke baad local draw karta tha, baakiyon ko kabhi nahi dikhta tha */
      const _gm=action.kind==='segs'&&action.strokeId&&actions.length&&actions[actions.length-1].kind==='segs'&&actions[actions.length-1].strokeId===action.strokeId /* audit: bina strokeId merge band, host jaisa */&&actions[actions.length-1].colour===action.colour&&actions[actions.length-1].size===action.size&&(actions[actions.length-1].pts||[]).length+(action.pts||[]).length<=1200;
      if(_countSinceClear()>=4000&&!_gm&&action.kind!=='clear'){redrawAll();if(!emitAction._capAt||Date.now()-emitAction._capAt>3000){emitAction._capAt=Date.now();toast('Drawing is full — undo or clear to draw more')}return false}
      redoStack=[];_pushActionMerged(action);if(action.kind==='clear')_compactActions();if(action.kind!=='segs')renderAction(action);updateUndoRedoBtns()} /* BUILD 418 */ /* BUILD 318 guest bhi merge, host se same */
    sendToHostQuiet({type:'action',action:action,gameId:state?state.gameId:null,turnSeq:state?(state.turnSeq||0):0}); /* BUILD517 */ /* BUILD 317 hostConn dead ho to dusra transport, throw bhi nahi */
    return true; /* BUILD563 */
  }
}
/* Blank-canvas safety net: guest drawer har 1.5s apni poori drawing
   host ko sync karta hai. Ek-aadh stroke message gir bhi jaye to host
   aur baaki players ka canvas 1.5s ke andar theek ho jata hai. */
let _syncSig='',_syncAt=0,_finalSyncKey='';
function _syncSigOf(list){const _l=list&&list[list.length-1];return (list?list.length:0)+'|'+(_l?(_l.strokeId||_l.kind||'')+'|'+((_l.pts||[]).length)+'|'+(_l.src||'')+'|'+(_l.flip||'')+'|'+(_l.scale||'')+'|'+(_l.bpGroup||'')+'|'+(_l.colour||'')+'|'+(_l.size||'')+'|'+(_l.pt?_l.pt.x+','+_l.pt.y:'')+'|'+(_l.a?_l.a.x+','+_l.a.y:'')+'|'+(_l.b?_l.b.x+','+_l.b.y:''):'')} /* BUILD 470 ek hi sig formula — request-sync wala purana sig src/flip/scale/bpGroup miss karta tha; audit: undo+doosri jagah fill sig same = heal 15s late */
function _actionsSig(list){let h=0;for(const a of list||[]){const _p=a.pts||[];const _pj=i=>(_p[i]&&_p[i].join)?_p[i].join(','):'';const t=(a.strokeId||a.kind||'')+':'+_p.length+':'+(a.colour||'')+':'+(a.size||'')+':'+(a.pt?a.pt.x+','+a.pt.y:'')+':'+(a.a?a.a.x+','+a.a.y:'')+':'+(a.b?a.b.x+','+a.b.y:'')+':'+_pj(0)+'/'+_pj(_p.length>>1)+'/'+_pj(_p.length-1)+':'+(a.src||'')+'|'+(a.flip||'')+'|'+(a.scale||'')+'|'+(a.bpGroup||''); /* BUILD 414 6789 variant badle par sig same = desync heal kabhi nahi; audit: seg ke a/b aur stroke ke pehle/beech wale point sig me nahi the — undo karke utne hi point/last-point wala dusra stroke bana do to sig same, gira action heal kabhi nahi hota tha */for(let i=0;i<t.length;i++)h=((h*31)+t.charCodeAt(i))>>>0}return (list?list.length:0)+'|'+h} /* BUILD 411 unchanged canvas ka sasta signature, full resync sirf mismatch par */
setInterval(()=>{
  /* BUILD 283 load fix: drawing badli ho to 1.5s sync, na badli ho to
     full-actions resend sirf har 6s (dropped message heal bhi rahe,
     aur 8-player room me host har 1.5s poori drawing 7 guests ko
     dobara na bheje). */
  const _sig=_syncSigOf(actions); /* BUILD 470/414 */
  const _now=Date.now();
  const _finalSync=inRoom&&!intentionalLeave&&state&&state.phase==='turnEnd'&&state.drawerId===myId&&(!state.endsAt||Date.now()<=state.endsAt+1000); /* BUILD510 host drawer final bhi summary bhar resend */ /* BUILD494 final heal throttle se pehle */
  const _finalKey=_finalSync?(state.gameId||'')+'|'+(state.turnSeq||0)+'|'+_sig:'';
  if(_now-_syncAt<(_sig===_syncSig?15000:1500) /* BUILD503 dropped stroke heal 3s->1.5s */&&!(_finalSync&&_finalSyncKey!==_finalKey))return; /* BUILD 410 unchanged canvas full resync 6s->15s, 8-player load kam; badli drawing 3s heal waisa hi */ /* BUILD 293: full-canvas resync 1.5s->3s (badli drawing), load aadha */
  /* BUILD 317 khaali canvas bhi sync ho — undo-to-empty ka dropped
     message heal ho, guessers purani drawing na dekhte rahein. */
  const _unchanged=_sig===_syncSig;
  if(isHost){if(_finalSync){_syncSig=_sig;_syncAt=_now;broadcastActions(true,true);return}if(inRoom&&!intentionalLeave&&state&&state.phase==='drawing'&&typeof canDraw==='function'&&!canDraw()){_syncAt=_now;const _m={type:'actions-sig',sig:_actionsSig(actions)};Object.values(guestConns).forEach(c=>{try{c.send(_m)}catch(e){}});mirrorConns.forEach(c=>{try{c.send(_m)}catch(e){}});return} /* BUILD512 guest-drawer par bhi host sig-check, dropped relay guesser heal */ if(inRoom&&!intentionalLeave&&typeof canDraw==='function'&&canDraw()){_syncSig=_sig;_syncAt=_now;if(_unchanged){const _m={type:'actions-sig',sig:_actionsSig(actions)};Object.values(guestConns).forEach(c=>{try{c.send(_m)}catch(e){}});mirrorConns.forEach(c=>{try{c.send(_m)}catch(e){}})}else broadcastActions(true)}return} /* BUILD 411 unchanged par 7 guests ko poori drawing na bhejo, sirf sig */
  if(!inRoom||intentionalLeave)return;
  if((typeof canDraw!=='function'||!canDraw())&&!_finalSync)return;
  if(_finalSync){if(sendToHostQuiet({type:'actions-sync',actions:actions,final:true,gameId:state.gameId||null,turnSeq:state.turnSeq||0})) /* BUILD509 final sync QoS1 + summary bhar resend, dropped packet stale canvas na chhode */{_syncSig=_sig;_syncAt=_now}return} /* BUILD493/494 guest drawer final canvas heal, ek baar per turn/sig */
  if(_unchanged){if(sendToHostQuiet({type:'actions-sig-sync',sig:_actionsSig(actions),gameId:state.gameId||null,turnSeq:state.turnSeq||0})){_syncAt=_now}return}
  if(sendToHostQuiet({type:'actions-sync',actions:actions,gameId:state?state.gameId:null,turnSeq:state?(state.turnSeq||0):0})){_syncSig=_sig;_syncAt=_now}
},1500);
function flushPts(){
  if(!canDraw()){pendingPts=[];return} /* BUILD 305 turn khatam ke baad held stroke leak nahi */
  if(!pendingPts.length)return;
  const pts=pendingPts;pendingPts=[];
  if(pts.length<2){
    if(strokeEmitted)return; // trailing point of an emitted stroke
    strokeEmitted=true;
    emitAction({kind:'segs',strokeId:curStrokeId,pts:[[pts[0].x,pts[0].y],[pts[0].x,pts[0].y]],
      colour:_strokeColour||colour,size:_strokeSize||brushSize}); /* BUILD 286 snapshot */
    pendingPts=[pts[0]]; /* BUILD 335 dot ke baad pehla move segment gap/drop na ho */
    return;
  }
  strokeEmitted=true;
  // One compact message per batch: [x,y] pairs, ~16ms cadence.
  emitAction({kind:'segs',strokeId:curStrokeId,pts:pts.map(p=>[p.x,p.y]),
    colour:_strokeColour||colour,size:_strokeSize||brushSize}); /* BUILD 286 snapshot */
  // Keep the last point as the start of the next batch so lines join up.
  pendingPts=[pts[pts.length-1]];
}
let _activePointerId=null,_strokeColour=null,_strokeSize=null; /* BUILD 286 */
board.addEventListener('contextmenu',e=>e.preventDefault()); /* BUILD 317 */
function _boardDown(e){if(e.target&&e.target.closest&&e.target.closest('.rate-box'))return; /* BUILD938 rate-box invisible button canvas pointer na roke */
  if(e.button&&e.button!==0)return; /* BUILD 317 right/middle click stroke na shuru kare */
  boardRect=null;
  if(drawing){if(canDraw()&&Date.now()-(window._mtToastAt||0)>2000){window._mtToastAt=Date.now();toast('Finish this stroke first')}return} /* BUILD652 dusri ungli silent thi */ /* BUILD 286: dusri ungli pehla stroke kha jati thi */
  if(!canDraw())return;
  e.preventDefault();try{board.setPointerCapture(e.pointerId)}catch(_e){} /* BUILD937 synthetic/odd pointer par capture throw stroke maar deta tha */
  const pt=ptFromEvent(e);
  if(tool==='fill'){try{const _px=ctx.getImageData(Math.min(board.width-1,Math.floor(pt.x*board.width)),Math.min(board.height-1,Math.floor(pt.y*board.height)),1,1).data;
      const _hex='#'+[_px[0],_px[1],_px[2]].map(v=>v.toString(16).padStart(2,'0')).join('');
      const _fc=[1,3,5].map(i=>parseInt(colour.substr(i,2),16));
      {const _cx=Math.min(board.width-1,Math.floor(pt.x*board.width)),_cy=Math.min(board.height-1,Math.floor(pt.y*board.height));const _reg=ctx.getImageData(Math.max(0,_cx-2),Math.max(0,_cy-2),Math.min(5,board.width),Math.min(5,board.height)).data;const _cnt={};let _bk=null,_bn=0;for(let _i=0;_i<_reg.length;_i+=4){const _k=_reg[_i]+','+_reg[_i+1]+','+_reg[_i+2];_cnt[_k]=(_cnt[_k]||0)+1;if(_cnt[_k]>_bn){_bn=_cnt[_k];_bk=_k}}const _ck=_px[0]+','+_px[1]+','+_px[2];const _fk=_fc[0]+','+_fc[1]+','+_fc[2];if((_ck===_fk&&(_cnt[_fk]||0)>=10)||(_bn>=10&&(_cnt[_ck]||0)<=4&&_bk===_fk)){toast('That area is already filled with this colour');return} /* BUILD634 patli line par tap = already-filled galat tha, sirf bhara area reject */} /* BUILD 423 AA kinare par no-op fill undo khata + redo saaf karta tha */ /* BUILD 330 paas wale alag swatch (#f4c2c2 vs #ffc0cb) par fill reject na ho */}catch(e){} /* BUILD 318/320 no-op/near-colour fill Undo na khaye (flood tolerance bhi 24) */
    emitAction({kind:'fill',pt:pt,colour:colour});return}
  if(_countSinceClear()>=4000){toast('Drawing is full — undo or clear to draw more');return} /* BUILD 423 Clear ke baad bhi brush blocked rehta tha */
  drawing=true;_activePointerId=e.pointerId;strokeEmitted=false;lastPt=pt;curStrokeId=Date.now()+'-'+Math.random().toString(36).slice(2,7);
  _strokeColour=tool==='eraser'?'#ffffff':colour;_strokeSize=tool==='eraser'?brushSize*2:brushSize; /* BUILD 286: mid-stroke tool badle to sync divergence na ho */
  pendingPts=[pt];
  drawSegment(pt,pt,_strokeColour,_strokeSize);
  if(!flushTimer)flushTimer=setTimeout(()=>{flushTimer=null;flushPts()},33); /* BUILD 335 tap-hold dot guessers ko turant dikhe, release ka wait nahi */
}
board.addEventListener('pointerdown',_boardDown);
$('canvasWrap').addEventListener('pointerdown',_boardDown); /* BUILD938 overlay/kinara board pointer roke to wrap se stroke shuru, drawing flag double-start rokta hai */
function _boardMove(e){
  if(!drawing||e.pointerId!==_activePointerId||!canDraw())return;
  const pt=ptFromEvent(e);if(Math.hypot(pt.x-lastPt.x,pt.y-lastPt.y)<0.0015)return;pendingPts.push(pt); /* BUILD 307 point thinning */
  drawSegment(lastPt,pt,_strokeColour||colour,_strokeSize||brushSize);
  lastPt=pt;
  if(!flushTimer)flushTimer=setTimeout(()=>{flushTimer=null;flushPts()},33); /* BUILD 293: 62->30 seg/sec, dikhne me same */
}
board.addEventListener('pointermove',_boardMove);
addEventListener('pointermove',_boardMove); /* BUILD937 overlay/stage kinare drag board se bahar jaye to bhi stroke chale, guesser tak sync ho */
function endStroke(e){if(e&&e.type==='pointerup'&&e.button)return; /* BUILD638 right/middle release left stroke na kaate (mouse pointerId same) */ if(e&&_activePointerId!=null&&e.pointerId!==_activePointerId)return;if(drawing){if(flushTimer){clearTimeout(flushTimer);flushTimer=null} /* BUILD 316 stale timer agle quick stroke ke segments na khaye */ if(canDraw())flushPts();pendingPts=[];drawing=false;_activePointerId=null}} /* BUILD 305 */
board.addEventListener('pointerup',endStroke);addEventListener('pointerup',endStroke);addEventListener('pointercancel',endStroke); /* BUILD937 */
board.addEventListener('pointercancel',endStroke);
board.addEventListener('lostpointercapture',endStroke); /* BUILD 404 capture kho jaye to stroke atka na rahe */
$('undoBtn').onclick=()=>{if(drawing){toast('Finish this stroke first');return}if(!canDraw())return;if(typeof bpDrawing!=='undefined'&&bpDrawing){toast('Please wait — auto draw is running');return} /* BUILD 399 auto-draw beech me undo = partial template */ /* BUILD 321 stroke ke beech dusri ungli/keyboard se undo/clear = stroke clear ke upar wapas */if(actions.length)emitAction({kind:'undo'});else toast('Nothing to undo')};
$('redoBtn').onclick=()=>{if(drawing){toast('Finish this stroke first');return}if(!canDraw())return;if(typeof bpDrawing!=='undefined'&&bpDrawing){toast('Please wait — auto draw is running');return} /* BUILD 399 */if(redoStack.length)emitAction({kind:'redo',group:redoStack[redoStack.length-1],idx:redoStack[redoStack.length-1]._redoIndex});else toast('Nothing to redo')};
updateUndoRedoBtns();
$('clearBtn').onclick=()=>{if(drawing){toast('Finish this stroke first');return}if(!canDraw())return;if(typeof bpDrawing!=='undefined'&&bpDrawing){toast('Please wait — auto draw is running');return} /* BUILD 399 clear ke baad bhi strokes aate rehte the */if(!actions.length||actions[actions.length-1].kind==='clear'){toast('Canvas is already blank');return}emitAction({kind:'clear'})}; /* BUILD 317/321 blank/double clear undo step na khaye */

/* ---------- Secret 6789: blueprint + auto-draw (sirf drawer) ----------
   Drawer chat me '6789' likhe to host sirf usi ko private message bhejta
   hai; blueprint overlay sirf drawer ki screen par hai (broadcast nahi).
   Auto Draw dabane par wahi strokes normal drawing sync se sabko jate
   hain, jaise drawer ne khud banaye hon. Word ka text auto-draw me nahi. */
const _bpC=(x,y,r,n)=>{n=n||28;const p=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}return p};
const _bpE=(x,y,rx,ry,n)=>{n=n||28;const p=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;p.push([x+Math.cos(a)*rx,y+Math.sin(a)*ry])}return p};
const _bpR=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];
const _bpA=(x,y,r,a0,a1,n)=>{n=n||20;const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}return p};
const _bpS=(c,w,p,f)=>({c:c,w:w,p:p,f:f||null});
const BP_TEMPLATES={
airplane:[_bpS('#2563eb',6,_bpE(50,52,38,9),['#bfdbfe',50,52]),_bpS('#2563eb',6,[[45,55],[32,78],[48,78],[58,56]]),_bpS('#dc2626',6,[[14,50],[8,32],[20,34],[24,48]]),_bpS('#111827',4,_bpC(76,50,3)),_bpS('#111827',4,_bpC(64,50,3)),_bpS('#111827',4,_bpC(52,50,3))],
ball:[_bpS('#111827',6,_bpC(50,50,34),['#f8fafc',50,50]),_bpS('#dc2626',5,_bpA(50,50,34,-1.2,1.2)),_bpS('#2563eb',5,_bpA(50,50,34,1.9,4.4)),_bpS('#111827',5,[[16,50],[84,50]])],
house:[_bpS('#92400e',6,_bpR(28,45,44,40),['#fef3c7',50,65]),_bpS('#dc2626',7,[[22,46],[50,20],[78,46]]),_bpS('#78350f',5,_bpR(44,62,13,23),['#b45309',50,73]),_bpS('#2563eb',4,_bpR(33,52,9,9)),_bpS('#2563eb',4,_bpR(59,52,9,9))],
car:[_bpS('#dc2626',6,[[14,66],[18,52],[34,50],[42,36],[64,36],[74,50],[86,54],[86,66],[14,66]],['#fecaca',50,58]),_bpS('#111827',6,_bpC(30,68,8),['#374151',30,68]),_bpS('#111827',6,_bpC(70,68,8),['#374151',70,68]),_bpS('#38bdf8',4,[[45,40],[52,40],[52,49],[41,49]]),_bpS('#38bdf8',4,[[56,40],[63,40],[70,49],[56,49]])],
cat:[_bpS('#f59e0b',6,_bpC(50,55,28),['#fde68a',50,55]),_bpS('#f59e0b',6,[[30,38],[28,16],[46,28]]),_bpS('#f59e0b',6,[[70,38],[72,16],[54,28]]),_bpS('#111827',5,_bpC(40,52,2.5)),_bpS('#111827',5,_bpC(60,52,2.5)),_bpS('#ec4899',4,[[46,62],[54,62],[50,67],[46,62]]),_bpS('#111827',3,[[18,60],[36,63]]),_bpS('#111827',3,[[82,60],[64,63]])],
dog:[_bpS('#b45309',6,_bpE(50,55,28,26),['#fcd34d',50,55]),_bpS('#92400e',7,_bpE(24,48,8,18),['#92400e',24,48]),_bpS('#92400e',7,_bpE(76,48,8,18),['#92400e',76,48]),_bpS('#111827',5,_bpC(40,50,2.5)),_bpS('#111827',5,_bpC(60,50,2.5)),_bpS('#111827',5,_bpE(50,64,6,4),['#111827',50,64]),_bpS('#ec4899',6,[[46,72],[46,82],[56,82],[56,72]])],
fish:[_bpS('#f97316',6,[[18,50],[42,28],[68,34],[82,50],[68,68],[42,74],[18,50]],['#fed7aa',52,50]),_bpS('#f97316',6,[[20,50],[6,34],[8,66],[20,50]],['#fdba74',13,50]),_bpS('#111827',5,_bpC(68,45,3)),_bpS('#ea580c',4,_bpA(58,50,14,-1.2,1.2))],
tree:[_bpS('#92400e',8,[[46,88],[48,58],[54,58],[56,88]]),_bpS('#16a34a',6,_bpC(50,36,26),['#bbf7d0',50,36]),_bpS('#16a34a',5,_bpC(32,48,14)),_bpS('#16a34a',5,_bpC(68,48,14)),_bpS('#dc2626',5,_bpC(42,32,3)),_bpS('#dc2626',5,_bpC(60,42,3))],
sun:[_bpS('#f59e0b',6,_bpC(50,50,22),['#fde68a',50,50])].concat([0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return _bpS('#f59e0b',6,[[50+Math.cos(r)*28,50+Math.sin(r)*28],[50+Math.cos(r)*40,50+Math.sin(r)*40]])})),
flower:[_bpS('#16a34a',6,[[50,88],[50,52]]),_bpS('#16a34a',5,_bpE(40,70,10,5)),_bpS('#ec4899',6,_bpC(50,28,11),['#fbcfe8',50,28]),_bpS('#ec4899',6,_bpC(33,40,11)),_bpS('#ec4899',6,_bpC(67,40,11)),_bpS('#ec4899',6,_bpC(40,54,11)),_bpS('#ec4899',6,_bpC(60,54,11)),_bpS('#f59e0b',6,_bpC(50,42,9),['#fde68a',50,42])],
boat:[_bpS('#92400e',6,[[18,66],[82,66],[72,84],[30,84],[18,66]],['#d6a05a',50,75]),_bpS('#111827',5,[[50,66],[50,22]]),_bpS('#2563eb',6,[[52,24],[52,60],[76,60],[52,24]],['#bfdbfe',58,50]),_bpS('#dc2626',5,[[48,28],[48,58],[30,58],[48,28]]),_bpS('#0284c7',5,_bpA(30,92,12,3.4,6)),_bpS('#0284c7',5,_bpA(58,92,12,3.4,6))],
train:[_bpS('#2563eb',6,_bpR(16,34,52,34),['#bfdbfe',42,51]),_bpS('#dc2626',6,_bpR(68,44,18,24),['#fecaca',77,56]),_bpS('#111827',5,_bpR(24,42,12,12)),_bpS('#111827',5,_bpR(42,42,12,12)),_bpS('#111827',6,_bpC(28,74,7)),_bpS('#111827',6,_bpC(52,74,7)),_bpS('#111827',6,_bpC(76,74,7)),_bpS('#6b7280',5,[[10,84],[92,84]]),_bpS('#9ca3af',6,_bpC(76,32,7)),_bpS('#9ca3af',6,_bpC(84,22,9))],
apple:[_bpS('#dc2626',6,[[50,34],[34,26],[22,40],[28,68],[44,82],[50,76],[58,82],[74,66],[78,40],[66,26],[50,34]],['#fecaca',50,55]),_bpS('#92400e',6,[[50,32],[54,18]]),_bpS('#16a34a',5,_bpE(64,20,10,5),['#bbf7d0',64,20])],
banana:[_bpS('#eab308',7,[[24,24],[30,58],[52,78],[80,76],[84,66],[58,62],[40,44],[34,20],[24,24]],['#fef08a',50,58]),_bpS('#a16207',4,[[34,26],[42,48],[60,64]])],
cat2:null,
elephant:[_bpS('#64748b',6,_bpE(44,52,30,23),['#d1d5db',44,52]),_bpS('#64748b',6,_bpC(72,42,17),['#d1d5db',72,42]),_bpS('#94a3b8',5,_bpE(63,44,11,15),['#e2e8f0',63,44]),_bpS('#64748b',8,[[85,48],[90,64],[86,78],[76,80]]),_bpS('#f8fafc',6,[[80,58],[88,70],[82,72]]),_bpS('#111827',5,_bpC(76,38,2.8)),_bpS('#64748b',8,[[28,70],[28,90]]),_bpS('#64748b',8,[[56,70],[56,90]]),_bpS('#f8fafc',4,[[23,90],[33,90]]),_bpS('#f8fafc',4,[[51,90],[61,90]]),_bpS('#475569',5,[[15,44],[9,66]]),_bpS('#475569',6,_bpC(9,70,4))],
butterfly:[_bpS('#9333ea',6,_bpE(32,36,18,13),['#e9d5ff',32,36]),_bpS('#9333ea',6,_bpE(68,36,18,13),['#e9d5ff',68,36]),_bpS('#ec4899',6,_bpE(34,64,15,12)),_bpS('#ec4899',6,_bpE(66,64,15,12)),_bpS('#111827',7,[[50,26],[50,76]]),_bpS('#111827',4,[[50,26],[38,12]]),_bpS('#111827',4,[[50,26],[62,12]])],
rocket:[_bpS('#dc2626',6,[[50,8],[66,34],[64,68],[36,68],[34,34],[50,8]],['#fee2e2',50,45]),_bpS('#2563eb',5,_bpC(50,40,8),['#bfdbfe',50,40]),_bpS('#f97316',6,[[36,58],[20,78],[36,74]]),_bpS('#f97316',6,[[64,58],[80,78],[64,74]]),_bpS('#f59e0b',7,[[44,70],[50,92],[56,70]])],
rainbow:[_bpS('#dc2626',8,_bpA(50,78,38,Math.PI,Math.PI*2)),_bpS('#f97316',8,_bpA(50,78,30,Math.PI,Math.PI*2)),_bpS('#eab308',8,_bpA(50,78,22,Math.PI,Math.PI*2)),_bpS('#16a34a',8,_bpA(50,78,14,Math.PI,Math.PI*2)),_bpS('#6b7280',5,_bpE(14,80,13,8)),_bpS('#6b7280',5,_bpE(86,80,13,8))],
umbrella:[_bpS('#dc2626',6,_bpA(50,52,36,Math.PI,Math.PI*2).concat([[86,52],[74,44],[62,52],[50,44],[38,52],[26,44],[14,52]]),['#fecaca',50,40]),_bpS('#111827',6,[[50,16],[50,78]]),_bpS('#111827',6,_bpA(58,78,8,Math.PI,0))],
bicycle:[_bpS('#111827',6,_bpC(28,68,17)),_bpS('#111827',6,_bpC(74,68,17)),_bpS('#dc2626',6,[[28,68],[46,44],[66,44],[74,68],[50,68],[46,44]]),_bpS('#111827',5,[[66,44],[70,34],[78,34]]),_bpS('#111827',5,[[40,38],[50,38]])],
cycle:null,
guitar:[_bpS('#b45309',6,[[30,52],[44,42],[56,48],[62,60],[58,76],[44,86],[28,82],[18,68],[22,56],[30,52]],['#fcd34d',40,66]),_bpS('#92400e',5,_bpE(40,66,19,17)),_bpS('#111827',6,_bpC(44,62,8),['#451a03',44,62]),_bpS('#78350f',9,[[54,50],[82,22]]),_bpS('#451a03',7,[[82,22],[92,12],[97,20],[88,30]]),_bpS('#f8fafc',3,[[40,72],[86,26]]),_bpS('#f8fafc',3,[[46,76],[90,30]]),_bpS('#111827',4,[[62,42],[68,48]]),_bpS('#111827',4,[[70,34],[76,40]]),_bpS('#451a03',5,[[34,78],[52,70]])],
camera:[_bpS('#111827',6,_bpR(16,34,68,44),['#d1d5db',50,56]),_bpS('#111827',5,_bpR(38,24,24,12)),_bpS('#2563eb',6,_bpC(50,56,15),['#bfdbfe',50,56]),_bpS('#111827',5,_bpC(50,56,7)),_bpS('#f59e0b',5,_bpC(76,42,3))],
clock:[_bpS('#111827',6,_bpC(50,52,36),['#f8fafc',50,52]),_bpS('#111827',6,[[50,52],[50,30]]),_bpS('#dc2626',6,[[50,52],[66,60]]),_bpS('#111827',5,_bpC(50,24,2)),_bpS('#111827',5,_bpC(50,80,2)),_bpS('#111827',5,_bpC(22,52,2)),_bpS('#111827',5,_bpC(78,52,2))],
heart:[_bpS('#dc2626',7,[[50,84],[24,58],[18,36],[32,22],[50,34],[68,22],[82,36],[76,58],[50,84]],['#fecaca',50,50])],
star:[_bpS('#f59e0b',6,[[50,10],[60,38],[90,38],[66,56],[75,86],[50,68],[25,86],[34,56],[10,38],[40,38],[50,10]],['#fde68a',50,52])],
moon:[_bpS('#eab308',7,_bpA(56,50,36,1.1,5.2).concat(_bpA(72,50,30,5.0,1.3)),['#fef08a',40,50]),_bpS('#f59e0b',5,[[78,20],[82,30],[92,30],[84,37],[87,47],[78,40],[69,47],[72,37],[64,30],[74,30],[78,20]])],
cake:[_bpS('#ec4899',6,_bpR(22,52,56,30),['#fbcfe8',50,67]),_bpS('#f59e0b',5,_bpR(30,38,40,16)),_bpS('#dc2626',5,_bpC(38,34,4)),_bpS('#dc2626',5,_bpC(50,32,4)),_bpS('#dc2626',5,_bpC(62,34,4)),_bpS('#2563eb',5,[[50,38],[50,24]]),_bpS('#f97316',6,_bpE(50,18,4,7))],
pizza:[_bpS('#f59e0b',6,[[18,26],[82,26],[50,86],[18,26]],['#fde68a',50,45]),_bpS('#b45309',8,[[18,26],[82,26]]),_bpS('#dc2626',6,_bpC(42,40,6)),_bpS('#dc2626',6,_bpC(60,48,6)),_bpS('#16a34a',5,_bpC(50,62,4))],
burger:[_bpS('#f59e0b',6,_bpA(50,44,32,Math.PI,Math.PI*2).concat([[82,44],[18,44]]),['#fde68a',50,36]),_bpS('#16a34a',7,[[18,50],[30,58],[42,50],[54,58],[66,50],[82,54]]),_bpS('#92400e',9,[[20,62],[80,62]]),_bpS('#f59e0b',6,_bpA(50,66,30,0,Math.PI))],
icecream:[_bpS('#b45309',6,[[36,48],[64,48],[50,88],[36,48]],['#fcd34d',50,62]),_bpS('#ec4899',6,_bpC(50,36,20),['#fbcfe8',50,36]),_bpS('#dc2626',5,_bpC(50,14,5))],
balloon:[_bpS('#dc2626',6,_bpE(50,36,24,30),['#fecaca',50,36]),_bpS('#111827',4,[[46,66],[54,66],[50,72],[46,66]]),_bpS('#111827',4,[[50,72],[42,82],[56,90]])],
crown:[_bpS('#f59e0b',6,[[20,72],[16,34],[38,52],[50,24],[62,52],[84,34],[80,72],[20,72]],['#fde68a',50,60]),_bpS('#dc2626',5,_bpC(50,62,5)),_bpS('#2563eb',5,_bpC(34,64,4)),_bpS('#16a34a',5,_bpC(66,64,4))],
ghost:[_bpS('#6b7280',6,[[30,84],[30,42],[38,24],[62,24],[70,42],[70,84],[60,74],[50,84],[40,74],[30,84]],['#f1f5f9',50,50]),_bpS('#111827',6,_bpC(42,46,3)),_bpS('#111827',6,_bpC(58,46,3)),_bpS('#111827',5,_bpE(50,60,5,7))],
robot:[_bpS('#6b7280',6,_bpR(30,28,40,32),['#d1d5db',50,44]),_bpS('#111827',5,[[50,28],[50,14]]),_bpS('#dc2626',6,_bpC(50,12,5)),_bpS('#2563eb',6,_bpC(42,42,4)),_bpS('#2563eb',6,_bpC(58,42,4)),_bpS('#111827',4,_bpR(42,52,16,5)),_bpS('#6b7280',6,_bpR(36,64,28,22)),_bpS('#f59e0b',5,_bpC(50,75,5))],
tiger:[_bpS('#f97316',6,_bpC(50,54,30),['#fed7aa',50,54]),_bpS('#f97316',6,_bpC(28,30,9)),_bpS('#f97316',6,_bpC(72,30,9)),_bpS('#111827',5,[[38,28],[42,40]]),_bpS('#111827',5,[[62,28],[58,40]]),_bpS('#111827',5,_bpC(40,50,2.5)),_bpS('#111827',5,_bpC(60,50,2.5)),_bpS('#ec4899',4,[[45,62],[55,62],[50,68],[45,62]])],
lion:[_bpS('#b45309',8,_bpC(50,50,34),['#f59e0b',50,50]),_bpS('#fcd34d',6,_bpC(50,50,23),['#fef3c7',50,50]),_bpS('#111827',5,_bpC(42,46,2.5)),_bpS('#111827',5,_bpC(58,46,2.5)),_bpS('#92400e',4,[[45,58],[55,58],[50,64],[45,58]])],
bear:[_bpS('#92400e',6,_bpC(50,54,28),['#d6a05a',50,54]),_bpS('#92400e',6,_bpC(28,30,10)),_bpS('#92400e',6,_bpC(72,30,10)),_bpS('#111827',5,_bpC(41,50,2.5)),_bpS('#111827',5,_bpC(59,50,2.5)),_bpS('#fcd34d',5,_bpE(50,64,11,8)),_bpS('#111827',5,_bpE(50,60,5,3.5))],
frog:[_bpS('#16a34a',6,_bpE(50,58,32,24),['#bbf7d0',50,58]),_bpS('#16a34a',5,_bpC(34,34,10)),_bpS('#16a34a',5,_bpC(66,34,10)),_bpS('#111827',6,_bpC(34,34,3)),_bpS('#111827',6,_bpC(66,34,3)),_bpS('#166534',5,_bpA(50,56,18,0.3,2.8))],
snake:[_bpS('#16a34a',10,_bpA(50,58,30,3.4,6.2).concat(_bpA(50,44,22,0.2,3.0))),_bpS('#16a34a',6,_bpE(76,30,10,7),['#bbf7d0',76,30]),_bpS('#111827',5,_bpC(79,28,2)),_bpS('#dc2626',4,[[86,32],[94,30]])],
duck:[_bpS('#eab308',6,_bpE(46,62,28,18),['#fef08a',46,62]),_bpS('#eab308',6,_bpC(70,40,15),['#fef08a',70,40]),_bpS('#f97316',6,[[82,40],[96,46],[82,52],[82,40]],['#fdba74',86,46]),_bpS('#111827',5,_bpC(74,36,2.5)),_bpS('#ca8a04',5,_bpE(42,62,15,9))],
pig:[_bpS('#ec4899',6,_bpC(50,54,29),['#fbcfe8',50,54]),_bpS('#ec4899',6,[[30,34],[28,18],[44,28]]),_bpS('#ec4899',6,[[70,34],[72,18],[56,28]]),_bpS('#111827',5,_bpC(40,48,2.5)),_bpS('#111827',5,_bpC(60,48,2.5)),_bpS('#f472b6',5,_bpE(50,64,11,8),['#f9a8d4',50,64]),_bpS('#be185d',5,_bpC(46,64,2)),_bpS('#be185d',5,_bpC(54,64,2))],
cow:[_bpS('#111827',6,_bpE(50,56,30,26),['#f8fafc',50,56]),_bpS('#111827',5,_bpE(36,46,10,8),['#374151',36,46]),_bpS('#111827',5,_bpE(64,66,11,8),['#374151',64,66]),_bpS('#f9a8d4',5,_bpE(50,72,14,9),['#fbcfe8',50,72]),_bpS('#111827',5,_bpC(40,48,2.5)),_bpS('#111827',5,_bpC(60,48,2.5)),_bpS('#d6a05a',6,_bpA(28,34,10,2.6,4.2)),_bpS('#d6a05a',6,_bpA(72,34,10,5.2,0.6))],
horse:[_bpS('#92400e',6,_bpE(46,56,30,18),['#d6a05a',46,56]),_bpS('#92400e',7,[[68,48],[82,26],[92,34],[80,56]]),_bpS('#78350f',8,[[70,44],[78,22]]),_bpS('#111827',5,_bpC(84,34,2.5)),_bpS('#92400e',7,[[28,68],[28,88]]),_bpS('#92400e',7,[[62,68],[62,88]]),_bpS('#78350f',7,[[18,48],[10,72]])],
rabbit:[_bpS('#9ca3af',6,_bpC(50,62,24),['#f1f5f9',50,62]),_bpS('#9ca3af',6,_bpE(38,28,8,22)),_bpS('#9ca3af',6,_bpE(62,28,8,22)),_bpS('#f9a8d4',5,_bpE(38,30,4,15)),_bpS('#f9a8d4',5,_bpE(62,30,4,15)),_bpS('#111827',5,_bpC(42,58,2.5)),_bpS('#111827',5,_bpC(58,58,2.5)),_bpS('#ec4899',4,[[46,68],[54,68],[50,73],[46,68]])],
turtle:[_bpS('#16a34a',6,_bpA(46,64,30,Math.PI,Math.PI*2).concat([[76,64],[16,64]]),['#bbf7d0',46,52]),_bpS('#15803d',4,_bpC(46,48,12)),_bpS('#16a34a',6,_bpC(84,58,9),['#bbf7d0',84,58]),_bpS('#111827',5,_bpC(87,55,2)),_bpS('#16a34a',7,[[28,68],[24,80]]),_bpS('#16a34a',7,[[64,68],[68,80]])],
bee:[_bpS('#eab308',6,_bpE(48,56,26,20),['#fef08a',48,56]),_bpS('#111827',8,[[40,38],[40,74]]),_bpS('#111827',8,[[56,38],[56,74]]),_bpS('#38bdf8',5,_bpE(40,30,16,9)),_bpS('#38bdf8',5,_bpE(62,30,16,9)),_bpS('#111827',5,_bpC(70,52,2.5))],
spider:[_bpS('#111827',6,_bpC(50,56,18),['#4b5563',50,56]),_bpS('#111827',5,_bpC(50,34,10)),_bpS('#dc2626',5,_bpC(46,32,2)),_bpS('#dc2626',5,_bpC(54,32,2))].concat([[34,48,12,32],[32,58,8,56],[34,68,14,82],[66,48,88,32],[68,58,92,56],[66,68,86,82]].map(l=>_bpS('#111827',5,[[l[0],l[1]],[(l[0]+l[2])/2,l[1]-8],[l[2],l[3]]]))),
cloud:[_bpS('#38bdf8',6,[[24,70],[20,56],[32,46],[42,34],[58,34],[68,44],[82,50],[80,70],[24,70]],['#e0f2fe',50,58])],
mountain:[_bpS('#6b7280',6,[[8,84],[38,28],[54,56],[66,36],[92,84],[8,84]],['#d1d5db',50,70]),_bpS('#f8fafc',6,[[30,42],[38,28],[46,42],[40,38],[36,44],[30,42]]),_bpS('#f59e0b',5,_bpC(82,20,9))],
bridge:[_bpS('#92400e',7,_bpA(50,86,42,Math.PI,Math.PI*2)),_bpS('#92400e',6,[[8,62],[92,62]]),_bpS('#b45309',5,[[26,62],[26,44]]),_bpS('#b45309',5,[[50,62],[50,40]]),_bpS('#b45309',5,[[74,62],[74,44]]),_bpS('#0284c7',5,_bpA(32,92,12,3.4,6)),_bpS('#0284c7',5,_bpA(64,92,12,3.4,6))],
castle:[_bpS('#6b7280',6,_bpR(30,40,40,46),['#d1d5db',50,63]),_bpS('#6b7280',6,_bpR(16,30,16,56)),_bpS('#6b7280',6,_bpR(68,30,16,56)),_bpS('#dc2626',6,[[14,30],[24,16],[34,30]]),_bpS('#dc2626',6,[[66,30],[76,16],[86,30]]),_bpS('#78350f',5,_bpA(50,86,9,Math.PI,Math.PI*2).concat([[59,86],[41,86]])),_bpS('#f59e0b',4,[[50,40],[50,24],[62,28],[50,32]])],
snowman:[_bpS('#38bdf8',6,_bpC(50,70,24),['#f0f9ff',50,70]),_bpS('#38bdf8',6,_bpC(50,38,16),['#f0f9ff',50,38]),_bpS('#111827',6,_bpR(36,16,28,6)),_bpS('#111827',6,_bpR(41,2,18,16)),_bpS('#111827',5,_bpC(45,36,2)),_bpS('#111827',5,_bpC(55,36,2)),_bpS('#f97316',6,[[50,42],[64,46],[50,48]]),_bpS('#92400e',5,[[28,62],[12,50]]),_bpS('#92400e',5,[[72,62],[88,50]])],
penguin:[_bpS('#111827',6,_bpE(50,52,24,36),['#374151',50,52]),_bpS('#f8fafc',5,_bpE(50,62,15,24),['#ffffff',50,62]),_bpS('#111827',5,_bpC(42,34,2.5)),_bpS('#111827',5,_bpC(58,34,2.5)),_bpS('#f97316',6,[[44,42],[56,42],[50,50],[44,42]]),_bpS('#f97316',7,[[38,90],[46,90]]),_bpS('#f97316',7,[[54,90],[62,90]])],
dinosaur:[_bpS('#16a34a',6,[[16,76],[22,50],[44,38],[66,34],[84,22],[90,32],[74,44],[70,64],[76,84],[62,84],[56,68],[38,70],[34,84],[22,84],[16,76]],['#bbf7d0',50,58]),_bpS('#111827',5,_bpC(82,30,2.5)),_bpS('#15803d',6,[[36,40],[42,28],[50,38]]),_bpS('#15803d',6,[[52,36],[58,24],[64,34]])],
giraffe:[_bpS('#f59e0b',7,[[58,84],[60,40],[74,18],[88,24],[76,44],[72,84]],['#fde68a',66,55]),_bpS('#b45309',6,_bpC(64,58,6)),_bpS('#b45309',6,_bpC(70,36,5)),_bpS('#111827',5,_bpC(82,26,2.5)),_bpS('#92400e',6,[[76,18],[74,8]]),_bpS('#92400e',6,[[84,20],[86,10]]),_bpS('#f59e0b',6,_bpE(42,66,22,16),['#fde68a',42,66]),_bpS('#f59e0b',7,[[30,78],[30,92]]),_bpS('#f59e0b',7,[[54,78],[54,92]])],
kangaroo:[_bpS('#b45309',6,_bpE(46,60,22,26),['#fcd34d',46,60]),_bpS('#b45309',6,_bpC(62,28,13)),_bpS('#b45309',5,_bpE(54,12,5,11)),_bpS('#b45309',5,_bpE(70,12,5,11)),_bpS('#111827',5,_bpC(66,26,2.5)),_bpS('#92400e',5,_bpE(46,66,13,15)),_bpS('#b45309',8,[[30,78],[10,90]]),_bpS('#b45309',7,[[52,84],[66,90]])],
octopus:[_bpS('#9333ea',6,_bpA(50,58,28,Math.PI,Math.PI*2).concat([[78,58],[22,58]]),['#e9d5ff',50,44]),_bpS('#111827',5,_bpC(41,46,3)),_bpS('#111827',5,_bpC(59,46,3))].concat([28,40,52,64,76].map(x=>_bpS('#9333ea',7,[[x,58],[x-6,74],[x+4,86]]))),
shark:[_bpS('#64748b',6,[[8,54],[36,36],[70,38],[92,54],[70,70],[36,72],[8,54]],['#cbd5e1',50,54]),_bpS('#64748b',6,[[46,38],[56,20],[64,38]]),_bpS('#64748b',6,[[12,54],[4,38],[20,44]]),_bpS('#111827',5,_bpC(76,50,3)),_bpS('#f8fafc',4,[[78,62],[82,56],[86,62]])],
whale:[_bpS('#2563eb',6,[[14,58],[34,38],[68,36],[86,50],[80,68],[40,74],[20,68],[14,58]],['#bfdbfe',50,56]),_bpS('#2563eb',6,[[16,56],[4,42],[8,64],[16,56]]),_bpS('#111827',5,_bpC(72,52,3)),_bpS('#38bdf8',5,_bpA(50,30,10,3.6,5.8)),_bpS('#38bdf8',5,_bpA(62,28,8,3.6,5.8))],
dolphin:[_bpS('#38bdf8',6,[[12,62],[34,38],[64,32],[88,44],[78,54],[52,58],[34,72],[18,72],[12,62]],['#bae6fd',50,52]),_bpS('#0284c7',6,[[48,36],[56,22],[62,36]]),_bpS('#111827',5,_bpC(74,46,3)),_bpS('#0284c7',6,[[14,62],[4,50],[6,72],[14,62]])],
cactus:[_bpS('#16a34a',9,[[50,90],[50,24]]),_bpS('#16a34a',8,[[50,52],[34,52],[34,34]]),_bpS('#16a34a',8,[[50,62],[66,62],[66,42]]),_bpS('#ec4899',6,_bpC(50,16,6)),_bpS('#b45309',6,_bpR(34,88,32,8))],
mushroom:[_bpS('#dc2626',6,_bpA(50,52,34,Math.PI,Math.PI*2).concat([[84,52],[16,52]]),['#fecaca',50,40]),_bpS('#f8fafc',6,_bpC(36,38,5)),_bpS('#f8fafc',6,_bpC(60,32,6)),_bpS('#d6a05a',6,[[40,52],[42,82],[58,82],[60,52]],['#fef3c7',50,68])],
key:[_bpS('#f59e0b',7,_bpC(34,50,20)),_bpS('#f59e0b',8,[[50,50],[88,50]]),_bpS('#f59e0b',7,[[74,50],[74,66]]),_bpS('#f59e0b',7,[[88,50],[88,70]])],
phone:[_bpS('#111827',6,_bpR(34,10,32,80),['#d1d5db',50,50]),_bpS('#38bdf8',5,_bpR(39,20,22,54),['#bae6fd',50,47]),_bpS('#111827',5,_bpC(50,82,3))],
book:[_bpS('#2563eb',6,[[50,24],[34,16],[18,20],[18,80],[34,76],[50,84],[66,76],[82,80],[82,20],[66,16],[50,24]],['#bfdbfe',50,50]),_bpS('#1d4ed8',5,[[50,24],[50,84]]),_bpS('#64748b',4,[[26,34],[42,32]]),_bpS('#64748b',4,[[58,32],[74,34]])],
cup:[_bpS('#dc2626',6,[[28,30],[34,82],[66,82],[72,30],[28,30]],['#fecaca',50,56]),_bpS('#dc2626',6,_bpA(76,52,13,-1.4,1.4)),_bpS('#92400e',6,[[30,38],[70,38]])],
hat:[_bpS('#111827',6,_bpR(34,22,32,36),['#4b5563',50,40]),_bpS('#111827',8,[[16,62],[84,62]]),_bpS('#dc2626',8,[[34,52],[66,52]])],
shoe:[_bpS('#dc2626',6,[[18,70],[18,44],[34,44],[48,58],[78,62],[84,70],[84,78],[18,78],[18,70]],['#fecaca',50,68]),_bpS('#f8fafc',6,[[18,78],[84,78]]),_bpS('#111827',4,[[36,50],[46,58]]),_bpS('#111827',4,[[44,52],[54,60]])],
egg:[_bpS('#f59e0b',6,_bpE(50,54,26,36),['#fff7ed',50,54]),_bpS('#f97316',6,_bpC(50,60,13),['#fed7aa',50,60])],
chair:[_bpS('#92400e',7,[[34,14],[34,58],[70,58]]),_bpS('#92400e',7,[[34,34],[62,34],[62,58]]),_bpS('#b45309',8,[[30,58],[74,58]]),_bpS('#92400e',7,[[36,58],[36,86]]),_bpS('#92400e',7,[[68,58],[68,86]])],
table:[_bpS('#92400e',8,[[14,40],[86,40]]),_bpS('#92400e',7,[[24,40],[24,84]]),_bpS('#92400e',7,[[76,40],[76,84]]),_bpS('#b45309',5,[[24,66],[76,66]])],
door:[_bpS('#92400e',6,_bpR(32,12,38,78),['#d6a05a',51,51]),_bpS('#78350f',4,_bpR(39,22,24,26)),_bpS('#f59e0b',6,_bpC(63,54,3.5))],
window:[_bpS('#92400e',6,_bpR(24,16,52,68),['#bae6fd',50,50]),_bpS('#92400e',5,[[50,16],[50,84]]),_bpS('#92400e',5,[[24,50],[76,50]]),_bpS('#f59e0b',5,_bpC(66,30,6))],
glasses:[_bpS('#111827',6,_bpC(32,52,16)),_bpS('#111827',6,_bpC(68,52,16)),_bpS('#111827',6,[[48,48],[52,48]]),_bpS('#111827',5,[[16,48],[6,38]]),_bpS('#111827',5,[[84,48],[94,38]])],
kite:[_bpS('#dc2626',6,[[50,6],[72,30],[78,42],[50,74],[22,42],[28,30],[50,6]],['#fecaca',50,40]),_bpS('#f59e0b',5,[[22,42],[78,42]]),_bpS('#2563eb',5,[[50,6],[50,74]]),_bpS('#111827',4,[[50,74],[42,84],[54,90],[44,97]]),_bpS('#ec4899',6,[[42,84],[34,80],[36,90],[42,84]]),_bpS('#16a34a',6,[[54,90],[62,86],[60,96],[54,90]]),_bpS('#111827',3,[[50,42],[78,88]]),_bpS('#92400e',5,_bpR(76,86,10,8))],
lamp:[_bpS('#f59e0b',6,[[36,16],[64,16],[74,44],[26,44],[36,16]],['#fde68a',50,30]),_bpS('#111827',6,[[50,44],[50,80]]),_bpS('#111827',7,[[34,84],[66,84]])],
tv:[_bpS('#111827',6,_bpR(16,26,68,46),['#bae6fd',50,49]),_bpS('#111827',5,[[38,26],[28,10]]),_bpS('#111827',5,[[62,26],[72,10]]),_bpS('#111827',6,[[36,84],[64,84]])],
television:null,
grapes:[_bpS('#9333ea',6,_bpC(38,44,11),['#e9d5ff',38,44]),_bpS('#9333ea',6,_bpC(60,44,11)),_bpS('#9333ea',6,_bpC(49,60,11)),_bpS('#9333ea',6,_bpC(36,64,10)),_bpS('#9333ea',6,_bpC(62,64,10)),_bpS('#9333ea',6,_bpC(49,80,10)),_bpS('#92400e',6,[[50,34],[56,20]]),_bpS('#16a34a',5,_bpE(66,22,11,6))],
carrot:[_bpS('#f97316',6,[[36,34],[64,34],[50,88],[36,34]],['#fed7aa',50,52]),_bpS('#16a34a',6,[[50,34],[40,14]]),_bpS('#16a34a',6,[[50,34],[52,12]]),_bpS('#16a34a',6,[[50,34],[64,16]]),_bpS('#ea580c',4,[[42,50],[56,50]]),_bpS('#ea580c',4,[[46,66],[54,66]])],
tomato:[_bpS('#dc2626',6,_bpC(50,58,30),['#fecaca',50,58]),_bpS('#16a34a',6,[[50,30],[38,18],[48,28],[54,14],[58,28],[68,20],[56,32]])],
cookie:[_bpS('#b45309',6,_bpC(50,50,34),['#fcd34d',50,50]),_bpS('#78350f',7,_bpC(38,40,4)),_bpS('#78350f',7,_bpC(60,36,4)),_bpS('#78350f',7,_bpC(50,58,4)),_bpS('#78350f',7,_bpC(66,62,4)),_bpS('#78350f',7,_bpC(34,64,4))],
donut:[_bpS('#ec4899',6,_bpC(50,50,34),['#fbcfe8',50,50]),_bpS('#b45309',6,_bpC(50,50,13),['#ffffff',50,50]),_bpS('#2563eb',5,[[34,34],[42,38]]),_bpS('#16a34a',5,[[62,32],[68,40]]),_bpS('#dc2626',5,[[64,66],[72,62]])],
candle:[_bpS('#f59e0b',6,_bpR(38,40,24,46),['#fef3c7',50,63]),_bpS('#f97316',6,_bpE(50,26,7,13),['#fed7aa',50,26]),_bpS('#111827',4,[[50,40],[50,34]])],
crown2:null,
lighthouse:[_bpS('#dc2626',6,[[40,88],[44,30],[56,30],[60,88],[40,88]],['#fee2e2',50,60]),_bpS('#f8fafc',8,[[43,52],[57,52]]),_bpS('#f8fafc',8,[[42,70],[58,70]]),_bpS('#111827',6,_bpR(42,18,16,14)),_bpS('#f59e0b',6,_bpC(50,25,5)),_bpS('#f59e0b',5,[[58,25],[86,14]]),_bpS('#f59e0b',5,[[58,25],[86,36]]),_bpS('#0284c7',5,_bpA(28,94,14,3.4,6)),_bpS('#0284c7',5,_bpA(66,94,14,3.4,6))],
volcano:[_bpS('#6b7280',6,[[14,86],[40,34],[60,34],[86,86],[14,86]],['#d1d5db',50,68]),_bpS('#dc2626',7,[[40,34],[46,52],[52,40],[58,54],[60,34]]),_bpS('#f97316',6,_bpC(50,22,8)),_bpS('#9ca3af',6,_bpC(38,14,7)),_bpS('#9ca3af',6,_bpC(62,12,9))],
helicopter:[_bpS('#2563eb',6,_bpE(44,56,28,17),['#bfdbfe',44,56]),_bpS('#111827',6,[[70,52],[92,44]]),_bpS('#111827',5,[[92,34],[92,56]]),_bpS('#111827',6,[[16,28],[76,28]]),_bpS('#111827',5,[[46,28],[46,42]]),_bpS('#38bdf8',5,_bpE(30,54,11,12)),_bpS('#111827',5,[[30,76],[62,76]])],
submarine:[_bpS('#eab308',6,_bpE(50,58,38,17),['#fef08a',50,58]),_bpS('#ca8a04',6,_bpR(42,32,20,14)),_bpS('#111827',5,_bpC(34,58,5)),_bpS('#111827',5,_bpC(52,58,5)),_bpS('#111827',5,_bpC(70,58,5)),_bpS('#0284c7',5,_bpA(30,90,13,3.4,6)),_bpS('#0284c7',5,_bpA(64,90,13,3.4,6))],
telescope:[_bpS('#2563eb',11,[[28,62],[72,28]]),_bpS('#1d4ed8',7,[[66,22],[80,34]]),_bpS('#111827',6,[[42,52],[30,86]]),_bpS('#111827',6,[[42,52],[56,86]]),_bpS('#f59e0b',5,[[78,12],[82,20],[90,20],[84,26],[86,34],[78,29],[70,34],[72,26],[66,20],[74,20],[78,12]])],
pumpkin:[_bpS('#f97316',6,_bpE(50,58,34,28),['#fed7aa',50,58]),_bpS('#ea580c',4,_bpE(50,58,18,28)),_bpS('#16a34a',7,[[50,32],[54,18],[64,20]]),_bpS('#111827',5,[[36,52],[44,44],[46,56],[36,52]]),_bpS('#111827',5,[[64,52],[56,44],[54,56],[64,52]]),_bpS('#111827',5,[[36,68],[46,76],[56,68],[66,74]])],
snowflake:[0,60,120].map(a=>{const r=a*Math.PI/180;return _bpS('#38bdf8',6,[[50-Math.cos(r)*36,50-Math.sin(r)*36],[50+Math.cos(r)*36,50+Math.sin(r)*36]])}).concat([_bpS('#0284c7',5,_bpC(50,50,8))]),
anchor:[_bpS('#475569',7,_bpC(50,18,8)),_bpS('#475569',7,[[50,26],[50,84]]),_bpS('#475569',7,[[32,40],[68,40]]),_bpS('#475569',7,_bpA(50,62,30,0.2,2.9)),_bpS('#475569',6,[[20,66],[14,80],[28,78]]),_bpS('#475569',6,[[80,66],[86,80],[72,78]])],
diamond:[_bpS('#38bdf8',6,[[28,26],[72,26],[86,44],[50,84],[14,44],[28,26]],['#e0f2fe',50,50]),_bpS('#0284c7',4,[[14,44],[86,44]]),_bpS('#0284c7',4,[[28,26],[40,44],[50,84]]),_bpS('#0284c7',4,[[72,26],[60,44],[50,84]])],
feather:[_bpS('#38bdf8',6,[[66,12],[84,30],[72,62],[40,84],[28,86],[36,54],[66,12]],['#e0f2fe',56,48]),_bpS('#0284c7',5,[[34,84],[70,24]])],
leaf:[_bpS('#16a34a',6,[[24,78],[28,38],[58,16],[84,18],[80,52],[52,78],[24,78]],['#bbf7d0',54,48]),_bpS('#15803d',5,[[26,80],[76,24]])],
shell:[_bpS('#f59e0b',6,_bpA(50,74,34,Math.PI,Math.PI*2).concat([[84,74],[16,74]]),['#fef3c7',50,58]),_bpS('#d97706',4,[[50,74],[50,40]]),_bpS('#d97706',4,[[50,74],[28,50]]),_bpS('#d97706',4,[[50,74],[72,50]])],
snail:[_bpS('#f59e0b',6,_bpC(38,52,26),['#fde68a',38,52]),_bpS('#b45309',5,_bpC(38,52,15)),_bpS('#b45309',5,_bpC(38,52,6)),_bpS('#84cc16',7,[[58,72],[84,72],[88,50]]),_bpS('#65a30d',5,[[86,50],[92,34]]),_bpS('#65a30d',5,[[80,50],[78,32]]),_bpS('#111827',5,_bpC(93,32,3)),_bpS('#111827',5,_bpC(77,30,3))],
owl:[_bpS('#92400e',6,_bpE(50,54,28,34),['#d6a05a',50,54]),_bpS('#f8fafc',6,_bpC(39,42,11)),_bpS('#f8fafc',6,_bpC(61,42,11)),_bpS('#111827',6,_bpC(39,42,4)),_bpS('#111827',6,_bpC(61,42,4)),_bpS('#f59e0b',6,[[44,56],[56,56],[50,64],[44,56]]),_bpS('#78350f',5,_bpE(50,74,14,10))],
bird:[_bpS('#38bdf8',6,_bpE(48,58,28,20),['#bae6fd',48,58]),_bpS('#38bdf8',6,_bpC(72,40,14),['#bae6fd',72,40]),_bpS('#f59e0b',6,[[84,40],[97,46],[84,52],[84,40]]),_bpS('#111827',5,_bpC(76,36,2.5)),_bpS('#0284c7',5,_bpE(44,58,16,10)),_bpS('#f59e0b',5,[[42,78],[42,88]]),_bpS('#f59e0b',5,[[56,78],[56,88]])],
parrot:[_bpS('#16a34a',6,_bpE(50,56,22,32),['#bbf7d0',50,56]),_bpS('#dc2626',6,_bpC(50,28,16)),_bpS('#f59e0b',6,[[62,28],[78,36],[62,44],[62,28]]),_bpS('#111827',5,_bpC(54,24,2.5)),_bpS('#2563eb',7,[[44,84],[38,96]]),_bpS('#2563eb',7,[[56,84],[54,96]])],
monkey:[_bpS('#92400e',6,_bpC(50,54,27),['#d6a05a',50,54]),_bpS('#92400e',6,_bpC(22,50,9)),_bpS('#92400e',6,_bpC(78,50,9)),_bpS('#fcd34d',5,_bpE(50,62,16,13)),_bpS('#111827',5,_bpC(41,48,2.5)),_bpS('#111827',5,_bpC(59,48,2.5)),_bpS('#92400e',5,_bpA(50,62,9,0.3,2.8))],
zebra:[_bpS('#111827',6,_bpE(46,56,30,18),['#f8fafc',46,56]),_bpS('#111827',7,[[68,48],[82,26],[92,34],[80,56]]),_bpS('#111827',6,[[36,40],[34,72]]),_bpS('#111827',6,[[50,38],[48,74]]),_bpS('#111827',6,[[62,42],[60,72]]),_bpS('#111827',5,_bpC(84,34,2.5)),_bpS('#111827',7,[[28,68],[28,88]]),_bpS('#111827',7,[[62,68],[62,88]])],
bus:[_bpS('#f59e0b',6,_bpR(14,30,72,40),['#fde68a',50,50]),_bpS('#38bdf8',5,_bpR(20,38,14,14)),_bpS('#38bdf8',5,_bpR(40,38,14,14)),_bpS('#38bdf8',5,_bpR(60,38,14,14)),_bpS('#111827',6,_bpC(30,74,8)),_bpS('#111827',6,_bpC(70,74,8))],
truck:[_bpS('#2563eb',6,_bpR(10,34,46,34),['#bfdbfe',33,51]),_bpS('#dc2626',6,[[56,44],[74,44],[88,58],[88,68],[56,68],[56,44]],['#fecaca',72,58]),_bpS('#38bdf8',5,_bpR(62,48,14,12)),_bpS('#111827',6,_bpC(28,72,8)),_bpS('#111827',6,_bpC(72,72,8))],
firetruck:null,
ambulance:null,
school:[_bpS('#dc2626',6,_bpR(24,44,52,42),['#fee2e2',50,65]),_bpS('#92400e',7,[[18,44],[50,22],[82,44]]),_bpS('#78350f',5,_bpR(44,64,13,22)),_bpS('#38bdf8',4,_bpR(30,52,10,10)),_bpS('#38bdf8',4,_bpR(61,52,10,10)),_bpS('#111827',4,[[50,22],[50,10]]),_bpS('#dc2626',4,[[50,10],[62,14],[50,18]])],
hospital:[_bpS('#64748b',6,_bpR(26,26,48,62),['#f1f5f9',50,57]),_bpS('#dc2626',9,[[50,36],[50,58]]),_bpS('#dc2626',9,[[39,47],[61,47]]),_bpS('#38bdf8',4,_bpR(34,66,10,10)),_bpS('#38bdf8',4,_bpR(57,66,10,10)),_bpS('#78350f',5,_bpR(45,74,11,14))],
tent:[_bpS('#f97316',6,[[50,18],[88,84],[12,84],[50,18]],['#fed7aa',50,62]),_bpS('#92400e',5,[[50,48],[66,84],[34,84],[50,48]],['#78350f',50,72])],
igloo:[_bpS('#38bdf8',6,_bpA(50,80,38,Math.PI,Math.PI*2).concat([[88,80],[12,80]]),['#e0f2fe',50,62]),_bpS('#0284c7',4,_bpA(50,80,24,Math.PI,Math.PI*2)),_bpS('#0284c7',5,_bpA(50,80,11,Math.PI,Math.PI*2).concat([[61,80],[39,80]]))],
pyramid:[_bpS('#d97706',6,[[50,16],[90,84],[10,84],[50,16]],['#fde68a',50,64]),_bpS('#b45309',5,[[50,16],[62,84]]),_bpS('#f59e0b',5,_bpC(84,20,8))],
windmill:[_bpS('#92400e',6,[[40,88],[46,44],[54,44],[60,88],[40,88]],['#d6a05a',50,68]),_bpS('#dc2626',6,[[50,40],[50,10],[62,16],[50,40]]),_bpS('#dc2626',6,[[50,40],[80,40],[74,52],[50,40]]),_bpS('#dc2626',6,[[50,40],[50,70],[38,64],[50,40]]),_bpS('#dc2626',6,[[50,40],[20,40],[26,28],[50,40]])],
trafficlight:[_bpS('#111827',6,_bpR(38,14,24,58),['#374151',50,43]),_bpS('#dc2626',6,_bpC(50,28,8),['#fecaca',50,28]),_bpS('#f59e0b',6,_bpC(50,46,8),['#fde68a',50,46]),_bpS('#16a34a',6,_bpC(50,64,8),['#bbf7d0',50,64]),_bpS('#111827',7,[[50,72],[50,90]])],
sword:[_bpS('#94a3b8',8,[[30,70],[76,24]]),_bpS('#cbd5e1',5,[[76,24],[88,12],[84,30]]),_bpS('#f59e0b',7,[[24,58],[42,76]]),_bpS('#92400e',8,[[30,70],[16,84]])],
wand:[_bpS('#92400e',7,[[24,84],[66,42]]),_bpS('#f59e0b',6,[[74,14],[79,28],[94,28],[82,37],[86,52],[74,43],[62,52],[66,37],[54,28],[69,28],[74,14]],['#fde68a',74,34])],
wizardhat:[_bpS('#6d28d9',6,[[50,8],[68,62],[32,62],[50,8]],['#ddd6fe',50,44]),_bpS('#4c1d95',8,[[16,70],[84,70]]),_bpS('#f59e0b',5,[[46,36],[50,44],[58,44],[52,50],[54,58],[46,52],[38,58],[40,50],[34,44],[42,44],[46,36]])],
witchhat:null,
unicorn:[_bpS('#ec4899',6,_bpE(46,58,28,19),['#fbcfe8',46,58]),_bpS('#ec4899',7,[[66,50],[82,28],[92,38],[78,58]]),_bpS('#f59e0b',6,[[84,30],[90,10],[94,32]]),_bpS('#9333ea',7,[[70,44],[76,24]]),_bpS('#111827',5,_bpC(84,40,2.5)),_bpS('#ec4899',7,[[30,72],[30,90]]),_bpS('#ec4899',7,[[60,72],[60,90]]),_bpS('#38bdf8',7,[[20,50],[12,74]])],
dragon:[_bpS('#16a34a',6,_bpE(46,60,28,19),['#bbf7d0',46,60]),_bpS('#16a34a',7,[[66,52],[84,32],[94,42],[78,60]]),_bpS('#dc2626',6,[[40,44],[26,20],[52,30],[48,46]]),_bpS('#f59e0b',6,[[84,34],[88,22]]),_bpS('#111827',5,_bpC(86,42,2.5)),_bpS('#f97316',6,[[92,48],[100,52],[92,56]]),_bpS('#16a34a',8,[[20,62],[6,76]])],
mermaid:[_bpS('#f9a8d4',6,_bpC(50,26,13),['#fde68a',50,26]),_bpS('#dc2626',7,_bpA(50,28,17,2.8,6.0)),_bpS('#f9a8d4',7,[[50,40],[50,58]]),_bpS('#14b8a6',7,[[50,58],[42,80],[28,90],[44,92],[54,82],[70,90],[58,74],[50,58]],['#99f6e4',50,76])],
superhero:[_bpS('#dc2626',7,[[36,30],[16,84],[42,74]]),_bpS('#2563eb',6,_bpC(52,26,13),['#fcd34d',52,26]),_bpS('#2563eb',8,[[52,40],[52,66]]),_bpS('#2563eb',7,[[52,48],[76,34]]),_bpS('#2563eb',7,[[52,48],[32,62]]),_bpS('#dc2626',7,[[52,66],[40,88]]),_bpS('#dc2626',7,[[52,66],[66,88]]),_bpS('#f59e0b',5,_bpC(52,52,7))],
pirate:[_bpS('#fcd34d',6,_bpC(50,52,26),['#fef3c7',50,52]),_bpS('#111827',7,_bpA(50,42,28,Math.PI,Math.PI*2).concat([[78,42],[22,42]])),_bpS('#f8fafc',5,_bpC(50,30,6)),_bpS('#111827',6,_bpC(40,52,6),['#111827',40,52]),_bpS('#111827',5,_bpC(61,52,2.5)),_bpS('#92400e',6,_bpA(50,64,13,0.3,2.8))],
astronaut:[_bpS('#94a3b8',6,_bpC(50,34,22),['#e2e8f0',50,34]),_bpS('#38bdf8',5,_bpE(50,36,14,11),['#bae6fd',50,36]),_bpS('#94a3b8',7,[[50,58],[50,76]]),_bpS('#94a3b8',7,[[50,64],[28,54]]),_bpS('#94a3b8',7,[[50,64],[74,50]]),_bpS('#64748b',7,[[50,76],[38,92]]),_bpS('#64748b',7,[[50,76],[64,92]]),_bpS('#dc2626',5,_bpR(44,62,12,10))],
vampire:[_bpS('#f8fafc',6,_bpC(50,48,25),['#f1f5f9',50,48]),_bpS('#111827',7,_bpA(50,40,27,Math.PI,Math.PI*2)),_bpS('#dc2626',6,_bpC(41,46,3)),_bpS('#dc2626',6,_bpC(59,46,3)),_bpS('#111827',5,_bpA(50,58,12,0.3,2.8)),_bpS('#f8fafc',5,[[43,66],[46,76],[50,66]]),_bpS('#f8fafc',5,[[57,66],[54,76],[50,66]]),_bpS('#7f1d1d',7,[[28,70],[18,92],[40,80]]),_bpS('#7f1d1d',7,[[72,70],[82,92],[60,80]])],
zombie:[_bpS('#84cc16',6,_bpC(50,44,24),['#d9f99d',50,44]),_bpS('#111827',6,_bpC(41,42,3)),_bpS('#111827',6,_bpC(59,42,3)),_bpS('#365314',5,[[40,60],[60,58]]),_bpS('#65a30d',8,[[50,68],[50,84]]),_bpS('#65a30d',7,[[50,72],[26,62]]),_bpS('#65a30d',7,[[50,72],[76,64]])],
fire:[_bpS('#f97316',7,[[50,8],[66,36],[78,54],[68,80],[50,88],[32,80],[22,54],[36,34],[42,52],[50,8]],['#fed7aa',50,58]),_bpS('#f59e0b',6,[[50,44],[62,62],[54,80],[42,78],[38,60],[50,44]],['#fde68a',50,66])],
snow:[_bpS('#38bdf8',6,_bpC(50,50,7))].concat([0,60,120].map(a=>{const r=a*Math.PI/180;return _bpS('#38bdf8',6,[[50-Math.cos(r)*36,50-Math.sin(r)*36],[50+Math.cos(r)*36,50+Math.sin(r)*36]])})),
rain:[_bpS('#64748b',6,[[24,44],[20,32],[34,24],[46,14],[62,16],[72,26],[84,32],[80,44],[24,44]],['#cbd5e1',52,34])].concat([30,46,62,78].map(x=>_bpS('#0284c7',6,[[x,56],[x-6,74]]))),
lightning:[_bpS('#f59e0b',7,[[56,6],[28,52],[46,52],[38,94],[74,42],[54,42],[70,6],[56,6]],['#fde68a',50,48])],
waterfall:[_bpS('#6b7280',6,[[14,88],[20,30],[38,30],[38,88]]),_bpS('#6b7280',6,[[86,88],[80,30],[62,30],[62,88]]),_bpS('#38bdf8',7,[[44,30],[44,82]]),_bpS('#0284c7',7,[[52,30],[52,86]]),_bpS('#38bdf8',7,[[60,30],[60,82]]),_bpS('#bae6fd',6,_bpE(52,90,24,7))],
beach:[_bpS('#f59e0b',6,_bpC(80,20,12),['#fde68a',80,20]),_bpS('#0284c7',7,_bpA(30,58,16,3.4,6)),_bpS('#0284c7',7,_bpA(62,58,16,3.4,6)),_bpS('#f59e0b',7,_bpA(50,96,44,Math.PI,Math.PI*2)),_bpS('#dc2626',6,_bpA(30,72,20,Math.PI,Math.PI*2)),_bpS('#111827',5,[[30,72],[30,88]])],
island:[_bpS('#f59e0b',6,_bpE(50,78,38,12),['#fde68a',50,78]),_bpS('#92400e',7,[[50,72],[54,40]]),_bpS('#16a34a',7,_bpA(54,40,22,3.6,5.6)),_bpS('#16a34a',7,_bpA(54,40,22,3.9,0.2)),_bpS('#0284c7',5,_bpA(26,94,13,3.4,6)),_bpS('#0284c7',5,_bpA(66,94,13,3.4,6))],
garden:[_bpS('#16a34a',7,[[10,86],[90,86]]),_bpS('#ec4899',6,_bpC(28,58,10)),_bpS('#16a34a',5,[[28,68],[28,86]]),_bpS('#f59e0b',6,_bpC(52,48,11)),_bpS('#16a34a',5,[[52,59],[52,86]]),_bpS('#9333ea',6,_bpC(76,58,10)),_bpS('#16a34a',5,[[76,68],[76,86]]),_bpS('#f59e0b',5,_bpC(86,18,9))],
forest:[_bpS('#16a34a',6,[[28,16],[44,52],[12,52],[28,16]],['#bbf7d0',28,42]),_bpS('#92400e',7,[[28,52],[28,72]]),_bpS('#15803d',6,[[62,8],[82,52],[42,52],[62,8]],['#86efac',62,40]),_bpS('#92400e',7,[[62,52],[62,76]]),_bpS('#16a34a',7,[[8,86],[92,86]])],
christmastree:[_bpS('#16a34a',6,[[50,12],[72,48],[28,48],[50,12]],['#bbf7d0',50,38]),_bpS('#15803d',6,[[50,34],[80,72],[20,72],[50,34]]),_bpS('#92400e',8,[[50,72],[50,88]]),_bpS('#f59e0b',5,[[50,4],[53,12],[61,12],[55,17],[57,25],[50,20],[43,25],[45,17],[39,12],[47,12],[50,4]]),_bpS('#dc2626',6,_bpC(42,52,4)),_bpS('#2563eb',6,_bpC(60,60,4)),_bpS('#ec4899',6,_bpC(50,68,4))],
skateboard:[_bpS('#dc2626',8,_bpA(50,62,38,0.15,2.99)),_bpS('#111827',6,_bpC(32,76,7)),_bpS('#111827',6,_bpC(68,76,7)),_bpS('#f59e0b',5,[[24,54],[76,54]])],
surfboard:[_bpS('#38bdf8',6,_bpE(50,50,16,42),['#bae6fd',50,50]),_bpS('#dc2626',6,[[50,10],[50,90]]),_bpS('#f59e0b',5,_bpA(50,50,11,0,Math.PI))],
basketball:[_bpS('#f97316',6,_bpC(50,50,34),['#fed7aa',50,50]),_bpS('#7c2d12',4,[[16,50],[84,50]]),_bpS('#7c2d12',4,[[50,16],[50,84]]),_bpS('#7c2d12',4,_bpA(24,50,26,-1.2,1.2)),_bpS('#7c2d12',4,_bpA(76,50,26,1.9,4.4))],
football:[_bpS('#92400e',6,_bpE(50,50,38,22),['#d6a05a',50,50]),_bpS('#f8fafc',5,[[40,50],[60,50]]),_bpS('#f8fafc',4,[[46,44],[46,56]]),_bpS('#f8fafc',4,[[54,44],[54,56]])],
soccerball:null,
tennis:[_bpS('#84cc16',6,_bpC(50,50,34),['#d9f99d',50,50]),_bpS('#f8fafc',5,_bpA(24,50,26,-1.2,1.2)),_bpS('#f8fafc',5,_bpA(76,50,26,1.9,4.4))],
baseball:[_bpS('#dc2626',6,_bpC(50,50,34),['#f8fafc',50,50]),_bpS('#dc2626',4,_bpA(24,50,26,-1.2,1.2)),_bpS('#dc2626',4,_bpA(76,50,26,1.9,4.4))],
golf:[_bpS('#16a34a',7,[[8,84],[92,84]]),_bpS('#111827',5,[[62,84],[62,34]]),_bpS('#dc2626',6,[[62,34],[82,42],[62,50],[62,34]],['#fecaca',68,42]),_bpS('#111827',5,_bpC(38,76,7),['#ffffff',38,76])],
trophy:[_bpS('#f59e0b',6,[[32,18],[68,18],[64,52],[36,52],[32,18]],['#fde68a',50,36]),_bpS('#d97706',6,_bpA(30,34,14,1.4,4.4)),_bpS('#d97706',6,_bpA(70,34,14,-1.3,1.7)),_bpS('#92400e',7,[[50,52],[50,70]]),_bpS('#78350f',8,[[34,76],[66,76]]),_bpS('#f59e0b',5,[[50,28],[54,38],[64,38],[56,44],[59,54],[50,47],[41,54],[44,44],[36,38],[46,38],[50,28]])],
medal:[_bpS('#dc2626',8,[[40,12],[50,42]]),_bpS('#2563eb',8,[[60,12],[50,42]]),_bpS('#f59e0b',6,_bpC(50,64,24),['#fde68a',50,64]),_bpS('#d97706',5,[[50,50],[55,61],[67,61],[57,68],[61,80],[50,72],[39,80],[43,68],[33,61],[45,61],[50,50]])],
gift:[_bpS('#dc2626',6,_bpR(24,42,52,44),['#fecaca',50,64]),_bpS('#b91c1c',6,_bpR(18,30,64,14)),_bpS('#f59e0b',7,[[50,30],[50,86]]),_bpS('#f59e0b',5,_bpE(40,22,11,7)),_bpS('#f59e0b',5,_bpE(60,22,11,7))],
present:null,
piano:[_bpS('#111827',6,_bpR(14,38,72,34),['#374151',50,55]),_bpS('#f8fafc',5,_bpR(20,52,60,16),['#ffffff',50,60])].concat([30,40,50,60,70].map(x=>_bpS('#111827',5,[[x,52],[x,68]]))),
drum:[_bpS('#dc2626',6,_bpE(50,34,32,12),['#fecaca',50,34]),_bpS('#dc2626',6,[[18,34],[18,72],[82,72],[82,34]]),_bpS('#f59e0b',5,_bpE(50,72,32,10)),_bpS('#92400e',6,[[30,24],[52,8]]),_bpS('#92400e',6,[[72,24],[54,8]])],
violin:[_bpS('#b45309',6,_bpC(38,68,22),['#fcd34d',38,68]),_bpS('#92400e',6,_bpC(50,52,15)),_bpS('#78350f',8,[[58,42],[86,14]]),_bpS('#111827',4,[[42,62],[78,22]])],
trumpet:[_bpS('#f59e0b',7,[[16,58],[62,58]]),_bpS('#d97706',6,[[62,42],[88,30],[88,74],[62,62],[62,42]],['#fde68a',76,52]),_bpS('#b45309',6,_bpC(34,50,5)),_bpS('#b45309',6,_bpC(46,50,5))],
headphones:[_bpS('#111827',7,_bpA(50,58,34,Math.PI,Math.PI*2)),_bpS('#111827',6,_bpR(12,52,14,30),['#374151',19,67]),_bpS('#111827',6,_bpR(74,52,14,30),['#374151',81,67]),_bpS('#38bdf8',5,_bpR(17,60,5,14)),_bpS('#38bdf8',5,_bpR(78,60,5,14))],
computer:[_bpS('#111827',6,_bpR(18,22,64,44),['#bae6fd',50,44]),_bpS('#64748b',7,[[50,66],[50,78]]),_bpS('#64748b',7,[[34,82],[66,82]])],
laptop:[_bpS('#111827',6,_bpR(24,22,52,40),['#bae6fd',50,42]),_bpS('#64748b',7,[[16,74],[84,74],[76,62],[24,62],[16,74]])],
keyboard:[_bpS('#111827',6,_bpR(12,36,76,30),['#e2e8f0',50,51])].concat([24,36,48,60,72].map(x=>_bpS('#64748b',5,_bpR(x-4,42,8,8)))).concat([_bpS('#64748b',5,_bpR(34,56,32,7))]),
watch:[_bpS('#92400e',10,[[50,8],[50,30]]),_bpS('#92400e',10,[[50,70],[50,92]]),_bpS('#f59e0b',6,_bpC(50,50,22),['#fef3c7',50,50]),_bpS('#111827',5,[[50,50],[50,38]]),_bpS('#111827',5,[[50,50],[60,54]])],
ring:[_bpS('#f59e0b',7,_bpC(50,62,24)),_bpS('#38bdf8',6,[[38,34],[62,34],[70,46],[50,58],[30,46],[38,34]],['#e0f2fe',50,44])],
necklace:[_bpS('#f59e0b',5,_bpA(50,30,34,0.2,2.9)),_bpS('#dc2626',6,_bpC(50,68,11),['#fecaca',50,68])],
bag:[_bpS('#9333ea',6,_bpR(26,38,48,48),['#e9d5ff',50,62]),_bpS('#7e22ce',6,_bpA(50,38,16,Math.PI,Math.PI*2)),_bpS('#f59e0b',5,_bpC(50,60,6))],
backpack:[_bpS('#2563eb',6,_bpR(28,24,44,62),['#bfdbfe',50,55]),_bpS('#1d4ed8',5,_bpR(38,56,24,22)),_bpS('#111827',5,_bpA(50,24,12,Math.PI,Math.PI*2))],
box:[_bpS('#b45309',6,_bpR(22,36,56,48),['#fcd34d',50,60]),_bpS('#92400e',5,[[22,52],[78,52]]),_bpS('#92400e',5,[[50,36],[50,84]])],
pencil:[_bpS('#f59e0b',9,[[28,72],[72,28]]),_bpS('#fcd34d',6,[[72,28],[84,16],[88,32],[76,36]]),_bpS('#111827',5,_bpC(86,20,3)),_bpS('#ec4899',8,[[24,76],[32,68]])],
pen:[_bpS('#2563eb',8,[[28,72],[74,26]]),_bpS('#1d4ed8',6,[[74,26],[86,14],[88,30],[78,34]]),_bpS('#111827',5,[[24,76],[34,66]])],
scissors:[_bpS('#94a3b8',6,[[34,66],[76,24]]),_bpS('#94a3b8',6,[[66,66],[24,24]]),_bpS('#dc2626',6,_bpC(30,76,10)),_bpS('#dc2626',6,_bpC(70,76,10)),_bpS('#111827',5,_bpC(50,50,3))],
toothbrush:[_bpS('#38bdf8',8,[[24,84],[62,36]]),_bpS('#0284c7',6,_bpR(58,16,22,22)),_bpS('#f8fafc',5,[[64,16],[64,28]]),_bpS('#f8fafc',5,[[72,16],[72,28]])],
soap:[_bpS('#ec4899',6,_bpR(22,44,56,30),['#fbcfe8',50,59]),_bpS('#38bdf8',4,_bpC(34,34,7)),_bpS('#38bdf8',4,_bpC(54,26,9)),_bpS('#38bdf8',4,_bpC(72,36,6))],
shirt:[_bpS('#2563eb',6,[[38,20],[22,28],[14,46],[30,52],[30,84],[70,84],[70,52],[86,46],[78,28],[62,20],[50,30],[38,20]],['#bfdbfe',50,58])],
dress:[_bpS('#ec4899',6,[[40,16],[60,16],[56,42],[76,84],[24,84],[44,42],[40,16]],['#fbcfe8',50,58]),_bpS('#be185d',6,[[42,44],[58,44]])],
jacket:[_bpS('#16a34a',6,[[38,18],[20,28],[16,66],[30,66],[30,86],[70,86],[70,66],[84,66],[80,28],[62,18],[50,34],[38,18]],['#bbf7d0',50,58]),_bpS('#166534',5,[[50,34],[50,86]])],
gloves:[_bpS('#dc2626',6,[[34,88],[34,38],[42,38],[42,26],[50,26],[50,38],[58,38],[58,88],[34,88]],['#fecaca',46,62]),_bpS('#2563eb',6,[[62,88],[62,44],[70,44],[70,32],[78,32],[78,88],[62,88]])],
scarf:[_bpS('#9333ea',9,_bpA(50,38,26,0.2,2.9)),_bpS('#7e22ce',10,[[66,56],[70,88]]),_bpS('#f59e0b',5,[[62,76],[76,76]]),_bpS('#f59e0b',5,[[64,86],[78,86]])],
eye:[_bpS('#111827',6,[[10,50],[34,28],[66,28],[90,50],[66,72],[34,72],[10,50]],['#f8fafc',50,50]),_bpS('#2563eb',6,_bpC(50,50,14),['#bfdbfe',50,50]),_bpS('#111827',7,_bpC(50,50,6),['#111827',50,50])],
hand:[_bpS('#f59e0b',6,[[36,88],[36,44],[42,44],[42,24],[49,24],[49,42],[56,42],[56,20],[63,20],[63,44],[70,44],[70,30],[77,30],[77,62],[68,88],[36,88]],['#fde68a',56,64])],
smile:[_bpS('#f59e0b',6,_bpC(50,50,36),['#fef3c7',50,50]),_bpS('#111827',6,_bpC(38,42,3)),_bpS('#111827',6,_bpC(62,42,3)),_bpS('#b45309',6,_bpA(50,52,20,0.3,2.8))],
baby:[_bpS('#f9a8d4',6,_bpC(50,52,30),['#fdf2f8',50,52]),_bpS('#92400e',5,_bpA(50,26,10,3.4,6)),_bpS('#111827',6,_bpC(40,50,3)),_bpS('#111827',6,_bpC(60,50,3)),_bpS('#ec4899',5,_bpA(50,60,10,0.3,2.8)),_bpS('#38bdf8',6,_bpC(50,80,7))],
king:[_bpS('#fcd34d',6,_bpC(50,58,24),['#fef3c7',50,58]),_bpS('#f59e0b',6,[[28,36],[24,14],[42,28],[50,10],[58,28],[76,14],[72,36],[28,36]],['#fde68a',50,28]),_bpS('#111827',5,_bpC(42,56,2.5)),_bpS('#111827',5,_bpC(58,56,2.5)),_bpS('#92400e',6,_bpA(50,64,12,0.3,2.8))],
queen:[_bpS('#fcd34d',6,_bpC(50,58,24),['#fdf2f8',50,58]),_bpS('#ec4899',6,[[30,36],[28,16],[44,28],[50,12],[56,28],[72,16],[70,36],[30,36]],['#fbcfe8',50,28]),_bpS('#111827',5,_bpC(42,56,2.5)),_bpS('#111827',5,_bpC(58,56,2.5)),_bpS('#be185d',5,_bpA(50,64,10,0.3,2.8))],
orange:[_bpS('#f97316',6,_bpC(50,56,32),['#fed7aa',50,56]),_bpS('#92400e',6,[[50,26],[52,16]]),_bpS('#16a34a',5,_bpE(63,18,10,5),['#bbf7d0',63,18])],
lemon:[_bpS('#eab308',6,_bpE(50,52,36,24),['#fef08a',50,52]),_bpS('#16a34a',5,_bpE(66,28,10,5))],
mango:[_bpS('#f59e0b',6,[[50,26],[72,34],[76,60],[58,82],[34,78],[24,52],[34,30],[50,26]],['#fde68a',50,56]),_bpS('#16a34a',5,_bpE(62,20,11,5))],
watermelon:[_bpS('#16a34a',6,_bpA(50,36,40,0,Math.PI).concat([[10,36]]),['#dc2626',50,54]),_bpS('#111827',5,_bpC(36,54,2.5)),_bpS('#111827',5,_bpC(52,62,2.5)),_bpS('#111827',5,_bpC(66,50,2.5))],
pineapple:[_bpS('#f59e0b',6,_bpE(50,60,26,32),['#fde68a',50,60]),_bpS('#16a34a',6,[[50,30],[40,12]]),_bpS('#16a34a',6,[[50,30],[52,10]]),_bpS('#16a34a',6,[[50,30],[64,14]]),_bpS('#d97706',4,[[32,48],[68,72]]),_bpS('#d97706',4,[[68,48],[32,72]])],
strawberry:[_bpS('#dc2626',6,[[50,88],[26,58],[30,34],[50,28],[70,34],[74,58],[50,88]],['#fecaca',50,56]),_bpS('#16a34a',6,[[50,30],[36,18],[48,26],[54,14],[58,26],[68,18],[56,32]]),_bpS('#f8fafc',4,_bpC(42,50,2)),_bpS('#f8fafc',4,_bpC(58,58,2))],
cherry:[_bpS('#16a34a',5,[[62,16],[44,52]]),_bpS('#16a34a',5,[[62,16],[70,48]]),_bpS('#dc2626',6,_bpC(40,66,17),['#fecaca',40,66]),_bpS('#dc2626',6,_bpC(70,64,16),['#fecaca',70,64]),_bpS('#16a34a',5,_bpE(72,16,12,6))],
potato:[_bpS('#b45309',6,_bpE(50,54,34,26),['#fcd34d',50,54]),_bpS('#92400e',5,_bpC(38,46,3)),_bpS('#92400e',5,_bpC(60,62,3)),_bpS('#92400e',5,_bpC(66,42,2.5))],
onion:[_bpS('#9333ea',6,[[50,18],[72,40],[74,66],[58,86],[42,86],[26,66],[28,40],[50,18]],['#e9d5ff',50,58]),_bpS('#a855f7',4,_bpE(50,58,14,26)),_bpS('#16a34a',6,[[50,18],[46,6]]),_bpS('#16a34a',6,[[50,18],[58,8]])],
bread:[_bpS('#b45309',6,[[24,76],[24,44],[36,28],[64,28],[76,44],[76,76],[24,76]],['#fcd34d',50,56]),_bpS('#92400e',4,[[38,42],[46,50]]),_bpS('#92400e',4,[[54,42],[62,50]])],
candy:[_bpS('#ec4899',6,_bpC(50,50,20),['#fbcfe8',50,50]),_bpS('#9333ea',6,[[32,42],[14,30],[18,50],[14,70],[32,58]]),_bpS('#9333ea',6,[[68,42],[86,30],[82,50],[86,70],[68,58]]),_bpS('#f8fafc',5,_bpA(50,50,12,0.5,3.6))],
lollipop:[_bpS('#ec4899',6,_bpC(50,38,26),['#fbcfe8',50,38]),_bpS('#f8fafc',5,_bpA(50,38,16,0,4.5)),_bpS('#92400e',7,[[50,64],[50,92]])],
milk:[_bpS('#38bdf8',6,[[36,28],[64,28],[68,88],[32,88],[36,28]],['#e0f2fe',50,60]),_bpS('#0284c7',6,_bpR(42,14,16,14)),_bpS('#2563eb',5,_bpC(50,58,11))],
bottle:[_bpS('#16a34a',6,[[44,14],[56,14],[56,34],[68,48],[68,88],[32,88],[32,48],[44,34],[44,14]],['#bbf7d0',50,66]),_bpS('#dc2626',6,_bpR(42,6,16,10)),_bpS('#f8fafc',4,_bpR(40,58,20,18))],
spoon:[_bpS('#94a3b8',6,_bpE(50,30,15,20),['#e2e8f0',50,30]),_bpS('#64748b',8,[[50,50],[50,90]])],
plate:[_bpS('#38bdf8',6,_bpE(50,54,38,22),['#e0f2fe',50,54]),_bpS('#0284c7',4,_bpE(50,54,24,13))],
fridge:[_bpS('#64748b',6,_bpR(32,10,36,82),['#e2e8f0',50,51]),_bpS('#475569',5,[[32,38],[68,38]]),_bpS('#111827',6,[[62,24],[62,32]]),_bpS('#111827',6,[[62,46],[62,58]])],
fan:[_bpS('#38bdf8',6,_bpC(50,42,30)),_bpS('#0284c7',6,_bpE(50,28,9,15)),_bpS('#0284c7',6,_bpE(36,52,15,9)),_bpS('#0284c7',6,_bpE(64,52,15,9)),_bpS('#111827',7,[[50,72],[50,86]]),_bpS('#111827',7,[[34,90],[66,90]])],
bed:[_bpS('#92400e',7,[[16,36],[16,78]]),_bpS('#2563eb',7,[[16,62],[86,62],[86,78]]),_bpS('#f8fafc',6,_bpR(20,48,24,14)),_bpS('#38bdf8',6,_bpR(44,52,42,16)),_bpS('#92400e',7,[[86,52],[86,78]])],
road:[_bpS('#374151',7,[[38,92],[46,14]]),_bpS('#374151',7,[[62,92],[54,14]]),_bpS('#f59e0b',6,[[50,84],[50,70]]),_bpS('#f59e0b',6,[[50,58],[50,46]]),_bpS('#f59e0b',6,[[50,36],[50,26]])],
farm:[_bpS('#dc2626',6,_bpR(28,46,44,40),['#fee2e2',50,66]),_bpS('#92400e',7,[[22,46],[50,24],[78,46]]),_bpS('#f8fafc',6,[[38,58],[62,82]]),_bpS('#f8fafc',6,[[62,58],[38,82]]),_bpS('#16a34a',7,[[8,88],[92,88]])],
shop:[_bpS('#f59e0b',6,_bpR(24,44,52,44),['#fef3c7',50,66]),_bpS('#dc2626',7,[[18,44],[24,26],[76,26],[82,44],[70,50],[58,44],[46,50],[34,44],[18,44]],['#fecaca',50,38]),_bpS('#38bdf8',5,_bpR(32,58,16,16)),_bpS('#78350f',5,_bpR(56,58,14,30))],
park:[_bpS('#16a34a',6,_bpC(30,34,20),['#bbf7d0',30,34]),_bpS('#92400e',7,[[30,52],[30,76]]),_bpS('#92400e',7,[[52,68],[86,68]]),_bpS('#92400e',6,[[56,68],[56,82]]),_bpS('#92400e',6,[[82,68],[82,82]]),_bpS('#16a34a',7,[[8,88],[92,88]])],
river:[_bpS('#0284c7',8,_bpA(34,30,24,3.6,6.0)),_bpS('#38bdf8',8,_bpA(62,58,26,0.4,2.8)),_bpS('#0284c7',8,_bpA(36,84,24,3.6,6.0)),_bpS('#16a34a',6,_bpC(82,24,12)),_bpS('#92400e',6,[[82,36],[82,50]])],
sea:[_bpS('#0284c7',7,_bpA(28,44,16,3.4,6)),_bpS('#38bdf8',7,_bpA(60,44,16,3.4,6)),_bpS('#0284c7',7,_bpA(44,66,16,3.4,6)),_bpS('#38bdf8',7,_bpA(76,66,16,3.4,6)),_bpS('#f59e0b',6,_bpC(82,20,11))],
water:[_bpS('#38bdf8',6,[[50,10],[74,48],[70,74],[50,88],[30,74],[26,48],[50,10]],['#bae6fd',50,58]),_bpS('#0284c7',5,_bpA(42,62,12,0.4,2.6))],
socks:[_bpS('#2563eb',6,[[36,14],[54,14],[54,52],[68,66],[62,82],[42,80],[36,64],[36,14]],['#bfdbfe',48,50]),_bpS('#dc2626',7,[[36,28],[54,28]])],
sock:null,
shoes:null,
hat2:null,
};
BP_TEMPLATES.plane=BP_TEMPLATES.airplane;BP_TEMPLATES.cycle=BP_TEMPLATES.bicycle;
BP_TEMPLATES.television=BP_TEMPLATES.tv;BP_TEMPLATES.soccerball=BP_TEMPLATES.ball;
BP_TEMPLATES.firetruck=BP_TEMPLATES.truck;BP_TEMPLATES.ambulance=BP_TEMPLATES.truck;
BP_TEMPLATES.present=BP_TEMPLATES.gift;BP_TEMPLATES.sock=BP_TEMPLATES.socks;
BP_TEMPLATES.witchhat=BP_TEMPLATES.wizardhat;
/* BUILD 76: missing common words ke templates (pehle in par generic star
   aa jata tha jo word se unrelated lagta tha — Mohit ki complaint). */
Object.assign(BP_TEMPLATES,{
nose:[_bpS('#f59e0b',6,[[56,16],[40,58],[34,72],[50,78],[66,72],[60,58]],['#fde68a',50,62]),_bpS('#b45309',5,_bpC(42,70,3)),_bpS('#b45309',5,_bpC(58,70,3))],
ear:[_bpS('#f59e0b',6,_bpE(50,50,24,36),['#fde68a',50,50]),_bpS('#b45309',5,_bpE(52,50,12,22)),_bpS('#b45309',5,_bpA(54,52,7,0,4.5))],
foot:[_bpS('#f59e0b',6,[[38,14],[38,56],[30,74],[34,86],[78,86],[80,74],[56,62],[54,14]],['#fde68a',52,66]),_bpS('#b45309',5,_bpC(80,68,6)),_bpS('#b45309',5,_bpC(70,62,5))],
hair:[_bpS('#92400e',7,_bpA(50,58,36,Math.PI,Math.PI*2)),_bpS('#78350f',6,_bpA(50,62,28,3.4,6)),_bpS('#92400e',6,[[16,56],[14,86]]),_bpS('#92400e',6,[[84,56],[86,86]]),_bpS('#fcd34d',5,_bpC(50,66,20))],
sheep:[_bpS('#9ca3af',6,_bpC(42,52,26),['#f1f5f9',42,52]),_bpS('#9ca3af',5,_bpC(28,38,14)),_bpS('#9ca3af',5,_bpC(58,38,14)),_bpS('#374151',6,_bpE(74,50,12,15),['#6b7280',74,50]),_bpS('#111827',5,_bpC(78,46,2.5)),_bpS('#374151',6,[[34,74],[34,90]]),_bpS('#374151',6,[[54,74],[54,90]])],
goat:[_bpS('#d6a05a',6,_bpE(44,58,28,19),['#fef3c7',44,58]),_bpS('#d6a05a',6,[[64,50],[78,30],[90,38],[80,58]]),_bpS('#92400e',5,_bpA(80,28,12,3.6,5.8)),_bpS('#92400e',5,_bpA(88,30,10,3.8,6)),_bpS('#111827',5,_bpC(84,40,2.5)),_bpS('#9ca3af',6,[[84,52],[88,66],[80,62]]),_bpS('#d6a05a',7,[[28,72],[28,90]]),_bpS('#d6a05a',7,[[58,72],[58,90]])],
ant:[_bpS('#111827',6,_bpC(30,58,15),['#4b5563',30,58]),_bpS('#111827',6,_bpC(54,56,11)),_bpS('#111827',6,_bpC(74,50,10)),_bpS('#111827',4,[[78,42],[88,28]]),_bpS('#111827',4,[[70,42],[64,26]]),_bpS('#111827',5,[[48,64],[40,84]]),_bpS('#111827',5,[[56,64],[58,86]]),_bpS('#111827',5,[[62,62],[74,82]])],
towel:[_bpS('#38bdf8',6,_bpR(28,16,44,70),['#e0f2fe',50,51]),_bpS('#0284c7',6,[[28,32],[72,32]]),_bpS('#0284c7',6,[[28,72],[72,72]]),_bpS('#f59e0b',5,[[28,80],[72,80]])],
pants:[_bpS('#2563eb',6,[[32,14],[68,14],[72,86],[56,86],[50,44],[44,86],[28,86],[32,14]],['#bfdbfe',50,40]),_bpS('#1d4ed8',6,[[32,26],[68,26]]),_bpS('#111827',5,_bpC(50,20,3))],
ship:[_bpS('#92400e',6,[[14,64],[86,64],[76,84],[26,84],[14,64]],['#d6a05a',50,74]),_bpS('#64748b',6,_bpR(34,40,34,24)),_bpS('#dc2626',6,_bpR(58,24,12,18)),_bpS('#38bdf8',4,_bpR(40,46,9,9)),_bpS('#38bdf8',4,_bpR(52,46,9,9)),_bpS('#0284c7',5,_bpA(30,94,13,3.4,6)),_bpS('#0284c7',5,_bpA(64,94,13,3.4,6))],
treasure:[_bpS('#92400e',6,_bpR(20,44,60,40),['#d6a05a',50,64]),_bpS('#78350f',6,_bpA(50,44,30,Math.PI,Math.PI*2)),_bpS('#f59e0b',7,[[20,56],[80,56]]),_bpS('#f59e0b',6,_bpR(44,52,12,16),['#fde68a',50,60]),_bpS('#111827',5,_bpC(50,60,3))],
yacht:[_bpS('#f8fafc',6,[[16,68],[84,68],[72,86],[30,86],[16,68]],['#e2e8f0',50,77]),_bpS('#111827',5,[[50,68],[50,14]]),_bpS('#38bdf8',6,[[53,16],[53,62],[80,62],[53,16]],['#bae6fd',60,48]),_bpS('#dc2626',5,[[47,22],[47,62],[28,62],[47,22]])],
chocolate:[_bpS('#78350f',6,_bpR(26,22,48,58),['#92400e',50,51]),_bpS('#5b2c0e',5,[[26,42],[74,42]]),_bpS('#5b2c0e',5,[[26,62],[74,62]]),_bpS('#5b2c0e',5,[[50,22],[50,80]]),_bpS('#dc2626',6,[[22,78],[78,78],[74,92],[26,92],[22,78]])],
campfire:[_bpS('#92400e',8,[[26,82],[74,70]]),_bpS('#78350f',8,[[74,82],[26,70]]),_bpS('#f97316',7,[[50,22],[66,50],[58,74],[42,74],[34,50],[50,22]],['#fed7aa',50,58]),_bpS('#f59e0b',6,[[50,44],[60,62],[52,74],[42,70],[42,56],[50,44]])],
iceberg:[_bpS('#38bdf8',6,[[22,58],[38,26],[56,38],[66,20],[82,58],[22,58]],['#e0f2fe',52,46]),_bpS('#0284c7',6,[[14,66],[88,66]]),_bpS('#0284c7',5,_bpA(34,80,14,3.4,6)),_bpS('#0284c7',5,_bpA(66,80,14,3.4,6))],
cowboy:[_bpS('#fcd34d',6,_bpC(50,54,24),['#fef3c7',50,54]),_bpS('#92400e',7,_bpE(50,36,36,10),['#d6a05a',50,36]),_bpS('#78350f',6,_bpA(50,36,20,Math.PI,Math.PI*2)),_bpS('#111827',5,_bpC(42,54,2.5)),_bpS('#111827',5,_bpC(58,54,2.5)),_bpS('#dc2626',6,[[38,76],[50,88],[62,76]])],
crocodile:[_bpS('#16a34a',6,[[10,64],[34,48],[66,46],[92,56],[92,68],[60,74],[26,74],[10,64]],['#bbf7d0',50,62]),_bpS('#15803d',6,[[30,50],[36,38],[44,50]]),_bpS('#15803d',6,[[48,48],[54,36],[62,48]]),_bpS('#111827',5,_bpC(80,54,3)),_bpS('#f8fafc',4,[[84,68],[88,62],[92,68]]),_bpS('#16a34a',7,[[30,74],[28,88]]),_bpS('#16a34a',7,[[64,74],[66,88]])],
eagle:[_bpS('#92400e',7,[[50,44],[14,22],[22,52],[42,58]]),_bpS('#92400e',7,[[50,44],[86,22],[78,52],[58,58]]),_bpS('#f8fafc',6,_bpC(50,38,14),['#ffffff',50,38]),_bpS('#f59e0b',6,[[60,38],[74,44],[60,50],[60,38]]),_bpS('#111827',5,_bpC(54,34,2.5)),_bpS('#78350f',7,[[44,58],[50,84],[58,58]])],
earring:[_bpS('#f59e0b',5,_bpA(50,30,16,3.4,6.4)),_bpS('#38bdf8',6,[[50,44],[66,62],[50,86],[34,62],[50,44]],['#bae6fd',50,64]),_bpS('#0284c7',4,[[34,62],[66,62]])],
elevator:[_bpS('#64748b',6,_bpR(28,14,44,76),['#e2e8f0',50,52]),_bpS('#475569',5,[[50,14],[50,90]]),_bpS('#dc2626',6,[[50,24],[44,34],[56,34],[50,24]]),_bpS('#16a34a',6,[[50,44],[44,34],[56,34]])],
factory:[_bpS('#64748b',6,_bpR(18,48,56,40),['#cbd5e1',46,68]),_bpS('#475569',6,_bpR(60,20,14,68)),_bpS('#9ca3af',6,_bpC(67,12,8)),_bpS('#38bdf8',4,_bpR(26,58,12,12)),_bpS('#38bdf8',4,_bpR(44,58,12,12))],
fairy:[_bpS('#f9a8d4',6,_bpC(50,30,13),['#fdf2f8',50,30]),_bpS('#38bdf8',5,_bpE(28,42,16,9)),_bpS('#38bdf8',5,_bpE(72,42,16,9)),_bpS('#ec4899',6,[[50,44],[64,80],[36,80],[50,44]],['#fbcfe8',50,66]),_bpS('#f59e0b',5,[[64,52],[82,34]]),_bpS('#f59e0b',5,[[82,24],[85,32],[93,32],[86,38],[88,46],[82,41],[76,46],[78,38],[71,32],[79,32],[82,24]])],
fireworks:[_bpS('#dc2626',6,[[50,50],[50,16]]),_bpS('#f59e0b',6,[[50,50],[24,28]]),_bpS('#2563eb',6,[[50,50],[76,28]]),_bpS('#16a34a',6,[[50,50],[20,56]]),_bpS('#9333ea',6,[[50,50],[80,56]]),_bpS('#ec4899',6,[[50,50],[34,78]]),_bpS('#f97316',6,[[50,50],[66,78]]),_bpS('#111827',5,_bpC(50,50,4))],
flamingo:[_bpS('#ec4899',6,_bpE(44,56,26,17),['#fbcfe8',44,56]),_bpS('#ec4899',7,_bpA(66,44,16,4.2,1.2)),_bpS('#f472b6',6,_bpC(78,28,10)),_bpS('#111827',6,[[86,30],[96,38],[85,40]]),_bpS('#111827',5,_bpC(80,26,2.5)),_bpS('#ec4899',6,[[42,72],[42,92]]),_bpS('#ec4899',6,[[54,72],[66,84],[58,92]])],
flashlight:[_bpS('#f59e0b',6,[[30,38],[58,38],[58,62],[30,62],[30,38]],['#fde68a',44,50]),_bpS('#111827',6,_bpR(58,32,14,36)),_bpS('#fde68a',5,[[74,38],[94,28]]),_bpS('#fde68a',5,[[74,50],[96,50]]),_bpS('#fde68a',5,[[74,62],[94,72]])],
fountain:[_bpS('#38bdf8',6,_bpA(50,44,20,3.6,5.8)),_bpS('#0284c7',6,[[50,30],[50,66]]),_bpS('#64748b',6,_bpE(50,78,38,13),['#cbd5e1',50,78]),_bpS('#38bdf8',5,_bpA(34,62,14,3.8,5.6)),_bpS('#38bdf8',5,_bpA(66,62,14,3.8,5.6))],
galaxy:[_bpS('#6d28d9',6,_bpA(50,50,38,0.4,4.2)),_bpS('#9333ea',6,_bpA(50,50,26,2.2,6.0)),_bpS('#ec4899',6,_bpA(50,50,15,4.0,1.6)),_bpS('#f59e0b',6,_bpC(50,50,6),['#fde68a',50,50]),_bpS('#38bdf8',5,_bpC(80,28,3)),_bpS('#38bdf8',5,_bpC(22,70,3))],
gorilla:[_bpS('#374151',6,_bpC(50,50,30),['#6b7280',50,50]),_bpS('#374151',6,_bpC(20,44,9)),_bpS('#374151',6,_bpC(80,44,9)),_bpS('#d6a05a',5,_bpE(50,62,16,12)),_bpS('#111827',6,_bpC(41,46,3)),_bpS('#111827',6,_bpC(59,46,3)),_bpS('#111827',5,[[42,66],[58,66]])],
helmet:[_bpS('#dc2626',6,_bpA(50,58,34,Math.PI,Math.PI*2).concat([[84,58],[16,58]]),['#fecaca',50,44]),_bpS('#f8fafc',7,[[50,24],[50,58]]),_bpS('#111827',6,[[16,66],[84,66]])],
hippopotamus:[_bpS('#9ca3af',6,_bpE(46,58,30,21),['#d1d5db',46,58]),_bpS('#9ca3af',6,_bpE(76,52,16,14)),_bpS('#f9a8d4',5,_bpE(84,60,10,8)),_bpS('#111827',5,_bpC(72,42,3)),_bpS('#111827',5,_bpC(88,58,2.5)),_bpS('#9ca3af',7,[[30,76],[30,90]]),_bpS('#9ca3af',7,[[60,76],[60,90]])],
koala:[_bpS('#9ca3af',6,_bpC(50,54,27),['#e5e7eb',50,54]),_bpS('#9ca3af',6,_bpC(24,36,13)),_bpS('#9ca3af',6,_bpC(76,36,13)),_bpS('#f9a8d4',5,_bpC(24,36,7)),_bpS('#f9a8d4',5,_bpC(76,36,7)),_bpS('#374151',6,_bpE(50,56,8,11),['#6b7280',50,56]),_bpS('#111827',5,_bpC(38,48,2.5)),_bpS('#111827',5,_bpC(62,48,2.5))],
ladybug:[_bpS('#dc2626',6,_bpC(50,56,30),['#fecaca',50,56]),_bpS('#111827',6,_bpA(50,34,16,Math.PI,Math.PI*2).concat([[66,34],[34,34]]),['#374151',50,28]),_bpS('#111827',5,[[50,36],[50,84]]),_bpS('#111827',7,_bpC(38,54,4)),_bpS('#111827',7,_bpC(62,54,4)),_bpS('#111827',7,_bpC(44,72,4)),_bpS('#111827',7,_bpC(60,72,4))],
mailbox:[_bpS('#2563eb',6,[[24,72],[24,42],[38,28],[62,28],[76,42],[76,72],[24,72]],['#bfdbfe',50,56]),_bpS('#1d4ed8',5,[[24,48],[76,48]]),_bpS('#dc2626',6,[[76,40],[76,24],[90,28],[76,34]]),_bpS('#92400e',7,[[50,72],[50,90]])],
microscope:[_bpS('#111827',8,[[58,14],[42,48]]),_bpS('#64748b',6,_bpR(30,58,44,8)),_bpS('#111827',6,[[66,14],[76,24]]),_bpS('#38bdf8',5,_bpC(40,54,6)),_bpS('#64748b',7,[[24,86],[80,86]]),_bpS('#64748b',6,[[52,66],[52,86]])],
motorcycle:[_bpS('#111827',6,_bpC(26,70,16)),_bpS('#111827',6,_bpC(76,70,16)),_bpS('#dc2626',7,[[26,70],[44,48],[64,48],[76,70]]),_bpS('#111827',6,[[64,48],[72,32],[82,34]]),_bpS('#111827',6,[[36,42],[52,42]]),_bpS('#f59e0b',6,_bpC(70,44,5))],
palace:[_bpS('#ec4899',6,_bpR(28,44,44,42),['#fbcfe8',50,65]),_bpS('#9333ea',6,[[24,44],[50,24],[76,44]]),_bpS('#ec4899',6,_bpR(12,34,16,52)),_bpS('#ec4899',6,_bpR(72,34,16,52)),_bpS('#f59e0b',6,[[10,34],[20,18],[30,34]]),_bpS('#f59e0b',6,[[70,34],[80,18],[90,34]]),_bpS('#78350f',5,_bpR(44,64,13,22))],
parachute:[_bpS('#dc2626',6,_bpA(50,44,38,Math.PI,Math.PI*2).concat([[88,44],[72,34],[56,44],[40,34],[24,44],[12,44]]),['#fecaca',50,32]),_bpS('#111827',4,[[16,44],[46,72]]),_bpS('#111827',4,[[84,44],[54,72]]),_bpS('#111827',4,[[50,40],[50,70]]),_bpS('#2563eb',6,_bpC(50,78,7))],
peacock:[_bpS('#16a34a',6,_bpA(50,72,36,Math.PI,Math.PI*2)),_bpS('#2563eb',5,_bpC(26,44,7)),_bpS('#2563eb',5,_bpC(50,34,7)),_bpS('#2563eb',5,_bpC(74,44,7)),_bpS('#0284c7',6,_bpE(50,72,13,18),['#bae6fd',50,72]),_bpS('#0284c7',6,_bpC(50,48,8)),_bpS('#f59e0b',5,[[58,48],[70,52],[58,56]])],
peanut:[_bpS('#d6a05a',6,_bpE(42,38,17,22),['#fde68a',42,38]),_bpS('#d6a05a',6,_bpE(58,66,18,23),['#fde68a',58,66]),_bpS('#b45309',4,_bpC(38,34,2.5)),_bpS('#b45309',4,_bpC(60,70,2.5))],
pilot:[_bpS('#fcd34d',6,_bpC(50,56,25),['#fef3c7',50,56]),_bpS('#1d4ed8',7,_bpA(50,42,27,Math.PI,Math.PI*2).concat([[77,42],[23,42]])),_bpS('#111827',6,_bpE(40,54,9,6)),_bpS('#111827',6,_bpE(60,54,9,6)),_bpS('#f59e0b',5,_bpC(50,30,5))],
popcorn:[_bpS('#dc2626',6,[[30,40],[70,40],[64,88],[36,88],[30,40]],['#fee2e2',50,64]),_bpS('#f8fafc',7,[[42,40],[44,88]]),_bpS('#f8fafc',7,[[58,40],[56,88]]),_bpS('#f59e0b',6,_bpC(36,34,11),['#fef3c7',36,34]),_bpS('#f59e0b',6,_bpC(52,28,12)),_bpS('#f59e0b',6,_bpC(66,36,10))],
puppet:[_bpS('#f59e0b',6,_bpC(50,34,16),['#fde68a',50,34]),_bpS('#dc2626',7,[[50,50],[50,72]]),_bpS('#dc2626',6,[[50,58],[28,46]]),_bpS('#dc2626',6,[[50,58],[72,46]]),_bpS('#2563eb',6,[[50,72],[36,90]]),_bpS('#2563eb',6,[[50,72],[64,90]]),_bpS('#111827',3,[[28,46],[20,10]]),_bpS('#111827',3,[[72,46],[80,10]]),_bpS('#111827',3,[[50,18],[50,6]])],
reindeer:[_bpS('#b45309',6,_bpE(44,60,27,19),['#fcd34d',44,60]),_bpS('#b45309',7,[[64,52],[78,32],[90,40],[80,60]]),_bpS('#92400e',5,[[82,30],[76,12],[68,20]]),_bpS('#92400e',5,[[86,32],[90,12],[98,22]]),_bpS('#dc2626',6,_bpC(90,44,5),['#fecaca',90,44]),_bpS('#111827',5,_bpC(82,38,2.5)),_bpS('#b45309',7,[[28,74],[28,90]]),_bpS('#b45309',7,[[58,74],[58,90]])],
rhinoceros:[_bpS('#9ca3af',6,_bpE(44,58,30,21),['#d1d5db',44,58]),_bpS('#9ca3af',6,_bpE(76,52,15,14)),_bpS('#f8fafc',6,[[86,44],[94,26],[90,48]]),_bpS('#111827',5,_bpC(74,48,2.5)),_bpS('#9ca3af',7,[[28,74],[28,90]]),_bpS('#9ca3af',7,[[58,74],[58,90]])],
scorpion:[_bpS('#111827',6,_bpE(46,60,24,15),['#4b5563',46,60]),_bpS('#111827',7,_bpA(70,48,20,4.4,1.4)),_bpS('#dc2626',6,[[84,30],[94,20],[92,36]]),_bpS('#111827',6,_bpC(24,48,10)),_bpS('#111827',6,_bpC(24,74,10)),_bpS('#111827',5,[[40,72],[34,88]]),_bpS('#111827',5,[[54,72],[56,88]])],
skeleton:[_bpS('#f8fafc',6,_bpC(50,30,19),['#ffffff',50,30]),_bpS('#111827',6,_bpC(43,30,4)),_bpS('#111827',6,_bpC(57,30,4)),_bpS('#111827',4,[[42,42],[58,42]]),_bpS('#e5e7eb',6,[[50,50],[50,72]]),_bpS('#e5e7eb',5,_bpA(50,58,16,0.3,2.8)),_bpS('#e5e7eb',5,_bpA(50,66,16,0.3,2.8)),_bpS('#e5e7eb',6,[[50,72],[36,90]]),_bpS('#e5e7eb',6,[[50,72],[64,90]])],
snowboard:[_bpS('#2563eb',8,_bpA(50,56,38,0.15,2.99)),_bpS('#dc2626',6,[[36,58],[44,58]]),_bpS('#dc2626',6,[[58,58],[66,58]]),_bpS('#38bdf8',5,[[24,54],[76,54]])],
spiderweb:[_bpS('#64748b',4,_bpC(50,50,38)),_bpS('#64748b',4,_bpC(50,50,26)),_bpS('#64748b',4,_bpC(50,50,14))].concat([0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return _bpS('#64748b',4,[[50,50],[50+Math.cos(r)*40,50+Math.sin(r)*40]])})),
squirrel:[_bpS('#b45309',6,_bpE(46,62,22,24),['#fcd34d',46,62]),_bpS('#92400e',8,_bpA(70,50,26,4.6,1.8)),_bpS('#b45309',6,_bpC(42,34,14)),_bpS('#111827',5,_bpC(38,32,2.5)),_bpS('#92400e',6,[[34,22],[30,10]]),_bpS('#d6a05a',5,_bpE(30,66,8,6))],
suitcase:[_bpS('#b45309',6,_bpR(20,36,60,48),['#fcd34d',50,60]),_bpS('#92400e',6,_bpA(50,36,16,Math.PI,Math.PI*2)),_bpS('#78350f',6,[[36,36],[36,84]]),_bpS('#78350f',6,[[64,36],[64,84]]),_bpS('#38bdf8',5,_bpR(44,54,12,10))],
thermometer:[_bpS('#64748b',6,_bpR(44,12,12,56)),_bpS('#dc2626',6,_bpC(50,78,14),['#fecaca',50,78]),_bpS('#dc2626',7,[[50,78],[50,34]]),_bpS('#111827',4,[[56,24],[64,24]]),_bpS('#111827',4,[[56,40],[64,40]])],
toaster:[_bpS('#94a3b8',6,_bpR(24,44,52,40),['#e2e8f0',50,64]),_bpS('#d6a05a',6,_bpR(34,24,32,24),['#fde68a',50,36]),_bpS('#111827',6,[[76,56],[88,56]]),_bpS('#dc2626',6,_bpC(62,66,4))],
tornado:[_bpS('#64748b',7,_bpE(50,22,36,10)),_bpS('#64748b',7,_bpE(50,42,27,9)),_bpS('#64748b',7,_bpE(50,60,18,8)),_bpS('#64748b',7,_bpE(50,76,10,6)),_bpS('#475569',6,[[50,82],[44,94]])],
tortoise:[_bpS('#16a34a',6,_bpA(44,66,30,Math.PI,Math.PI*2).concat([[74,66],[14,66]]),['#bbf7d0',44,54]),_bpS('#15803d',4,_bpC(44,50,13)),_bpS('#84cc16',6,_bpC(84,60,9)),_bpS('#111827',5,_bpC(87,57,2)),_bpS('#16a34a',7,[[28,70],[24,82]]),_bpS('#16a34a',7,[[62,70],[66,82]])],
waffle:[_bpS('#d97706',6,_bpR(24,24,52,52),['#fde68a',50,50]),_bpS('#b45309',4,[[41,24],[41,76]]),_bpS('#b45309',4,[[59,24],[59,76]]),_bpS('#b45309',4,[[24,41],[76,41]]),_bpS('#b45309',4,[[24,59],[76,59]])],
bucket:[_bpS('#38bdf8',6,[[28,36],[72,36],[66,86],[34,86],[28,36]],['#bae6fd',50,62]),_bpS('#0284c7',5,_bpA(50,36,22,Math.PI,Math.PI*2)),_bpS('#0284c7',6,[[28,52],[72,52]])],
blanket:[_bpS('#9333ea',6,_bpR(22,26,56,52),['#e9d5ff',50,52]),_bpS('#ec4899',6,[[22,44],[78,44]]),_bpS('#38bdf8',6,[[22,62],[78,62]]),_bpS('#f59e0b',5,[[30,78],[30,88]]),_bpS('#f59e0b',5,[[50,78],[50,88]]),_bpS('#f59e0b',5,[[70,78],[70,88]])],
bracelet:[_bpS('#f59e0b',6,_bpC(50,50,32))].concat([0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return _bpS('#dc2626',7,_bpC(50+Math.cos(r)*32,50+Math.sin(r)*32,5))})),
canoe:[_bpS('#b45309',6,[[10,58],[90,58],[72,78],[30,78],[10,58]],['#fcd34d',50,68]),_bpS('#92400e',6,[[62,58],[78,30]]),_bpS('#d6a05a',6,_bpE(82,24,7,12)),_bpS('#0284c7',5,_bpA(34,90,13,3.4,6)),_bpS('#0284c7',5,_bpA(66,90,13,3.4,6))],
chicken:[_bpS('#f8fafc',6,_bpE(46,60,27,21),['#ffffff',46,60]),_bpS('#f8fafc',6,_bpC(70,40,14)),_bpS('#dc2626',6,_bpC(64,24,6)),_bpS('#dc2626',6,_bpC(74,22,6)),_bpS('#f59e0b',6,[[82,40],[96,46],[82,52],[82,40]]),_bpS('#111827',5,_bpC(74,38,2.5)),_bpS('#f59e0b',5,[[42,80],[42,92]]),_bpS('#f59e0b',5,[[56,80],[56,92]])],
chimney:[_bpS('#b91c1c',6,_bpR(58,12,20,42),['#fecaca',68,33]),_bpS('#92400e',6,[[14,88],[14,58],[46,36],[86,58],[86,88]]),_bpS('#9ca3af',6,_bpC(68,8,7)),_bpS('#9ca3af',6,_bpC(80,4,6))],
circus:[_bpS('#dc2626',6,[[50,18],[88,84],[12,84],[50,18]],['#fee2e2',50,64]),_bpS('#f8fafc',7,[[50,18],[34,84]]),_bpS('#f8fafc',7,[[50,18],[66,84]]),_bpS('#f59e0b',5,[[50,18],[50,6],[64,10],[50,14]]),_bpS('#78350f',6,_bpA(50,84,12,Math.PI,Math.PI*2))],
coconut:[_bpS('#92400e',6,_bpC(50,58,30),['#d6a05a',50,58]),_bpS('#78350f',6,_bpC(40,42,4)),_bpS('#78350f',6,_bpC(56,40,4)),_bpS('#16a34a',6,[[50,30],[64,14]])],
compass:[_bpS('#b45309',6,_bpC(50,54,34),['#fef3c7',50,54]),_bpS('#dc2626',6,[[50,54],[64,32],[56,56],[50,54]]),_bpS('#2563eb',6,[[50,54],[36,76],[44,52],[50,54]]),_bpS('#111827',5,_bpC(50,54,4)),_bpS('#111827',6,_bpC(50,14,6))],
crane:[_bpS('#f59e0b',7,[[26,88],[26,18],[82,18]]),_bpS('#d97706',5,[[26,44],[52,18]]),_bpS('#111827',4,[[74,18],[74,44]]),_bpS('#64748b',6,_bpR(62,44,24,18)),_bpS('#111827',7,[[14,88],[40,88]])],
cricket:[_bpS('#16a34a',6,_bpE(46,58,26,14),['#bbf7d0',46,58]),_bpS('#16a34a',6,_bpC(72,50,11)),_bpS('#111827',5,_bpC(76,47,2.5)),_bpS('#15803d',6,_bpA(44,48,24,3.8,5.8)),_bpS('#111827',5,[[38,70],[28,88]]),_bpS('#111827',5,[[56,70],[62,88]]),_bpS('#111827',4,[[78,42],[92,26]])],
detective:[_bpS('#fcd34d',6,_bpC(44,48,24),['#fef3c7',44,48]),_bpS('#92400e',7,_bpE(44,32,32,9)),_bpS('#78350f',6,_bpA(44,32,19,Math.PI,Math.PI*2)),_bpS('#111827',5,_bpC(38,48,2.5)),_bpS('#38bdf8',6,_bpC(72,68,15)),_bpS('#92400e',7,[[82,80],[94,92]])],
envelope:[_bpS('#f59e0b',6,_bpR(16,30,68,44),['#fef3c7',50,52]),_bpS('#d97706',5,[[16,30],[50,58],[84,30]]),_bpS('#dc2626',5,_bpR(70,36,10,10))],
fence:[_bpS('#92400e',7,[[22,88],[22,30],[30,20],[38,30],[38,88]]),_bpS('#92400e',7,[[46,88],[46,30],[54,20],[62,30],[62,88]]),_bpS('#92400e',7,[[70,88],[70,30],[78,20],[86,30],[86,88]]),_bpS('#b45309',6,[[14,50],[92,50]]),_bpS('#b45309',6,[[14,70],[92,70]])],
fireplace:[_bpS('#b91c1c',6,_bpR(22,20,56,68),['#fecaca',50,54]),_bpS('#78350f',6,_bpA(50,88,20,Math.PI,Math.PI*2).concat([[70,88],[30,88]]),['#451a03',50,72]),_bpS('#f97316',6,[[50,52],[60,70],[52,84],[42,80],[42,64],[50,52]]),_bpS('#92400e',7,[[16,20],[84,20]])],
globe:[_bpS('#38bdf8',6,_bpC(50,44,30),['#bae6fd',50,44]),_bpS('#16a34a',6,_bpE(38,36,12,9)),_bpS('#16a34a',6,_bpE(62,56,13,10)),_bpS('#92400e',6,_bpA(50,44,36,0.4,2.6)),_bpS('#92400e',7,[[50,80],[50,90]]),_bpS('#92400e',7,[[34,92],[66,92]])],
hamster:[_bpS('#f59e0b',6,_bpC(50,56,29),['#fde68a',50,56]),_bpS('#f59e0b',6,_bpC(28,34,11)),_bpS('#f59e0b',6,_bpC(72,34,11)),_bpS('#111827',6,_bpC(40,52,3)),_bpS('#111827',6,_bpC(60,52,3)),_bpS('#ec4899',5,_bpC(50,62,4)),_bpS('#f8fafc',5,_bpR(46,68,8,8))],
kettle:[_bpS('#64748b',6,[[32,42],[68,42],[74,84],[26,84],[32,42]],['#cbd5e1',50,64]),_bpS('#475569',6,_bpA(50,42,18,Math.PI,Math.PI*2)),_bpS('#64748b',7,[[68,52],[86,40],[88,56],[72,62]]),_bpS('#111827',6,[[26,54],[14,48]])],
ladder:[_bpS('#92400e',7,[[36,92],[44,10]]),_bpS('#92400e',7,[[64,92],[72,10]]),_bpS('#b45309',6,[[42,28],[70,28]]),_bpS('#b45309',6,[[40,48],[68,48]]),_bpS('#b45309',6,[[38,68],[66,68]])],
lantern:[_bpS('#dc2626',6,_bpE(50,50,28,34),['#fecaca',50,50]),_bpS('#b91c1c',4,_bpE(50,50,14,34)),_bpS('#f59e0b',7,[[38,16],[62,16]]),_bpS('#f59e0b',7,[[38,84],[62,84]]),_bpS('#111827',4,[[50,84],[50,94]])],
library:[_bpS('#92400e',6,_bpR(18,18,64,68)),_bpS('#dc2626',8,_bpR(26,28,10,26)),_bpS('#2563eb',8,_bpR(40,28,10,26)),_bpS('#16a34a',8,_bpR(54,28,10,26)),_bpS('#f59e0b',8,_bpR(26,60,10,20)),_bpS('#9333ea',8,_bpR(44,60,14,20))],
lightbulb:[_bpS('#f59e0b',6,_bpC(50,42,28),['#fef3c7',50,42]),_bpS('#d97706',6,[[42,44],[50,30],[58,44]]),_bpS('#64748b',7,[[40,72],[60,72]]),_bpS('#64748b',7,[[42,82],[58,82]]),_bpS('#f59e0b',5,[[14,22],[22,30]]),_bpS('#f59e0b',5,[[86,22],[78,30]])],
lobster:[_bpS('#dc2626',6,_bpE(50,58,17,28),['#fecaca',50,58]),_bpS('#dc2626',6,_bpC(26,30,14)),_bpS('#dc2626',6,_bpC(74,30,14)),_bpS('#b91c1c',5,[[36,44],[20,38]]),_bpS('#b91c1c',5,[[64,44],[80,38]]),_bpS('#111827',5,_bpC(44,36,2.5)),_bpS('#111827',5,_bpC(56,36,2.5)),_bpS('#dc2626',6,[[42,84],[32,94]]),_bpS('#dc2626',6,[[58,84],[68,94]])],
locker:[_bpS('#2563eb',6,_bpR(30,12,40,78),['#bfdbfe',50,51]),_bpS('#1d4ed8',5,[[38,26],[62,26]]),_bpS('#1d4ed8',5,[[38,36],[62,36]]),_bpS('#111827',6,_bpC(62,54,4))],
luggage:[_bpS('#9333ea',6,_bpR(26,30,48,56),['#e9d5ff',50,58]),_bpS('#7e22ce',6,_bpA(50,30,14,Math.PI,Math.PI*2)),_bpS('#111827',6,_bpC(36,90,5)),_bpS('#111827',6,_bpC(64,90,5)),_bpS('#f59e0b',5,_bpR(44,50,12,10))],
magnet:[_bpS('#dc2626',10,_bpA(50,52,28,Math.PI,0)),_bpS('#dc2626',10,[[22,52],[22,78]]),_bpS('#2563eb',10,[[78,52],[78,78]]),_bpS('#f8fafc',8,[[22,70],[22,84]]),_bpS('#f8fafc',8,[[78,70],[78,84]])],
mattress:[_bpS('#38bdf8',6,_bpR(14,44,72,34),['#e0f2fe',50,61]),_bpS('#0284c7',4,[[14,61],[86,61]]),_bpS('#0284c7',5,_bpC(32,54,3)),_bpS('#0284c7',5,_bpC(52,54,3)),_bpS('#0284c7',5,_bpC(70,54,3)),_bpS('#f8fafc',6,_bpR(18,30,28,16))],
melon:[_bpS('#84cc16',6,_bpE(50,56,34,27),['#d9f99d',50,56]),_bpS('#65a30d',4,_bpE(50,56,18,27)),_bpS('#92400e',6,[[50,30],[56,18]])],
microwave:[_bpS('#64748b',6,_bpR(14,30,72,44),['#e2e8f0',50,52]),_bpS('#111827',5,_bpR(22,38,42,28),['#bae6fd',43,52]),_bpS('#dc2626',6,_bpC(76,44,4)),_bpS('#16a34a',6,_bpC(76,58,4))],
mirror:[_bpS('#38bdf8',6,_bpE(50,44,26,34),['#e0f2fe',50,44]),_bpS('#f8fafc',6,[[38,62],[58,28]]),_bpS('#92400e',7,[[50,78],[50,88]]),_bpS('#92400e',7,[[36,92],[64,92]])],
muffin:[_bpS('#b45309',6,[[32,48],[68,48],[62,88],[38,88],[32,48]],['#fcd34d',50,68]),_bpS('#d97706',6,_bpA(50,48,24,Math.PI,Math.PI*2),['#fde68a',50,38]),_bpS('#78350f',6,_bpC(42,38,3.5)),_bpS('#78350f',6,_bpC(58,34,3.5))],
museum:[_bpS('#d97706',6,[[14,34],[50,16],[86,34],[14,34]]),_bpS('#92400e',7,[[26,40],[26,76]]),_bpS('#92400e',7,[[42,40],[42,76]]),_bpS('#92400e',7,[[58,40],[58,76]]),_bpS('#92400e',7,[[74,40],[74,76]]),_bpS('#78350f',7,[[14,84],[86,84]])],
mustache:[_bpS('#111827',7,[[50,44],[34,30],[16,36],[22,56],[40,58],[50,52],[60,58],[78,56],[84,36],[66,30],[50,44]],['#374151',50,46])],
needle:[_bpS('#94a3b8',6,[[26,84],[72,24]]),_bpS('#64748b',5,_bpE(76,20,6,10)),_bpS('#dc2626',4,_bpA(66,30,22,4.2,1.6))],
ninja:[_bpS('#111827',6,_bpC(50,48,28),['#374151',50,48]),_bpS('#fcd34d',6,_bpR(28,40,44,14),['#fef3c7',50,47]),_bpS('#111827',6,_bpC(41,47,3)),_bpS('#111827',6,_bpC(59,47,3)),_bpS('#dc2626',7,[[28,30],[72,30]]),_bpS('#dc2626',6,[[72,30],[86,44]])],
noodle:[_bpS('#2563eb',6,_bpA(50,58,36,0,Math.PI).concat([[14,58]]),['#bfdbfe',50,70]),_bpS('#f59e0b',6,_bpA(38,50,14,3.4,6)),_bpS('#f59e0b',6,_bpA(60,48,15,3.4,6)),_bpS('#92400e',5,[[64,44],[86,16]]),_bpS('#92400e',5,[[72,46],[92,24]])],
oven:[_bpS('#64748b',6,_bpR(24,22,52,66),['#e2e8f0',50,55]),_bpS('#111827',5,_bpR(32,42,36,34),['#451a03',50,59]),_bpS('#dc2626',6,_bpC(36,32,4)),_bpS('#111827',6,_bpC(50,32,4)),_bpS('#111827',6,_bpC(64,32,4))],
pajamas:[_bpS('#38bdf8',6,[[38,16],[22,26],[16,44],[30,48],[30,64],[70,64],[70,48],[84,44],[78,26],[62,16],[50,26],[38,16]],['#bae6fd',50,44]),_bpS('#2563eb',6,[[34,68],[66,68],[68,92],[56,92],[50,76],[44,92],[32,92],[34,68]])],
passport:[_bpS('#1d4ed8',6,_bpR(30,16,42,68),['#bfdbfe',51,50]),_bpS('#f59e0b',5,_bpC(51,44,13)),_bpS('#f59e0b',5,[[38,68],[64,68]])],
pelican:[_bpS('#f8fafc',6,_bpE(42,60,27,18),['#ffffff',42,60]),_bpS('#f8fafc',7,_bpA(64,48,18,4.4,1.2)),_bpS('#f59e0b',6,[[76,32],[96,44],[74,54],[76,32]],['#fde68a',82,44]),_bpS('#111827',5,_bpC(72,34,2.5)),_bpS('#f59e0b',5,[[40,78],[40,90]]),_bpS('#f59e0b',5,[[54,78],[54,90]])],
perfume:[_bpS('#ec4899',6,_bpR(34,42,32,46),['#fbcfe8',50,65]),_bpS('#f59e0b',6,_bpR(42,24,16,18)),_bpS('#be185d',5,_bpC(50,64,8)),_bpS('#38bdf8',4,_bpC(76,22,3)),_bpS('#38bdf8',4,_bpC(86,30,3))],
planet:[_bpS('#9333ea',6,_bpC(50,50,26),['#e9d5ff',50,50]),_bpS('#f59e0b',6,_bpE(50,56,44,13)),_bpS('#7e22ce',5,_bpC(42,42,6)),_bpS('#38bdf8',5,_bpC(84,20,4))],
pretzel:[_bpS('#b45309',8,_bpC(36,52,17)),_bpS('#b45309',8,_bpC(64,52,17)),_bpS('#92400e',8,[[36,66],[64,38]]),_bpS('#92400e',8,[[64,66],[36,38]]),_bpS('#f8fafc',5,_bpC(34,44,2.5)),_bpS('#f8fafc',5,_bpC(62,60,2.5))],
printer:[_bpS('#64748b',6,_bpR(18,44,64,34),['#e2e8f0',50,61]),_bpS('#f8fafc',5,_bpR(32,20,36,28)),_bpS('#f8fafc',5,_bpR(32,66,36,24)),_bpS('#16a34a',6,_bpC(72,54,4))],
pudding:[_bpS('#f59e0b',6,[[32,44],[68,44],[62,80],[38,80],[32,44]],['#fde68a',50,62]),_bpS('#78350f',7,_bpA(50,44,20,Math.PI,Math.PI*2)),_bpS('#dc2626',6,_bpC(50,26,7))],
quilt:[_bpS('#ec4899',6,_bpR(22,20,56,60)),_bpS('#38bdf8',6,_bpR(22,20,28,30),['#bae6fd',36,35]),_bpS('#f59e0b',6,_bpR(50,20,28,30),['#fde68a',64,35]),_bpS('#16a34a',6,_bpR(22,50,28,30),['#bbf7d0',36,65]),_bpS('#9333ea',6,_bpR(50,50,28,30),['#e9d5ff',64,65])],
radio:[_bpS('#b45309',6,_bpR(18,44,64,40),['#fcd34d',50,64]),_bpS('#111827',5,[[30,44],[76,14]]),_bpS('#78350f',6,_bpC(36,64,11)),_bpS('#111827',6,_bpC(66,58,5)),_bpS('#111827',6,_bpC(66,72,5))],
raspberry:[_bpS('#dc2626',6,_bpC(38,48,13),['#fecaca',38,48]),_bpS('#dc2626',6,_bpC(62,48,13)),_bpS('#dc2626',6,_bpC(50,66,14)),_bpS('#dc2626',6,_bpC(36,70,11)),_bpS('#dc2626',6,_bpC(64,70,11)),_bpS('#16a34a',6,[[50,36],[38,22],[50,30],[62,22],[54,38]])],
ribbon:[_bpS('#ec4899',6,[[50,44],[24,28],[20,54],[50,52],[80,54],[76,28],[50,44]],['#fbcfe8',50,44]),_bpS('#be185d',6,_bpC(50,48,8)),_bpS('#ec4899',6,[[44,54],[36,84],[50,76],[56,88],[58,54]])],
saddle:[_bpS('#92400e',7,_bpA(50,52,34,3.5,5.9)),_bpS('#78350f',6,[[24,64],[76,64],[68,80],[32,80],[24,64]],['#d6a05a',50,72]),_bpS('#f59e0b',6,_bpC(50,34,6))],
saxophone:[_bpS('#f59e0b',9,_bpA(52,54,26,4.4,1.8)),_bpS('#d97706',7,[[70,34],[84,22],[88,38],[74,46]]),_bpS('#111827',6,_bpC(38,76,8)),_bpS('#b45309',5,_bpC(58,44,4)),_bpS('#b45309',5,_bpC(66,56,4))],
seagull:[_bpS('#f8fafc',6,_bpE(46,60,27,16),['#ffffff',46,60]),_bpS('#f8fafc',6,_bpC(70,44,13)),_bpS('#f59e0b',6,[[82,44],[96,50],[82,54],[82,44]]),_bpS('#111827',5,_bpC(74,41,2.5)),_bpS('#94a3b8',6,_bpE(42,58,16,9)),_bpS('#f59e0b',5,[[42,76],[42,88]]),_bpS('#f59e0b',5,[[56,76],[56,88]])],
seesaw:[_bpS('#dc2626',8,[[12,44],[88,64]]),_bpS('#2563eb',7,[[50,56],[36,88],[64,88],[50,56]],['#bfdbfe',50,76]),_bpS('#111827',6,_bpC(22,38,7)),_bpS('#111827',6,_bpC(78,58,7))],
shovel:[_bpS('#92400e',8,[[62,14],[44,52]]),_bpS('#64748b',6,[[30,52],[58,52],[54,84],[42,92],[30,84],[30,52]],['#cbd5e1',44,70]),_bpS('#78350f',6,_bpR(56,8,18,12))],
sink:[_bpS('#38bdf8',6,_bpA(50,62,34,0,Math.PI).concat([[16,62]]),['#e0f2fe',50,72]),_bpS('#64748b',7,[[50,58],[50,30],[66,30]]),_bpS('#64748b',6,[[66,30],[66,42]]),_bpS('#111827',6,[[38,28],[62,28]])],
slippers:[_bpS('#ec4899',6,_bpE(34,66,15,24),['#fbcfe8',34,66]),_bpS('#ec4899',6,_bpE(66,66,15,24),['#fbcfe8',66,66]),_bpS('#be185d',6,_bpA(34,52,13,Math.PI,Math.PI*2)),_bpS('#be185d',6,_bpA(66,52,13,Math.PI,Math.PI*2))],
soda:[_bpS('#dc2626',6,_bpR(36,26,28,62),['#fecaca',50,57]),_bpS('#f8fafc',7,[[36,48],[64,48]]),_bpS('#94a3b8',6,_bpR(42,16,16,10)),_bpS('#f8fafc',4,_bpC(46,64,3)),_bpS('#f8fafc',4,_bpC(56,74,3))],
sofa:[_bpS('#2563eb',6,_bpR(22,34,56,34),['#bfdbfe',50,51]),_bpS('#1d4ed8',6,_bpR(14,52,16,26)),_bpS('#1d4ed8',6,_bpR(70,52,16,26)),_bpS('#2563eb',6,_bpR(28,62,44,18)),_bpS('#111827',6,[[28,84],[28,92]]),_bpS('#111827',6,[[72,84],[72,92]])],
soldier:[_bpS('#fcd34d',6,_bpC(50,38,17),['#fef3c7',50,38]),_bpS('#16a34a',7,_bpA(50,32,19,Math.PI,Math.PI*2)),_bpS('#15803d',8,[[50,56],[50,78]]),_bpS('#15803d',7,[[50,62],[30,72]]),_bpS('#15803d',7,[[50,62],[72,50]]),_bpS('#92400e',6,[[72,50],[88,34]]),_bpS('#166534',7,[[50,78],[38,94]]),_bpS('#166534',7,[[50,78],[62,94]])],
spaghetti:[_bpS('#2563eb',6,_bpA(50,60,36,0,Math.PI).concat([[14,60]]),['#bfdbfe',50,72]),_bpS('#f59e0b',6,_bpA(36,52,15,3.4,6)),_bpS('#f59e0b',6,_bpA(58,50,16,3.4,6)),_bpS('#dc2626',6,_bpC(46,48,6)),_bpS('#dc2626',6,_bpC(64,54,6)),_bpS('#92400e',5,[[66,46],[88,18]])],
staircase:[_bpS('#92400e',7,[[14,88],[34,88],[34,72],[52,72],[52,56],[70,56],[70,40],[88,40]]),_bpS('#b45309',5,[[14,72],[88,24]])],
stamp:[_bpS('#38bdf8',6,_bpR(24,20,52,60),['#e0f2fe',50,50]),_bpS('#f59e0b',6,_bpC(50,44,14)),_bpS('#0284c7',5,[[34,70],[66,70]])],
statue:[_bpS('#94a3b8',7,[[50,34],[50,62]]),_bpS('#94a3b8',6,_bpC(50,24,11),['#e2e8f0',50,24]),_bpS('#94a3b8',7,[[50,42],[28,30]]),_bpS('#94a3b8',7,[[50,42],[74,34]]),_bpS('#64748b',6,_bpR(32,68,36,20))],
swan:[_bpS('#f8fafc',6,_bpE(44,66,28,17),['#ffffff',44,66]),_bpS('#f8fafc',7,_bpA(66,52,20,4.6,1.4)),_bpS('#f59e0b',6,[[82,34],[96,42],[81,46],[82,34]]),_bpS('#111827',5,_bpC(80,36,2.5)),_bpS('#0284c7',5,_bpA(36,92,14,3.4,6)),_bpS('#0284c7',5,_bpA(68,92,14,3.4,6))],
sweater:[_bpS('#dc2626',6,[[38,18],[20,28],[14,52],[30,56],[30,86],[70,86],[70,56],[86,52],[80,28],[62,18],[50,28],[38,18]],['#fecaca',50,56]),_bpS('#f8fafc',6,[[30,66],[70,66]]),_bpS('#f8fafc',6,[[30,78],[70,78]])],
swing:[_bpS('#92400e',7,[[20,90],[36,16]]),_bpS('#92400e',7,[[80,90],[64,16]]),_bpS('#78350f',7,[[28,16],[72,16]]),_bpS('#111827',4,[[42,16],[42,58]]),_bpS('#111827',4,[[58,16],[58,58]]),_bpS('#dc2626',8,[[36,62],[64,62]])],
syringe:[_bpS('#38bdf8',6,_bpR(34,30,30,44),['#e0f2fe',49,52]),_bpS('#64748b',5,[[49,74],[49,94]]),_bpS('#111827',6,[[49,30],[49,16]]),_bpS('#111827',6,[[38,16],[60,16]]),_bpS('#dc2626',6,[[34,58],[64,58]])],
taco:[_bpS('#f59e0b',6,_bpA(50,66,36,Math.PI,Math.PI*2).concat([[86,66],[14,66]]),['#fde68a',50,54]),_bpS('#16a34a',7,_bpA(34,44,12,3.4,6)),_bpS('#dc2626',7,_bpC(52,38,8)),_bpS('#16a34a',7,_bpA(68,44,12,3.4,6))],
teapot:[_bpS('#9333ea',6,_bpE(48,60,30,24),['#e9d5ff',48,60]),_bpS('#7e22ce',7,[[74,52],[92,40],[90,60],[76,64]]),_bpS('#7e22ce',6,_bpA(24,58,13,1.4,4.6)),_bpS('#f59e0b',6,_bpC(48,34,6)),_bpS('#9333ea',6,[[34,38],[62,38]])],
ticket:[_bpS('#f59e0b',6,_bpR(14,34,72,36),['#fef3c7',50,52]),_bpS('#d97706',4,[[62,34],[62,70]]),_bpS('#dc2626',6,_bpC(38,52,10)),_bpS('#111827',4,_bpC(74,52,3))],
tie:[_bpS('#dc2626',6,[[42,16],[58,16],[54,34],[62,72],[50,88],[38,72],[46,34],[42,16]],['#fecaca',50,52]),_bpS('#2563eb',6,[[42,48],[58,40]]),_bpS('#2563eb',6,[[42,66],[60,56]])],
tissue:[_bpS('#38bdf8',6,_bpR(22,54,56,32),['#e0f2fe',50,70]),_bpS('#f8fafc',6,[[38,54],[44,28],[56,40],[62,54]],['#ffffff',50,46]),_bpS('#0284c7',5,[[36,68],[64,68]])],
toilet:[_bpS('#94a3b8',6,_bpR(28,18,36,30),['#e2e8f0',46,33]),_bpS('#f8fafc',6,_bpE(52,62,26,13),['#ffffff',52,62]),_bpS('#94a3b8',6,[[38,72],[38,88],[64,88],[60,72]])],
toothpaste:[_bpS('#38bdf8',6,[[34,34],[66,34],[60,86],[40,86],[34,34]],['#bae6fd',50,60]),_bpS('#dc2626',6,_bpR(42,18,16,16)),_bpS('#f8fafc',6,[[38,56],[62,56]])],
tractor:[_bpS('#16a34a',6,_bpR(38,24,30,34),['#bbf7d0',53,41]),_bpS('#15803d',6,[[68,44],[88,50],[88,66],[38,66]]),_bpS('#111827',7,_bpC(34,72,17),['#374151',34,72]),_bpS('#111827',6,_bpC(76,76,11)),_bpS('#38bdf8',5,_bpR(44,30,18,20))],
trash:[_bpS('#64748b',6,[[32,34],[68,34],[64,88],[36,88],[32,34]],['#cbd5e1',50,62]),_bpS('#475569',7,[[26,34],[74,34]]),_bpS('#475569',6,_bpA(50,34,12,Math.PI,Math.PI*2)),_bpS('#94a3b8',5,[[44,48],[44,76]]),_bpS('#94a3b8',5,[[56,48],[56,76]])],
tunnel:[_bpS('#6b7280',6,[[12,88],[12,44],[30,20],[70,20],[88,44],[88,88]]),_bpS('#111827',6,_bpA(50,88,26,Math.PI,Math.PI*2).concat([[76,88],[24,88]]),['#374151',50,70]),_bpS('#f59e0b',5,[[50,88],[50,74]])],
turkey:[_bpS('#92400e',6,_bpE(44,62,26,22),['#d6a05a',44,62]),_bpS('#dc2626',6,_bpA(70,44,20,4.2,1.2)),_bpS('#f97316',6,_bpA(76,40,24,4.4,1.0)),_bpS('#92400e',6,_bpC(66,36,11)),_bpS('#f59e0b',6,[[76,36],[88,42],[76,48],[76,36]]),_bpS('#dc2626',6,_bpC(72,50,5)),_bpS('#111827',5,_bpC(69,33,2.5))],
typewriter:[_bpS('#374151',6,_bpR(18,56,64,30),['#6b7280',50,71]),_bpS('#f8fafc',5,_bpR(34,16,32,44)),_bpS('#111827',4,[[40,28],[60,28]]),_bpS('#111827',4,[[40,38],[60,38]])].concat([30,42,54,66].map(x=>_bpS('#f8fafc',6,_bpC(x,68,4)))),
uniform:[_bpS('#2563eb',6,[[38,16],[20,26],[14,48],[30,52],[30,86],[70,86],[70,52],[86,48],[80,26],[62,16],[50,28],[38,16]],['#bfdbfe',50,56]),_bpS('#f59e0b',6,[[50,28],[50,86]]),_bpS('#dc2626',6,_bpC(40,44,5))],
vase:[_bpS('#9333ea',6,[[40,34],[60,34],[68,56],[60,86],[40,86],[32,56],[40,34]],['#e9d5ff',50,62]),_bpS('#ec4899',6,_bpC(36,24,9)),_bpS('#f59e0b',6,_bpC(52,16,9)),_bpS('#dc2626',6,_bpC(66,26,9)),_bpS('#16a34a',5,[[44,34],[38,26]]),_bpS('#16a34a',5,[[56,34],[62,28]])],
volleyball:[_bpS('#f8fafc',6,_bpC(50,50,34),['#ffffff',50,50]),_bpS('#2563eb',6,_bpA(50,50,34,-0.6,1.4)),_bpS('#f59e0b',6,_bpA(50,50,24,1.8,4.2)),_bpS('#dc2626',6,_bpA(50,50,34,2.8,4.6))],
wardrobe:[_bpS('#92400e',6,_bpR(26,14,48,76),['#d6a05a',50,52]),_bpS('#78350f',5,[[50,14],[50,90]]),_bpS('#f59e0b',6,_bpC(44,52,3.5)),_bpS('#f59e0b',6,_bpC(56,52,3.5))],
whistle:[_bpS('#dc2626',6,_bpE(44,58,26,19),['#fecaca',44,58]),_bpS('#b91c1c',7,[[62,46],[88,40],[88,56],[64,62]]),_bpS('#111827',6,_bpC(44,58,7)),_bpS('#f59e0b',5,_bpC(30,40,6))],
whiteboard:[_bpS('#64748b',6,_bpR(16,20,68,52),['#ffffff',50,46]),_bpS('#2563eb',5,[[28,38],[52,38]]),_bpS('#dc2626',5,[[28,52],[64,52]]),_bpS('#111827',6,[[30,72],[24,90]]),_bpS('#111827',6,[[70,72],[76,90]])],
wineglass:[_bpS('#9333ea',6,_bpA(50,36,24,0,Math.PI).concat([[26,36]]),['#e9d5ff',50,48]),_bpS('#7e22ce',6,[[50,60],[50,84]]),_bpS('#7e22ce',7,[[34,88],[66,88]])],
wolf:[_bpS('#6b7280',6,_bpC(50,54,28),['#d1d5db',50,54]),_bpS('#6b7280',6,[[30,38],[26,14],[46,28]]),_bpS('#6b7280',6,[[70,38],[74,14],[54,28]]),_bpS('#111827',6,_bpC(40,50,3)),_bpS('#111827',6,_bpC(60,50,3)),_bpS('#374151',6,_bpE(50,68,11,8)),_bpS('#f8fafc',5,[[44,74],[47,84],[51,74]]),_bpS('#f8fafc',5,[[56,74],[53,84],[49,74]])],
wreath:[_bpS('#16a34a',9,_bpC(50,50,32)),_bpS('#15803d',7,_bpC(50,50,20)),_bpS('#dc2626',7,_bpC(50,18,6)),_bpS('#dc2626',7,_bpC(82,50,6)),_bpS('#dc2626',7,_bpC(50,82,6)),_bpS('#dc2626',7,_bpC(18,50,6)),_bpS('#f59e0b',6,[[42,84],[50,76],[58,84],[50,92],[42,84]])],
wrench:[_bpS('#94a3b8',9,[[34,72],[66,40]]),_bpS('#64748b',7,_bpA(74,32,15,0.8,5.2)),_bpS('#64748b',7,_bpC(28,78,11))],
yarn:[_bpS('#ec4899',6,_bpC(44,54,28),['#fbcfe8',44,54]),_bpS('#be185d',4,_bpA(44,54,20,0.4,3.4)),_bpS('#be185d',4,_bpA(44,54,13,2.4,5.6)),_bpS('#ec4899',5,[[68,72],[84,84],[76,92]])],
yoga:[_bpS('#fcd34d',6,_bpC(50,22,11),['#fef3c7',50,22]),_bpS('#9333ea',7,[[50,34],[50,58]]),_bpS('#9333ea',6,[[50,42],[28,30]]),_bpS('#9333ea',6,[[50,42],[72,30]]),_bpS('#2563eb',7,[[50,58],[28,78],[50,70],[72,78],[50,58]]),_bpS('#38bdf8',6,[[18,88],[82,88]])],
yogurt:[_bpS('#ec4899',6,[[34,34],[66,34],[62,86],[38,86],[34,34]],['#fbcfe8',50,62]),_bpS('#f8fafc',6,_bpE(50,34,18,7),['#ffffff',50,34]),_bpS('#dc2626',6,_bpC(50,60,9))],
yoyo:[_bpS('#dc2626',6,_bpC(50,68,22),['#fecaca',50,68]),_bpS('#f59e0b',6,_bpC(50,68,9)),_bpS('#111827',4,[[50,46],[50,12]]),_bpS('#111827',5,_bpE(50,10,10,5))],
zipper:[_bpS('#2563eb',6,_bpR(30,14,40,72),['#bfdbfe',50,50]),_bpS('#111827',5,[[50,14],[50,86]])].concat([24,36,48,60,72].map(y=>_bpS('#64748b',5,[[44,y],[56,y]]))).concat([_bpS('#f59e0b',6,_bpR(45,30,10,16))]),
zoo:[_bpS('#f59e0b',7,[[16,88],[16,36]]),_bpS('#f59e0b',7,[[84,88],[84,36]]),_bpS('#d97706',7,[[10,36],[90,36]]),_bpS('#dc2626',6,_bpR(34,18,32,18),['#fecaca',50,27]),_bpS('#92400e',6,[[38,88],[38,56]]),_bpS('#92400e',6,[[62,88],[62,56]])],
mouse:[_bpS('#9ca3af',6,_bpE(44,60,27,19),['#e5e7eb',44,60]),_bpS('#9ca3af',6,_bpC(70,50,14)),_bpS('#9ca3af',6,_bpC(62,34,9)),_bpS('#f9a8d4',5,_bpC(62,34,5)),_bpS('#111827',5,_bpC(74,47,2.5)),_bpS('#ec4899',5,_bpC(84,54,4)),_bpS('#f9a8d4',5,_bpA(18,56,16,3.4,5.8))],
jar:[_bpS('#38bdf8',6,_bpR(32,30,36,56),['#e0f2fe',50,58]),_bpS('#dc2626',7,_bpR(30,18,40,12)),_bpS('#b45309',6,_bpC(44,62,8)),_bpS('#b45309',6,_bpC(58,72,8))],
pot:[_bpS('#b45309',6,[[28,42],[72,42],[66,84],[34,84],[28,42]],['#fcd34d',50,64]),_bpS('#92400e',7,[[24,42],[76,42]]),_bpS('#16a34a',6,[[50,42],[50,26]]),_bpS('#16a34a',5,_bpE(40,24,10,6)),_bpS('#16a34a',5,_bpE(61,22,10,6))],
cart:[_bpS('#64748b',6,[[18,30],[30,30],[38,66],[78,66],[84,38],[32,38]]),_bpS('#94a3b8',4,[[42,46],[80,46]]),_bpS('#94a3b8',4,[[46,56],[78,56]]),_bpS('#111827',6,_bpC(44,78,7)),_bpS('#111827',6,_bpC(72,78,7))],
basket:[_bpS('#b45309',6,[[24,44],[76,44],[68,84],[32,84],[24,44]],['#fcd34d',50,66]),_bpS('#92400e',5,_bpA(50,44,24,Math.PI,Math.PI*2)),_bpS('#92400e',4,[[38,50],[42,80]]),_bpS('#92400e',4,[[62,50],[58,80]]),_bpS('#dc2626',6,_bpC(42,40,8)),_bpS('#f59e0b',6,_bpC(60,38,8))],
gnome:[_bpS('#dc2626',6,[[50,8],[70,48],[30,48],[50,8]],['#fecaca',50,36]),_bpS('#f8fafc',6,[[34,52],[66,52],[58,86],[50,76],[42,86],[34,52]],['#ffffff',50,68]),_bpS('#fcd34d',6,_bpC(50,54,8))],
web:[_bpS('#64748b',4,_bpC(50,50,38)),_bpS('#64748b',4,_bpC(50,50,25)),_bpS('#64748b',4,_bpC(50,50,13))].concat([0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return _bpS('#64748b',4,[[50,50],[50+Math.cos(r)*40,50+Math.sin(r)*40]])})),
coin:[_bpS('#f59e0b',6,_bpC(50,50,34),['#fde68a',50,50]),_bpS('#d97706',5,_bpC(50,50,24)),_bpS('#b45309',7,[[50,34],[50,66]])],
boot:[_bpS('#92400e',6,[[36,14],[62,14],[62,56],[84,66],[84,82],[36,82],[36,14]],['#d6a05a',52,58]),_bpS('#78350f',7,[[36,82],[84,82]]),_bpS('#f59e0b',6,[[36,30],[62,30]])],
coat:[_bpS('#6d28d9',6,[[38,16],[20,28],[16,66],[30,66],[30,88],[70,88],[70,66],[84,66],[80,28],[62,16],[50,32],[38,16]],['#ddd6fe',50,58]),_bpS('#4c1d95',5,[[50,32],[50,88]]),_bpS('#f59e0b',6,_bpC(50,52,3.5)),_bpS('#f59e0b',6,_bpC(50,68,3.5))],
goal:[_bpS('#111827',7,[[22,86],[22,26],[78,26],[78,86]]),_bpS('#94a3b8',3,[[36,26],[36,86]]),_bpS('#94a3b8',3,[[50,26],[50,86]]),_bpS('#94a3b8',3,[[64,26],[64,86]]),_bpS('#94a3b8',3,[[22,46],[78,46]]),_bpS('#94a3b8',3,[[22,66],[78,66]]),_bpS('#f8fafc',6,_bpC(50,76,9))],
cone:[_bpS('#f97316',6,[[50,16],[68,76],[32,76],[50,16]],['#fed7aa',50,58]),_bpS('#f8fafc',8,[[40,52],[60,52]]),_bpS('#ea580c',7,[[24,84],[76,84]])],
juice:[_bpS('#f97316',6,[[34,30],[66,30],[62,86],[38,86],[34,30]],['#fed7aa',50,60]),_bpS('#dc2626',6,[[56,30],[72,10]]),_bpS('#f8fafc',6,[[36,46],[64,46]]),_bpS('#f59e0b',6,_bpC(78,20,9))],
carpet:[_bpS('#9333ea',6,[[18,62],[38,44],[66,44],[84,58],[66,74],[34,74],[18,62]],['#e9d5ff',50,60]),_bpS('#f59e0b',5,[[30,60],[50,52],[72,60]]),_bpS('#ec4899',5,_bpC(50,62,7))],
cave:[_bpS('#6b7280',6,[[12,88],[16,38],[42,16],[72,22],[88,48],[88,88]]),_bpS('#111827',6,_bpA(50,88,26,Math.PI,Math.PI*2).concat([[76,88],[24,88]]),['#374151',50,72]),_bpS('#9ca3af',6,[[36,34],[42,52],[48,34]])],
comet:[_bpS('#38bdf8',6,_bpC(68,36,16),['#bae6fd',68,36]),_bpS('#0284c7',6,[[56,44],[18,78]]),_bpS('#38bdf8',5,[[62,50],[30,88]]),_bpS('#f59e0b',5,[[52,34],[16,44]])],
eclipse:[_bpS('#f59e0b',6,_bpC(50,50,34),['#fde68a',50,50]),_bpS('#111827',6,_bpC(62,44,28),['#1f2937',62,44])],
meteor:[_bpS('#92400e',6,_bpC(68,36,17),['#d6a05a',68,36]),_bpS('#f97316',7,[[56,44],[20,76]]),_bpS('#f59e0b',6,[[62,50],[34,88]]),_bpS('#dc2626',5,[[52,34],[18,42]])],
satellite:[_bpS('#64748b',6,_bpR(42,38,18,26),['#cbd5e1',51,51]),_bpS('#2563eb',6,_bpR(8,42,28,18),['#bfdbfe',22,51]),_bpS('#2563eb',6,_bpR(66,42,28,18),['#bfdbfe',80,51]),_bpS('#f59e0b',5,[[51,64],[51,80]]),_bpS('#38bdf8',5,_bpA(51,86,12,3.6,5.8))],
potion:[_bpS('#9333ea',6,_bpC(50,64,26),['#e9d5ff',50,64]),_bpS('#7e22ce',6,_bpR(43,28,14,20)),_bpS('#b45309',6,_bpR(41,16,18,12)),_bpS('#ec4899',5,_bpC(42,60,5)),_bpS('#ec4899',5,_bpC(58,72,4))],
knight:[_bpS('#94a3b8',6,_bpA(50,44,26,Math.PI,Math.PI*2).concat([[76,44],[76,72],[24,72],[24,44]]),['#e2e8f0',50,54]),_bpS('#111827',7,[[36,50],[64,50]]),_bpS('#dc2626',7,[[50,18],[50,6],[66,12],[50,18]]),_bpS('#64748b',6,[[50,72],[50,90]])],
mansion:[_bpS('#b45309',6,_bpR(24,42,52,46),['#fef3c7',50,65]),_bpS('#78350f',7,[[18,42],[50,20],[82,42]]),_bpS('#92400e',6,_bpR(10,54,14,34)),_bpS('#92400e',6,_bpR(76,54,14,34)),_bpS('#38bdf8',4,_bpR(32,52,10,12)),_bpS('#38bdf8',4,_bpR(58,52,10,12)),_bpS('#78350f',5,_bpR(45,66,11,22))],
taxi:[_bpS('#f59e0b',6,[[14,66],[18,52],[34,50],[42,36],[64,36],[74,50],[86,54],[86,66],[14,66]],['#fde68a',50,58]),_bpS('#111827',6,_bpC(30,68,8)),_bpS('#111827',6,_bpC(70,68,8)),_bpS('#111827',5,_bpR(42,24,18,10)),_bpS('#38bdf8',4,[[45,40],[63,40],[70,49],[41,49]])],
});
Object.assign(BP_TEMPLATES,{
broom:[_bpS('#92400e',7,[[62,12],[46,52]]),_bpS('#f59e0b',6,[[46,52],[28,86],[40,90],[48,66],[56,90],[66,86],[52,52]],['#fde68a',47,72])],
curtain:[_bpS('#92400e',7,[[14,18],[86,18]]),_bpS('#9333ea',6,[[20,18],[20,84],[38,84],[34,18]],['#e9d5ff',29,52]),_bpS('#9333ea',6,[[80,18],[80,84],[62,84],[66,18]],['#e9d5ff',71,52]),_bpS('#38bdf8',5,_bpR(40,30,20,34))],
sandwich:[_bpS('#f59e0b',6,[[22,38],[78,38],[72,54],[28,54],[22,38]],['#fde68a',50,46]),_bpS('#16a34a',7,[[24,60],[36,68],[48,60],[60,68],[76,60]]),_bpS('#dc2626',7,[[26,72],[74,72]]),_bpS('#d97706',6,[[28,80],[72,80],[66,90],[34,90],[28,80]])],
avocado:[_bpS('#16a34a',6,[[50,16],[70,36],[72,64],[58,86],[42,86],[28,64],[30,36],[50,16]],['#bbf7d0',50,56]),_bpS('#92400e',6,_bpC(50,66,11),['#d6a05a',50,66])],
blender:[_bpS('#38bdf8',6,[[36,18],[64,18],[60,58],[40,58],[36,18]],['#bae6fd',50,40]),_bpS('#64748b',6,_bpR(36,58,28,28),['#cbd5e1',50,72]),_bpS('#dc2626',6,_bpC(50,72,5)),_bpS('#f97316',6,[[40,44],[60,44]])],
caterpillar:[_bpS('#84cc16',6,_bpC(26,62,14),['#d9f99d',26,62]),_bpS('#84cc16',6,_bpC(46,58,15)),_bpS('#84cc16',6,_bpC(66,54,15)),_bpS('#65a30d',6,_bpC(84,48,13)),_bpS('#111827',5,_bpC(88,45,2.5)),_bpS('#111827',4,[[86,36],[92,24]]),_bpS('#111827',4,[[78,36],[74,22]])],
chessboard:[_bpS('#111827',6,_bpR(24,24,52,52))].concat([[24,24],[50,24],[37,37],[63,37],[24,50],[50,50],[37,63],[63,63]].map(p=>_bpS('#111827',5,_bpR(p[0],p[1],13,13),['#374151',p[0]+6,p[1]+6]))),
escalator:[_bpS('#64748b',7,[[16,84],[44,84],[72,44],[88,44]]),_bpS('#94a3b8',6,[[16,70],[40,70],[68,30],[88,30]]),_bpS('#475569',5,[[34,84],[34,70]]),_bpS('#475569',5,[[52,64],[52,50]]),_bpS('#475569',5,[[70,44],[70,30]])],
ferriswheel:[_bpS('#dc2626',6,_bpC(50,44,34)),_bpS('#f59e0b',5,[[50,44],[50,10]]),_bpS('#f59e0b',5,[[50,44],[84,44]]),_bpS('#f59e0b',5,[[50,44],[16,44]]),_bpS('#2563eb',6,_bpC(50,10,7)),_bpS('#16a34a',6,_bpC(84,44,7)),_bpS('#9333ea',6,_bpC(16,44,7)),_bpS('#111827',7,[[50,44],[34,90]]),_bpS('#111827',7,[[50,44],[66,90]])],
firefly:[_bpS('#111827',6,_bpE(50,56,16,24),['#4b5563',50,56]),_bpS('#f59e0b',7,_bpC(50,72,11),['#fde68a',50,72]),_bpS('#38bdf8',5,_bpE(28,40,15,8)),_bpS('#38bdf8',5,_bpE(72,40,15,8)),_bpS('#111827',6,_bpC(50,28,9)),_bpS('#f59e0b',5,_bpC(20,78,4)),_bpS('#f59e0b',5,_bpC(82,80,4))],
hammock:[_bpS('#92400e',7,[[14,90],[14,30]]),_bpS('#92400e',7,[[86,90],[86,30]]),_bpS('#ec4899',7,_bpA(50,34,38,0.25,2.9)),_bpS('#f59e0b',6,_bpA(50,40,34,0.35,2.8)),_bpS('#16a34a',6,_bpC(14,24,13)),_bpS('#16a34a',6,_bpC(86,24,13))],
card:[_bpS('#dc2626',6,_bpR(28,18,44,64),['#fee2e2',50,50]),_bpS('#ec4899',6,[[50,62],[38,48],[36,36],[46,32],[50,40],[54,32],[64,36],[62,48],[50,62]],['#fbcfe8',50,46])],
testtube:[_bpS('#38bdf8',6,[[40,16],[60,16],[60,72],[50,86],[40,72],[40,16]],['#e0f2fe',50,52]),_bpS('#16a34a',7,[[42,52],[58,52],[58,70],[50,82],[42,70],[42,52]]),_bpS('#f8fafc',5,_bpC(48,62,3)),_bpS('#f8fafc',5,_bpC(54,70,2.5))],
stadium:[_bpS('#16a34a',6,_bpE(50,62,40,22),['#bbf7d0',50,62]),_bpS('#f8fafc',5,_bpE(50,62,22,11)),_bpS('#64748b',6,_bpA(50,58,42,3.5,5.9)),_bpS('#f59e0b',6,_bpC(18,28,6)),_bpS('#f59e0b',6,_bpC(82,28,6))],
wheel:[_bpS('#111827',7,_bpC(50,50,30)),_bpS('#64748b',6,_bpC(50,50,9)),_bpS('#64748b',6,[[50,50],[50,22]]),_bpS('#64748b',6,[[50,50],[74,64]]),_bpS('#64748b',6,[[50,50],[26,64]])],
sign:[_bpS('#92400e',7,[[50,44],[50,90]]),_bpS('#dc2626',6,_bpR(24,16,52,30),['#fecaca',50,31]),_bpS('#f8fafc',7,[[34,31],[66,31]])],
bowl:[_bpS('#2563eb',6,_bpA(50,52,36,0,Math.PI).concat([[14,52]]),['#bfdbfe',50,68]),_bpS('#f59e0b',6,_bpE(50,50,34,9)),_bpS('#dc2626',6,_bpC(42,44,6)),_bpS('#16a34a',6,_bpC(60,44,6))],
skate:[_bpS('#dc2626',6,[[30,24],[52,24],[52,52],[78,60],[78,72],[30,72],[30,24]],['#fecaca',50,54]),_bpS('#111827',6,_bpC(38,84,7)),_bpS('#111827',6,_bpC(66,84,7)),_bpS('#64748b',6,[[30,76],[78,76]])],
remote:[_bpS('#111827',6,_bpR(38,14,24,72),['#374151',50,50]),_bpS('#dc2626',6,_bpC(50,26,5)),_bpS('#f8fafc',6,_bpC(44,44,4)),_bpS('#f8fafc',6,_bpC(56,44,4)),_bpS('#38bdf8',6,_bpC(50,62,6))],
panda:[_bpS('#111827',6,_bpC(50,54,28),['#f8fafc',50,54]),_bpS('#111827',7,_bpC(28,32,11),['#374151',28,32]),_bpS('#111827',7,_bpC(72,32,11),['#374151',72,32]),_bpS('#111827',6,_bpE(40,50,7,9)),_bpS('#111827',6,_bpE(60,50,7,9)),_bpS('#f8fafc',5,_bpC(40,48,2.5)),_bpS('#f8fafc',5,_bpC(60,48,2.5)),_bpS('#111827',5,_bpE(50,64,5,4))],
drill:[_bpS('#f59e0b',6,_bpR(24,34,38,24),['#fde68a',43,46]),_bpS('#111827',6,[[62,40],[86,46],[62,52]]),_bpS('#92400e',7,[[36,58],[42,84],[56,84],[52,58]]),_bpS('#dc2626',6,_bpC(34,46,5))],
puzzle:[_bpS('#38bdf8',6,[[30,30],[46,30],[46,20],[58,20],[58,30],[72,30],[72,48],[82,48],[82,60],[72,60],[72,76],[30,76],[30,30]],['#bae6fd',50,54])],
paddle:[_bpS('#dc2626',6,_bpC(44,42,24),['#fecaca',44,42]),_bpS('#92400e',8,[[60,60],[80,84]]),_bpS('#f8fafc',6,_bpC(72,30,10))],
wave:[_bpS('#0284c7',7,_bpA(44,58,34,3.6,6.2)),_bpS('#38bdf8',7,_bpA(58,66,26,3.8,6.0)),_bpS('#bae6fd',6,_bpC(76,30,9)),_bpS('#0284c7',6,_bpA(36,88,16,3.4,6))],
ice:[_bpS('#38bdf8',6,_bpR(28,34,44,44),['#e0f2fe',50,56]),_bpS('#bae6fd',5,[[28,34],[42,20],[84,20],[72,34]]),_bpS('#bae6fd',5,[[72,34],[84,20],[84,62],[72,78]]),_bpS('#0284c7',5,[[40,48],[58,64]])],
constellation:[_bpS('#111827',5,[[22,70],[38,44],[56,56],[70,30],[84,44]]),_bpS('#f59e0b',7,_bpC(22,70,6),['#fde68a',22,70]),_bpS('#f59e0b',7,_bpC(38,44,6)),_bpS('#f59e0b',7,_bpC(56,56,6)),_bpS('#f59e0b',7,_bpC(70,30,6)),_bpS('#f59e0b',7,_bpC(84,44,6)),_bpS('#38bdf8',5,_bpC(30,20,3)),_bpS('#38bdf8',5,_bpC(88,76,3))],
maze:[_bpS('#111827',6,_bpR(18,18,64,64)),_bpS('#374151',6,[[18,38],[58,38],[58,62],[34,62]]),_bpS('#374151',6,[[82,58],[62,58]]),_bpS('#374151',6,[[40,18],[40,50]]),_bpS('#dc2626',6,_bpC(70,72,5))],
whirlpool:[_bpS('#0284c7',7,_bpA(50,52,38,0.4,4.4)),_bpS('#38bdf8',7,_bpA(50,52,26,2.4,6.2)),_bpS('#2563eb',7,_bpA(50,52,14,4.2,1.8)),_bpS('#111827',6,_bpC(50,52,5))],
coral:[_bpS('#ec4899',8,[[50,88],[50,52]]),_bpS('#ec4899',7,[[50,66],[32,48]]),_bpS('#f472b6',7,[[50,58],[70,40]]),_bpS('#ec4899',6,[[32,48],[26,30]]),_bpS('#f472b6',6,[[70,40],[78,24]]),_bpS('#f59e0b',6,_bpC(26,26,6)),_bpS('#f59e0b',6,_bpC(80,20,6)),_bpS('#0284c7',5,_bpA(36,94,14,3.4,6))],
chameleon:[_bpS('#16a34a',6,_bpE(44,56,28,18),['#bbf7d0',44,56]),_bpS('#16a34a',6,_bpC(72,46,14)),_bpS('#f59e0b',6,_bpC(74,42,6)),_bpS('#111827',5,_bpC(74,42,2.5)),_bpS('#15803d',7,_bpA(20,62,16,3.4,6.0)),_bpS('#16a34a',6,[[34,72],[30,88]]),_bpS('#16a34a',6,[[58,72],[62,88]]),_bpS('#92400e',6,[[16,90],[88,90]])],
fishingrod:[_bpS('#92400e',6,[[22,86],[78,18]]),_bpS('#111827',3,[[78,18],[78,52]]),_bpS('#f97316',6,[[68,60],[82,50],[90,60],[82,70],[68,60]],['#fed7aa',79,60]),_bpS('#111827',5,_bpC(85,57,2)),_bpS('#0284c7',5,_bpA(40,92,16,3.4,6))],
});

/* BUILD 254: blueprint accuracy — missing common/hard words ki asal
   pehchan wali drawings (pehle in par 'No drawing available' aata tha). */
Object.assign(BP_TEMPLATES,{
carousel:[_bpS('#dc2626',6,[[50,10],[86,36],[14,36],[50,10]],['#fecaca',50,28]),_bpS('#f59e0b',6,_bpC(50,8,5)),_bpS('#64748b',5,[[26,36],[26,78]]),_bpS('#64748b',5,[[50,36],[50,78]]),_bpS('#64748b',5,[[74,36],[74,78]]),_bpS('#92400e',6,_bpE(26,60,11,8),['#fcd34d',26,60]),_bpS('#ec4899',6,_bpE(74,60,11,8),['#fbcfe8',74,60]),_bpS('#2563eb',7,[[12,84],[88,84]])],
hangglider:[_bpS('#dc2626',6,[[50,18],[94,52],[50,42],[6,52],[50,18]],['#fecaca',50,38]),_bpS('#111827',5,[[50,42],[34,66]]),_bpS('#111827',5,[[50,42],[66,66]]),_bpS('#111827',5,[[34,66],[66,66]]),_bpS('#2563eb',7,[[50,58],[50,76]]),_bpS('#fcd34d',6,_bpC(50,52,6))],
harmonica:[_bpS('#b45309',6,_bpR(14,40,72,24),['#fcd34d',50,52]),_bpS('#94a3b8',6,_bpR(14,34,72,10)),_bpS('#111827',4,[[26,44],[26,60]]),_bpS('#111827',4,[[38,44],[38,60]]),_bpS('#111827',4,[[50,44],[50,60]]),_bpS('#111827',4,[[62,44],[62,60]]),_bpS('#111827',4,[[74,44],[74,60]])],
honeycomb:[_bpS('#d97706',5,[[36,24],[52,24],[60,38],[52,52],[36,52],[28,38],[36,24]],['#fde68a',44,38]),_bpS('#d97706',5,[[60,38],[76,38],[84,52],[76,66],[60,66],[52,52],[60,38]]),_bpS('#d97706',5,[[36,52],[52,52],[60,66],[52,80],[36,80],[28,66],[36,52]]),_bpS('#111827',6,_bpE(78,24,10,8),['#f59e0b',78,24]),_bpS('#38bdf8',5,_bpE(72,14,9,5)),_bpS('#38bdf8',5,_bpE(86,14,9,5))],
jetski:[_bpS('#dc2626',6,[[14,68],[34,52],[62,52],[86,62],[80,74],[24,74],[14,68]],['#fecaca',50,66]),_bpS('#111827',7,[[44,52],[58,36],[70,40]]),_bpS('#2563eb',7,[[52,52],[50,34]]),_bpS('#fcd34d',6,_bpC(52,26,8)),_bpS('#0284c7',6,_bpA(30,88,15,3.4,6)),_bpS('#0284c7',6,_bpA(66,88,15,3.4,6))],
jungle:[_bpS('#92400e',7,[[24,88],[26,48]]),_bpS('#16a34a',7,_bpA(26,46,24,3.6,5.9)),_bpS('#16a34a',7,_bpA(26,46,24,3.9,0.3)),_bpS('#92400e',7,[[74,88],[72,40]]),_bpS('#15803d',7,_bpA(72,38,26,3.6,5.9)),_bpS('#15803d',7,_bpA(72,38,26,3.9,0.3)),_bpS('#16a34a',6,_bpC(50,66,17),['#bbf7d0',50,66]),_bpS('#15803d',7,[[8,90],[92,90]])],
laundry:[_bpS('#64748b',5,[[8,24],[92,24]]),_bpS('#2563eb',6,[[18,24],[18,56],[38,56],[38,24]],['#bfdbfe',28,42]),_bpS('#ec4899',6,[[46,24],[42,44],[52,58],[62,44],[58,24]],['#fbcfe8',52,42]),_bpS('#f59e0b',6,[[68,24],[68,50],[86,50],[86,24]],['#fde68a',77,38]),_bpS('#111827',5,[[24,24],[24,16]]),_bpS('#111827',5,[[76,24],[76,16]])],
ostrich:[_bpS('#374151',6,_bpE(42,58,28,20),['#9ca3af',42,58]),_bpS('#f9a8d4',7,[[62,48],[72,22],[82,16]]),_bpS('#f9a8d4',6,_bpE(86,16,9,7)),_bpS('#f59e0b',6,[[94,16],[100,20],[94,24]]),_bpS('#111827',5,_bpC(86,14,2.5)),_bpS('#6b7280',6,_bpE(40,56,17,12)),_bpS('#f59e0b',6,[[34,76],[32,94]]),_bpS('#f59e0b',6,[[54,76],[58,94]])],
playground:[_bpS('#dc2626',7,[[24,84],[44,34]]),_bpS('#f59e0b',7,[[44,34],[84,72],[84,84],[58,58]]),_bpS('#2563eb',6,[[24,84],[24,34],[44,34]]),_bpS('#111827',5,[[30,60],[40,60]]),_bpS('#111827',5,[[30,72],[38,72]]),_bpS('#16a34a',7,[[8,90],[92,90]])],
postman:[_bpS('#2563eb',6,_bpC(50,30,15),['#fcd34d',50,30]),_bpS('#1d4ed8',7,_bpA(50,26,17,Math.PI,Math.PI*2)),_bpS('#1d4ed8',8,[[50,46],[50,68]]),_bpS('#111827',7,[[50,68],[38,90]]),_bpS('#111827',7,[[50,68],[62,90]]),_bpS('#92400e',6,_bpR(60,52,26,20),['#fcd34d',73,62]),_bpS('#f8fafc',5,_bpR(18,44,20,14)),_bpS('#2563eb',6,[[50,52],[34,58]])],
restaurant:[_bpS('#92400e',6,_bpR(22,44,56,44),['#fef3c7',50,66]),_bpS('#dc2626',7,[[16,44],[24,26],[76,26],[84,44],[70,50],[58,44],[46,50],[34,44],[16,44]],['#fecaca',50,38]),_bpS('#64748b',5,[[38,62],[38,80]]),_bpS('#64748b',5,[[34,62],[34,72]]),_bpS('#64748b',5,[[42,62],[42,72]]),_bpS('#64748b',6,_bpE(62,66,7,11)),_bpS('#64748b',5,[[62,77],[62,84]])],
rollercoaster:[_bpS('#64748b',6,[[6,30],[30,72],[52,26],[74,66],[94,34]]),_bpS('#dc2626',7,[[6,24],[30,66],[52,20],[74,60],[94,28]]),_bpS('#475569',5,[[18,52],[18,88]]),_bpS('#475569',5,[[52,26],[52,88]]),_bpS('#475569',5,[[84,48],[84,88]]),_bpS('#f59e0b',6,_bpR(44,10,18,12),['#fde68a',53,16]),_bpS('#111827',5,_bpC(48,24,4)),_bpS('#111827',5,_bpC(58,24,4))],
safari:[_bpS('#f59e0b',6,_bpC(80,20,12),['#fde68a',80,20]),_bpS('#92400e',7,[[22,88],[24,48]]),_bpS('#16a34a',7,_bpE(24,40,26,11),['#bbf7d0',24,40]),_bpS('#d6a05a',6,_bpE(58,66,22,14),['#fef3c7',58,66]),_bpS('#d6a05a',7,[[74,60],[84,42],[92,48],[84,66]]),_bpS('#111827',5,_bpC(86,50,2.5)),_bpS('#d6a05a',7,[[44,78],[44,90]]),_bpS('#d6a05a',7,[[68,78],[68,90]])],
scarecrow:[_bpS('#92400e',7,[[50,34],[50,88]]),_bpS('#92400e',7,[[18,52],[82,52]]),_bpS('#f59e0b',6,_bpC(50,28,14),['#fde68a',50,28]),_bpS('#b45309',7,_bpE(50,18,24,7)),_bpS('#111827',5,_bpC(45,27,2.5)),_bpS('#111827',5,_bpC(55,27,2.5)),_bpS('#2563eb',7,[[38,52],[62,52],[58,72],[42,72],[38,52]]),_bpS('#eab308',5,[[18,52],[10,62]]),_bpS('#eab308',5,[[82,52],[90,62]])],
spacestation:[_bpS('#64748b',7,[[50,50],[50,26]]),_bpS('#94a3b8',6,_bpR(40,44,20,22),['#e2e8f0',50,55]),_bpS('#2563eb',6,_bpR(6,40,30,18),['#bfdbfe',21,49]),_bpS('#2563eb',6,_bpR(64,40,30,18),['#bfdbfe',79,49]),_bpS('#1d4ed8',4,[[16,40],[16,58]]),_bpS('#1d4ed8',4,[[26,40],[26,58]]),_bpS('#1d4ed8',4,[[74,40],[74,58]]),_bpS('#1d4ed8',4,[[84,40],[84,58]]),_bpS('#dc2626',6,_bpC(50,20,6)),_bpS('#f59e0b',5,_bpC(84,82,4)),_bpS('#f59e0b',5,_bpC(16,78,4))],
sushi:[_bpS('#111827',6,_bpC(36,54,24),['#1f2937',36,54]),_bpS('#f8fafc',6,_bpC(36,54,17),['#ffffff',36,54]),_bpS('#f97316',6,_bpC(36,54,9),['#fed7aa',36,54]),_bpS('#f8fafc',6,_bpE(72,62,20,13),['#ffffff',72,62]),_bpS('#f97316',6,_bpE(72,52,20,10),['#fdba74',72,52]),_bpS('#92400e',5,[[58,22],[88,44]]),_bpS('#92400e',5,[[70,16],[94,36]])],
swimmingpool:[_bpS('#0284c7',6,_bpR(14,44,72,38),['#bae6fd',50,63]),_bpS('#38bdf8',5,_bpA(32,60,12,3.4,6)),_bpS('#38bdf8',5,_bpA(60,70,12,3.4,6)),_bpS('#94a3b8',6,[[24,44],[24,24],[40,24],[40,44]]),_bpS('#94a3b8',5,[[24,34],[40,34]]),_bpS('#dc2626',6,_bpC(70,36,10),['#f8fafc',70,36]),_bpS('#f59e0b',6,_bpC(84,18,9))],
thunderstorm:[_bpS('#475569',6,[[24,44],[20,30],[36,20],[50,12],[66,16],[76,26],[86,34],[82,44],[24,44]],['#94a3b8',52,32]),_bpS('#f59e0b',7,[[52,44],[36,70],[50,70],[42,94],[70,62],[54,62],[64,44],[52,44]],['#fde68a',52,68]),_bpS('#0284c7',6,[[24,56],[18,74]]),_bpS('#0284c7',6,[[82,56],[76,74]])],
tricycle:[_bpS('#111827',6,_bpC(30,72,17)),_bpS('#111827',6,_bpC(72,80,10)),_bpS('#111827',6,_bpC(88,80,10)),_bpS('#dc2626',6,[[30,72],[52,46],[76,64]]),_bpS('#dc2626',6,[[52,46],[80,80]]),_bpS('#111827',5,[[52,46],[48,34],[40,34]]),_bpS('#111827',6,_bpC(56,68,6))],
trombone:[_bpS('#f59e0b',7,[[14,44],[62,44]]),_bpS('#f59e0b',7,[[14,60],[74,60]]),_bpS('#d97706',6,[[62,30],[90,18],[90,58],[62,52],[62,30]],['#fde68a',78,38]),_bpS('#b45309',6,_bpA(14,52,8,1.5,4.7)),_bpS('#b45309',6,[[74,60],[74,72],[40,72]])],
underwater:[_bpS('#0284c7',7,_bpA(28,26,15,3.4,6)),_bpS('#38bdf8',7,_bpA(62,26,15,3.4,6)),_bpS('#f97316',6,[[26,62],[44,48],[62,54],[72,62],[62,72],[44,76],[26,62]],['#fed7aa',50,62]),_bpS('#f97316',6,[[28,62],[16,50],[18,74],[28,62]]),_bpS('#111827',5,_bpC(62,58,3)),_bpS('#16a34a',7,[[84,92],[80,66],[88,50]]),_bpS('#38bdf8',4,_bpC(84,38,5)),_bpS('#38bdf8',4,_bpC(90,24,4))],
vacuum:[_bpS('#9333ea',6,_bpE(38,72,26,16),['#e9d5ff',38,72]),_bpS('#7e22ce',7,_bpA(56,66,22,4.2,1.2)),_bpS('#111827',7,[[72,48],[88,78]]),_bpS('#374151',8,[[78,82],[96,82]]),_bpS('#111827',6,_bpC(28,88,7)),_bpS('#111827',6,_bpC(52,88,7))],
washingmachine:[_bpS('#64748b',6,_bpR(26,14,48,74),['#e2e8f0',50,51]),_bpS('#38bdf8',6,_bpC(50,56,19),['#bae6fd',50,56]),_bpS('#0284c7',5,_bpA(50,60,12,0.4,2.8)),_bpS('#111827',5,_bpC(64,24,4)),_bpS('#dc2626',5,_bpC(36,24,3)),_bpS('#94a3b8',5,[[26,34],[74,34]])],
wheelbarrow:[_bpS('#16a34a',6,[[18,44],[82,44],[70,68],[32,68],[18,44]],['#bbf7d0',50,56]),_bpS('#92400e',6,[[70,62],[92,50]]),_bpS('#92400e',6,[[66,68],[88,72]]),_bpS('#111827',6,_bpC(36,80,11)),_bpS('#92400e',6,[[64,68],[64,84]]),_bpS('#b45309',6,_bpE(50,40,24,10))],
xylophone:[_bpS('#dc2626',7,[[22,30],[34,30],[34,78],[22,78],[22,30]],['#fecaca',28,54]),_bpS('#f97316',7,[[38,30],[50,30],[50,72],[38,72],[38,30]]),_bpS('#eab308',7,[[54,30],[66,30],[66,66],[54,66],[54,30]]),_bpS('#16a34a',7,[[70,30],[82,30],[82,60],[70,60],[70,30]]),_bpS('#92400e',6,[[30,20],[52,44]]),_bpS('#dc2626',6,_bpC(28,18,6)),_bpS('#92400e',6,[[76,16],[62,42]]),_bpS('#2563eb',6,_bpC(78,14,6))],
binoculars:[_bpS('#111827',6,_bpR(22,30,22,44),['#374151',33,52]),_bpS('#111827',6,_bpR(56,30,22,44),['#374151',67,52]),_bpS('#38bdf8',6,_bpC(33,68,9),['#bae6fd',33,68]),_bpS('#38bdf8',6,_bpC(67,68,9),['#bae6fd',67,68]),_bpS('#111827',7,[[44,40],[56,40]]),_bpS('#111827',6,_bpC(50,32,6))],
cartoon:[_bpS('#f59e0b',6,_bpC(50,52,32),['#fde68a',50,52]),_bpS('#111827',7,_bpC(38,44,4)),_bpS('#111827',7,_bpC(62,44,4)),_bpS('#b45309',7,_bpA(50,54,20,0.2,2.9)),_bpS('#ec4899',6,_bpC(30,60,6)),_bpS('#ec4899',6,_bpC(70,60,6)),_bpS('#dc2626',6,_bpA(50,30,24,3.6,5.8))],
catapult:[_bpS('#92400e',7,[[18,84],[82,84]]),_bpS('#92400e',7,[[30,84],[50,52],[70,84]]),_bpS('#78350f',8,[[50,52],[78,24]]),_bpS('#64748b',6,_bpE(82,22,11,7)),_bpS('#111827',6,_bpC(30,90,7)),_bpS('#111827',6,_bpC(70,90,7))],
chainsaw:[_bpS('#f97316',6,_bpR(14,44,34,26),['#fed7aa',31,57]),_bpS('#94a3b8',6,[[48,48],[88,42],[94,54],[88,66],[48,64],[48,48]],['#e2e8f0',70,54]),_bpS('#111827',4,[[56,50],[56,62]]),_bpS('#111827',4,[[68,48],[68,62]]),_bpS('#111827',4,[[80,47],[80,63]]),_bpS('#374151',7,_bpA(30,44,14,Math.PI,Math.PI*2))],
champagne:[_bpS('#16a34a',6,[[44,30],[56,30],[58,48],[68,62],[68,90],[32,90],[32,62],[42,48],[44,30]],['#bbf7d0',50,72]),_bpS('#f59e0b',7,_bpR(42,14,16,18)),_bpS('#f8fafc',5,_bpR(40,62,20,18)),_bpS('#38bdf8',4,_bpC(38,20,4)),_bpS('#38bdf8',4,_bpC(62,12,5)),_bpS('#38bdf8',4,_bpC(70,26,3.5))],
chandelier:[_bpS('#111827',5,[[50,6],[50,30]]),_bpS('#f59e0b',6,_bpA(50,52,34,0.3,2.8)),_bpS('#f59e0b',6,_bpC(50,42,9),['#fde68a',50,42]),_bpS('#f97316',6,_bpE(18,44,5,9)),_bpS('#f97316',6,_bpE(82,44,5,9)),_bpS('#f97316',6,_bpE(50,66,5,9)),_bpS('#38bdf8',5,_bpC(32,66,4)),_bpS('#38bdf8',5,_bpC(68,66,4))],
climbingwall:[_bpS('#64748b',6,_bpR(28,10,46,80),['#cbd5e1',51,50]),_bpS('#dc2626',7,_bpC(40,28,6)),_bpS('#2563eb',7,_bpC(62,38,6)),_bpS('#16a34a',7,_bpC(44,56,6)),_bpS('#f59e0b',7,_bpC(64,68,6)),_bpS('#9333ea',7,_bpC(40,78,6)),_bpS('#111827',5,[[74,10],[88,90]])],
cornfield:[_bpS('#16a34a',7,[[24,90],[24,44]]),_bpS('#16a34a',7,[[50,90],[50,36]]),_bpS('#16a34a',7,[[76,90],[76,44]]),_bpS('#eab308',6,_bpE(24,36,8,16),['#fef08a',24,36]),_bpS('#eab308',6,_bpE(50,28,8,16),['#fef08a',50,28]),_bpS('#eab308',6,_bpE(76,36,8,16),['#fef08a',76,36]),_bpS('#15803d',6,_bpA(24,62,16,3.6,5.8)),_bpS('#15803d',6,_bpA(76,62,16,3.6,5.8))],
costume:[_bpS('#9333ea',6,[[38,18],[22,28],[16,50],[30,54],[30,86],[70,86],[70,54],[84,50],[78,28],[62,18],[50,30],[38,18]],['#e9d5ff',50,58]),_bpS('#f59e0b',6,_bpC(50,52,10)),_bpS('#dc2626',7,[[30,72],[70,72]]),_bpS('#111827',6,_bpR(36,8,28,12))],
crayons:[_bpS('#dc2626',8,[[30,84],[30,34]]),_bpS('#dc2626',6,[[24,34],[30,16],[36,34]]),_bpS('#2563eb',8,[[50,84],[50,30]]),_bpS('#2563eb',6,[[44,30],[50,12],[56,30]]),_bpS('#16a34a',8,[[70,84],[70,34]]),_bpS('#16a34a',6,[[64,34],[70,16],[76,34]]),_bpS('#92400e',6,_bpR(18,78,64,14))],
cupboard:[_bpS('#92400e',6,_bpR(24,14,52,76),['#d6a05a',50,52]),_bpS('#78350f',5,[[50,14],[50,90]]),_bpS('#78350f',5,[[24,50],[76,50]]),_bpS('#f59e0b',6,_bpC(44,54,3.5)),_bpS('#f59e0b',6,_bpC(56,54,3.5))],
dandelion:[_bpS('#16a34a',6,[[50,92],[50,52]]),_bpS('#94a3b8',5,_bpC(50,38,20)),_bpS('#cbd5e1',4,[[50,38],[34,24]]),_bpS('#cbd5e1',4,[[50,38],[50,16]]),_bpS('#cbd5e1',4,[[50,38],[68,24]]),_bpS('#cbd5e1',4,[[50,38],[30,42]]),_bpS('#cbd5e1',4,[[50,38],[72,42]]),_bpS('#94a3b8',4,_bpC(82,20,6)),_bpS('#94a3b8',4,_bpC(90,36,5))],
dartboard:[_bpS('#111827',6,_bpC(50,50,38),['#374151',50,50]),_bpS('#f8fafc',6,_bpC(50,50,29),['#ffffff',50,50]),_bpS('#dc2626',6,_bpC(50,50,20),['#fecaca',50,50]),_bpS('#f8fafc',6,_bpC(50,50,11)),_bpS('#dc2626',7,_bpC(50,50,5),['#dc2626',50,50]),_bpS('#2563eb',6,[[50,50],[82,18]]),_bpS('#2563eb',6,[[82,18],[72,16],[80,28]])],
doorbell:[_bpS('#64748b',6,_bpR(34,22,32,56),['#e2e8f0',50,50]),_bpS('#f59e0b',6,_bpC(50,44,11),['#fde68a',50,44]),_bpS('#111827',5,_bpC(50,44,4)),_bpS('#38bdf8',5,_bpA(50,44,24,-0.8,0.8)),_bpS('#38bdf8',5,_bpA(50,44,24,2.3,3.9))],
dumbbell:[_bpS('#111827',9,[[28,50],[72,50]]),_bpS('#374151',7,_bpR(12,30,14,40),['#6b7280',19,50]),_bpS('#374151',7,_bpR(28,36,11,28)),_bpS('#374151',7,_bpR(61,36,11,28)),_bpS('#374151',7,_bpR(74,30,14,40),['#6b7280',81,50])],
earphones:[_bpS('#111827',5,_bpA(50,36,30,3.6,6.0)),_bpS('#111827',6,_bpC(26,62,11),['#374151',26,62]),_bpS('#111827',6,_bpC(74,62,11),['#374151',74,62]),_bpS('#38bdf8',5,_bpC(26,62,5)),_bpS('#38bdf8',5,_bpC(74,62,5)),_bpS('#64748b',4,[[26,73],[40,90]])],
earthquake:[_bpS('#92400e',7,[[8,64],[34,64],[44,78],[56,60],[70,74],[92,66]]),_bpS('#78350f',6,[[44,78],[40,92]]),_bpS('#78350f',6,[[56,60],[62,92]]),_bpS('#64748b',6,_bpR(24,26,20,38),['#cbd5e1',34,45]),_bpS('#475569',6,[[62,64],[76,28],[90,36],[84,68]],['#e2e8f0',76,52])],
easel:[_bpS('#92400e',7,[[50,10],[26,90]]),_bpS('#92400e',7,[[50,10],[74,90]]),_bpS('#92400e',7,[[50,10],[50,90]]),_bpS('#f8fafc',6,_bpR(28,24,44,38),['#ffffff',50,43]),_bpS('#38bdf8',5,_bpC(62,36,7)),_bpS('#16a34a',6,[[32,58],[48,40],[60,54],[68,46]]),_bpS('#b45309',7,[[24,66],[76,66]])],
emerald:[_bpS('#059669',6,[[32,22],[68,22],[84,44],[50,86],[16,44],[32,22]],['#a7f3d0',50,50]),_bpS('#047857',4,[[16,44],[84,44]]),_bpS('#047857',4,[[32,22],[42,44],[50,86]]),_bpS('#047857',4,[[68,22],[58,44],[50,86]])],
exercisebike:[_bpS('#111827',6,_bpC(30,74,15)),_bpS('#111827',6,_bpC(74,78,11)),_bpS('#dc2626',6,[[30,74],[50,48],[72,52],[74,78]]),_bpS('#111827',6,[[50,48],[46,32],[36,32]]),_bpS('#111827',6,[[72,52],[80,34],[90,36]]),_bpS('#64748b',6,_bpR(20,88,64,6))],
freezer:[_bpS('#64748b',6,_bpR(20,34,60,52),['#e2e8f0',50,60]),_bpS('#475569',6,[[20,48],[80,48]]),_bpS('#111827',6,[[70,40],[78,40]]),_bpS('#38bdf8',5,_bpC(38,66,8)),_bpS('#0284c7',4,[[38,58],[38,74]]),_bpS('#0284c7',4,[[31,62],[45,70]]),_bpS('#0284c7',4,[[45,62],[31,70]])],
gasstation:[_bpS('#dc2626',6,_bpR(34,30,32,56),['#fee2e2',50,58]),_bpS('#38bdf8',5,_bpR(41,38,18,18)),_bpS('#111827',6,[[66,44],[80,38],[84,66]]),_bpS('#f59e0b',7,[[28,30],[72,30]]),_bpS('#64748b',7,[[16,88],[90,88]])],
grasshopper:[_bpS('#16a34a',6,_bpE(46,58,28,15),['#bbf7d0',46,58]),_bpS('#16a34a',6,_bpC(74,48,12)),_bpS('#111827',5,_bpC(78,45,3)),_bpS('#15803d',6,[[36,66],[22,44],[14,78]]),_bpS('#15803d',6,[[56,70],[50,88]]),_bpS('#15803d',5,[[80,38],[94,20]]),_bpS('#15803d',5,[[72,38],[78,18]]),_bpS('#84cc16',5,_bpE(42,48,22,8))],
greenhouse:[_bpS('#16a34a',6,_bpA(50,84,38,Math.PI,Math.PI*2).concat([[88,84],[12,84]]),['#dcfce7',50,64]),_bpS('#15803d',4,_bpA(50,84,24,Math.PI,Math.PI*2)),_bpS('#15803d',4,[[50,46],[50,84]]),_bpS('#92400e',6,[[38,84],[38,66]]),_bpS('#ec4899',6,_bpC(38,60,8)),_bpS('#92400e',6,[[62,84],[62,70]]),_bpS('#f59e0b',6,_bpC(62,64,8))],
handcuffs:[_bpS('#94a3b8',7,_bpC(32,62,18)),_bpS('#94a3b8',7,_bpC(68,62,18)),_bpS('#64748b',5,_bpC(44,40,6)),_bpS('#64748b',5,_bpC(56,40,6)),_bpS('#475569',6,[[32,44],[44,34]]),_bpS('#475569',6,[[68,44],[56,34]])],
harbor:[_bpS('#92400e',6,[[22,62],[78,62],[68,80],[32,80],[22,62]],['#d6a05a',50,71]),_bpS('#64748b',6,_bpR(38,40,26,22)),_bpS('#dc2626',6,_bpR(56,24,10,18)),_bpS('#0284c7',6,_bpA(30,90,14,3.4,6)),_bpS('#0284c7',6,_bpA(66,90,14,3.4,6)),_bpS('#f59e0b',6,_bpC(86,18,9))],
jigsaw:[_bpS('#2563eb',6,[[24,28],[42,28],[42,20],[56,20],[56,28],[76,28],[76,46],[84,46],[84,60],[76,60],[76,80],[24,80],[24,28]],['#bfdbfe',50,54]),_bpS('#dc2626',5,[[24,54],[76,54]]),_bpS('#f59e0b',6,_bpC(38,42,7))],
jukebox:[_bpS('#dc2626',6,_bpA(50,48,34,Math.PI,Math.PI*2).concat([[84,88],[16,88],[16,48]]),['#fecaca',50,62]),_bpS('#f59e0b',6,_bpA(50,48,24,Math.PI,Math.PI*2)),_bpS('#111827',6,_bpC(50,58,13),['#374151',50,58]),_bpS('#38bdf8',5,_bpR(34,76,32,9))],
lawnmower:[_bpS('#dc2626',6,[[24,62],[70,62],[78,76],[20,76],[24,62]],['#fecaca',50,70]),_bpS('#111827',6,_bpC(32,82,9)),_bpS('#111827',6,_bpC(68,82,9)),_bpS('#374151',7,[[30,62],[14,30]]),_bpS('#374151',7,[[14,30],[30,26]]),_bpS('#16a34a',7,[[8,94],[92,94]])],
lipstick:[_bpS('#dc2626',6,[[42,42],[58,42],[58,22],[50,12],[42,22],[42,42]],['#fecaca',50,30]),_bpS('#f59e0b',6,_bpR(38,42,24,12)),_bpS('#111827',6,_bpR(36,54,28,34),['#374151',50,71])],
megaphone:[_bpS('#dc2626',6,[[26,40],[72,22],[72,78],[26,60],[26,40]],['#fecaca',50,50]),_bpS('#b91c1c',6,_bpE(72,50,9,28)),_bpS('#111827',7,[[34,60],[40,82]]),_bpS('#38bdf8',5,_bpA(84,50,14,-0.9,0.9))],
milkshake:[_bpS('#ec4899',6,[[34,36],[40,88],[60,88],[66,36],[34,36]],['#fbcfe8',50,62]),_bpS('#f8fafc',6,_bpE(50,34,19,10)),_bpS('#dc2626',6,_bpC(50,22,7)),_bpS('#2563eb',7,[[56,30],[72,10]])],
nutcracker:[_bpS('#dc2626',6,_bpR(34,16,32,20),['#fecaca',50,26]),_bpS('#fcd34d',6,_bpC(50,48,15),['#fef3c7',50,48]),_bpS('#f8fafc',6,[[40,56],[60,56],[56,70],[44,70],[40,56]]),_bpS('#2563eb',7,[[38,72],[62,72],[60,92],[40,92],[38,72]]),_bpS('#111827',5,_bpC(44,46,2.5)),_bpS('#111827',5,_bpC(56,46,2.5))],
paintbrush:[_bpS('#92400e',9,[[30,78],[62,40]]),_bpS('#94a3b8',8,[[62,40],[72,30]]),_bpS('#2563eb',7,[[72,30],[88,14],[92,28],[80,38],[72,30]],['#bfdbfe',82,26]),_bpS('#2563eb',6,_bpC(24,86,6))],
pliers:[_bpS('#94a3b8',7,[[42,44],[34,14],[46,12],[52,40]]),_bpS('#94a3b8',7,[[58,44],[66,14],[54,12],[48,40]]),_bpS('#111827',6,_bpC(50,48,6)),_bpS('#dc2626',8,[[46,54],[32,88]]),_bpS('#dc2626',8,[[54,54],[68,88]])],
propeller:[_bpS('#64748b',6,_bpE(50,26,11,22),['#cbd5e1',50,26]),_bpS('#64748b',6,_bpE(26,64,22,11),['#cbd5e1',26,64]),_bpS('#64748b',6,_bpE(74,64,22,11),['#cbd5e1',74,64]),_bpS('#dc2626',7,_bpC(50,50,10),['#fecaca',50,50])],
recordplayer:[_bpS('#92400e',6,_bpR(16,34,68,44),['#d6a05a',50,56]),_bpS('#111827',6,_bpC(44,56,20),['#1f2937',44,56]),_bpS('#dc2626',6,_bpC(44,56,7)),_bpS('#94a3b8',6,[[76,40],[58,58]]),_bpS('#111827',6,_bpC(78,38,6))],
rhinoceros:[_bpS('#6b7280',6,_bpE(44,56,30,21),['#d1d5db',44,56]),_bpS('#6b7280',6,_bpC(74,50,16),['#d1d5db',74,50]),_bpS('#f8fafc',6,[[86,42],[96,24],[90,50]]),_bpS('#111827',5,_bpC(76,46,2.8)),_bpS('#6b7280',8,[[28,74],[28,90]]),_bpS('#6b7280',8,[[58,74],[58,90]]),_bpS('#475569',5,[[15,48],[9,68]])],
scubadiver:[_bpS('#111827',7,[[30,66],[58,44]]),_bpS('#fcd34d',6,_bpC(66,38,11)),_bpS('#38bdf8',6,_bpR(56,30,22,12)),_bpS('#94a3b8',8,[[44,50],[62,34]]),_bpS('#111827',7,[[30,66],[14,80]]),_bpS('#f59e0b',7,[[14,80],[4,74],[8,88]]),_bpS('#38bdf8',4,_bpC(84,24,5)),_bpS('#38bdf8',4,_bpC(90,38,4))],
skippingrope:[_bpS('#dc2626',6,_bpA(50,52,38,0.2,2.9)),_bpS('#92400e',8,[[14,44],[8,30]]),_bpS('#92400e',8,[[86,44],[92,30]]),_bpS('#2563eb',7,[[50,52],[50,72]]),_bpS('#fcd34d',6,_bpC(50,42,10)),_bpS('#111827',6,[[50,72],[38,90]]),_bpS('#111827',6,[[50,72],[62,90]])],
skydiver:[_bpS('#2563eb',7,[[50,44],[50,66]]),_bpS('#fcd34d',6,_bpC(50,32,11)),_bpS('#2563eb',7,[[50,50],[24,40]]),_bpS('#2563eb',7,[[50,50],[76,40]]),_bpS('#111827',7,[[50,66],[34,86]]),_bpS('#111827',7,[[50,66],[66,86]]),_bpS('#dc2626',6,_bpR(40,44,20,18)),_bpS('#38bdf8',5,_bpA(24,20,12,3.4,6)),_bpS('#38bdf8',5,_bpA(72,16,12,3.4,6))],
solarpanel:[_bpS('#1d4ed8',6,[[18,30],[82,18],[88,58],[24,70],[18,30]],['#bfdbfe',52,44]),_bpS('#2563eb',4,[[38,27],[44,67]]),_bpS('#2563eb',4,[[60,23],[66,63]]),_bpS('#2563eb',4,[[21,50],[85,38]]),_bpS('#64748b',7,[[52,66],[52,88]]),_bpS('#f59e0b',6,_bpC(86,14,9))],
sombrero:[_bpS('#f59e0b',7,_bpE(50,62,44,13),['#fde68a',50,62]),_bpS('#d97706',6,_bpA(50,62,24,Math.PI,Math.PI*2),['#fef3c7',50,50]),_bpS('#dc2626',7,[[26,60],[74,60]]),_bpS('#16a34a',6,_bpC(20,64,4)),_bpS('#2563eb',6,_bpC(80,64,4))],
spatula:[_bpS('#92400e',8,[[34,84],[58,44]]),_bpS('#94a3b8',6,[[58,44],[72,16],[90,24],[76,52],[58,44]],['#e2e8f0',74,34]),_bpS('#64748b',5,[[70,34],[82,28]])],
spinningtop:[_bpS('#dc2626',6,[[26,36],[74,36],[50,84],[26,36]],['#fecaca',50,54]),_bpS('#f59e0b',7,[[26,48],[74,48]]),_bpS('#2563eb',7,[[50,36],[50,18]]),_bpS('#111827',6,_bpC(50,14,6)),_bpS('#38bdf8',5,_bpA(50,54,40,3.8,5.6))],
spotlight:[_bpS('#111827',6,_bpR(18,34,30,32),['#374151',33,50]),_bpS('#f59e0b',6,[[48,38],[90,20],[90,80],[48,62]],['#fef3c7',68,50]),_bpS('#111827',7,[[33,66],[24,90]]),_bpS('#111827',7,[[33,66],[44,90]])],
sprinkler:[_bpS('#16a34a',7,[[8,90],[92,90]]),_bpS('#64748b',7,[[50,90],[50,64]]),_bpS('#dc2626',7,_bpC(50,60,8)),_bpS('#38bdf8',5,_bpA(50,60,34,3.7,5.5)),_bpS('#38bdf8',5,_bpA(50,60,34,3.9,0.1)),_bpS('#0284c7',5,[[24,44],[16,62]]),_bpS('#0284c7',5,[[76,44],[84,62]])],
stethoscope:[_bpS('#111827',6,_bpA(42,42,26,3.4,6.1)),_bpS('#111827',6,_bpC(18,34,7)),_bpS('#111827',6,_bpC(66,34,7)),_bpS('#374151',6,[[60,62],[72,78]]),_bpS('#94a3b8',7,_bpC(76,82,10),['#e2e8f0',76,82])],
sunrise:[_bpS('#f59e0b',7,_bpA(50,68,28,Math.PI,Math.PI*2),['#fde68a',50,56]),_bpS('#f97316',6,[[50,24],[50,12]]),_bpS('#f97316',6,[[26,36],[18,28]]),_bpS('#f97316',6,[[74,36],[82,28]]),_bpS('#16a34a',8,[[6,72],[94,72]]),_bpS('#0284c7',6,_bpA(32,86,14,3.4,6)),_bpS('#0284c7',6,_bpA(66,86,14,3.4,6))],
sweetcorn:[_bpS('#eab308',6,_bpE(50,44,17,32),['#fef08a',50,44]),_bpS('#ca8a04',4,[[40,20],[40,68]]),_bpS('#ca8a04',4,[[50,14],[50,74]]),_bpS('#ca8a04',4,[[60,20],[60,68]]),_bpS('#16a34a',7,[[38,66],[24,92],[46,80]]),_bpS('#16a34a',7,[[62,66],[76,92],[54,80]])],
tambourine:[_bpS('#b45309',7,_bpC(50,52,34)),_bpS('#f8fafc',6,_bpC(50,52,27),['#fef3c7',50,52]),_bpS('#94a3b8',6,_bpC(50,20,7)),_bpS('#94a3b8',6,_bpC(82,52,7)),_bpS('#94a3b8',6,_bpC(50,84,7)),_bpS('#94a3b8',6,_bpC(18,52,7))],
timemachine:[_bpS('#64748b',6,_bpR(28,30,44,52),['#e2e8f0',50,56]),_bpS('#38bdf8',6,_bpC(50,52,16),['#bae6fd',50,52]),_bpS('#111827',5,[[50,52],[50,42]]),_bpS('#111827',5,[[50,52],[59,56]]),_bpS('#9333ea',6,_bpA(50,52,42,3.8,5.8)),_bpS('#dc2626',6,_bpC(50,20,6))],
totempole:[_bpS('#92400e',7,[[42,92],[42,12],[58,12],[58,92]]),_bpS('#dc2626',6,_bpC(50,26,13),['#fecaca',50,26]),_bpS('#2563eb',6,_bpC(50,52,13),['#bfdbfe',50,52]),_bpS('#16a34a',6,_bpC(50,78,13),['#bbf7d0',50,78]),_bpS('#111827',5,_bpC(45,24,2.5)),_bpS('#111827',5,_bpC(55,24,2.5)),_bpS('#f59e0b',6,[[37,52],[24,44]]),_bpS('#f59e0b',6,[[63,52],[76,44]])],
triangleruler:[_bpS('#f59e0b',6,[[22,82],[50,18],[82,82],[22,82]],['#fef3c7',51,62]),_bpS('#f8fafc',6,[[42,68],[54,42],[66,68],[42,68]]),_bpS('#b45309',4,[[32,74],[40,74]]),_bpS('#b45309',4,[[64,74],[72,74]])],
valley:[_bpS('#16a34a',6,[[6,18],[38,74],[62,74],[94,18]],['#bbf7d0',50,66]),_bpS('#0284c7',7,_bpA(50,80,20,3.4,6)),_bpS('#f59e0b',6,_bpC(50,24,11),['#fde68a',50,24]),_bpS('#15803d',6,_bpC(20,44,10)),_bpS('#15803d',6,_bpC(80,44,10))],
vendingmachine:[_bpS('#dc2626',6,_bpR(28,12,44,78),['#fee2e2',50,51]),_bpS('#38bdf8',5,_bpR(34,20,24,44),['#bae6fd',46,42]),_bpS('#f59e0b',6,_bpR(38,26,7,12)),_bpS('#16a34a',6,_bpR(48,26,7,12)),_bpS('#9333ea',6,_bpR(38,44,7,12)),_bpS('#111827',5,_bpR(34,72,24,12)),_bpS('#111827',5,_bpC(66,28,4))],
wateringcan:[_bpS('#16a34a',6,_bpR(34,44,38,36),['#bbf7d0',53,62]),_bpS('#15803d',7,[[34,54],[14,36]]),_bpS('#15803d',6,_bpE(12,34,9,6)),_bpS('#15803d',6,_bpA(72,56,14,-1.4,1.4)),_bpS('#38bdf8',5,[[10,48],[6,62]]),_bpS('#38bdf8',5,[[18,50],[16,64]])],
windchime:[_bpS('#92400e',7,[[24,18],[76,18]]),_bpS('#64748b',5,[[32,18],[32,58]]),_bpS('#94a3b8',7,_bpR(27,58,10,26)),_bpS('#64748b',5,[[50,18],[50,66]]),_bpS('#94a3b8',7,_bpR(45,66,10,26)),_bpS('#64748b',5,[[68,18],[68,58]]),_bpS('#94a3b8',7,_bpR(63,58,10,26)),_bpS('#dc2626',6,_bpC(50,12,6))],
wishbone:[_bpS('#f8fafc',9,[[34,16],[50,58],[66,16]]),_bpS('#e2e8f0',9,[[50,58],[50,88]]),_bpS('#94a3b8',5,_bpC(34,14,6)),_bpS('#94a3b8',5,_bpC(66,14,6))],
camel:[_bpS('#d6a05a',6,_bpE(44,58,28,18),['#fef3c7',44,58]),_bpS('#b45309',6,_bpA(38,46,13,Math.PI,Math.PI*2)),_bpS('#b45309',6,_bpA(58,46,12,Math.PI,Math.PI*2)),_bpS('#d6a05a',7,[[66,52],[78,30],[88,36],[80,58]]),_bpS('#111827',5,_bpC(84,40,2.5)),_bpS('#d6a05a',7,[[28,72],[28,92]]),_bpS('#d6a05a',7,[[58,72],[58,92]]),_bpS('#92400e',6,[[17,52],[10,72]])],
cheetah:[_bpS('#f59e0b',6,_bpE(44,58,29,18),['#fde68a',44,58]),_bpS('#f59e0b',6,_bpC(74,46,14)),_bpS('#111827',5,_bpC(34,52,3)),_bpS('#111827',5,_bpC(50,64,3)),_bpS('#111827',5,_bpC(58,48,3)),_bpS('#111827',5,_bpC(78,44,2.5)),_bpS('#f59e0b',7,_bpA(16,50,17,3.2,5.8)),_bpS('#f59e0b',7,[[30,72],[24,92]]),_bpS('#f59e0b',7,[[60,72],[68,92]])],
seahorse:[_bpS('#f59e0b',7,_bpA(52,50,28,3.8,1.4)),_bpS('#f59e0b',6,_bpC(66,26,12),['#fde68a',66,26]),_bpS('#d97706',6,[[76,26],[92,30],[76,36]]),_bpS('#111827',5,_bpC(68,23,2.5)),_bpS('#f97316',6,_bpE(40,48,13,9)),_bpS('#d97706',5,[[44,66],[58,72]]),_bpS('#0284c7',5,_bpA(30,92,13,3.4,6))],
sloth:[_bpS('#92400e',8,[[10,24],[90,24]]),_bpS('#a16207',6,_bpE(50,58,22,26),['#d6a05a',50,58]),_bpS('#fcd34d',6,_bpC(50,44,15),['#fef3c7',50,44]),_bpS('#111827',5,_bpC(44,42,2.5)),_bpS('#111827',5,_bpC(56,42,2.5)),_bpS('#92400e',7,[[38,40],[30,24]]),_bpS('#92400e',7,[[62,40],[70,24]])],
phoenix:[_bpS('#f97316',7,[[50,48],[14,20],[24,56],[42,60]]),_bpS('#f97316',7,[[50,48],[86,20],[76,56],[58,60]]),_bpS('#dc2626',6,_bpE(50,58,15,20),['#fecaca',50,58]),_bpS('#f59e0b',6,_bpC(50,34,11)),_bpS('#f59e0b',6,[[59,34],[72,40],[59,46]]),_bpS('#dc2626',7,[[44,76],[36,94]]),_bpS('#f97316',7,[[56,76],[64,94]])],
sphinx:[_bpS('#d6a05a',6,_bpE(46,68,32,17),['#fef3c7',46,68]),_bpS('#d6a05a',6,_bpC(72,40,16),['#fde68a',72,40]),_bpS('#2563eb',7,_bpA(72,38,20,3.4,6.0)),_bpS('#111827',5,_bpC(76,38,2.5)),_bpS('#d6a05a',8,[[66,80],[92,80]]),_bpS('#b45309',7,[[24,80],[24,90]])],
ufo:[_bpS('#94a3b8',6,_bpE(50,58,42,15),['#e2e8f0',50,58]),_bpS('#38bdf8',6,_bpA(50,52,22,Math.PI,Math.PI*2),['#bae6fd',50,42]),_bpS('#16a34a',6,_bpC(50,40,8)),_bpS('#f59e0b',6,_bpC(26,62,5)),_bpS('#dc2626',6,_bpC(50,66,5)),_bpS('#f59e0b',6,_bpC(74,62,5)),_bpS('#fde68a',6,[[38,72],[30,92],[70,92],[62,72]])],
alien:[_bpS('#84cc16',6,_bpE(50,48,26,32),['#d9f99d',50,48]),_bpS('#111827',7,_bpE(38,46,8,13)),_bpS('#111827',7,_bpE(62,46,8,13)),_bpS('#365314',5,_bpA(50,66,9,0.3,2.8)),_bpS('#65a30d',6,[[38,20],[30,8]]),_bpS('#65a30d',6,[[62,20],[70,8]])],
blackhole:[_bpS('#111827',7,_bpC(50,50,17),['#000000',50,50]),_bpS('#f59e0b',7,_bpE(50,50,42,14)),_bpS('#f97316',6,_bpE(50,50,34,10)),_bpS('#38bdf8',5,_bpC(16,18,4)),_bpS('#38bdf8',5,_bpC(86,24,4)),_bpS('#f8fafc',5,_bpC(80,82,3))],
aurora:[_bpS('#111827',6,_bpR(10,14,80,58),['#1e3a8a',50,43]),_bpS('#22c55e',8,_bpA(50,66,44,3.7,5.7)),_bpS('#38bdf8',7,_bpA(50,74,44,3.8,5.6)),_bpS('#a855f7',6,_bpA(50,82,44,3.9,5.5)),_bpS('#f8fafc',5,_bpC(24,26,3)),_bpS('#f8fafc',5,_bpC(76,22,3)),_bpS('#0f172a',7,[[8,88],[34,66],[54,82],[72,64],[94,88]])],
avalanche:[_bpS('#64748b',6,[[10,88],[48,20],[90,88],[10,88]],['#e2e8f0',50,66]),_bpS('#f8fafc',7,[[40,34],[48,20],[58,34],[50,30],[44,38],[40,34]]),_bpS('#bae6fd',7,_bpC(62,58,13)),_bpS('#e0f2fe',7,_bpC(78,76,15)),_bpS('#38bdf8',6,_bpC(48,78,10))],
geyser:[_bpS('#92400e',7,[[18,88],[82,88]]),_bpS('#38bdf8',8,[[50,88],[46,40]]),_bpS('#0284c7',8,[[56,88],[58,34]]),_bpS('#bae6fd',7,_bpE(52,26,20,13)),_bpS('#38bdf8',5,_bpC(30,36,6)),_bpS('#38bdf8',5,_bpC(74,30,7)),_bpS('#64748b',6,_bpE(50,90,30,8))],
quicksand:[_bpS('#d6a05a',7,_bpE(50,74,42,16),['#fef3c7',50,74]),_bpS('#b45309',5,_bpE(50,74,26,10)),_bpS('#b45309',5,_bpE(50,74,13,6)),_bpS('#fcd34d',6,_bpC(50,48,11)),_bpS('#2563eb',8,[[50,58],[50,72]]),_bpS('#2563eb',7,[[50,62],[32,50]]),_bpS('#2563eb',7,[[50,62],[68,50]])],
kaleidoscope:[_bpS('#9333ea',6,_bpC(50,50,38),['#e9d5ff',50,50]),_bpS('#dc2626',6,[[50,50],[50,14],[72,32],[50,50]]),_bpS('#2563eb',6,[[50,50],[84,62],[60,82],[50,50]]),_bpS('#16a34a',6,[[50,50],[28,80],[16,56],[50,50]]),_bpS('#f59e0b',6,_bpC(50,50,10))],
labyrinth:[_bpS('#111827',6,_bpC(50,50,40)),_bpS('#374151',6,_bpA(50,50,30,0.6,5.6)),_bpS('#374151',6,_bpA(50,50,20,2.4,7.4)),_bpS('#374151',6,_bpA(50,50,10,4.2,9.2)),_bpS('#dc2626',6,_bpC(50,50,5))],
marsrover:[_bpS('#d97706',6,_bpR(28,38,44,24),['#fde68a',50,50]),_bpS('#92400e',7,[[36,62],[26,80]]),_bpS('#92400e',7,[[64,62],[76,80]]),_bpS('#111827',6,_bpC(24,84,9)),_bpS('#111827',6,_bpC(50,86,9)),_bpS('#111827',6,_bpC(78,84,9)),_bpS('#64748b',6,[[62,38],[72,18]]),_bpS('#38bdf8',6,_bpR(64,10,18,12)),_bpS('#b45309',7,[[6,94],[94,94]])],
});
/* Phrase/compound aliases: flat word -> sahi template key. */
const BP_ALIASES={sailboat:'boat',sunflower:'flower',starfish:'fish',jellyfish:'fish',
goldfish:'fish',swordfish:'fish',cupcake:'cake',pancake:'cake',snowball:'ball',
eyeglasses:'glasses',sunglasses:'glasses',handbag:'bag',seashell:'shell',
gingerbread:'bread',houseboat:'boat',treehouse:'house',dollhouse:'house',
wizard:'wizardhat',witch:'wizardhat',hippo:'hippopotamus',teddybear:'bear',
telephone:'phone',refrigerator:'fridge',icecreamcone:'icecream',
vanillaicecream:'icecream',hotairballoon:'balloon',piggybank:'pig',
giftbox:'gift',presentbox:'gift',rocketship:'rocket',fishtank:'fish',
koalabear:'koala',magnifyingglass:'detective',wineglass:'wineglass',
railway:'train',tram:'train',tramcar:'train',motorbike:'motorcycle',
raincoat:'coat',wintercoat:'coat',chest:'treasure',bulb:'lightbulb',
seaturtle:'turtle',golfcart:'golf',schoolbus:'bus',birthdaycake:'cake',
weddingcake:'cake',hotchocolate:'chocolate',christmastree:'christmastree',
trafficlight:'trafficlight',icecream:'icecream',wizardhat:'wizardhat',
witchhat:'wizardhat',soccerball:'ball',firetruck:'truck',ambulance:'truck',
present:'gift',sock:'socks',plane:'airplane',cycle:'bicycle',
television:'tv',grape:'grapes',chick:'duck',cub:'bear',joey:'kangaroo',
kitten:'cat',puppy:'dog',bunny:'rabbit',pony:'horse',lamb:'sheep',
calf:'cow',kid:'goat',hen:'chicken',rooster:'chicken',rat:'mouse',shipwreck:'ship',warship:'ship',sail:'boat',yachtsail:'yacht',pianokeys:'piano',submarinewindow:'submarine',
trophycup:'trophy',turtleshell:'turtle',snailshell:'snail',
tortoiseshell:'tortoise',windowbox:'window',broomstick:'broom',
wildflower:'flower',hamburger:'burger',notebook:'book',glacier:'iceberg',
cap:'hat',uniformcap:'uniform',swimmingcap:'hat',nightsky:'moon',
lemonade:'juice',icecube:'ice',pingpong:'paddle',ferriswheel:'ferriswheel',
fishingrod:'fishingrod',testtube:'testtube'};
Object.assign(BP_ALIASES,{birthday:'cake',cheeseburger:'burger',rowboat:'boat',sushiroll:'sushi',swimmingpool:'swimmingpool',vacuumcleaner:'vacuum',washingmachine:'washingmachine',hangglider:'hangglider',jetski:'jetski',spacestation:'spacestation',rollercoaster:'rollercoaster',playgroundslide:'playground',junglegym:'playground',trafficlightpole:'trafficlight',tromboneslide:'trombone',vacuumhose:'vacuum',washingline:'laundry',fruitbasket:'apple',fruitsalad:'apple',gardenhose:'sprinkler',kitchengarden:'garden',vegetablegarden:'garden',rhino:'rhinoceros',rhinohorn:'rhinoceros',sweetcorn:'sweetcorn',corn:'sweetcorn',gemstone:'diamond',emerald:'emerald',alligator:'crocodile',labyrinth:'labyrinth',maze:'maze',supernova:'star',comet:'star',meteor:'star',spaceship:'rocket',sleigh:'sled',caravan:'camel',reef:'coral',oasis:'island',dunes:'desert',volcanoeruption:'volcano',lava:'volcano',crystal:'diamond',pirateship:'ship',ghostship:'ship',treasurechest:'treasure',wizardspellbook:'book',spellbook:'book',potion:'bottle',cauldron:'pot',broom:'broom',wand:'wand',magicwand:'wand',saxophone:'trumpet',flute:'harmonica',accordion:'harmonica',banjo:'guitar',ukulele:'guitar',harp:'guitar',cello:'violin',microphone:'megaphone',speaker:'megaphone',radio:'tv',televisionremote:'tv',remotecontrol:'tv',smartphone:'phone',mobilephone:'phone',telephonebooth:'phone',phonebooth:'phone',laptopcomputer:'laptop',desktop:'computer',printer:'computer',camera2:'camera',videocamera:'camera',moviecamera:'camera',telescopelens:'telescope',microscope:'telescope',binocular:'binoculars',sunglass:'glasses',eyeglass:'glasses',swimminggoggles:'glasses',goggles:'glasses',helmet:'hat',partyhat:'hat',strawhat:'hat',sunhat:'hat',tophat:'hat',cowboyhat:'cowboy',safarihat:'hat',pilothat:'hat',uniform:'shirt',sweater:'shirt',tanktop:'shirt',pajamas:'shirt',rainboots:'shoe',winterboots:'shoe',joggingshoes:'shoe',slippers:'shoe',sneakers:'shoe',sandals:'shoe',highheels:'shoe',necklacechain:'necklace',pearlnecklace:'necklace',earrings:'earring',bracelet:'ring',weddingring:'ring',goldmedal:'medal',trophycup:'trophy',soccergoal:'football',footballgoal:'football',tennisracket:'tennis',pingpong:'tennis',tabletennis:'tennis',baseballbat:'baseball',golfclub:'golf',skateboardramp:'skateboard',surfboardfin:'surfboard',snowboard:'surfboard',skilift:'mountain',iceskating:'snow',figureskating:'snow',swimmingcap:'hat',diving:'scubadiver',scuba:'scubadiver',snorkel:'scubadiver',lifeguard:'swimmingpool',waterpark:'swimmingpool',pool:'swimmingpool',beachumbrella:'umbrella',picnicblanket:'blanket',blanket:'blanket',quilt:'blanket',pillow:'bed',mattress:'bed',sofa:'chair',couch:'chair',armchair:'chair',officechair:'chair',studentdesk:'table',teacherdesk:'table',dinnertable:'table',desk:'table',wardrobe:'cupboard',cabinet:'cupboard',bookshelf:'book',library:'book',bookstore:'book',classroom:'school',chalkboard:'school',whiteboard:'school',homework:'book',notebookpage:'book',newspaper:'book',magazine:'book',photoalbum:'camera',passport:'book',ticket:'book',map:'book',treasuremap:'treasure',compass:'clock',watchstrap:'watch',pocketwatch:'watch',alarmclock:'clock',wallclock:'clock',clocktower:'castle',lighthousebeam:'lighthouse',windmillblades:'windmill',watermill:'windmill',ferris:'ferriswheel',carouselhorse:'carousel',bumpercars:'car',racecar:'car',sportscar:'car',policecar:'car',taxi:'car',yellowtaxi:'car',limousine:'car',ambulance2:'truck',firetruck2:'truck',garbagetruck:'truck',dumptruck:'truck',towtruck:'truck',pickuptruck:'truck',schoolbusstop:'bus',tourbus:'bus',doubledecker:'bus',tramcar2:'train',bullet:'train',locomotive:'train',steamtrain:'train',toytrain:'train',railwaytrack:'train',traintrack:'train',trainstation:'train',subway:'train',monorail:'train',cablecar:'train',motorcycle2:'bicycle',motorbike2:'bicycle',scooter:'bicycle',tricyclewheel:'tricycle',unicycle:'bicycle',wheelchair:'chair',stroller:'chair',shoppingcart:'bag',shoppingbag:'bag',schoolbag:'backpack',suitcase:'bag',luggage:'bag',handbag2:'bag',purse:'bag',wallet:'bag',briefcase:'bag',toolbox:'box',giftbox2:'gift',presentbox2:'gift',cardboardbox:'box',treasurebox:'treasure',jewelrybox:'ring',musicbox:'piano',jackinthebox:'box',piggybankcoin:'pig',coin:'medal',silvercoin:'medal',goldcoin:'medal',bank:'hospital',postoffice:'postman',mailbox:'postman',mailboxflag:'postman',letter:'envelope',envelope:'book',stamp:'book',package:'box',parcel:'box',delivery:'truck'});
Object.assign(BP_ALIASES,{fairground:'ferriswheel',goalkeeper:'football',halloweenmask:'ghost',hangingplant:'flower',headband:'hat',hikingtrail:'mountain',insectnet:'butterfly',keychain:'key',makeupbrush:'paintbrush',marblerun:'ball',marchband:'drum',measuringtape:'triangleruler',netball:'basketball',oilpainting:'easel',olivebranch:'leaf',orchard:'tree',parkingmeter:'car',peppermill:'bottle',rockclimbing:'climbingwall',rooftiles:'house',sausageroll:'bread',sciencelab:'testtube',seedpacket:'flower',sockpuppet:'socks',sodacan:'bottle',sofacushion:'chair',soldier:'superhero',studentdesk2:'table',thanksgivingdinner:'turkey',theatermask:'cartoon',todaynewspaper:'book',trafficcone:'hat',tugboat:'boat',tulip:'flower',tunnel:'bridge',turkey:'chicken',tvantenna:'tv',typewriter:'keyboard',umbrellastand:'umbrella',underwatercave:'underwater',uniformcap2:'hat',vase:'flower',vaseflowers:'flower',vegetablebasket:'carrot',velvetcurtain:'curtain',ventfan:'fan',violinbow:'violin',volcanoash:'volcano',volleyballnet:'volleyball',votingbooth:'box',waffleiron:'waffle',wagonwheel:'wheel',walkingstick:'cane',wallclock2:'clock',walnuttree:'tree',wardrobe2:'cupboard',warship2:'ship',watchstrap2:'watch',waterbottle:'bottle',waterfallpool:'waterfall',watergun:'gun',wavepool:'swimmingpool',waxcandle:'candle',weathervane:'windmill',weddingdress:'dress',weightlifting:'dumbbell',wheelbarrowwheel:'wheelbarrow',whistle:'megaphone',whiteboard2:'school',wildflower2:'flower',windsock:'windmill',wineglass2:'wineglass',wintergloves:'gloves',wirefence:'fence',wizardhat2:'wizardhat',wolf:'dog',wolfhowl:'dog',woodenchair:'chair',woodenspoon:'spoon',woolscarf:'scarf',workbench:'table',worldglobe:'globe',worm:'snake',wrappingpaper:'gift',wreath:'flower',wrench2:'pliers',yarnball:'ball',yogamat:'blanket',yogurt:'cup',yoyo:'ball',zebracrossing:'zebra',zipperjacket:'jacket',zoogate:'elephant',yardsale:'shop',drumstick:'chicken',flagpole:'flag',ratatouille:'mouse',archaeologist:'detective',metamorphosis:'butterfly',photosynthesis:'leaf',rainforest:'jungle',spacestationmodule:'spacestation',secretpassage:'door',medieval:'castle',tournament:'castle',spygadget:'detective',fingerprint:'hand',bankvault:'treasure',escaperoom:'door',trapeze:'carousel',ventriloquist:'puppet',shadowpuppetry:'puppet',hotspring:'waterfall',bungee:'bridge',skydiving:'skydiver',hanggliding:'hangglider',paragliding:'parachute',rockclimbingwall:'climbingwall',fishingtournament:'fishingrod',figureskating:'snow',gymnastics:'superhero',weightliftingchampion:'dumbbell',marathon:'road',triathlon:'bicycle',archery:'dartboard',fencing:'sword',boxing:'gloves',wrestling:'superhero',karate:'superhero',judo:'superhero',taekwondo:'superhero',sumo:'superhero',bull:'cow',rodeo:'cowboy',horseracing:'horse',camelcaravan2:'camel',slothhanging:'sloth',seahorsereef:'seahorse',cheetahsprint:'cheetah',alligatorbayou:'crocodile',deepocean:'underwater',bioluminescent:'jellyfish',goldrush:'treasure',oilrig:'factory',solarpanelfield:'solarpanel',hydroelectric:'dam',nuclear:'factory',artificialintelligence:'robot',virtualreality:'glasses',hologram:'robot',timemachineportal:'timemachine',alienspaceship:'ufo',ufoabduction:'ufo',phoenixrising:'phoenix',sphinxriddle:'sphinx',ancienttemple:'pyramid',lostcity:'jungle',atlantis:'underwater',eldorado:'treasure',shangrila:'mountain',camelot:'castle',excalibur:'sword',holygrail:'trophy',dragontreasure:'dragon',wizardtower:'castle',enchantedforest:'forest',magiccarpet:'blanket',genie:'lamp',flyingcarpet:'blanket',invisiblecloak:'ghost',shrinkingpotion:'bottle',growingpotion:'bottle',lovepotion:'bottle',crystalball:'ball',tarot:'book',palmreading:'hand',hypnosis:'spinningtop',levitation:'magicwand',sawinglady:'magicwand',cardtrick:'magicwand',coinmagic:'medal',rabbithat:'rabbit',escapeartist:'handcuffs',contortionist:'superhero',juggling:'ball',unicycle:'bicycle',stiltwalker:'superhero',marchingband:'drum',orchestra:'violin',opera:'microphone',ballet:'dress',breakdance:'superhero',salsa:'dress',tango:'dress',flamenco:'dress',bellydancer:'dress',hula:'dress',samba:'dress',masquerade:'cartoon',venetian:'boat',mardigras:'crown',halloweencostume:'ghost',christmassanta:'christmastree',easteregg:'egg',birthdaysurprise:'cake',weddingceremony:'cake',newyear:'fireworks',valentine:'heart',thanksgivingfeast:'turkey',picnicblanket2:'blanket',barbecue:'campfire',farmersmarket:'shop',bakery:'cake',coffeeshop:'cup',sushichef:'sushi',pizzaoven:'pizza',burgerjoint:'burger',icecreamtruck:'icecream',candystore:'candy',chocolatefactory:'chocolate',cheesewheel:'pizza',winevineyard:'grapes',teaplantation:'leaf',riceterrace:'mountain',wheatfield:'cornfield',sunflowerfield:'flower',lavenderfield:'flower',tulipgarden:'flower',cherryblossom:'flower',autumnmaple:'leaf',wintersnow:'snowman',springrain:'rain',summerbeach:'beach',monsoon:'rain',thunderstormlightning:'thunderstorm',rainbowwaterfall:'rainbow',foggymountain:'mountain',desertsand:'desert',oasispalm:'island',canyon:'mountain',clifflighthouse:'lighthouse',harborfishing:'harbor',marina:'yacht',airport:'airplane',trainstationplatform:'train',subwaytunnel:'train',busstop:'bus',taxicity:'car',trafficjam:'car',roadtrip:'car',campingtent:'tent',fishingdock:'fishingrod',huntingcabin:'house',skiresort:'mountain',beachlifeguard:'beach',swimmingpool2:'swimmingpool',waterpark2:'swimmingpool',amusementpark:'ferriswheel',rollercoasterloop:'rollercoaster',arcade:'computer',pinball:'ball',clawmachine:'robot',photobooth:'camera',movietheater:'tv',driveintheater:'tv',concert:'guitar',musicfestival:'guitar',dj:'headphones',karaoke:'microphone',comedy:'microphone',magicshow:'magicwand',puppettheater:'puppet',shadowtheater:'puppet',streetperformer:'guitar',busker:'guitar',graffiti:'paintbrush',mural:'paintbrush',sculpture:'statue',museum:'dinosaur',artgallery:'easel',librarybooks:'book',bookstorereading:'book',classroomchalkboard:'school',sciencelaboratory:'testtube',chemistry:'testtube',physics:'atom',astronomy:'telescope',weatherstation:'cloud',greenhouseplant:'greenhouse',botanical:'flower',zooanimal:'elephant',aquarium:'fish',planetarium:'star',observatory:'telescope',lighthousestorm:'lighthouse',windmilltulip:'windmill',watermill2:'windmill',stonebridge:'bridge',suspensionbridge:'bridge',drawbridge:'castle',tunnelmountain:'bridge',damreservoir:'dam',canallock:'boat',portcargo:'ship',shipyard:'ship',oiltanker:'ship',cargocontainer:'ship',cruiseship:'ship',sailboatregatta:'boat',fishingtrawler:'ship',submarinesonar:'submarine',aircraftcarrier:'ship',fighterjet:'airplane',helicopterrescue:'helicopter',hotairballoonbasket:'balloon',blimp:'balloon',parachutelanding:'parachute',glider:'hangglider',seaplane:'airplane',vintagesteam:'train',bullettrain:'train',cablecarmountain:'train',funicular:'train',monorailcity:'train',tramstreet:'train',rickshaw:'bicycle',cameldesert:'camel',elephantjungle:'elephant',horsecarriage:'horse',dogsled:'dog',reindeersleigh:'reindeer'});
Object.assign(BP_ALIASES,{sleigh:'reindeer',flagpole:'castle',walkingstick:'broom',watergun:'wateringcan',dunes:'island',desertsand:'island',hydroelectric:'waterfall',damreservoir:'waterfall',physics:'testtube',bioluminescent:'jellyfish'}); /* BUILD 312 dead alias targets (template hi nahi tha) */
/* BUILD 76: ek product ki multiple drawings — common words ki dusri,
   asal alag drawing. Refresh pehle ye cycle karega, phir transform variants. */
const BP_ALT={
cat:[_bpS('#6b7280',6,_bpE(44,62,28,19),['#d1d5db',44,62]),_bpS('#6b7280',6,_bpC(70,44,15)),_bpS('#6b7280',6,[[60,36],[58,20],[72,30]]),_bpS('#6b7280',6,[[80,36],[84,20],[72,30]]),_bpS('#111827',5,_bpC(74,42,2.5)),_bpS('#ec4899',4,[[82,50],[88,52],[82,56]]),_bpS('#6b7280',7,_bpA(20,56,18,2.8,5.6)),_bpS('#6b7280',6,[[34,78],[34,90]]),_bpS('#6b7280',6,[[58,78],[58,90]])],
dog:[_bpS('#92400e',6,_bpE(44,58,29,19),['#fcd34d',44,58]),_bpS('#92400e',6,_bpC(72,42,15)),_bpS('#78350f',7,_bpE(64,44,7,15),['#92400e',64,44]),_bpS('#111827',5,_bpC(76,40,2.5)),_bpS('#111827',5,_bpE(86,48,5,4)),_bpS('#92400e',7,_bpA(18,50,16,3.2,5.8)),_bpS('#92400e',7,[[30,74],[30,90]]),_bpS('#92400e',7,[[58,74],[58,90]]),_bpS('#dc2626',6,[[64,54],[76,58]])],
fish:[_bpS('#2563eb',6,[[22,38],[44,22],[64,30],[74,40],[62,52],[40,54],[22,38]],['#bfdbfe',48,38]),_bpS('#2563eb',6,[[24,38],[12,28],[14,50],[24,38]]),_bpS('#111827',5,_bpC(62,36,3)),_bpS('#f97316',6,[[34,72],[52,60],[68,66],[74,74],[60,84],[42,84],[34,72]],['#fed7aa',54,72]),_bpS('#38bdf8',4,_bpC(84,24,5)),_bpS('#38bdf8',4,_bpC(90,38,4))],
bird:[_bpS('#0284c7',7,_bpA(34,44,26,3.8,5.9)),_bpS('#0284c7',7,_bpA(68,44,26,3.5,5.6)),_bpS('#38bdf8',6,_bpE(50,58,20,13),['#bae6fd',50,58]),_bpS('#38bdf8',6,_bpC(68,50,10)),_bpS('#f59e0b',6,[[77,50],[90,55],[77,60],[77,50]]),_bpS('#111827',5,_bpC(71,47,2.5))],
tree:[_bpS('#15803d',6,[[50,8],[72,44],[28,44],[50,8]],['#bbf7d0',50,34]),_bpS('#16a34a',6,[[50,30],[80,68],[20,68],[50,30]]),_bpS('#92400e',8,[[50,68],[50,90]]),_bpS('#dc2626',5,_bpC(42,52,3.5)),_bpS('#f59e0b',5,_bpC(60,60,3.5))],
flower:[_bpS('#dc2626',6,_bpA(50,44,20,3.4,6.0)),_bpS('#b91c1c',6,[[36,36],[50,58],[64,36]]),_bpS('#16a34a',6,[[50,58],[50,90]]),_bpS('#16a34a',5,_bpE(38,74,11,5)),_bpS('#16a34a',5,_bpE(62,68,11,5))],
house:[_bpS('#b45309',6,_bpR(30,48,42,38),['#fef3c7',51,67]),_bpS('#78350f',7,[[24,48],[51,24],[78,48]]),_bpS('#9ca3af',6,_bpR(62,18,10,20)),_bpS('#cbd5e1',6,_bpC(70,12,7)),_bpS('#78350f',5,_bpR(45,64,12,22)),_bpS('#f59e0b',6,_bpC(82,20,9)),_bpS('#16a34a',6,[[10,88],[92,88]])],
car:[_bpS('#2563eb',6,_bpR(24,42,52,34),['#bfdbfe',50,59]),_bpS('#1d4ed8',6,[[32,42],[38,24],[62,24],[68,42]]),_bpS('#38bdf8',5,_bpR(40,28,20,12)),_bpS('#f59e0b',6,_bpC(32,62,6)),_bpS('#f59e0b',6,_bpC(68,62,6)),_bpS('#111827',6,_bpC(30,80,9)),_bpS('#111827',6,_bpC(70,80,9))],
bus:[_bpS('#f97316',6,_bpR(28,22,44,56),['#fed7aa',50,50]),_bpS('#38bdf8',5,_bpR(34,30,32,18)),_bpS('#f59e0b',6,_bpC(36,64,6)),_bpS('#f59e0b',6,_bpC(64,64,6)),_bpS('#111827',6,_bpC(34,82,8)),_bpS('#111827',6,_bpC(66,82,8))],
train:[_bpS('#dc2626',6,_bpR(28,26,44,48),['#fecaca',50,50]),_bpS('#38bdf8',5,_bpR(36,34,28,18)),_bpS('#f59e0b',6,_bpC(38,64,6)),_bpS('#f59e0b',6,_bpC(62,64,6)),_bpS('#111827',7,[[24,90],[40,74]]),_bpS('#111827',7,[[76,90],[60,74]])],
boat:[_bpS('#b45309',6,[[14,62],[86,62],[72,82],[28,82],[14,62]],['#fcd34d',50,72]),_bpS('#92400e',6,[[38,62],[24,40]]),_bpS('#92400e',6,[[62,62],[76,40]]),_bpS('#d6a05a',6,_bpE(22,36,6,11)),_bpS('#d6a05a',6,_bpE(78,36,6,11)),_bpS('#0284c7',5,_bpA(34,92,13,3.4,6)),_bpS('#0284c7',5,_bpA(66,92,13,3.4,6))],
ball:[_bpS('#111827',6,_bpC(50,50,34),['#f8fafc',50,50]),_bpS('#111827',5,[[50,34],[64,44],[58,60],[42,60],[36,44],[50,34]],['#374151',50,48]),_bpS('#111827',4,[[50,34],[50,16]]),_bpS('#111827',4,[[64,44],[82,38]]),_bpS('#111827',4,[[58,60],[70,76]]),_bpS('#111827',4,[[42,60],[30,76]]),_bpS('#111827',4,[[36,44],[18,38]])],
book:[_bpS('#dc2626',6,_bpR(30,16,42,68),['#fecaca',51,50]),_bpS('#b91c1c',6,[[38,16],[38,84]]),_bpS('#f59e0b',6,_bpC(56,42,10)),_bpS('#f8fafc',5,[[44,66],[66,66]])],
cup:[_bpS('#9333ea',6,[[28,34],[72,34],[66,72],[34,72],[28,34]],['#e9d5ff',50,54]),_bpS('#9333ea',6,_bpA(76,52,12,-1.4,1.4)),_bpS('#92400e',6,_bpE(50,36,21,5)),_bpS('#64748b',6,_bpE(50,84,34,8))],
hat:[_bpS('#dc2626',6,_bpA(50,52,32,Math.PI,Math.PI*2).concat([[82,52],[18,52]]),['#fecaca',50,40]),_bpS('#b91c1c',8,[[50,52],[88,58],[84,68],[48,60]]),_bpS('#f8fafc',6,_bpC(50,22,6))],
shoe:[_bpS('#2563eb',6,[[16,72],[20,50],[38,44],[54,58],[80,62],[86,72],[86,80],[16,80],[16,72]],['#bfdbfe',50,70]),_bpS('#f8fafc',7,[[16,80],[86,80]]),_bpS('#f8fafc',5,[[40,50],[50,60]]),_bpS('#f8fafc',5,[[50,52],[60,62]])],
egg:[_bpS('#111827',6,_bpC(50,56,36)),_bpS('#f8fafc',6,_bpE(50,56,29,23),['#ffffff',50,56]),_bpS('#f59e0b',6,_bpC(50,56,13),['#fde68a',50,56]),_bpS('#374151',8,[[82,44],[96,34]])],
cake:[_bpS('#f59e0b',6,[[28,36],[74,36],[50,84],[28,36]],['#fde68a',50,56]),_bpS('#ec4899',8,[[28,36],[74,36]]),_bpS('#dc2626',6,_bpC(50,28,7)),_bpS('#16a34a',5,[[50,22],[56,14]])],
apple:[_bpS('#dc2626',6,_bpA(42,54,26,1.2,5.2)),_bpS('#f8fafc',6,_bpE(58,54,17,27),['#fff7ed',58,54]),_bpS('#92400e',6,[[50,30],[54,16]]),_bpS('#16a34a',5,_bpE(66,18,10,5)),_bpS('#111827',5,_bpE(58,58,4,7))],
banana:[_bpS('#eab308',7,[[30,22],[34,56],[54,76],[78,72]]),_bpS('#f59e0b',7,[[42,20],[46,52],[64,68],[84,60]]),_bpS('#ca8a04',7,[[22,28],[24,58],[42,80],[66,80]]),_bpS('#92400e',7,[[34,22],[44,16]])],
orange:[_bpS('#f97316',6,_bpC(50,54,34),['#fed7aa',50,54]),_bpS('#f8fafc',5,_bpC(50,54,27)),_bpS('#fb923c',5,[[50,54],[50,28]]),_bpS('#fb923c',5,[[50,54],[74,66]]),_bpS('#fb923c',5,[[50,54],[26,66]])],
pizza:[_bpS('#f59e0b',6,_bpC(50,50,36),['#fde68a',50,50]),_bpS('#b45309',6,_bpC(50,50,30)),_bpS('#dc2626',6,_bpC(38,40,7)),_bpS('#dc2626',6,_bpC(62,44,7)),_bpS('#dc2626',6,_bpC(50,64,7)),_bpS('#16a34a',5,_bpC(66,64,5))],
burger:[_bpS('#f59e0b',6,_bpA(50,40,30,Math.PI,Math.PI*2).concat([[80,40],[20,40]]),['#fde68a',50,32]),_bpS('#dc2626',7,[[20,48],[80,48]]),_bpS('#16a34a',7,[[20,56],[32,64],[44,56],[56,64],[68,56],[80,60]]),_bpS('#92400e',9,[[22,68],[78,68]]),_bpS('#f59e0b',6,_bpA(50,72,28,0,Math.PI)),_bpS('#eab308',6,[[86,34],[90,58]]),_bpS('#eab308',6,[[92,30],[94,54]])],
icecream:[_bpS('#38bdf8',6,_bpA(50,66,34,0,Math.PI).concat([[16,66]]),['#bae6fd',50,76]),_bpS('#ec4899',6,_bpC(36,52,15),['#fbcfe8',36,52]),_bpS('#f8fafc',6,_bpC(56,44,16)),_bpS('#92400e',6,_bpC(70,54,13)),_bpS('#dc2626',6,_bpC(56,24,6))],
cookie:[_bpS('#b45309',6,_bpA(50,50,34,0.8,5.6),['#fcd34d',46,52]),_bpS('#78350f',7,_bpC(38,42,4)),_bpS('#78350f',7,_bpC(56,58,4)),_bpS('#78350f',7,_bpC(40,66,4)),_bpS('#f8fafc',6,_bpC(78,30,12)),_bpS('#f8fafc',6,_bpC(86,48,10))],
chair:[_bpS('#9333ea',6,_bpR(30,30,40,38),['#e9d5ff',50,49]),_bpS('#7e22ce',6,_bpR(18,52,16,28)),_bpS('#7e22ce',6,_bpR(66,52,16,28)),_bpS('#9333ea',6,_bpR(30,62,40,18)),_bpS('#111827',6,[[30,84],[30,92]]),_bpS('#111827',6,[[70,84],[70,92]])],
table:[_bpS('#92400e',6,_bpE(50,40,38,13),['#d6a05a',50,40]),_bpS('#78350f',7,[[50,52],[50,82]]),_bpS('#78350f',7,[[32,88],[68,88]]),_bpS('#dc2626',6,_bpC(50,30,8))],
bed:[_bpS('#92400e',7,[[20,20],[20,86]]),_bpS('#92400e',7,[[80,20],[80,86]]),_bpS('#2563eb',7,[[20,44],[80,44]]),_bpS('#38bdf8',6,_bpR(24,32,24,12)),_bpS('#ec4899',7,[[20,74],[80,74]]),_bpS('#f8fafc',6,_bpR(24,62,24,12))],
door:[_bpS('#78350f',6,_bpR(30,12,42,78)),_bpS('#d6a05a',6,[[36,18],[66,26],[66,84],[36,90],[36,18]],['#fcd34d',51,54]),_bpS('#f59e0b',6,_bpC(60,54,3.5)),_bpS('#111827',5,[[72,90],[88,90]])],
window:[_bpS('#92400e',6,_bpC(50,50,34),['#bae6fd',50,50]),_bpS('#92400e',5,[[50,16],[50,84]]),_bpS('#92400e',5,[[16,50],[84,50]]),_bpS('#f59e0b',5,_bpC(66,34,7))],
key:[_bpS('#f59e0b',7,_bpC(50,28,17)),_bpS('#f59e0b',8,[[50,44],[50,84]]),_bpS('#f59e0b',7,[[50,66],[66,66]]),_bpS('#f59e0b',7,[[50,84],[68,84]])],
clock:[_bpS('#dc2626',6,_bpC(50,56,30),['#fee2e2',50,56]),_bpS('#f59e0b',6,_bpC(28,28,11)),_bpS('#f59e0b',6,_bpC(72,28,11)),_bpS('#111827',6,[[50,56],[50,38]]),_bpS('#111827',6,[[50,56],[64,62]]),_bpS('#111827',6,[[36,82],[28,92]]),_bpS('#111827',6,[[64,82],[72,92]])],
phone:[_bpS('#111827',8,_bpA(50,44,30,3.6,5.8)),_bpS('#374151',9,[[24,38],[34,58]]),_bpS('#374151',9,[[76,38],[66,58]]),_bpS('#64748b',6,_bpR(34,72,32,14)),_bpS('#dc2626',6,_bpC(50,79,4))],
bag:[_bpS('#ec4899',6,[[28,44],[72,44],[78,84],[22,84],[28,44]],['#fbcfe8',50,66]),_bpS('#be185d',6,_bpA(50,44,18,Math.PI,Math.PI*2)),_bpS('#f59e0b',6,_bpC(50,64,7))],
box:[_bpS('#b45309',6,[[26,46],[74,46],[74,86],[26,86],[26,46]],['#fcd34d',50,66]),_bpS('#92400e',6,[[26,46],[14,30],[44,30],[50,46]]),_bpS('#92400e',6,[[74,46],[86,30],[56,30],[50,46]]),_bpS('#dc2626',6,_bpC(50,34,8))],
pencil:[_bpS('#2563eb',9,[[24,76],[68,32]]),_bpS('#fcd34d',6,[[68,32],[82,18],[86,34],[74,38]]),_bpS('#111827',5,_bpC(84,22,3)),_bpS('#ec4899',8,[[20,80],[28,72]]),_bpS('#94a3b8',4,[[16,88],[84,88]])],
kite:[_bpS('#2563eb',6,[[50,8],[80,36],[50,70],[20,36],[50,8]],['#bfdbfe',50,38]),_bpS('#f59e0b',5,[[20,36],[80,36]]),_bpS('#111827',4,[[50,70],[58,82],[46,92]]),_bpS('#dc2626',6,[[54,80],[64,76],[60,86]])],
balloon:[_bpS('#2563eb',6,_bpE(34,34,18,23),['#bfdbfe',34,34]),_bpS('#dc2626',6,_bpE(62,28,18,23),['#fecaca',62,28]),_bpS('#f59e0b',6,_bpE(48,52,17,21),['#fde68a',48,52]),_bpS('#111827',4,[[34,57],[46,84]]),_bpS('#111827',4,[[62,51],[50,84]]),_bpS('#111827',4,[[48,73],[48,86]])],
umbrella:[_bpS('#2563eb',6,_bpA(50,50,36,Math.PI,Math.PI*2).concat([[86,50],[72,42],[58,50],[44,42],[30,50],[14,50]]),['#bfdbfe',50,38]),_bpS('#111827',6,[[50,14],[50,76]]),_bpS('#111827',6,_bpA(58,76,8,Math.PI,0)),_bpS('#38bdf8',5,[[18,66],[14,80]]),_bpS('#38bdf8',5,[[84,66],[80,80]])],
glasses:[_bpS('#111827',6,_bpR(14,42,30,22),['#374151',29,53]),_bpS('#111827',6,_bpR(56,42,30,22),['#374151',71,53]),_bpS('#111827',6,[[44,48],[56,48]]),_bpS('#f59e0b',6,_bpC(84,20,10))],
watch:[_bpS('#b45309',6,_bpC(50,56,26),['#fef3c7',50,56]),_bpS('#92400e',6,_bpC(50,22,8)),_bpS('#111827',6,[[50,56],[50,40]]),_bpS('#111827',6,[[50,56],[62,62]]),_bpS('#d97706',5,[[50,30],[50,82]])],
ring:[_bpS('#dc2626',6,_bpR(26,54,48,32),['#fecaca',50,70]),_bpS('#b91c1c',6,[[26,54],[32,34],[68,34],[74,54]]),_bpS('#f59e0b',6,_bpC(50,48,13)),_bpS('#38bdf8',6,[[40,34],[60,34],[66,44],[50,56],[34,44],[40,34]],['#e0f2fe',50,44])],
crown:[_bpS('#f59e0b',6,[[24,70],[30,36],[44,54],[50,28],[56,54],[70,36],[76,70],[24,70]],['#fde68a',50,60]),_bpS('#ec4899',6,_bpC(50,62,6)),_bpS('#38bdf8',5,_bpC(36,64,4)),_bpS('#38bdf8',5,_bpC(64,64,4))],
heart:[_bpS('#ec4899',6,[[38,72],[20,50],[16,34],[28,24],[38,34],[48,24],[58,34],[54,50],[38,72]],['#fbcfe8',38,46]),_bpS('#dc2626',6,[[68,80],[52,62],[50,48],[60,40],[68,48],[76,40],[84,48],[82,62],[68,80]],['#fecaca',68,60])],
ghost:[_bpS('#64748b',6,[[28,86],[28,40],[40,20],[62,20],[72,40],[72,86],[60,74],[50,86],[40,74],[28,86]],['#f1f5f9',50,52]),_bpS('#111827',6,_bpC(42,44,3)),_bpS('#111827',6,_bpC(58,44,3)),_bpS('#111827',5,_bpE(50,58,6,8)),_bpS('#64748b',6,[[28,58],[12,48]]),_bpS('#64748b',6,[[72,58],[88,48]])],
robot:[_bpS('#38bdf8',6,_bpC(50,36,22),['#bae6fd',50,36]),_bpS('#111827',6,_bpC(42,34,4)),_bpS('#111827',6,_bpC(58,34,4)),_bpS('#0284c7',5,_bpA(50,40,10,0.3,2.8)),_bpS('#64748b',7,[[50,58],[50,76]]),_bpS('#64748b',7,[[50,64],[28,52]]),_bpS('#64748b',7,[[50,64],[74,52]]),_bpS('#475569',7,[[50,76],[38,92]]),_bpS('#475569',7,[[50,76],[62,92]])],
tiger:[_bpS('#f97316',6,_bpE(44,58,29,19),['#fed7aa',44,58]),_bpS('#f97316',6,_bpC(72,44,15)),_bpS('#111827',5,[[36,42],[34,72]]),_bpS('#111827',5,[[50,40],[48,76]]),_bpS('#111827',5,_bpC(76,42,2.5)),_bpS('#ec4899',4,[[84,50],[90,52],[84,56]]),_bpS('#f97316',7,_bpA(18,52,16,3.2,5.8)),_bpS('#f97316',7,[[30,74],[30,90]]),_bpS('#f97316',7,[[58,74],[58,90]])],
lion:[_bpS('#b45309',6,_bpE(44,58,28,19),['#fcd34d',44,58]),_bpS('#92400e',8,_bpC(74,44,19),['#f59e0b',74,44]),_bpS('#fcd34d',6,_bpC(76,44,12),['#fef3c7',76,44]),_bpS('#111827',5,_bpC(80,42,2.5)),_bpS('#b45309',7,_bpA(18,52,16,3.2,5.8)),_bpS('#b45309',7,[[30,74],[30,90]]),_bpS('#b45309',7,[[58,74],[58,90]])],
bear:[_bpS('#92400e',6,_bpE(50,62,26,24),['#d6a05a',50,62]),_bpS('#92400e',6,_bpC(50,34,19)),_bpS('#92400e',6,_bpC(34,20,8)),_bpS('#92400e',6,_bpC(66,20,8)),_bpS('#fcd34d',5,_bpE(50,68,14,16)),_bpS('#111827',5,_bpC(43,32,2.5)),_bpS('#111827',5,_bpC(57,32,2.5)),_bpS('#92400e',7,[[28,58],[14,72]]),_bpS('#92400e',7,[[72,58],[86,72]])],
frog:[_bpS('#16a34a',6,_bpE(50,58,27,21),['#bbf7d0',50,58]),_bpS('#16a34a',5,_bpC(38,38,9)),_bpS('#16a34a',5,_bpC(62,38,9)),_bpS('#111827',6,_bpC(38,38,3)),_bpS('#111827',6,_bpC(62,38,3)),_bpS('#15803d',6,_bpE(50,82,38,10),['#86efac',50,82]),_bpS('#ec4899',6,_bpC(78,74,7))],
snake:[_bpS('#16a34a',10,_bpC(50,64,24)),_bpS('#15803d',9,_bpC(50,64,13)),_bpS('#16a34a',7,[[62,48],[74,30]]),_bpS('#16a34a',6,_bpE(78,26,11,8),['#bbf7d0',78,26]),_bpS('#111827',5,_bpC(81,24,2)),_bpS('#dc2626',4,[[89,28],[97,26]])],
duck:[_bpS('#eab308',6,_bpE(44,64,28,17),['#fef08a',44,64]),_bpS('#eab308',6,_bpC(68,44,14)),_bpS('#f97316',6,[[80,44],[94,50],[80,56],[80,44]]),_bpS('#111827',5,_bpC(72,41,2.5)),_bpS('#0284c7',5,_bpA(34,90,14,3.4,6)),_bpS('#0284c7',5,_bpA(66,90,14,3.4,6))],
pig:[_bpS('#ec4899',6,_bpE(46,58,29,21),['#fbcfe8',46,58]),_bpS('#ec4899',6,_bpC(74,50,15)),_bpS('#f472b6',5,_bpE(84,54,8,7)),_bpS('#111827',5,_bpC(72,44,2.5)),_bpS('#ec4899',5,_bpA(18,52,10,3.4,6.2)),_bpS('#ec4899',7,[[32,76],[32,90]]),_bpS('#ec4899',7,[[60,76],[60,90]])],
cow:[_bpS('#111827',6,_bpE(44,58,29,20),['#f8fafc',44,58]),_bpS('#111827',5,_bpE(34,50,11,8),['#374151',34,50]),_bpS('#111827',6,_bpC(74,48,15)),_bpS('#f9a8d4',5,_bpE(82,56,9,7)),_bpS('#111827',5,_bpC(72,43,2.5)),_bpS('#d6a05a',6,_bpA(64,34,9,2.8,4.4)),_bpS('#111827',7,[[30,76],[30,90]]),_bpS('#111827',7,[[58,76],[58,90]])],
horse:[_bpS('#92400e',7,[[38,88],[42,44],[58,20],[76,26],[70,50],[62,88]],['#d6a05a',54,56]),_bpS('#78350f',8,[[44,40],[52,16]]),_bpS('#111827',5,_bpC(66,34,2.5)),_bpS('#f9a8d4',5,_bpE(72,46,7,5))],
monkey:[_bpS('#92400e',7,[[14,22],[86,22]]),_bpS('#92400e',6,_bpC(50,52,24),['#d6a05a',50,52]),_bpS('#92400e',6,_bpC(26,48,8)),_bpS('#92400e',6,_bpC(74,48,8)),_bpS('#fcd34d',5,_bpE(50,60,14,11)),_bpS('#111827',5,_bpC(42,48,2.5)),_bpS('#111827',5,_bpC(58,48,2.5)),_bpS('#92400e',7,[[50,76],[50,88]]),_bpS('#92400e',6,_bpA(64,84,14,0.4,3.4))],
elephant:[_bpS('#6b7280',6,_bpC(50,48,30),['#d1d5db',50,48]),_bpS('#9ca3af',6,_bpE(24,48,13,20)),_bpS('#9ca3af',6,_bpE(76,48,13,20)),_bpS('#6b7280',9,[[50,58],[50,84],[60,90]]),_bpS('#111827',5,_bpC(38,42,3)),_bpS('#111827',5,_bpC(62,42,3)),_bpS('#f8fafc',6,[[36,66],[32,80]]),_bpS('#f8fafc',6,[[64,66],[68,80]])],
rabbit:[_bpS('#9ca3af',6,_bpE(46,66,27,19),['#f1f5f9',46,66]),_bpS('#9ca3af',6,_bpC(72,50,15)),_bpS('#9ca3af',6,_bpE(64,26,7,20)),_bpS('#9ca3af',6,_bpE(80,26,7,20)),_bpS('#111827',5,_bpC(76,48,2.5)),_bpS('#ec4899',4,[[84,54],[90,56],[84,60]]),_bpS('#f8fafc',6,_bpC(20,60,8))],
turtle:[_bpS('#16a34a',6,_bpC(46,54,30),['#bbf7d0',46,54]),_bpS('#15803d',4,_bpC(46,54,18)),_bpS('#15803d',4,[[46,24],[46,84]]),_bpS('#15803d',4,[[16,54],[76,54]]),_bpS('#84cc16',6,_bpC(84,50,10)),_bpS('#111827',5,_bpC(87,47,2)),_bpS('#16a34a',7,[[28,80],[20,90]]),_bpS('#16a34a',7,[[64,80],[72,90]])],
butterfly:[_bpS('#ec4899',6,_bpE(34,40,19,13),['#fbcfe8',34,40]),_bpS('#38bdf8',6,_bpE(68,40,19,13),['#bae6fd',68,40]),_bpS('#f59e0b',6,_bpE(36,66,15,11)),_bpS('#9333ea',6,_bpE(66,66,15,11)),_bpS('#111827',7,[[51,28],[51,78]]),_bpS('#16a34a',6,[[20,92],[84,92]]),_bpS('#dc2626',6,_bpC(24,84,7))],
bee:[_bpS('#f59e0b',6,_bpE(50,66,30,22),['#fde68a',50,66]),_bpS('#92400e',6,_bpA(50,66,30,3.6,5.8)),_bpS('#b45309',5,[[34,52],[66,52]]),_bpS('#b45309',5,[[30,66],[70,66]]),_bpS('#eab308',6,_bpE(38,34,10,8)),_bpS('#111827',5,_bpC(42,30,2.5))],
spider:[_bpS('#64748b',4,_bpC(50,50,40)),_bpS('#64748b',4,_bpC(50,50,27)),_bpS('#111827',6,_bpC(50,58,15),['#4b5563',50,58]),_bpS('#111827',5,_bpC(50,40,9)),_bpS('#dc2626',5,_bpC(46,38,2)),_bpS('#dc2626',5,_bpC(54,38,2))],
cloud:[_bpS('#64748b',6,[[24,52],[20,38],[34,28],[46,18],[62,20],[72,30],[84,36],[80,52],[24,52]],['#cbd5e1',52,40]),_bpS('#0284c7',6,[[34,64],[28,80]]),_bpS('#0284c7',6,[[52,64],[46,80]]),_bpS('#0284c7',6,[[70,64],[64,80]])],
rain:[_bpS('#38bdf8',6,[[30,20],[24,44]]),_bpS('#0284c7',6,[[52,16],[46,42]]),_bpS('#38bdf8',6,[[74,20],[68,44]]),_bpS('#2563eb',6,[[24,66],[28,52],[44,46],[56,34],[70,40],[80,52],[76,66],[24,66]],['#bfdbfe',50,56]),_bpS('#0284c7',5,_bpA(38,84,14,3.4,6)),_bpS('#0284c7',5,_bpA(66,84,14,3.4,6))],
snow:[_bpS('#38bdf8',6,_bpC(50,34,18)),_bpS('#0284c7',5,[[50,16],[50,52]]),_bpS('#0284c7',5,[[34,25],[66,43]]),_bpS('#0284c7',5,[[66,25],[34,43]]),_bpS('#e0f2fe',7,_bpE(50,84,40,11)),_bpS('#16a34a',6,[[78,52],[90,78],[66,78],[78,52]])],
fire:[_bpS('#92400e',8,[[28,84],[72,72]]),_bpS('#78350f',8,[[72,84],[28,72]]),_bpS('#f97316',7,[[50,24],[64,50],[56,72],[44,72],[36,50],[50,24]],['#fed7aa',50,58]),_bpS('#f59e0b',6,[[50,46],[58,62],[50,72],[42,62],[50,46]])],
water:[_bpS('#0284c7',7,_bpA(28,42,16,3.4,6)),_bpS('#38bdf8',7,_bpA(60,42,16,3.4,6)),_bpS('#0284c7',7,_bpA(44,66,16,3.4,6)),_bpS('#38bdf8',7,_bpA(76,66,16,3.4,6)),_bpS('#f59e0b',6,_bpC(82,18,10))],
mountain:[_bpS('#64748b',6,[[8,86],[42,24],[76,86],[8,86]],['#cbd5e1',42,68]),_bpS('#f8fafc',6,[[33,40],[42,24],[51,40],[45,36],[40,44],[33,40]]),_bpS('#0284c7',6,_bpE(70,88,24,7)),_bpS('#f59e0b',6,_bpC(84,20,10))],
beach:[_bpS('#dc2626',6,_bpA(34,52,26,Math.PI,Math.PI*2).concat([[60,52],[8,52]]),['#fecaca',34,42]),_bpS('#111827',5,[[34,52],[38,78]]),_bpS('#0284c7',7,_bpA(70,66,18,3.4,6)),_bpS('#f59e0b',7,_bpA(50,96,44,Math.PI,Math.PI*2)),_bpS('#f59e0b',6,_bpC(84,20,11))],
island:[_bpS('#f59e0b',6,_bpE(50,80,38,11),['#fde68a',50,80]),_bpS('#92400e',7,[[46,74],[42,42]]),_bpS('#16a34a',7,_bpA(42,42,24,3.6,5.8)),_bpS('#16a34a',7,_bpA(42,42,24,3.9,0.4)),_bpS('#92400e',7,[[62,74],[66,48]]),_bpS('#16a34a',7,_bpA(66,48,20,3.6,5.8)),_bpS('#0284c7',5,_bpA(28,94,13,3.4,6))],
bridge:[_bpS('#dc2626',7,[[12,66],[88,66]]),_bpS('#b91c1c',6,[[28,66],[28,24]]),_bpS('#b91c1c',6,[[72,66],[72,24]]),_bpS('#64748b',4,[[28,24],[50,66]]),_bpS('#64748b',4,[[72,24],[50,66]]),_bpS('#0284c7',5,_bpA(36,86,14,3.4,6)),_bpS('#0284c7',5,_bpA(68,86,14,3.4,6))],
road:[_bpS('#374151',7,[[30,92],[44,30],[30,14]]),_bpS('#374151',7,[[70,92],[58,30],[76,14]]),_bpS('#f59e0b',6,[[50,84],[50,70]]),_bpS('#f59e0b',6,[[51,58],[52,46]]),_bpS('#16a34a',6,_bpC(16,34,12)),_bpS('#16a34a',6,_bpC(86,40,12))],
park:[_bpS('#16a34a',6,_bpC(26,32,19),['#bbf7d0',26,32]),_bpS('#92400e',7,[[26,50],[26,76]]),_bpS('#dc2626',7,[[52,40],[52,66]]),_bpS('#111827',4,[[62,40],[62,62]]),_bpS('#111827',4,[[76,40],[76,62]]),_bpS('#f59e0b',8,[[56,66],[82,66]]),_bpS('#16a34a',7,[[8,88],[92,88]])],
school:[_bpS('#f59e0b',6,_bpR(22,42,56,44),['#fef3c7',50,64]),_bpS('#dc2626',7,[[16,42],[50,22],[84,42]]),_bpS('#78350f',5,_bpR(44,62,13,24)),_bpS('#38bdf8',4,_bpR(29,52,11,11)),_bpS('#38bdf8',4,_bpR(61,52,11,11)),_bpS('#111827',6,_bpC(50,34,6))],
hospital:[_bpS('#64748b',6,_bpR(24,28,52,60),['#f1f5f9',50,58]),_bpS('#dc2626',8,[[50,38],[50,58]]),_bpS('#dc2626',8,[[40,48],[60,48]]),_bpS('#38bdf8',4,_bpR(32,66,11,11)),_bpS('#38bdf8',4,_bpR(58,66,11,11)),_bpS('#dc2626',6,[[76,66],[88,66],[88,78],[76,78]])],
shop:[_bpS('#38bdf8',6,_bpR(24,46,52,42),['#e0f2fe',50,67]),_bpS('#2563eb',7,[[18,46],[26,26],[74,26],[82,46],[70,52],[58,46],[46,52],[34,46],[18,46]],['#bfdbfe',50,40]),_bpS('#f59e0b',5,_bpR(32,58,16,16)),_bpS('#78350f',5,_bpR(56,58,14,30))],
farm:[_bpS('#dc2626',6,_bpR(26,48,44,38),['#fee2e2',48,67]),_bpS('#92400e',7,[[20,48],[48,26],[76,48]]),_bpS('#f8fafc',6,[[36,58],[60,80]]),_bpS('#f8fafc',6,[[60,58],[36,80]]),_bpS('#94a3b8',6,_bpR(76,30,13,56)),_bpS('#64748b',6,_bpA(82,30,8,Math.PI,Math.PI*2)),_bpS('#16a34a',7,[[8,88],[92,88]])],
garden:[_bpS('#92400e',6,[[16,88],[16,56]]),_bpS('#92400e',6,[[36,88],[36,56]]),_bpS('#92400e',6,[[56,88],[56,56]]),_bpS('#92400e',6,[[76,88],[76,56]]),_bpS('#b45309',6,[[10,68],[84,68]]),_bpS('#ec4899',6,_bpC(26,44,10)),_bpS('#f59e0b',6,_bpC(52,38,11)),_bpS('#9333ea',6,_bpC(76,44,10))],
rainbow:[_bpS('#dc2626',8,_bpA(50,80,38,Math.PI,Math.PI*2)),_bpS('#f59e0b',8,_bpA(50,80,29,Math.PI,Math.PI*2)),_bpS('#16a34a',8,_bpA(50,80,20,Math.PI,Math.PI*2)),_bpS('#2563eb',8,_bpA(50,80,11,Math.PI,Math.PI*2)),_bpS('#92400e',6,_bpR(74,74,18,14)),_bpS('#f59e0b',6,_bpC(83,72,7))],
rocket:[_bpS('#2563eb',6,[[50,10],[64,34],[62,64],[38,64],[36,34],[50,10]],['#bfdbfe',50,42]),_bpS('#f59e0b',5,_bpC(50,38,8)),_bpS('#dc2626',6,[[38,54],[22,74],[38,70]]),_bpS('#dc2626',6,[[62,54],[78,74],[62,70]]),_bpS('#9ca3af',7,_bpE(50,84,18,10)),_bpS('#f97316',7,[[44,66],[50,88],[56,66]])],
airplane:[_bpS('#64748b',6,[[50,12],[62,44],[88,62],[62,62],[58,82],[50,74],[42,82],[38,62],[12,62],[38,44],[50,12]],['#e2e8f0',50,52]),_bpS('#38bdf8',5,_bpE(50,34,7,12))],
bicycle:[_bpS('#111827',6,_bpC(28,70,16)),_bpS('#111827',6,_bpC(74,70,16)),_bpS('#2563eb',6,[[28,70],[48,46],[68,46],[74,70],[52,70],[48,46]]),_bpS('#111827',6,_bpC(52,32,9)),_bpS('#dc2626',7,[[52,42],[48,58]]),_bpS('#111827',6,[[48,58],[62,66]]),_bpS('#111827',6,[[52,46],[68,44]])],
guitar:[_bpS('#dc2626',6,[[34,58],[52,44],[66,56],[58,78],[38,82],[26,70],[34,58]],['#fecaca',46,64]),_bpS('#111827',6,_bpC(46,62,8)),_bpS('#78350f',9,[[58,48],[86,20]]),_bpS('#111827',5,[[82,16],[92,26]])],
drum:[_bpS('#2563eb',6,_bpC(50,58,28),['#bfdbfe',50,58]),_bpS('#f8fafc',6,_bpC(50,58,20)),_bpS('#dc2626',6,_bpC(50,58,8)),_bpS('#92400e',6,[[30,34],[48,14]]),_bpS('#92400e',6,[[72,34],[56,14]]),_bpS('#f59e0b',6,_bpE(24,30,14,7)),_bpS('#f59e0b',6,_bpE(78,30,14,7))],
piano:[_bpS('#111827',6,[[16,34],[62,34],[84,52],[84,70],[16,70],[16,34]],['#374151',50,54]),_bpS('#f8fafc',5,_bpR(20,56,60,12),['#ffffff',50,62])].concat([32,44,56,68].map(x=>_bpS('#111827',5,[[x,56],[x,68]]))).concat([_bpS('#111827',6,[[28,70],[28,88]]),_bpS('#111827',6,[[76,70],[76,88]])]),
camera:[_bpS('#ec4899',6,_bpR(18,36,64,42),['#fbcfe8',50,57]),_bpS('#111827',6,_bpC(50,57,15),['#bae6fd',50,57]),_bpS('#f8fafc',5,_bpR(38,78,24,14)),_bpS('#f59e0b',5,_bpC(74,44,4))],
tv:[_bpS('#111827',6,_bpR(14,24,72,48),['#166534',50,48]),_bpS('#f8fafc',4,[[50,24],[50,72]]),_bpS('#f8fafc',5,_bpC(50,48,10)),_bpS('#111827',6,[[36,84],[64,84]])],
lamp:[_bpS('#111827',7,[[50,90],[50,34]]),_bpS('#f59e0b',6,_bpC(50,26,13),['#fde68a',50,26]),_bpS('#111827',7,[[34,92],[66,92]]),_bpS('#f59e0b',5,[[28,16],[34,24]]),_bpS('#f59e0b',5,[[72,16],[66,24]])],
fan:[_bpS('#64748b',6,_bpC(50,42,30)),_bpS('#38bdf8',6,_bpE(50,26,9,15)),_bpS('#38bdf8',6,_bpE(34,54,15,9)),_bpS('#38bdf8',6,_bpE(66,54,15,9)),_bpS('#111827',7,[[50,72],[50,88]]),_bpS('#111827',7,[[34,92],[66,92]])],
fridge:[_bpS('#94a3b8',6,_bpR(30,12,42,78)),_bpS('#f8fafc',5,_bpR(36,20,14,24)),_bpS('#dc2626',6,_bpC(58,30,7)),_bpS('#f59e0b',6,_bpR(38,56,12,16)),_bpS('#16a34a',6,_bpC(62,66,8)),_bpS('#64748b',5,[[30,50],[72,50]])],
spoon:[_bpS('#94a3b8',6,_bpE(42,30,15,20),['#e2e8f0',42,30]),_bpS('#64748b',8,[[48,48],[62,88]]),_bpS('#2563eb',6,_bpA(58,78,24,0,Math.PI))],
plate:[_bpS('#38bdf8',6,_bpE(50,58,38,22),['#e0f2fe',50,58]),_bpS('#f59e0b',6,_bpE(50,54,20,12)),_bpS('#dc2626',6,_bpC(42,50,5)),_bpS('#16a34a',6,_bpC(60,56,5))],
bottle:[_bpS('#38bdf8',6,[[44,16],[56,16],[56,34],[68,48],[68,88],[32,88],[32,48],[44,34],[44,16]],['#bae6fd',50,66]),_bpS('#2563eb',7,[[32,62],[68,62]]),_bpS('#f8fafc',5,_bpR(42,68,16,12))],
shirt:[_bpS('#f59e0b',6,[[38,18],[20,28],[14,48],[30,52],[30,86],[70,86],[70,52],[86,48],[80,28],[62,18],[50,28],[38,18]],['#fde68a',50,56]),_bpS('#dc2626',7,[[30,52],[70,52]]),_bpS('#2563eb',7,[[30,68],[70,68]])],
dress:[_bpS('#2563eb',6,[[40,16],[60,16],[56,42],[78,86],[22,86],[44,42],[40,16]],['#bfdbfe',50,60]),_bpS('#f8fafc',6,_bpC(42,64,4)),_bpS('#f8fafc',6,_bpC(58,72,4)),_bpS('#f59e0b',6,[[42,44],[58,44]])],
sun:[_bpS('#f59e0b',6,_bpC(50,50,24),['#fde68a',50,50]),_bpS('#111827',6,_bpR(28,42,16,10),['#374151',36,47]),_bpS('#111827',6,_bpR(56,42,16,10),['#374151',64,47]),_bpS('#b45309',6,_bpA(50,54,14,0.3,2.8))].concat([0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return _bpS('#f59e0b',6,[[50+Math.cos(r)*30,50+Math.sin(r)*30],[50+Math.cos(r)*42,50+Math.sin(r)*42]])})),
moon:[_bpS('#eab308',6,_bpC(50,50,34),['#fef08a',50,50]),_bpS('#ca8a04',5,_bpC(38,40,7)),_bpS('#ca8a04',5,_bpC(62,60,9)),_bpS('#ca8a04',5,_bpC(58,32,5))],
star:[_bpS('#f59e0b',6,[[62,14],[70,38],[94,38],[75,54],[82,78],[62,63],[42,78],[49,54],[30,38],[54,38],[62,14]],['#fde68a',62,50]),_bpS('#38bdf8',6,[[42,58],[14,84]]),_bpS('#2563eb',5,[[48,68],[24,90]])],
};

/* BUILD 321: in words par galat-ish template aata tha (starfish->fish,
   onion rings->diamond ring, zebra crossing->zebra...) — alag drawing. */
Object.assign(BP_TEMPLATES,{
starfish:[_bpS('#f97316',6,[[50,12],[59,38],[87,36],[65,54],[74,82],[50,66],[26,82],[35,54],[13,36],[41,38],[50,12]],['#fed7aa',50,52]),_bpS('#ea580c',5,_bpC(50,52,4)),_bpS('#ea580c',4,_bpC(50,30,3)),_bpS('#ea580c',4,_bpC(34,66,3)),_bpS('#ea580c',4,_bpC(66,66,3))],
swordfish:[_bpS('#2563eb',6,[[22,56],[44,38],[72,40],[84,56],[72,72],[44,74],[22,56]],['#bfdbfe',54,56]),_bpS('#1e40af',6,[[22,56],[4,50]]),_bpS('#2563eb',6,[[84,56],[94,40],[94,72],[84,56]]),_bpS('#111827',5,_bpC(34,52,3)),_bpS('#1d4ed8',5,[[52,40],[58,26],[66,40]])],
hotairballoon:[_bpS('#dc2626',6,_bpE(50,36,30,28),['#fecaca',50,36]),_bpS('#f59e0b',6,_bpE(50,36,14,28)),_bpS('#2563eb',6,_bpE(50,36,24,28)),_bpS('#92400e',5,[[34,58],[42,74]]),_bpS('#92400e',5,[[66,58],[58,74]]),_bpS('#b45309',6,_bpR(40,74,20,14),['#d6a05a',50,81])],
onionrings:[_bpS('#d97706',9,_bpC(36,42,18)),_bpS('#f59e0b',9,_bpC(62,36,15)),_bpS('#b45309',9,_bpC(50,64,17)),_bpS('#fbbf24',7,_bpC(72,62,12)),_bpS('#dc2626',5,_bpE(50,88,26,6),['#fecaca',50,88])],
snowglobe:[_bpS('#38bdf8',6,_bpC(50,42,30),['#e0f2fe',50,42]),_bpS('#16a34a',6,[[50,62],[38,44],[62,44],[50,62]]),_bpS('#92400e',6,[[50,62],[50,70]]),_bpS('#f8fafc',5,_bpC(36,30,2.5)),_bpS('#f8fafc',5,_bpC(60,26,2.5)),_bpS('#f8fafc',5,_bpC(66,48,2.5)),_bpS('#7c2d12',6,[[28,72],[72,72],[78,88],[22,88],[28,72]],['#b45309',50,80])],
treehouse:[_bpS('#92400e',8,[[46,92],[48,58],[54,58],[56,92]]),_bpS('#16a34a',6,_bpC(50,30,27),['#bbf7d0',50,30]),_bpS('#b45309',6,_bpR(36,40,28,22),['#fde68a',50,51]),_bpS('#dc2626',6,[[33,41],[50,28],[67,41]]),_bpS('#78350f',5,_bpR(46,50,8,12)),_bpS('#92400e',4,[[40,92],[40,64]]),_bpS('#92400e',4,[[36,84],[44,84]]),_bpS('#92400e',4,[[36,74],[44,74]])],
houseboat:[_bpS('#92400e',6,[[14,70],[86,70],[76,86],[26,86],[14,70]],['#d6a05a',50,78]),_bpS('#fef3c7',6,_bpR(30,42,40,28),['#fef9c3',50,56]),_bpS('#dc2626',6,[[26,43],[50,28],[74,43]]),_bpS('#2563eb',5,_bpR(36,50,9,9)),_bpS('#78350f',5,_bpR(54,50,10,20)),_bpS('#0284c7',5,_bpA(32,94,12,3.4,6)),_bpS('#0284c7',5,_bpA(62,94,12,3.4,6))],
zebracrossing:[_bpS('#374151',6,_bpR(16,18,68,64),['#4b5563',50,50]),_bpS('#f8fafc',8,[[24,26],[76,26]]),_bpS('#f8fafc',8,[[24,42],[76,42]]),_bpS('#f8fafc',8,[[24,58],[76,58]]),_bpS('#f8fafc',8,[[24,74],[76,74]])],
goalkeeper:[_bpS('#16a34a',6,_bpC(50,30,13),['#fde68a',50,30]),_bpS('#dc2626',7,[[50,43],[50,66]]),_bpS('#dc2626',7,[[50,50],[24,34]]),_bpS('#dc2626',7,[[50,50],[76,34]]),_bpS('#111827',8,_bpC(22,32,7),['#f8fafc',22,32]),_bpS('#111827',8,_bpC(78,32,7),['#f8fafc',78,32]),_bpS('#1e3a8a',7,[[50,66],[36,90]]),_bpS('#1e3a8a',7,[[50,66],[64,90]]),_bpS('#f8fafc',5,_bpC(50,80,9),['#ffffff',50,80])],
headband:[_bpS('#ec4899',10,_bpA(50,58,32,3.3,6.1)),_bpS('#f472b6',6,_bpC(50,24,7),['#fbcfe8',50,24]),_bpS('#f59e0b',5,_bpC(28,38,4)),_bpS('#f59e0b',5,_bpC(72,38,4)),_bpS('#92400e',5,_bpA(50,64,26,3.4,6))],
});
/* Matching: exact phrase > head word (phrase ka LAST word, jaise
   "school bus" -> bus, "rainbow fish" -> fish) > baaki words.
   Pehle pehla word pakadta tha, isiliye unrelated drawing aati thi. */
function bpKeyFor(token){
  if(!token)return null;
  if(Object.prototype.hasOwnProperty.call(BP_TEMPLATES,token)&&Array.isArray(BP_TEMPLATES[token]))return token;
  {let _a=token;for(let _i=0;_i<3;_i++){_a=BP_ALIASES[_a];if(!_a)break;if(Object.prototype.hasOwnProperty.call(BP_TEMPLATES,_a)&&Array.isArray(BP_TEMPLATES[_a]))return _a}} /* BUILD 312 alias chain (opera->microphone->megaphone) */
  const tries=[];
  if(token.endsWith('ies')&&token.length>4)tries.push(token.slice(0,-3)+'y');
  if(token.endsWith('es')&&token.length>4)tries.push(token.slice(0,-2));
  if(token.endsWith('s')&&token.length>3)tries.push(token.slice(0,-1));
  tries.push(token+'s');
  for(const t of tries){
    if(Object.prototype.hasOwnProperty.call(BP_TEMPLATES,t)&&Array.isArray(BP_TEMPLATES[t]))return t;
    {let _a=t;for(let _i=0;_i<3;_i++){_a=BP_ALIASES[_a];if(!_a)break;if(Object.prototype.hasOwnProperty.call(BP_TEMPLATES,_a)&&Array.isArray(BP_TEMPLATES[_a]))return _a}}
  }
  return null;
}
function bpCandidates(word){
  const w=String(word||'').toLowerCase().trim();
  const flat=w.replace(/[^a-z]/g,'');
  const keys=[],seen=new Set();
  const push=k=>{if(k&&Object.prototype.hasOwnProperty.call(BP_TEMPLATES,k)&&Array.isArray(BP_TEMPLATES[k])&&!seen.has(BP_TEMPLATES[k])){seen.add(BP_TEMPLATES[k]);keys.push(k)}};
  push(bpKeyFor(flat));
  const parts=w.split(/[^a-z]+/).filter(p=>p&&!['of','the','a','an','in','on','under'].includes(p));
  for(let i=parts.length-1;i>=0;i--)push(bpKeyFor(parts[i]));
  if(!keys.length){const en=bpEnglishFor(word); /* BUILD 286 */
    if(en){push(bpKeyFor(en.replace(/[^a-z]/g,'')));
      en.split(/[^a-z]+/).filter(Boolean).forEach(p=>push(bpKeyFor(p)))}}
  return keys.map(k=>({key:k,strokes:BP_TEMPLATES[k]}));
}
function bpTemplateFor(word){
  const c=bpCandidates(word);
  return c.length?c[0].strokes:null;
}
function bpTransform(strokes,mirror,scale,dy){
  const t=p=>[50+(mirror?-1:1)*(p[0]-50)*scale,50+(p[1]-50)*scale+(dy||0)];
  return strokes.map(s=>({c:s.c,w:Math.max(2,Math.round(s.w*scale)),p:s.p.map(t),
    f:s.f?[s.f[0],t([s.f[1],s.f[2]])[0],t([s.f[1],s.f[2]])[1]]:null}));
}
/* Refresh options: har candidate ki asal drawing + uski dusri drawing
   (BP_ALT), phir mirror/chhoti variants. Har refresh par alag drawing. */
/* BUILD 254: canvas 800x600 (4:3) hai, templates square 0-100 me bane
   hain. Bina correction ke har drawing horizontally 33% stretch hoti thi
   (circle anda, elephant lamba) — yahi 'nakli' lagne ki sabse badi wajah.
   X ko 0.75 se centre-squash karke asal proportions wapas. Saath me halki
   Chaikin smoothing taaki kone hand-drawn jaise lagein, polygon jaise nahi. */
function bpFixShape(strokes){
  return strokes.map(s=>{
    let p=s.p.map(q=>[50+(q[0]-50)*0.75,q[1]]);
    if(p.length>=6){
      const closed=Math.abs(p[0][0]-p[p.length-1][0])<0.01&&Math.abs(p[0][1]-p[p.length-1][1])<0.01;
      const src=closed?p.slice(0,-1):p,out=closed?[]:[p[0]];
      const n=src.length,lim=closed?n:n-1;
      for(let i=0;i<lim;i++){const a=src[i],b=src[(i+1)%n];
        out.push([a[0]*0.82+b[0]*0.18,a[1]*0.82+b[1]*0.18]);
        out.push([a[0]*0.18+b[0]*0.82,a[1]*0.18+b[1]*0.82])}
      if(closed)out.push(out[0].slice());else out.push(p[p.length-1]);
      p=out;
    }
    /* Safed stroke safed canvas par invisible tha (tusk, strings) */
    const col=(s.c==='#f8fafc'||s.c==='#ffffff'||s.c==='#fff7ed')?'#94a3b8':s.c;
    return {c:col,w:s.w,p:p,f:s.f?[s.f[0],50+(s.f[1]-50)*0.75,s.f[2]]:null};
  });
}
function bpOptions(word){
  const cands=bpCandidates(word);
  if(!cands.length)return [];
  const opts=[];
  cands.forEach(c=>{
    opts.push({label:c.key,strokes:bpFixShape(c.strokes)});
    if(BP_ALT[c.key])opts.push({label:c.key+' dusri',strokes:bpFixShape(BP_ALT[c.key])});
  });
  opts.push({label:'mirror',strokes:bpFixShape(bpTransform(cands[0].strokes,true,1,0))});
  opts.push({label:'chhoti',strokes:bpFixShape(bpTransform(cands[0].strokes,false,0.82,6))});
  opts.push({label:'mirror chhoti',strokes:bpFixShape(bpTransform(cands[0].strokes,true,0.9,3))});
  return opts;
}
let bpOn=false,bpWord='',bpAutoToken=0,bpEls=null,bpVariantIdx=0,bpAutoDrawn=false,bpDrawing=false; /* BUILD 338 template loop chal raha hai */

function bpEnsureEls(){
  if(bpEls)return bpEls;
  const wrap=$('canvasWrap');if(!wrap)return null;
  const cv=document.createElement('canvas');cv.width=800;cv.height=600;
  cv.id='blueprintCanvas';cv.className='blueprint-canvas hidden';
  const bar=document.createElement('div');bar.id='blueprintBar';bar.className='blueprint-bar hidden';
  const auto=document.createElement('button');auto.type='button';auto.id='autoDrawBtn';
  auto.className='blueprint-btn';auto.textContent='✨ Auto Draw';
  auto.title='The drawing will be made automatically';
  auto.onclick=()=>bpAutoDraw();
  const refresh=document.createElement('button');refresh.type='button';refresh.id='blueprintRefreshBtn';
  refresh.className='blueprint-btn blueprint-refresh';refresh.textContent='🔄 Refresh';
  refresh.title='Show another drawing for this word';
  refresh.onclick=()=>bpRefresh();
  const off=document.createElement('button');off.type='button';off.id='blueprintOffBtn';
  off.className='blueprint-btn blueprint-off';off.textContent='× Off';
  off.title='Close blueprint';
  off.onclick=()=>bpHide();
  bar.appendChild(auto);bar.appendChild(refresh);bar.appendChild(off);
  wrap.appendChild(cv);wrap.appendChild(bar);
  bpEls={cv:cv,bar:bar,auto:auto,refresh:refresh};
  bpAlignOverlay();addEventListener('resize',bpAlignOverlay);
  /* BUILD 364 keyboard/font/panel reflow se board bina window-resize shift
     ho to blueprint overlay purani jagah atka rehta tha */
  try{const _b=$('board');if(_b&&window.ResizeObserver)new ResizeObserver(()=>bpAlignOverlay()).observe(_b)}catch(e){}
  try{if(window.visualViewport)visualViewport.addEventListener('resize',bpAlignOverlay)}catch(e){}
  return bpEls;
}
/* BUILD 271: asli artwork (OpenMoji, CC BY-SA) — map lazy-load hota hai,
   sirf 6789 par, aur sirf usi word ki ek chhoti SVG aati hai. */
let _bpArtMapPromise=null;
/* BUILD 286: language pools WORDS ke same order me hain (pehle 68-88) —
   non-English word ka English equivalent index se nikaal kar usi ki
   asli artwork lagao; pehle Hindi/Spanish/etc ke zyadaatar words par
   'No drawing available' aata tha. */
function bpEnglishFor(word){
  const w=String(word||'').toLowerCase().trim();
  for(const lang in WORDS_BY_LANGUAGE){
    if(lang==='English')continue;
    const pool=WORDS_BY_LANGUAGE[lang];
    const i=pool.findIndex(x=>String(x).toLowerCase()===w);
    if(i>=0&&WORDS[i])return WORDS[i];
  }
  return null;
}
function bpArtFor(word){
  if(!_bpArtMapPromise)_bpArtMapPromise=fetch('assets/blueprint/map.json')
    .then(r=>r.ok?r.json():Promise.reject(0)).catch(()=>{_bpArtMapPromise=null;return{}}); /* BUILD 275: ek fail hamesha ke liye cache ho jata tha */
  return _bpArtMapPromise.then(m=>{
    /* BUILD 315 custom word normalization: ice-cream/cats/a cat bhi asli art paayein */
    const base=String(word||'').toLowerCase().trim().replace(/[-_]+/g,' ').replace(/\s+/g,' ').replace(/^(a|an|the) /,'');
    const cands=[base];
    if(/ies$/.test(base))cands.push(base.slice(0,-3)+'y');
    if(/es$/.test(base))cands.push(base.slice(0,-2));
    if(/s$/.test(base)&&!/ss$/.test(base))cands.push(base.slice(0,-1));
    const _ownHex=(o,k)=>{const v=o&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:null;return typeof v==='string'&&/^[0-9A-F-]+$/i.test(v)?v:null}; /* audit: custom 'constructor'/'toString' par proto function hex bankar invalid SVG URL banta tha, template fallback bhi rukta tha */
    let hex=null;for(const c of cands){hex=_ownHex(m,c);if(hex)break}
    if(!hex){const en=bpEnglishFor(word);if(en)hex=_ownHex(m,en.toLowerCase())}
    /* BUILD 328: 62 pool words + custom multi-word ('hot air balloon',
       'red car') polygon fallback par girte the. Synonym/part-word se
       asli OpenMoji art lao — aakhri meaningful word pehle try karo. */
    const _syn={fridge:'1F9CA',refrigerator:'1F9CA',fan:'1FAAD',waterfall:'1F30A',
        ostrich:'1F9A9',postman:'1F4EE',safari:'1F3DC',labyrinth:'1F9ED',table:'1FA91'};
    if(!hex)hex=_ownHex(_syn,base); /* BUILD 378 asli art wale 8 word template guard se pehle mare ja rahe the */
    if(!hex&&Object.prototype.hasOwnProperty.call(BP_TEMPLATES,base.replace(/[^a-z]/g,'')))return null; /* BUILD 374 exact template hai to galat part-word art nahi (onion rings->ring, snow globe->earth, hot air balloon->party balloon) */
    if(!hex){
      if(false){}
      else{
        const _parts=base.split(' ').filter(w=>w.length>=3&&!['the','and','with','for'].includes(w));
        for(let i=_parts.length-1;i>=0&&!hex;i--){
          const w=_parts[i];
          hex=_ownHex(m,w)||_ownHex(_syn,w)||(w.endsWith('s')?_ownHex(m,w.slice(0,-1)):null);
        }
      }
    }
    return hex?'assets/blueprint/'+hex+'.svg':null;
  });
}
const BP_ART_VARIANTS=[{flip:false,scale:1},{flip:true,scale:1},{flip:false,scale:0.78}];
function bpAlignOverlay(){ /* BUILD 321 landscape/tablet par board wrap se chhota/centre hota hai, overlay poore wrap par stretch hokar drawing se hat jata tha */
  if(!bpEls)return;const b=$('board');if(!b||!b.offsetWidth)return;
  const st=bpEls.cv.style;st.left=b.offsetLeft+'px';st.top=b.offsetTop+'px';
  st.width=b.offsetWidth+'px';st.height=b.offsetHeight+'px';st.right='auto';st.bottom='auto';
}
function bpDrawOverlay(word){
  const els=bpEnsureEls();if(!els)return;bpAlignOverlay();
  els.cv.classList.remove('hidden');els.bar.classList.remove('hidden');
  const _vIdx=bpVariantIdx; /* BUILD 321 load ke beech Refresh = purani variant paint na ho */
  bpArtFor(word).then(src=>{
    if(bpVariantIdx!==_vIdx)return;
    if(!bpOn||bpWord!==word)return;
    if(!src){bpDrawOverlayFallback(word);return}
    if(els.auto)els.auto.classList.remove('hidden');
    if(els.refresh){els.refresh.classList.remove('hidden');
      els.refresh.textContent='\ud83d\udd04 Refresh '+((bpVariantIdx%BP_ART_VARIANTS.length)+1)+'/'+BP_ART_VARIANTS.length}
    const v=BP_ART_VARIANTS[bpVariantIdx%BP_ART_VARIANTS.length];
    const c=els.cv.getContext('2d');
    const paint=img=>{
      if(!bpOn||bpWord!==word||bpVariantIdx!==_vIdx)return; /* BUILD 321 */
      c.clearRect(0,0,800,600);
      c.save();
      c.setLineDash([]);c.strokeStyle='rgba(37,99,235,.10)';c.lineWidth=1;
      for(let gx=100;gx<800;gx+=100){c.beginPath();c.moveTo(gx,0);c.lineTo(gx,600);c.stroke()}
      for(let gy=100;gy<600;gy+=100){c.beginPath();c.moveTo(0,gy);c.lineTo(800,gy);c.stroke()}
      const size=552*v.scale;
      c.translate(400,300);if(v.flip)c.scale(-1,1);
      c.globalAlpha=.96;
      c.drawImage(img,-size/2,-size/2,size,size);
      c.restore();
    };
    const img=bpLoadImage(src);
    if(img._ready)paint(img);
    else if(img._failed){bpDrawOverlayFallback(word)} /* BUILD 423 failed cached image par Refresh 10s dead rehta tha */
    else{const prev=img.onload,prevErr=img.onerror;img.onload=()=>{img._ready=true;if(prev)prev();paint(img)};img.onerror=()=>{if(prevErr)prevErr();if(bpOn&&bpWord===word)bpDrawOverlayFallback(word)}} /* BUILD 427 Off ke baad error overlay wapas na laye */ /* BUILD 423 retry handler overwrite band */
  });
}
function bpDrawOverlayFallback(word){
  if(!bpOn||bpWord!==word)return; /* BUILD 427 */
  const els=bpEnsureEls();if(!els)return;bpAlignOverlay();
  const c=els.cv.getContext('2d');
  c.clearRect(0,0,800,600);
  const opts=bpOptions(word);
  c.save();
  if(!opts.length){
    /* BUILD 76: template nahi hai to generic star nahi dikhega (unrelated
       lagta tha). Sirf drawer ko saaf message, Auto/Refresh band. */
    if(els.auto)els.auto.classList.add('hidden');
    if(els.refresh)els.refresh.classList.add('hidden');
    c.setLineDash([]);c.textAlign='center';
    c.fillStyle='rgba(37,99,235,.75)';
    c.font='700 34px system-ui,sans-serif';
    c.fillText(String(word||''),400,270);
    c.font='700 26px system-ui,sans-serif';
    c.fillText('No drawing available for this word',400,320);
    c.font='600 22px system-ui,sans-serif';
    c.fillText('draw it yourself \u270f\ufe0f',400,358);
    c.restore();
    els.cv.classList.remove('hidden');els.bar.classList.remove('hidden');
    return;
  }
  if(els.auto)els.auto.classList.remove('hidden');
  if(els.refresh){els.refresh.classList.remove('hidden');
    els.refresh.textContent='\ud83d\udd04 Refresh '+((bpVariantIdx%opts.length)+1)+'/'+opts.length}
  const strokes=opts[bpVariantIdx%opts.length].strokes;
  /* Blueprint guide grid (sirf drawer ko, auto-draw me nahi jata) */
  c.setLineDash([]);c.strokeStyle='rgba(37,99,235,.10)';c.lineWidth=1;
  for(let gx=100;gx<800;gx+=100){c.beginPath();c.moveTo(gx,0);c.lineTo(gx,600);c.stroke()}
  for(let gy=100;gy<600;gy+=100){c.beginPath();c.moveTo(0,gy);c.lineTo(800,gy);c.stroke()}
  c.strokeStyle='rgba(37,99,235,.22)';
  c.beginPath();c.moveTo(400,0);c.lineTo(400,600);c.moveTo(0,300);c.lineTo(800,300);c.stroke();
  c.setLineDash([10,7]);c.lineCap='round';c.lineJoin='round';
  strokes.forEach(s=>{
    if(s.f){c.beginPath();s.p.forEach((p,i)=>i?c.lineTo(p[0]*8,p[1]*6):c.moveTo(p[0]*8,p[1]*6));
      c.closePath();c.fillStyle='rgba(37,99,235,.10)';c.fill()}
    c.beginPath();s.p.forEach((p,i)=>i?c.lineTo(p[0]*8,p[1]*6):c.moveTo(p[0]*8,p[1]*6));
    c.strokeStyle='rgba(37,99,235,.55)';c.lineWidth=3;c.stroke();
  });
  c.restore();
  els.cv.classList.remove('hidden');els.bar.classList.remove('hidden');
}
function bpRefresh(){
  if(!bpOn||!canDraw())return;
  bpAutoToken++; /* chalti auto-draw rok do */
  if(drawing)flushPts(); /* BUILD 399 unflushed stroke tail redraw me na ude */
  if(bpDrawing){bpDrawing=false;if(actions.some(x=>x.bp))emitAction({kind:'undo-bp'});bpAutoDrawn=false} /* BUILD 338 aadhi template drawing canvas par junk na bache */
  bpVariantIdx++;
  const els=bpEnsureEls();
  if(els&&els.auto) /* BUILD 362 token undefined tha, Refresh har baar crash */{els.auto.disabled=false; /* BUILD 318 purani loop button enable na kare */
    els.auto.textContent=bpAutoDrawn?'\u2728 Draw Again':'\u2728 Auto Draw'}
  bpDrawOverlay(bpWord);
}
function bpHide(){
  if(drawing&&bpDrawing&&canDraw())flushPts(); /* BUILD 399 */
  if(bpDrawing&&canDraw()&&actions.some(x=>x.bp))emitAction({kind:'undo-bp'}); /* BUILD 338 Off par aadhi drawing saaf */
  bpDrawing=false;
  bpOn=false;bpWord='';bpAutoToken++;bpVariantIdx=0;bpAutoDrawn=false;
  if(bpEls){bpEls.cv.classList.add('hidden');bpEls.bar.classList.add('hidden');
    if(bpEls.auto){bpEls.auto.disabled=false;bpEls.auto.textContent='✨ Auto Draw'}}
}
function bpToggle(word){
  if(!canDraw())return;
  if(bpOn&&bpWord===word){bpHide();return}
  bpOn=true;bpWord=word;bpVariantIdx=0;bpAutoDrawn=false;bpDrawOverlay(word);
}
function bpSyncVisibility(s){
  if(bpOn&&(!s||s.phase!=='drawing'||s.drawerId!==myId))bpHide();
}
const _bpSleep=ms=>new Promise(r=>setTimeout(r,ms));
async function bpAutoDraw(){
  if(!bpOn||!canDraw())return;
  const word=bpWord;
  const _bpSig0=_actionsSig(actions)+'|'+redoStack.length; /* BUILD520 load ke beech manual draw/clear ho to stale auto-draw overwrite na kare */
  const _tok=++bpAutoToken; /* BUILD 305 double-tap/refresh race: purani pending auto-draw cancel */
  const _els0=bpEnsureEls();if(_els0&&_els0.auto)_els0.auto.disabled=true;
  let artSrc=await bpArtFor(word);
  if(_tok!==bpAutoToken){const _e=bpEnsureEls();if(_e&&_e.auto)_e.auto.disabled=false;return}
  if(artSrc){const _img=bpLoadImage(artSrc); /* BUILD 318 load fail/slow par blank nahi, template fallback */
    if(!_img._ready&&!_img._failed)await Promise.race([new Promise(r=>{_img.addEventListener('load',r,{once:true});_img.addEventListener('error',r,{once:true})}),_bpSleep(4000)]);
    if(_tok!==bpAutoToken)return;
    if(_img._failed||!_img._ready)artSrc=null}
  if(artSrc){
    if(!bpOn||!canDraw()||bpWord!==word||_actionsSig(actions)+'|'+redoStack.length!==_bpSig0){const _e=bpEnsureEls();if(_e&&_e.auto)_e.auto.disabled=false;if(bpOn&&canDraw()&&bpWord===word)toast('Auto Draw cancelled — the canvas changed while it was loading. Tap Auto Draw again.');return} /* BUILD651 silent cancel par feedback, turn khatam ho to toast nahi */
    if(actions.some(x=>x.bp||(x.strokeId&&String(x.strokeId).startsWith('auto-'))))emitAction({kind:'undo-bp'}); /* BUILD563 bp action hi na ho to undo-bp redo history mita deta tha */ /* BUILD 316 */
    const v=BP_ART_VARIANTS[bpVariantIdx%BP_ART_VARIANTS.length];
    bpAutoDrawn=emitAction({kind:'image',src:artSrc,flip:v.flip,scale:v.scale,bp:1,bpGroup:'bp'+Date.now()})===true; /* BUILD563 cap par reject hua image bhi Draw Again dikhata tha */
    const els=bpEnsureEls();
    if(els&&els.auto){els.auto.disabled=false;els.auto.textContent=bpAutoDrawn?'\u2728 Draw Again':'\u2728 Auto Draw'}
    return;
  }
  if(_actionsSig(actions)+'|'+redoStack.length!==_bpSig0){const _e=bpEnsureEls();if(_e&&_e.auto)_e.auto.disabled=false;if(bpOn&&canDraw()&&bpWord===word)toast('Auto Draw cancelled — the canvas changed while it was loading. Tap Auto Draw again.');return} /* BUILD651 template silent cancel feedback */
  const opts=bpOptions(word);
  if(!opts.length){const _e=bpEnsureEls();if(_e&&_e.auto)_e.auto.disabled=false;return} /* BUILD 305 button stuck disabled nahi */
  const strokes=opts[bpVariantIdx%opts.length].strokes;
  if(_tok!==bpAutoToken||!bpOn||!canDraw()||bpWord!==word){const _e=bpEnsureEls();if(_e&&_e.auto)_e.auto.disabled=false;return} /* BUILD537 stale template undo-bp se drawing na mitaye */ const token=_tok;
  const els=bpEnsureEls();
  if(els&&els.auto){els.auto.disabled=true;els.auto.textContent='✏️ Drawing…'}
  /* Pehle auto-draw ho chuka hai to purani auto drawing clear karke nayi
     variant banao, ghich-pich na ho. Drawer ki khud ki pehli drawing
     (auto se pehle wali) kabhi clear nahi hoti. */
  if(actions.some(x=>x.bp||(x.strokeId&&String(x.strokeId).startsWith('auto-')))){emitAction({kind:'undo-bp'});await _bpSleep(90); /* BUILD563 */if(token!==bpAutoToken||!bpOn||!canDraw()||bpWord!==word)return} /* BUILD508 Refresh/Off sleep ke beech bpDrawing stuck na ho */ /* BUILD 316 */ /* BUILD 312 clear manual drawing bhi mita deta tha */
  bpAutoDrawn=false;bpDrawing=true; /* BUILD563 accepted stroke par hi true */const _bpGroup='bp'+Date.now()+'-'+Math.random().toString(36).slice(2,6); /* BUILD 321 */
  let _bpCapped=false; /* audit: cap par reject hue batch ke baad bhi loop local-only stroke banata + sleep karta rehta tha, drawer ko synced se zyada drawing dikhti thi */
  for(const s of strokes){
    if(_bpCapped||token!==bpAutoToken||!canDraw()||bpWord!==word)break;
    const pts=[];
    for(let i=1;i<s.p.length;i++){
      const a=s.p[i-1],b=s.p[i];
      const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const steps=Math.max(1,Math.round(d/4));
      for(let k=(i===1?0:1);k<=steps;k++)
        pts.push([ (a[0]+(b[0]-a[0])*k/steps)/100,(a[1]+(b[1]-a[1])*k/steps)/100 ]);
    }
    if(pts.length<2)pts.push(pts[0]||[0.5,0.5]);
    const strokeId='auto-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
    const CH=6;
    for(let i=0;i<pts.length-1;i+=CH){
      if(token!==bpAutoToken||!canDraw())break;
      const batch=pts.slice(i,Math.min(pts.length,i+CH+1));
      for(let j=1;j<batch.length;j++)
        drawSegment({x:batch[j-1][0],y:batch[j-1][1]},{x:batch[j][0],y:batch[j][1]},s.c,s.w);
      if(emitAction({kind:'segs',strokeId:strokeId,pts:batch,colour:s.c,size:s.w,bp:1,bpGroup:_bpGroup})===true)bpAutoDrawn=true; /* BUILD563 */
      else{_bpCapped=true;break} /* audit: cap reject = ruk jao, baaki template sirf local canvas par na bane */
      await _bpSleep(35);
    }
    /* BUILD 321 guard sirf word par tha — custom 'icecream'/'ice-cream'
       ya alias se wahi template aaye to fill poora canvas flood karta
       tha. Ab resolved template key par bhi guard. */
    const _tplKey=String(opts[bpVariantIdx%opts.length].label||'').replace(' dusri','');
    const _openFill=['moon','giraffe','watermelon','nose','foot','muffin','noodle','sink','spaghetti','wineglass','broom','bowl','earthquake','sunrise','valley','carousel','easel','constellation','dog','ice cream','icecream','horse','cookie'].some(k=>k===String(word).toLowerCase()||k===_tplKey||k.replace(/ /g,'')===String(word).toLowerCase().replace(/[^a-z]/g,''));
    if(s.f&&!_openFill&&!_bpCapped&&token===bpAutoToken&&canDraw()){ /* BUILD 318 open-shape fill poora canvas flood na kare */
      if(emitAction({kind:'fill',pt:{x:s.f[1]/100,y:s.f[2]/100},colour:s.f[0],bp:1,bpGroup:_bpGroup})===true)bpAutoDrawn=true; /* BUILD563 */ /* BUILD 316 Draw Again par purane template fill blobs na bachein */
      await _bpSleep(60);
    }
  }
  if(_bpCapped&&token===bpAutoToken&&bpOn)redrawAll(); /* audit: reject hue batch ka local segment canvas se hatao, synced drawing hi dikhe */
  if(token===bpAutoToken){bpDrawing=false; /* BUILD 427 purana loop naye auto-draw ka guard na khole */
  if(els&&els.auto){els.auto.disabled=false;
    els.auto.textContent=bpAutoDrawn?'✨ Draw Again':'✨ Auto Draw'}}
}

document.addEventListener('keydown',e=>{
  if(e.repeat)return; /* BUILD 338 U/C hold par repeat undo/clear spam */
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key.toLowerCase()==='z'||e.key.toLowerCase()==='y')){ /* BUILD640 Ctrl+Z/Y dead the — drawer ke liye standard undo/redo, baaki Ctrl shortcuts browser ke */
    if(currentScreen!=='game'||!canDraw()||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
    if(document.querySelector('[aria-modal="true"]:not(.hidden)'))return;
    e.preventDefault();
    if(e.key.toLowerCase()==='y'||e.shiftKey)$('redoBtn').click();else $('undoBtn').click();
    return}
  if(e.ctrlKey||e.metaKey||e.altKey)return; /* BUILD 287: Ctrl+C/F/U browser shortcut hai, canvas clear/fill/undo nahi */
  if(currentScreen!=='game'||!canDraw()||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return; /* BUILD 400 Options me C/U canvas clear/undo karta tha */
  if(document.querySelector('[aria-modal="true"]:not(.hidden)'))return; /* BUILD 330 Pause/Profile khula ho to C se canvas peeche clear na ho */
  const k=e.key.toLowerCase();
  if(k==='b')document.querySelector('[data-tool=brush]').click();
  else if(k==='f')document.querySelector('[data-tool=fill]').click();
  else if(k==='e')document.querySelector('[data-tool=eraser]').click();
  else if(k==='u')$('undoBtn').click();
  else if(k==='r')$('redoBtn').click();
  else if(k==='c')$('clearBtn').click();
});
function paintRateBtns(){
  $('rateUpBtn').classList.toggle('rate-sel',ratedThisTurn==='up');
  $('rateDownBtn').classList.toggle('rate-sel',ratedThisTurn==='down');
  $('rateUpBtn').setAttribute('aria-pressed',String(ratedThisTurn==='up')); /* BUILD 287 */
  $('rateDownBtn').setAttribute('aria-pressed',String(ratedThisTurn==='down'));
}
let _lastRateAt=0; /* BUILD 301 */
function rateDrawing(up){
  /* BUILD 301: host 800ms ke andar switch chup-chaap drop karta tha,
     lekin client toast+sound+selected dikha deta tha (false success,
     phir selection wapas flip). Client par hi rok do. */
  if(Date.now()-_lastRateAt<1250) /* BUILD 369 host 800ms drop+jitter par false Liked toast */{try{beep(311,.08,'triangle',0,.5);beep(233,.11,'triangle',.07,.45)}catch(e){} /* BUILD 399 denied silent tha */ toast('Please wait a moment…');return}
  if(state&&state.phase!=='drawing'){try{beep(311,.08,'triangle',0,.5);beep(233,.11,'triangle',.07,.45)}catch(e){} toast('Too late — turn ended');return} /* BUILD 399 */ /* BUILD 326 late like par false Liked toast band */
  if(state&&state.endsAt&&Date.now()>=state.endsAt){try{beep(311,.08,'triangle',0,.5);beep(233,.11,'triangle',.07,.45)}catch(e){} toast('Too late — turn ended');return} /* BUILD 399 */ /* BUILD 326 host deadline drop karta tha, client Liked dikha deta tha */
  const _vote=up?'up':'down';
  if(ratedThisTurn===_vote){try{beep(311,.08,'triangle',0,.5);beep(233,.11,'triangle',.07,.45)}catch(e){} /* BUILD 398 already-rated silent tha */ toast(up?'👍 Already liked':'👎 Already disliked');return}
  _lastRateAt=Date.now();ratedThisTurn=_vote;paintRateBtns(); /* BUILD 301 */
  if(up)sfx.like();else sfx.dislike();
  if(!sendToHost({type:'rate',up:up,gameId:state?state.gameId:null,turnSeq:state?(state.turnSeq||0):0})){ratedThisTurn=null;paintRateBtns();return}
  toast(up?'👍 Liked!':'👎 Disliked');
  {const _rk=state?roomCode+'|'+(state.gameId||'')+'|'+state.drawerId+'|'+(state.turnSeq||0):'';setTimeout(()=>{if(ratedThisTurn===_vote&&state&&(state.phase==='drawing'||state.phase==='turnEnd')&&(roomCode+'|'+(state.gameId||'')+'|'+state.drawerId+'|'+(state.turnSeq||0))===_rk&&(!state.rated||state.rated[myId]!==_vote)){ratedThisTurn=null;paintRateBtns();toast('Vote did not reach — try again')}},2500)} /* BUILD520 deadline race turnEnd me bhi verify */ /* BUILD 423 deadline race par jhootha Liked atka rehta tha; audit: purani room ka rate timer nayi room ka vote na mare */
}
$('rateUpBtn').onclick=()=>rateDrawing(true);
$('rateDownBtn').onclick=()=>rateDrawing(false);

/* ---------- rendering ---------- */
function enterGameUI(){
  showScreen('game');
  $('roomCodeText').textContent='Room '+roomCode;
  $('lobbyRoomCode').textContent=roomCode?'Room '+roomCode:'';{const _ic=$('inviteCodeBtn');if(_ic)_ic.textContent='Code: '+(roomCode||'—')}
  {const _il=$('inviteLinkInput'),_lk=roomLink();if(_il.value!==_lk&&document.activeElement!==_il){_il.value=_lk;try{_il.scrollLeft=0;_il.setSelectionRange(0,0)}catch(e){}}} /* BUILD 400 har render par invite selection reset hota tha */
  $('chatBox').innerHTML='';
  chatPinnedToBottom=true;unreadChatCount=0;updateChatNewBtn();
}
function sysMsg(text,kind){addChat({kind:kind||'system',text:text})}
/* Chat scroll: auto-scroll to newest only when already near the bottom.
   If the user scrolled up to read old messages, show a jump button instead. */
let chatPinnedToBottom=true,unreadChatCount=0;
function chatPageMode(box){return box.scrollHeight<=box.clientHeight+1} /* BUILD 473 phone page-scroll chat */
function chatNearBottom(box){
  if(chatPageMode(box)){const r=box.getBoundingClientRect();
    return r.bottom>0&&r.bottom<=window.innerHeight+80}
  return box.scrollHeight-box.scrollTop-box.clientHeight<60}
function updateChatNewBtn(){
  const b=$('chatNewBtn');if(!b)return;
  /* BUILD653 lobby me chat panel screen se bahar ho to pill hide —
     settings (Hints) ke upar fixed pill overlap nahi karega */
  let _chatOff=false;
  if(document.body.classList.contains('in-lobby')){
    const _cp=document.querySelector('#screen-game .chat-panel');
    if(_cp){const _r=_cp.getBoundingClientRect();
      _chatOff=_r.bottom<70||_r.top>window.innerHeight-70}}
  if(unreadChatCount>0&&!chatPinnedToBottom&&!_chatOff){
    b.textContent='↓ '+unreadChatCount+' new message'+(unreadChatCount===1?'':'s');
    b.classList.remove('hidden');
  }else b.classList.add('hidden');
}
function scrollChatToBottom(){
  const box=$('chatBox');
  if(chatPageMode(box)){ /* BUILD 473 page scroll karo, glass andar nahi;
     guess bar ke upar tak, keyboard khula ho to uske upar */
    const r=box.getBoundingClientRect(),gf=$('guessForm');
    const gfTop=gf&&gf.getClientRects().length?gf.getBoundingClientRect().top:window.innerHeight;
    const delta=r.bottom-(gfTop-8);
    if(delta>0)window.scrollBy(0,delta);
  }else box.scrollTop=box.scrollHeight;
  chatPinnedToBottom=true;unreadChatCount=0;updateChatNewBtn();
}
window.addEventListener('scroll',()=>{ /* BUILD 473 page-scroll par chat
  bottom dikhte hi unread saaf (chat-box scroll event phone par aata nahi) */
  const box=$('chatBox');if(!box||!chatPageMode(box))return;
  const _last=box.lastElementChild,_lr=_last?_last.getBoundingClientRect():null;
  if(chatNearBottom(box)||(_lr&&_lr.height>0&&_lr.top<window.innerHeight&&_lr.bottom>0)){chatPinnedToBottom=true;unreadChatCount=0} /* BUILD649 last message dikhte hi pill saaf */
  updateChatNewBtn(); /* BUILD653 scroll par pill chat panel ke saath show/hide */
},{passive:true});
$('chatBox').addEventListener('scroll',()=>{
  const box=$('chatBox');
  chatPinnedToBottom=chatNearBottom(box);
  if(chatPinnedToBottom)unreadChatCount=0;
  updateChatNewBtn();
});
$('chatNewBtn').onclick=scrollChatToBottom;
const _chatRate=[];const _chatSeen=new Set();const _chatSameAt={};
function addChat(msg){
  if(!msg||typeof msg!=='object')return;
  if(msg.kind==='clear'){$('chatBox').innerHTML='';for(const _k in _chatSameAt)delete _chatSameAt[_k];chatPinnedToBottom=true;unreadChatCount=0;updateChatNewBtn();return} /* nayi game/lobby: purani chat sab ke paas saaf */ /* BUILD 287: huge peer chat DOM/broadcast DoS cap */
  if(!['guess','system','correct','close','join','leave','winner'].includes(msg.kind))msg.kind='system'; /* BUILD 404 kind='modal' chat div ko full-screen overlay bana deta tha */
  {const _cn=Date.now();while(_chatRate.length&&_cn-_chatRate[0]>1000)_chatRate.shift();
   if(_chatRate.length>=20)return;_chatRate.push(_cn)} /* BUILD 404 chat flood par phone freeze band (asli chat kabhi 20/sec nahi) */
  msg.text=String(msg.text==null?'':msg.text).slice(0,500);
  {const _cid=typeof msg._cid==='string'?msg._cid.slice(0,64):'';if(_cid){if(_chatSeen.has(_cid))return;_chatSeen.add(_cid);if(_chatSeen.size>500)_chatSeen.delete(_chatSeen.values().next().value)}
   if(['system','join','leave'].includes(msg.kind)&&/joined the room|reconnected!|disconnected — reconnecting|left the room!|^New host:|^Host changed|^Host is leaving/.test(msg.text)){const _sk=msg.kind+'|'+msg.text,_sn=Date.now();if(_chatSameAt[_sk]&&_sn-_chatSameAt[_sk]<20000)return;_chatSameAt[_sk]=_sn;for(const _k in _chatSameAt)if(_sn-_chatSameAt[_k]>120000)delete _chatSameAt[_k]}} /* BUILD648 joined/host 78 spam: same system/join/leave 20s me ek baar, guess/chat untouched */msg.name=String(msg.name==null?'':msg.name).slice(0,24);msg.announceName=String(msg.announceName==null?'':msg.announceName).slice(0,24);msg.pointsSuffix=String(msg.pointsSuffix==null?'':msg.pointsSuffix).slice(0,24); /* BUILD 324 correct-msg caps */
  {const _mid=msg.fromId||msg.guesserId;if(_mid&&['guess','system','correct','join'].includes(msg.kind)){const _mp=state&&state.players?state.players.find(x=>x.id===_mid):null;const _mk=_mp?(normalizeShortCode(_mp.friendCode)||_mp.id):_mid;if(mutedPlayers.has(_mid)||mutedPlayers.has(_mk))return}} /* BUILD 417 muted ka correct-guess message/sound/voice + join bhi band (points state se update hote rahenge) */
  const box=$('chatBox'),div=document.createElement('div');
  div.className='msg '+(msg.kind==='guess'?'':msg.kind);
  let displayText=msg.text;
  if(msg.kind==='correct'&&msg.guesserId){
    const isSelf=msg.guesserId===myId;
    const prefix=/^(\p{Extended_Pictographic}\s*)/u.exec(msg.text||'');
    displayText=(prefix?prefix[1]:'')+(isSelf?'You guessed the word':(msg.announceName||'Player')+' has guessed the word')+(msg.pointsSuffix||'!');
  }
  /* BUILD 331 (Mohit): guess/chat par bhi avatar dikhe */
  const _avId=msg.fromId||msg.guesserId;
  const _avP=_avId&&state&&state.players?state.players.find(x=>x.id===_avId):null;
  const _avHtml=_avP?'<span class="msg-avatar">'+avatarSVG(_avP.avatar,0,true)+'</span>':''; /* BUILD 404 chat avatar static */
  if(msg.kind==='guess')div.innerHTML=_avHtml+'<span class="msg-text"><b>'+esc(String(msg.name||'').trim())+':</b> '+esc(msg.text)+'</span>'; /* BUILD 447 colon se pehle space band */
  else if(_avHtml)div.innerHTML=_avHtml+'<span class="msg-text">'+esc(displayText)+'</span>';
  else div.textContent=displayText;
  const wasNearBottom=chatNearBottom(box);
  box.appendChild(div);
  while(box.children.length>200){const _rm=box.firstChild,_rh=_rm.offsetHeight||0;box.removeChild(_rm);
    if(!wasNearBottom&&!chatPinnedToBottom)box.scrollTop=Math.max(0,box.scrollTop-_rh)} /* BUILD 404 purani chat padhte waqt view jump na kare */
  {const _vr=div.getBoundingClientRect(),_gf=$('guessForm');
   const _limit=_gf&&_gf.getClientRects().length?Math.min(window.innerHeight,_gf.getBoundingClientRect().top-4):window.innerHeight;
   const _msgVisible=_vr.height>0&&_vr.top>=0&&_vr.bottom<=_limit; /* BUILD690 aadhi dikhti last line ko visible maan lene se 320 par line Guess/panel bottom se clip reh jati thi */
   if(wasNearBottom||(msg.fromId===myId&&!chatPageMode(box))||(chatPinnedToBottom&&!chatPageMode(box))){
    scrollChatToBottom();requestAnimationFrame(()=>scrollChatToBottom())} /* layout/font settle ke baad bhi last line poori */
   else if(_msgVisible){chatPinnedToBottom=true;unreadChatCount=0;updateChatNewBtn()} /* BUILD649 message screen par dikh raha hai to stale 'new message' pill nahi */
   else if(msg.fromId!==myId){chatPinnedToBottom=false;unreadChatCount++;updateChatNewBtn()}} /* BUILD 473 phone par canvas dekhte waqt page yank nahi (apni guess par bhi nahi), fixed new-message button */
  if(msg.kind==='guess'&&msg.fromId)showBubble(msg.fromId,msg.text);
  // Sab me sounds (Mohit): har mode, har event.
  if(msg.kind==='join')sfx.join();
  else if(msg.kind==='leave')sfx.leave();
  else if(msg.kind==='guess'){if(msg.quietFor!==myId)sfx.chat()} /* BUILD 423 */
  else if(msg.kind==='close')sfx.close();
  else if(msg.kind==='winner')sfx.win();
  else if(msg.kind==='system'){
    const t=msg.text||'';
    if(/👍.*liked|liked 👍/.test(t)){if(msg.fromId!==myId)sfx.like()}
    else if(/👎.*disliked|disliked 👎/.test(t)){if(msg.fromId!==myId)sfx.dislike()}
    else if(/Game started/.test(t))sfx.start();
    else if(/^Round \d+ of/.test(t))sfx.round();
    else if(/is choosing a word/.test(t))sfx.choose(); /* BUILD 310 choosing/drawing alag sound */
    else if(/is drawing now|Your turn to draw|^✏️ Draw /.test(t))sfx.turn();
    else if(/^⏰ Time up/.test(t))sfx.timeUp();
    else if(/^The word was|Turn complete/.test(t))sfx.end();
    else if(/kicked|voting to kick|Vote passed/.test(t))sfx.kick(); /* BUILD494 */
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
  if(s.phase==='turnEnd')return 'Next turn soon…'; /* BUILD 281: word sirf overlay me, header duplicate nahi */
  if(s.phase==='choosing'){const d=s.players.find(p=>p.id===s.drawerId);return esc(!isMirrorTab&&s.drawerId===myId?'Your turn to draw':((d?d.name:'Someone')+' is choosing a word')) /* BUILD 280: header + panel dono 'Choose a word' duplicate tha */}
  const group=(chars,count)=>'<span class="hint-word">'+chars.map(ch=>'<span class="hint-char">'+esc(ch)+'</span>').join('')+ /* BUILD522 reveal par hint centre na khiske */
    '<sup class="hint-count">'+count+'</sup></span>';
  if(s.word){
    let idx=0;
    const showAll=!isMirrorTab&&(s.guessed.includes(myId)||s.drawerId===myId)||s.phase==='turnEnd'||s.phase==='podium';
    /* BUILD937 guesser ko poora word kabhi nahi: showAll na ho to
       s.word (host-guesser ke paas hota hai) ignore, sirf hintParts/
       underscore. Revealed letters bhi hintParts se hi aayenge. */
    if(!showAll&&s.phase==='drawing'){
      if(s.hintParts&&s.hintParts.length)
        return s.hintParts.map(x=>group(x.chars,x.count)).join('<span class="hint-gap"></span>');
      return s.word.split(' ').map(w=>group([...w].map(ch=>/[a-z0-9]/i.test(ch)?'_':ch),[...w].filter(ch=>/[a-z0-9]/i.test(ch)).length)).join('<span class="hint-gap"></span>');
    }
    return s.word.split(' ').map(w=>{
      const chars=[...w].map(ch=>{const _i=idx++;return (showAll||!/[a-z0-9]/i.test(ch)||s.revealed.includes(_i))?ch:'_'}); /* audit: host guesser ko hyphen/punctuation bhi '_' dikhta tha, guest hintParts me literal tha (arc-en-ciel) */
      idx++; // skip the space between words
      return group(chars,[...w].filter(ch=>/[a-z0-9]/i.test(ch)).length); /* BUILD 325 hyphen count guesser jaisa */
    }).join('<span class="hint-gap"></span>');
  }
  if(s.hintParts&&s.hintParts.length)
    return s.hintParts.map(x=>group(x.chars,x.count)).join('<span class="hint-gap"></span>');
  return esc(s.hintDisplay||'_ _ _');
}
function renderState(s){
  if(!s)return;
  if(renderState._phase!==s.phase){const _prevPhase=renderState._phase;renderState._phase=s.phase;window.scrollTo({top:0});
    /* audit: turn khatam/lobby wapas aane par guess box me purana 'train' jaisa text atka rehta tha — phase badalte hi saaf (Guess bar design untouched, sirf value) */
    if(_prevPhase!==undefined){try{$('guessInput').value='';$('guessCounter').textContent='0/60'}catch(e){}} /* BUILD594 lobby/turnEnd me type kiya text choosing/drawing me atka rehkar galti se send = leak/galat guess; har phase change par saaf */
    /* BUILD 261: lobby me Settings khula ho aur host game start kar de to
       player settings par atka rehta tha, game peeche chalta tha. */
    if(_prevPhase==='lobby'&&s.phase!=='lobby'&&inRoom&&currentScreen!=='game')showScreen('game',false)} /* BUILD 309 home/settings dono se rescue */
  /* BUILD 231: naye turn ki choosing par purana canvas har client par
     saaf — khaali actions snapshot der se/ignore ho jaye to bhi pichhle
     turn ki drawing naye guesser ko nahi dikhegi. */
  if((s.phase!=='drawing'||s.drawerId!==myId)&&typeof drawing!=='undefined'&&drawing){
    /* BUILD 404 timer khatam hote waqt ungli dabi rahi to stroke agle turn me purani jagah se jump-line banata tha (sirf drawer ko dikhti, desync) */
    drawing=false;pendingPts=[];lastPt=null;try{_activePointerId=null}catch(e){} try{redrawAll()}catch(e){} /* BUILD 407 unflushed tail sirf drawer ko dikhta tha */
  }
  if(s.phase==='choosing'){
    const _turnKey=(s.gameId||'')+'|'+s.round+'|'+s.turnIdx+'|'+(s.turnSeq||0)+'|'+s.drawerId; /* BUILD491 */
    if(renderState._canvasTurnKey!==_turnKey){
      renderState._canvasTurnKey=_turnKey;
      redoStack=[];actions=[];redrawAll();updateUndoRedoBtns() /* BUILD 330 unflushed stroke ka dot agle turn me atka na rahe */ /* BUILD 316 pichhle turn ki drawing Redo se naye turn me nahi */
    }
  }
  // host must include hint display for guessers who cannot see word
  $('timerText').textContent=fmtTimer(s.phase==='lobby'?0:s.timeLeft);
  $('roundText').textContent=s.phase==='lobby'?'Waiting':('Round '+s.round+' of '+s.settings.rounds);
  document.body.classList.toggle('in-lobby',s.phase==='lobby');{const _gi=$('guessInput');if(_gi)_gi.placeholder=s.phase==='lobby'?'Type a message...':'Guess...'} /* BUILD932 placeholder phase */
  document.body.classList.toggle('in-podium',s.phase==='podium');document.body.classList.toggle('in-choosing',s.phase==='choosing');document.body.classList.toggle('in-drawing',s.phase==='drawing');document.body.classList.toggle('in-turnend',s.phase==='turnEnd'); /* BUILD928 photo stage: choose/drawing/winner */
  if(s.creatorCode&&normalizeShortCode(s.creatorCode)===normalizeShortCode(friendCode)&&roomCode&&renderState._ownSavedFor!==roomCode){try{const _o=store.get('ownRooms',[]);const _arr=Array.isArray(_o)?_o:[];if(_arr.includes(roomCode))renderState._ownSavedFor=roomCode;else{_arr.push(roomCode);const _derived=roomCodeForUid(friendCode);const _others=_arr.filter(c=>c!==_derived);const _next=(_arr.includes(_derived)?[_derived]:[]).concat(_others.slice(-11));if(store.set('ownRooms',_next))renderState._ownSavedFor=roomCode}}catch(e){}} /* BUILD526 creator room recovery; BUILD534 derived room evict nahi, save fail par retry */
  $('roomCodeText').textContent='Room '+roomCode;
  $('lobbyRoomCode').textContent=roomCode?'Room '+roomCode:'';{const _ic=$('inviteCodeBtn');if(_ic)_ic.textContent='Code: '+(roomCode||'—')}
  {const _il=$('inviteLinkInput'),_rl=roomLink();
   if(_il.value!==_rl){_il.value=_rl;try{_il.scrollLeft=0;_il.setSelectionRange(0,0)}catch(e){}}} /* BUILD 404 har broadcast invite-link selection mita deta tha */
  const label=$('hintLabel');
  if(s.phase==='drawing')label.textContent=!isMirrorTab&&s.drawerId===myId?'DRAW THIS':'GUESS THIS';
  else if(s.phase==='choosing')label.textContent='TURN';
  else if(s.phase==='turnEnd')label.textContent='TURN OVER';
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
  {const _hh=s.phase==='lobby'?'Waiting for players':hintHTML(s);
   if(renderState._hintHtml!==_hh){renderState._hintHtml=_hh;hintEl.innerHTML=_hh}} /* BUILD 404 har render hint DOM dobara na bane */
  if(s.phase==='lobby'||s.phase==='turnEnd'||s.phase==='podium'||s.drawerId===myId||(window._secretTurnKey&&window._secretTurnKey!==((s.gameId||'')+'|'+(s.turnSeq||0))&&(s.phase==='choosing'||s.phase==='drawing'))){const sb=$('secretWordBanner');if(sb){sb.classList.add('hidden');if(!_secretOnLocal)sb.textContent=''}} /* BUILD938 hidden banner DOM me word na rakhe */ /* BUILD502 stale banner agle turn na dikhe */ /* BUILD 396 drawer ko apni screen par 12345 banner faltu dikhta tha; toggle on rehta hai, guesser turn par host dobara bhejta hai */
  if(typeof bpSyncVisibility==='function')bpSyncVisibility(s);
  $('playerCount').textContent='('+s.players.filter(p=>p.connected!==false).length+'/'+s.settings.maxPlayers+')';
  // players: score ke hisaab se order (#1 sabse upar). Points badalne
  // par row FLIP animation se upar/neeche slide hoti hai + ▲/▼ nishan.
  /* BUILD 210: rank displayed points par — drawing phase me turnPoints
     score me turn-end par judte hain, sirf p.score se sort karne par
     sahi guess ke baad bhi rank purana rehta tha (157 pts par #2). */
  const effScore=p=>(p.score||0)+((s.phase==='drawing'&&s.turnPoints&&s.turnPoints[p.id])||0);
  const sorted=s.players.filter(p=>p.connected!==false).filter((p,i,a)=>a.findIndex(q=>q.id===p.id||(p.sessionId&&q.sessionId===p.sessionId)||[q.friendCode,q.legacyCode].map(x=>normalizeShortCode(x||'')).filter(Boolean).some(k=>[p.friendCode,p.legacyCode].map(x=>normalizeShortCode(x||'')).includes(k)))===i) /* BUILD938 friendCode+legacy+session teeno identity key se ek row */.slice().sort((a,b)=>effScore(b)-effScore(a)); /* BUILD936 duplicate player row band: ek id ek row */
  const rankOf={};sorted.forEach((p,i)=>{rankOf[p.id]=i+1}); /* BUILD 415 tie par dono #1 dikhte the (live test) — Mohit: #1,#2,#3 sequence */
  const ul=$('playersList');
  const sig=JSON.stringify(sorted.map(p=>[p.id,p.name,effScore(p),p.host,p.mic,p.deafened,p.connected,p.avatar&&p.avatar.photo?p.avatar.photo.length+':'+p.avatar.photo.slice(-24):0 /* BUILD 306 same-length photo swap par row stale rehta tha */,p.avatar&&p.avatar.style,p.likes||0,p.dislikes||0])) /* BUILD 401 like count sync */+s.drawerId+s.guessed.join(',')+s.phase+myId+(isMirrorTab?'m':'')+(isHost?'h':''); /* BUILD495/749 (You) stale band */
  if(renderState._psig===sig){/* keep bubbles */}
  else{renderState._psig=sig;
  /* BUILD 293: lobby/naya game par purane rank arrows carry hote the */
  if(s.phase==='lobby'||renderState._rankGameId!==s.gameId){renderState._prevRankIdx={};renderState._rankGameId=s.gameId}
  const _prevPos={},_prevIdx=renderState._prevRankIdx||{};
  Array.from(ul.children).forEach(li=>{const r=li.getBoundingClientRect();_prevPos[li.dataset.player]={x:r.left,y:r.top}});
  const _focusId=(document.activeElement&&ul.contains(document.activeElement))?document.activeElement.dataset.player:null; /* BUILD 307 keyboard focus */
  ul.innerHTML='';
  const _newIdx={};
  sorted.forEach((p,i)=>{
    _newIdx[p.id]=rankOf[p.id]; /* BUILD 306 arrow rank-change se, index se nahi — tie par #1 ko bhi ▼ dikhta tha */
    const _delta=(_prevIdx[p.id]==null)?0:(_prevIdx[p.id]-rankOf[p.id]);
    const li=document.createElement('li');
    const _isMe=p.id===myId||((isHost||isMirrorTab)&&p.host); /* BUILD749 duplicate-tab join/leave ke baad host row par (You) gayab ho jata tha (myId drift); host/mirror tab me host row khud hi hai, guest ke liye isHost/isMirrorTab dono false — galat (You) nahi lagega */
    li.className='player-row'+(_isMe?' me':'')+(s.guessed.includes(p.id)?' guessed':'')+(p.connected===false?' disconnected':'');
    li.dataset.player=p.id;
    li.innerHTML=`<span class="p-rank">#${rankOf[p.id]}${_delta>0?'<span class="rank-move up">▲</span>':_delta<0?'<span class="rank-move down">▼</span>':''}</span>
      <span class="p-avatar">${avatarSVG(p.avatar,0,false,p.id)}</span>
      <span class="p-info"><span class="p-name" title="${esc(p.name)}"><span class="p-name-text">${esc(p.name)}</span>${_isMe?'<span class="you-tag">You</span>':''}${p.host?'<span class="host-crown" title="Host" aria-label="Host">👑</span>':''}</span><span class="p-score">${effScore(p)} pts${(p.likes||p.dislikes)?' <span class="p-likes">· 👍'+(p.likes||0)+' 👎'+(p.dislikes||0)+'</span>':''}</span></span>
      <span class="p-badges">${s.drawerId===p.id?'✏️':''}${p.mic?MIC_SVG_ON_SMALL:''}${p.deafened?'<span class="mic-badge" title="Deafened">'+HEADPHONE_SVG_OFF+'</span>':''}${p.connected===false?'🔌':''}${s.guessed.includes(p.id)?'✅':''}</span>`;
    li.tabIndex=0;li.setAttribute('role','button');li.setAttribute('aria-label','View '+p.name); /* BUILD 287: keyboard se profile/mute/kick */
    li.onclick=()=>{try{const _f=560+i*37; /* BUILD 416 har row pakka alag note (hash collision) */ /* BUILD 313 rank-based: tied players ek sound, rank badle to sound badle */beep(_f,.07,'sine',0,.45);beep(_f*1.33,.09,'sine',.06,.4)}catch(e){}openProfile(p)}; /* BUILD 309 har player row alag */ /* BUILD 277: player-row click sound */
    li.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();li.onclick()}};
    ul.appendChild(li);
  });
  renderState._prevRankIdx=_newIdx;
  if(_focusId){const _fr=ul.querySelector('[data-player="'+CSS.escape(_focusId)+'"]');if(_fr)_fr.focus({preventScroll:true})}
  // FLIP: purani jagah se nayi jagah tak slide
  Array.from(ul.children).forEach(li=>{
    const prev=_prevPos[li.dataset.player];if(!prev)return;
    const r=li.getBoundingClientRect(),dx=prev.x-r.left,dy=prev.y-r.top;
    if(!dx&&!dy)return;
    li.classList.add('rank-moving');
    li.style.transition='none';
    li.style.transform='translate('+dx+'px,'+dy+'px)';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      li.style.transition='transform .55s ease';
      li.style.transform='';
      setTimeout(()=>{li.classList.remove('rank-moving');li.style.transition=''},600);
    }));
  });}
  // lobby vs canvas
  const inLobby=s.phase==='lobby'&&(roomConfirmed||isHost); /* BUILD 83: host lobby turant */
  $('lobbyPanel').classList.toggle('hidden',!inLobby);
  $('copyRoomLinkBtn').classList.toggle('hidden',inLobby||!roomConfirmed); /* BUILD 240 duplicate Copy link */
  $('canvasWrap').classList.toggle('hidden',s.phase==='lobby');
  $('toolbar').classList.toggle('hidden',!(!isMirrorTab&&s.phase==='drawing'&&s.drawerId===myId));
  {const _gi=$('guessInput');if(_gi)_gi.placeholder=s.phase==='lobby'?'Type a message…':((s.phase==='drawing'&&s.drawerId===myId&&!isMirrorTab)?'You are drawing…':'Type your guess…');_gi.setAttribute('aria-label',_gi.placeholder.replace('…','')) /* BUILD795 lobby chat aria guess nahi */} /* BUILD 447 drawer ko guess ka jhootha invite nahi; 6789 ke liye input khula */
  document.querySelector('.rate-box').style.setProperty('display',(!isMirrorTab&&s.phase==='drawing'&&!_isMyDrawerRow(s))?'flex':'none','important'); /* BUILD938 drawer par rate-box CSS !important se dikhkar canvas pointer rokta tha */
  {const _tk2=s.phase+'|'+s.drawerId+'|'+(s.turnSeq||0);if((s.phase==='choosing'||s.phase==='drawing')&&s.drawerId===myId&&renderState._toolKey!==_tk2){renderState._toolKey=_tk2;if(typeof tool!=='undefined'&&tool!=='brush'){tool='brush';document.querySelectorAll('[data-tool]').forEach(x=>{const _on=x.dataset.tool==='brush';x.classList.toggle('active',_on);x.setAttribute('aria-pressed',String(_on))})}}} /* BUILD 338 pichhle turn ka fill/eraser naye turn ki pehli tap flood na kare */
  if(renderState._rateKey!==s.phase+'|'+s.drawerId+'|'+(s.turnSeq||0)){renderState._rateKey=s.phase+'|'+s.drawerId+'|'+(s.turnSeq||0);ratedThisTurn=null;paintRateBtns()} /* BUILD 338 disconnect me turn miss + wahi drawer dobara = purana like atka rehta tha */
  /* BUILD 285: rejoin/mirror par apna purana vote state se restore — warna
     dobara tap par 'Liked!' toast aata tha par host duplicate chup-chaap
     reject karta tha, chat/count kuch nahi badalta tha (false success). */
  if(s.phase==='drawing'&&s.rated&&s.rated[myId]&&ratedThisTurn!==s.rated[myId]){ratedThisTurn=s.rated[myId];paintRateBtns()}
  if(inLobby){
    if(!isHost||!$('hostSettings').contains(document.activeElement)&&document.activeElement!==$('setCustomWords'))
      applySettingsToUI(s.settings);
    const dis=!isHost;
    ['setMaxPlayers','setLanguage','setDrawTime','setRounds','setGameMode','setWordCount','setHints','setCustomWords','setCustomOnly']
      .forEach(id=>$(id).disabled=dis);
    $('startGameBtn').disabled=(!isHost&&!isMirrorTab)||!roomConfirmed; /* BUILD910 solo host Start tap par toast feedback, photo button dead na lage */ /* BUILD648 mirror visible tab Start dabaye to host reclaim, other-tab dead-end nahi */ /* BUILD624 solo lobby me Start bright/enabled dikhta tha, click par sirf toast — disabled state text 'Need 2+ players' se match kare */
    /* BUILD 250: mirror tab (host ki dusri tab) par crown/(You) dikhta hai
       lekin button 'Waiting for host…' bolta tha — host khud user hai,
       controls pehli tab me hain, wahi sach batao. */
    $('startGameBtn').textContent=isHost?(s.players.filter(p=>p.connected!==false).length<2?'Need 2+ players':'▶ Start Game'):(isMirrorTab?'▶ Start Game':'Waiting for host…');
    /* BUILD 153: status bhi connected count par — disconnected ghost ke
       saath 'ready' aur button par 'Need 2+ players' ek saath nahi. */
    const _connCount=s.players.filter(p=>p.connected!==false).length;
    $('lobbyStatus').textContent='● Online Now: '+_connCount+'/'+s.settings.maxPlayers+' Players'+(isHost?(_connCount<2?' • Waiting for more…':' • Ready, press Start.'):(isMirrorTab?' • You are the host in your other tab.':' • Host will start the game.')); /* BUILD764 photo bottom-centre status pill */
  }
  if(s.phase==='drawing')$('overlay').classList.add('hidden');
  try{const _me=s.players.find(p=>p.id===myId);if(_me&&!isMirrorTab){if(_me.name===myName&&JSON.stringify(cleanAvatar(_me.avatar))===JSON.stringify(cleanAvatar(avatar)))_profileResyncNeeded=false;else if(_profileResyncNeeded&&s.phase!=='choosing'&&s.phase!=='drawing')syncProfileToRoom()}}catch(e){} /* BUILD494 deferred profile turn ke baad resync, leak nahi */
  trackMyRecord(s);
  renderOverlay(s);
  updateUndoRedoBtns();
  maybeStartVoiceMesh(s);
}
function renderOverlay(s){
  const ov=$('overlay');
  /* BUILD 220: victory overlay canvas-panel ke andar tha — panel ka
     backdrop-filter fixed overlay ko panel tak seemit kar deta tha,
     short height par Play Again clip ho raha tha. Podium par overlay
     body me, baaki phases me wapas canvasWrap me. */
  if(ov.parentElement!==document.body)document.body.appendChild(ov) /* BUILD 431 choose/summary bhi full-screen, panel me kata nahi */
  const _dr0=s.players.find(p=>p.id===s.drawerId);const osig=(s.gameId||'')+'|'+(s.round||0)+'|'+(s.turnSeq||0)+'|'+s.phase+'|' /* BUILD561 stale choose buttons purana turnSeq bhejte the */+(isHost?'H':'G')+'|'+(isMirrorTab?'M':'')+myId+'|'+s.drawerId+'|' /* BUILD 328 mirror flip par stale choose buttons */+(_dr0?_dr0.name+'/'+(_dr0.avatar?_dr0.avatar.style+'/'+(_dr0.avatar.photo?_dr0.avatar.photo.length+_dr0.avatar.photo.slice(-16):''):''):'')+'|' /* BUILD 306 choosing par drawer name/avatar badle to overlay stale rehta tha */+'|'+(s.choices||[]).join(',')+'|'+!!s.wordRefreshUsed+'|'+s.lastWord+'|'+s.guessed.length+'|'+s.players.map(p=>p.id+':'+p.score+':'+(p.connected!==false?1:0)+':'+p.name+':'+(p.avatar?p.avatar.style:'')).join(',')+'|'+JSON.stringify(s.turnPoints||{})+'|'+(s._waitReconnect||'')+'|'+(s.turnEndReason||'')+'|'+JSON.stringify(s.podiumSnapshot||null)+'|'+JSON.stringify(s._tpSettled||{})+'|'+s.players.map(p=>p.avatar&&p.avatar.photo?p.avatar.photo.length+':'+p.avatar.photo.slice(-16):0).join(',') /* BUILD 420 podium photo/snapshot/settled badle par overlay stale */ /* BUILD 408 wait-reconnect line signature me nahi thi, summary frozen lagta tha */ /* BUILD 318 podium rename/avatar/points stale nahi */ /* BUILD 286: connected badle to podium re-render */;
  if(renderOverlay._sig===osig)return;renderOverlay._sig=osig;
  if(s.phase==='choosing'){
    ov.classList.remove('hidden');ov.classList.remove('victory');ov.classList.add('photo-choose');ov.classList.remove('photo-winner','photo-summary'); /* BUILD928 */
    if(!isMirrorTab&&s.drawerId===myId){
      /* BUILD 320: Mohit — word choose karte time apna avatar nahi dikhna chahiye */
      ov.innerHTML='<h2>Choose a word</h2>'+
        '<button type="button" class="refresh-words-btn">'+
        (s.wordRefreshUsed?'Refresh used':'Refresh words (1 time)')+'</button>'+
        '<div class="word-choices"></div>';
      const box=ov.querySelector('.word-choices');
      (s.choices||[]).forEach((w,_wi)=>{
        const b=document.createElement('button');b.textContent=w;
        b.onclick=()=>{try{beep(698+_wi*147,.09,'triangle',0,.6);beep(1047+_wi*147,.11,'triangle',.06,.55) /* BUILD 396 pehla word-choice Create Invite (659/988) jaisa tha */}catch(e){} /* BUILD 309 teeno word alag sound */ sendToHost({type:'choose',word:w,gameId:s.gameId||null,turnSeq:s.turnSeq||0})};
        box.appendChild(b);
      });
      const refreshBtn=ov.querySelector('.refresh-words-btn');
      if(refreshBtn)refreshBtn.onclick=()=>{
        if(s.wordRefreshUsed){try{beep(311,.08,'triangle',0,.5);beep(233,.11,'triangle',.07,.45)}catch(e){} /* BUILD 398 Refresh-used silent tha */ toast('Refresh already used this turn');return}
        if(sendToHost({type:'refreshWords',gameId:s.gameId||null,turnSeq:s.turnSeq||0})){refreshBtn.textContent='Refreshing…';sfx.click();setTimeout(()=>{if(refreshBtn.isConnected&&refreshBtn.textContent==='Refreshing…')refreshBtn.textContent='Refresh words (1 time)'},4000)} /* BUILD503 no-ack par Refresh burn nahi, state confirm par hi used; host guard double rokega */
        else toast('Connection lost — try Refresh again');
      };
    }else if(s.drawerId===myId){
      /* BUILD 326: drawer ki mirror tab par bhi apna avatar na dikhe
         (Mohit correction) — choose primary tab se hoga. */
      ov.innerHTML='<h2>Choose a word in your other tab</h2>';
    }else{
      const d=s.players.find(p=>p.id===s.drawerId);
      ov.innerHTML='<h2>'+esc(d?d.name:'Someone')+' is choosing a word!</h2>'+
        (d?'<div class="avatar-preview">'+avatarSVG(d.avatar,0,false,d.id)+'</div>':'');
    }
    if(renderOverlay._chooseFor!==s.gameId+'|'+s.round+'|'+s.turnSeq+'|'+s.drawerId){renderOverlay._chooseFor=s.gameId+'|'+s.round+'|'+s.turnSeq+'|'+s.drawerId;sfx.choose()} /* BUILD 417 choosing sound */
  }else if(s.phase==='turnEnd'){ /* BUILD 417 CRITICAL: alag if-chain choosing overlay ko turant hidden kar deti thi, 3 words dikhte hi nahi the */
    ov.classList.remove('hidden');ov.classList.remove('victory');ov.classList.add('photo-summary');ov.classList.remove('photo-choose','photo-winner'); /* BUILD928 */
    const _extraRows=Object.keys(s.turnPoints||{}).filter(id=>s.turnPoints[id]>0&&!s.players.some(p=>p.id===id)) /* BUILD 421 same-naam departed scorer summary se gayab tha; rejoin duplicate oldId cleanup se saaf hota hai */.map(id=>({id,name:(s._tpNames&&s._tpNames[id])||'Player',avatar:(s._tpAvatars&&s._tpAvatars[id])||{style:0},score:0,connected:true})); /* BUILD 334 departed scorer ka avatar */ /* BUILD 324 explicit leaver summary row */
    const rows=s.players.filter(p=>((s.turnPoints&&s.turnPoints[p.id])||0)>0||((s._tpSettled&&s._tpSettled[p.id])||0)>0||(p.connected!==false&&((s.order||[]).includes(p.id)||p.id===s.drawerId||(s.participantKeys||[]).includes(normalizeShortCode(p.friendCode)||p.id)||(s.participantKeys||[]).includes(p.id))) /* BUILD 416 */) /* BUILD 409 summary ke beech join karne wala 0 row na dikhe */ /* BUILD 334 rejoin+disconnect summary row gayab thi */.concat(_extraRows) /* BUILD 306 disconnected/just-joined 0-wale turn-end list me dikhte the, player list me nahi */
      .slice().sort((a,b)=>((((s.turnPoints&&s.turnPoints[b.id])||0)+((s._tpSettled&&s._tpSettled[b.id])||0))-(((s.turnPoints&&s.turnPoints[a.id])||0)+((s._tpSettled&&s._tpSettled[a.id])||0)))||((b.score||0)-(a.score||0)))
      .map(p=>{
      const pts=((s.turnPoints&&s.turnPoints[p.id])||0)+((s._tpSettled&&s._tpSettled[p.id])||0); /* BUILD 325 */
      return `<div><span class="tp-name"><span class="msg-avatar">${avatarSVG(p.avatar||{style:0},0,false,p.id)}</span>${esc(p.name)}</span><span class="${pts>0?'plus':'zero'}">${pts>0?'+':''}${pts}</span></div>`; /* BUILD 331 summary me bhi avatar */
    }).join('');
    ov.innerHTML='<h2>'+((s.lastWord||s.word)?'The word was <span style="color:#fde68a">'+esc(s.lastWord||s.word)+'</span>':(s.turnEndReason==='drawerLeft'?'Drawer left — turn ended':s.turnEndReason==='hostDrop'?'Host disconnected — turn ended':'Turn ended' /* BUILD 364 word-less summary sahi wajah dikhaye */ /* BUILD 316 har word-less turn-end host-change nahi */))+'</h2>'+
      '<div>'+(s.guessed.length?'🎉 '+s.guessed.length+(s.guessed.length===1?' player':' players')+' guessed it!':'Nobody guessed it')+'</div>'+
      (s._waitReconnect?'<div>⏳ Waiting for players to reconnect…</div>':'')+ /* BUILD 405 summary timer loop stuck na lage */
      '<div class="turn-points">'+rows+'</div>';
  }else if(s.phase==='podium'){
    ov.classList.remove('hidden');ov.classList.add('victory');ov.classList.add('photo-winner');ov.classList.remove('photo-choose','photo-summary'); /* BUILD928 */
    if(renderOverlay._winFor!==s.gameId+'|'+s.round){renderOverlay._winFor=s.gameId+'|'+s.round;sfx.win()}
    const _pool=s.players.filter(p=>p.connected!==false&&((s.order||[]).includes(p.id)||(p.score||0)>0||(s.participantKeys||[]).includes(normalizeShortCode(p.friendCode)||p.id))); /* BUILD 420 fallback fresh joiner ko crown karta tha */
    /* BUILD 293: frozen snapshot se render (avatar current row se), warna live sort */
    const sorted=(Array.isArray(s.podiumSnapshot)&&s.podiumSnapshot.length)
      ?s.podiumSnapshot.map(sn=>{const cur=s.players.find(p=>p.id===sn.id)||(sn.friendCode?s.players.find(p=>normalizeShortCode(p.friendCode)===normalizeShortCode(sn.friendCode)):null);return{id:sn.id,name:sn.name,score:sn.score,avatar:cur?cur.avatar:{style:sn.style||0,photo:sn.photo||''}}}) /* BUILD 470 departed winner ka photo snapshot se */ /* BUILD 306 */
      :_pool.slice().sort((a,b)=>b.score-a.score); /* BUILD 420 departed top-scorer fallback crown band */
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
        '<div class="podium-avatar">'+avatarSVG(p.avatar,0,false,p.id)+'</div>'+
        '<div class="podium-name">'+esc(p.name)+'</div>'+
        '<div class="podium-score">'+p.score+' pts</div>'+
        '<div class="podium-block">'+(_noScore?'–':rank)+'</div></div>'; /* BUILD 419 sab 0 par teeno rank 1 winner jaise dikhte the */
    };
    const rest=sorted.slice(3);
    const _rankOf=p=>p?1+sorted.filter(x=>x.score>p.score).length:0; /* BUILD 293: tie par dono rank-1 */
    const _noScore=!top||top.score<=0; /* BUILD 291: sab 0 points par bhi 'Victory! X wins! 0 points' aata tha */
    ov.innerHTML=(_noScore?'':'<div class="confetti" aria-hidden="true">'+confetti+'</div>')+
      '<div class="victory-trophy">'+(_noScore?'🎮':'🏆')+'</div>'+
      '<h2 class="victory-title">'+(_noScore?'Game over — nobody scored':'Victory!')+'</h2>'+
      (!_noScore&&top?'<div class="victory-winner"><span class="victory-crown">👑</span>'+
        '<div class="avatar-preview victory-avatar">'+avatarSVG(top.avatar,0,false,top.id)+'</div></div>'+
        '<div class="victory-name">'+esc(sorted.filter(p=>p.score===top.score).map(p=>p.name).join(' & '))+(sorted.filter(p=>p.score===top.score).length>1?' win!':' wins!')+'</div>'+
        '<div class="victory-points">'+top.score+' points</div>':'')+
      '<div class="podium-stand">'+step(sorted[1],_rankOf(sorted[1]))+step(sorted[0],1)+step(sorted[2],_rankOf(sorted[2]))+'</div>'+
      (rest.length?'<div class="turn-points victory-rest">'+
        rest.map(p=>`<div><span class="rest-name">${_noScore?'–':'#'+_rankOf(p)} ${esc(p.name)}</span><span class="rest-score">${p.score} pts</span></div>`).join('')+'</div>':'')+
      '<div class="victory-actions">'+
        '<button id="victoryAgainBtn" class="menu-btn small green" type="button">Play Again</button>'+
        '<button id="victoryHomeBtn" class="menu-btn small grey" type="button">Home</button>'+
      '</div>';
    const _va=$('victoryAgainBtn');
    if(!isHost){_va.disabled=true;_va.textContent=isMirrorTab?'Play Again in your other tab':'Waiting for host…'}
    _va.onclick=()=>{if(isHost)backToLobby()};
    $('victoryHomeBtn').onclick=()=>{

      leaveRoom();
      ov.classList.add('hidden');ov.classList.remove('victory');
      showScreen('home',false);
    };
  }else{ov.classList.add('hidden');ov.classList.remove('victory');if(s.phase==='drawing'&&ov.innerHTML)ov.innerHTML=''} /* BUILD938 choosing ke word button hidden overlay DOM me guesser ko word dete the */
}
/* guess form: phone par chat-panel (backdrop-filter) fixed ko panel tak
   seemit kar deta tha — guess box aadha/narrow. Phone par form body me,
   badi screen par wapas chat panel me (placeholder jagah yaad rakhta hai). */
{const _gf=$('guessForm'),_ph=document.createComment('guessForm-home');
 _gf.parentNode.insertBefore(_ph,_gf);
 const _mq=matchMedia('(max-width:700px)');let _wasMobile=_mq.matches;
 const _place=()=>{if(_mq.matches){if(_gf.parentElement!==document.body)document.body.appendChild(_gf)}
  else if(_gf.parentElement!==_ph.parentNode)_ph.parentNode.insertBefore(_gf,_ph.nextSibling);
  /* BUILD628 desktop→mobile resize par drawer toolbar retained scroll
     se fold/fixed Guess ke peeche reh jata tha (hidden nahi hota tha).
     Breakpoint crossing par sirf drawer-drawing me re-render + toolbar
     Guess top ke upar scroll-sync; guesser/lobby scroll yank nahi. */
  const _nowMobile=_mq.matches;
  const _crossed=_nowMobile!==_wasMobile;_wasMobile=_nowMobile;
  /* BUILD690 resize dono direction (desktop<->phone) + bina breakpoint
     crossing ke bhi drawer toolbar fold/Guess ke peeche gayab ho jata
     tha. Har resize par sirf drawer-drawing me re-render, phir toolbar
     poora viewport me lao; guesser/lobby scroll yank nahi. Chat pinned
     ho to last line bhi resize ke baad poori dikhe. */
  if(typeof state!=='undefined'&&state&&state.phase==='drawing'&&state.drawerId===myId&&!isMirrorTab){
   if(_crossed)try{renderState(state)}catch(e){}}
  /* BUILD692 resize toolbar loss: checker resize par mirror flag/
     layout settle der se hota tha, ek rAF check toolbar ko fold/
     Guess ke peeche chhod deta tha. Visible toolbar (drawer UI)
     har haal me do baar check karke viewport me lao; hidden
     toolbar/guesser/lobby par scroll yank nahi. */
  {const _tbSync=()=>{const _tb=$('toolbar');
    if(!_tb||_tb.classList.contains('hidden'))return;
    const _r=_tb.getBoundingClientRect();if(_r.height<10)return;
    const _limit=_mq.matches?Math.min(window.innerHeight,_gf.getBoundingClientRect().top-4):window.innerHeight-4;
    if(_r.top<0)window.scrollBy(0,_r.top-8);
    else if(_r.bottom>_limit)window.scrollBy(0,_r.bottom-_limit+8)};
   requestAnimationFrame(_tbSync);setTimeout(_tbSync,350)}
  if(typeof chatPinnedToBottom!=='undefined'&&chatPinnedToBottom)
   requestAnimationFrame(()=>{const _cb=$('chatBox');
    if(_cb&&_cb.scrollHeight>_cb.clientHeight+1)_cb.scrollTop=_cb.scrollHeight})};
 _place();if(_mq.addEventListener)_mq.addEventListener('change',_place);else if(_mq.addListener)_mq.addListener(_place);
 window.addEventListener('resize',_place); /* BUILD614 checker frame resize par matchMedia change miss ho to desktop guess body me fixed atka na rahe, chat panel me wapas */
 const _ov=$('overlay');if(_ov&&_ov.parentElement!==document.body)document.body.appendChild(_ov);
 const _cn=$('chatNewBtn');if(_cn&&_cn.parentElement!==document.body)document.body.appendChild(_cn)} /* BUILD503 chat-new chat glass backdrop containing-block me fasa tha, body portal; Guess untouched */
/* guess form */
$('guessInput').addEventListener('input',e=>$('guessCounter').textContent=e.target.value.length+'/60');
$('guessForm').addEventListener('submit',e=>{
  e.preventDefault();
  const v=$('guessInput').value.trim();if(!v.replace(/[\u200B-\u200D\uFEFF\u00AD\u2060\uFE00-\uFE0F]/g,''))return; /* BUILD762 invisible-only message send na ho */
  const _nowMs=Date.now(),_vNorm=v.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ') /* BUILD 408 host jaisa NFKD, fullwidth 12345 toggle desync tha */.replace(/\s+/g,' ').trim(),_isSecretCode=['12345','6789','one two three four five','six seven eight nine'].includes(_vNorm)||['12345','6789'].includes(_vNorm.replace(/ /g,'')); /* BUILD 397 phrase variant bhi turant, Please wait nahi */
  /* BUILD 417 client cooldown sahi guess ko bhi rok deta tha (host exact-bypass tak pahuchta hi nahi) — ab host decide karega, spam par private wait bhejega */
  if(Date.now()-lastPointerSoundAt>600){beep(1047,.07,'sine',0,.5);beep(1568,.09,'sine',.06,.45)} /* BUILD 415 dropdown-pick sound se alag (Mohit: har action alag sound) */
  if(inRoom&&!state){toast('Joining room… your message is saved, send it again in a moment');return} /* BUILD553 joining me guess/chat/12345 local echo hokar kho jata tha */
  if(inRoom&&state&&state._creatorReclaiming){toast('Host transfer in progress — your guess is saved, send it again in a moment');return} /* BUILD510 input clear nahi */
  if(inRoom&&state&&!isHost&&lastStateAt&&Date.now()-lastStateAt>8000&&['drawing','choosing'].includes(state.phase)){toast('Reconnecting… your guess is saved, please send it again');return} /* FINAL host stale ho to guess chup-chaap gayab nahi, input me rahe */
  if(inRoom&&state){const _vArt=_vNorm.replace(/^(the|a|an) /,'').replace(/^(the|a|an) /,''); /* BUILD562 host double-article strip jaisa, 'the the 12345' toggle desync tha */const _is12345=_vArt.replace(/ /g,'')==='12345'||_vArt==='one two three four five' /* BUILD481 article form host jaisa */;const _prevOff=_secretOffLocal;if(_is12345){window._secretPendingPrev=_prevOff;_secretOffLocal=false;_secretOnLocal=true;window._secretPendingOn=true /* BUILD539 Off ke baad re-enable yaad rahe */} /* BUILD502 cooldown reject par Off restore */ /* BUILD 470 host par banner synchronous aata hai — Off-flag pehle clear, warna re-enable banner dab jata tha */if(!sendToHost({type:'guess',text:v,gameId:state?state.gameId:null,turnSeq:state?(state.turnSeq||0):0})){_secretOffLocal=_prevOff;if(_is12345){_secretOnLocal=!!window._secretPendingOn&&_prevOff?false:_secretOnLocal;window._secretPendingPrev=undefined;window._secretPendingOn=undefined}return}if(!_isSecretCode)$('guessForm')._lastSend=_nowMs /* BUILD 408 secret code ke turant baad sahi guess 750ms block hota tha */} /* BUILD 400 stale-host resend cooldown me atka */
  else addChat({kind:'guess',name:myName||'You',text:v,fromId:myId});
  $('guessInput').value='';$('guessCounter').textContent='0/60';
});
/* ---------- profile modal ---------- */
let profilePlayer=null;
function openProfile(p){
  closeGlassSelects(); /* BUILD711 keyboard se profile khule to dropdown upar na rahe */
  profilePlayer=p;
  $('profileAvatar').innerHTML=avatarSVG(p.avatar);
  $('profileName').textContent=p.name+(p.id===myId?' (You)':'');
  $('profileMeta').textContent=((p.score||0)+((state&&state.phase==='drawing'&&state.turnPoints&&state.turnPoints[p.id])||0))+' points' /* BUILD497 list jaisa score */+(p.host?' · 👑':'');
  $('profileMute').textContent=(mutedPlayers.has(p.id)||mutedPlayers.has(normalizeShortCode(p.friendCode)||p.id))?'🔊 Unmute':'🔇 Mute'; /* BUILD 305 */
  $('profileMute').style.display=p.id===myId?'none':'';
  $('profileKick').style.display=(isMirrorTab||p.id===myId||p.host||(normalizeShortCode(p.friendCode)&&normalizeShortCode(p.friendCode)===normalizeShortCode(state&&state.creatorCode||'')))?'none':''; /* BUILD545 creator par Kick button hi nahi */ /* BUILD481 mirror kick false-success */$('profileKick').textContent=isHost?'🚫 Kick':'🗳️ Vote Kick';
  $('profileModal').classList.remove('hidden');

}
$('profileClose').onclick=()=>$('profileModal').classList.add('hidden');
$('profileModal').addEventListener('click',e=>{if(e.target.id==='profileModal')e.target.classList.add('hidden')});
$('profileMute').onclick=()=>{
  if(!profilePlayer)return;
  const _mk=normalizeShortCode(profilePlayer.friendCode)||profilePlayer.id; /* BUILD 301: guest id har join nayi, mute rejoin par gayab tha */
  if(mutedPlayers.has(_mk)||mutedPlayers.has(profilePlayer.id)){mutedPlayers.delete(_mk);mutedPlayers.delete(profilePlayer.id)} /* audit: purani id-key se muted player Unmute dabane par aur mute ho jata tha, kabhi unmute nahi */
  else{mutedPlayers.add(_mk);if(mutedPlayers.size>500)mutedPlayers.delete(mutedPlayers.values().next().value)} /* BUILD 307 cap */
  store.set('mutedPlayers',[...mutedPlayers]);
  applyDeafen();
  openProfile(profilePlayer);
};
$('profileKick').onclick=()=>{
  if(profilePlayer){const _t=state&&playerById(profilePlayer.id);
    if(!_t||_t.host||_t.id===myId)toast('That player is no longer in the room');
    else{const _ok=sendToHost({type:'votekick',targetId:profilePlayer.id});
      if(isHost)toast(_ok===true?'Player kicked 🚫':_ok==='host-transfer'?'Host transfer in progress — try again in a moment':_ok==='creator-immune'?'Room creator cannot be kicked':'Could not kick that player');else if(!_ok)toast('Could not send — check connection') /* BUILD495 guest ack par toast */}} /* BUILD 405 stale profile par jhootha success toast band */
  $('profileModal').classList.add('hidden');
};
/* ---------- voice chat (WebRTC mesh, one-way per direction) ----------
   Echo/fat-fat ke asal cause jo fix hue:
   1) getUserMedia({audio:true}) tha — echoCancellation/noiseSuppression/
      autoGainControl kabhi maange hi nahi gaye, speaker ki awaaz mic me
      wapas jaakar chee-chee feedback banati thi.
   2) Har call dono taraf ki awaaz le jaati thi aur dono player ek dusre
      ko call karte the — ek hi awaaz ki do copy, delay ke saath = echo.
      Ab har direction alag one-way call hai, answer bina stream ke.
   3) Call band hone par audio element kabhi saaf nahi hota tha — purani
      stream bajti rehti thi aur nayi copy uske upar chadh jaati thi.
   4) Voice call player.id par jaati thi jo PeerJS id hai hi nahi (host
      'host-<code>', guest MQTT id) — ab voiceId (asal peer id) state me
      jaata hai. */
const MIC_AUDIO={echoCancellation:{exact:true},noiseSuppression:{exact:true},
  autoGainControl:{exact:true}, /* BUILD 362 ideal ignore hone par echo/chi-chi; exact fail par fallback hai */voiceIsolation:{ideal:true},
  suppressLocalAudioPlayback:{ideal:true},
  channelCount:{ideal:1},sampleRate:{ideal:48000},
  advanced:[{googEchoCancellation:true},{googNoiseSuppression:true},
    {googAutoGainControl:true},{googHighpassFilter:true},
    {googEchoCancellation2:true},{googNoiseSuppression2:true}]}; /* BUILD 308 */
function opusSdp(sdp){
  /* BUILD 310 Opus 32kbps mono+FEC (8-player mesh load aadha). */
  try{
    const m=sdp.match(/a=rtpmap:(\d+) opus\/48000(?:\/\d+)?/i);if(!m)return sdp; /* audit: fmtp na ho to '/2' channels suffix fmtp line ke end par chipak jata tha (maxplaybackrate=48000/2) */
    const pt=m[1],fmtp='a=fmtp:'+pt+' minptime=10;useinbandfec=1;usedtx=1;stereo=0;sprop-stereo=0;maxaveragebitrate=32000;maxplaybackrate=48000';
    if(new RegExp('a=fmtp:'+pt+' ').test(sdp))return sdp.replace(new RegExp('a=fmtp:'+pt+'[^\\r\\n]*'),fmtp);
    return sdp.replace(m[0],m[0]+'\r\n'+fmtp);
  }catch(e){return sdp}
}
function updateMicBtn(){
  const b=$('micBtn');
  b.innerHTML=micOn?MIC_SVG_ON:MIC_SVG_OFF;
  b.setAttribute('aria-label',micOn?'Mic on':'Mic off');
  b.classList.toggle('on',micOn);b.classList.toggle('off',!micOn);
  b.setAttribute('aria-pressed',micOn?'true':'false');
  b.title=micOn?'Mic is on — tap to turn it off':'Mic is off — tap to turn it on';
  if(typeof applyMicDuck==='function')applyMicDuck(); /* BUILD 308 */
}

function updateDeafenBtn(){
  const b=$('deafenBtn');if(!b)return;
  b.innerHTML=deafened?HEADPHONE_SVG_OFF:HEADPHONE_SVG_ON;
  b.classList.toggle('on',deafened);b.classList.toggle('off',!deafened); /* BUILD 330 green=deafen ON, mic convention jaisa */
  b.setAttribute('aria-pressed',deafened?'true':'false');
  b.setAttribute('aria-label',deafened?'Deafened — other players are muted':'Deafen — mute other players');
  b.title=deafened?'Deafen is on — tap to hear other players':'Deafen — mute other players';
}
function applyDeafen(){
  document.querySelectorAll('#voiceAudios audio').forEach(el=>{
    const owner=state?state.players.find(x=>x.voiceId===el.dataset.peer||x.id===el.dataset.peer||(x.host&&el.dataset.peer===roomPeerId(roomCode))):null; /* audit: metadata.from sender-controlled hai — muted player dusre ka from bhejkar mute bypass kar leta tha */
    el.muted=deafened||mutedPlayers.has(el.dataset.peer)||!owner||owner.mic!==true||mutedPlayers.has(owner.id)||mutedPlayers.has(normalizeShortCode(owner.friendCode)); /* BUILD512 mic on state aate hi unmute */
    el.volume=muted?0:0.85*volume/100; /* BUILD 310 */
  });
}
$('deafenBtn').onclick=()=>{
  if(!inRoom&&!deafened){toast('Join a room first to use voice');return} /* BUILD709 Options me deafen next room carry hota tha */
  if(isMirrorTab&&!deafened){toast('Voice is in your other tab');return} /* BUILD 416 mirror deafen jhootha ON; BUILD 474 mirror me ON atka ho to OFF allow */
  const _mirrorOff=isMirrorTab&&deafened;
  deafened=!deafened;applyDeafen();updateDeafenBtn();try{if(deafened){beep(466,.1,'sine',0,.55);beep(699,.12,'sine',.08,.55)} /* BUILD 418 deafen-on Quick Play notes se takrata tha */else{beep(392,.1,'sine',0,.55);beep(262,.12,'sine',.08,.5)}}catch(e){} /* BUILD 417 sound sirf asal toggle par */
  if(!_mirrorOff){if(isHost&&state){const _mp=playerById(myId);if(_mp&&_mp.deafened!==deafened){_mp.deafened=deafened;broadcastState()}}else if(inRoom)sendToHostQuiet({type:'deafen',on:deafened})} /* BUILD 423; BUILD 474 mirror-off local hi */
  toast(deafened?'Deafen on — other players are muted':'Deafen off — you can hear other players');
};
/* BUILD 308 mic noise/echo fix (Mohit): raw mic seedha nahi jata.
   Chain: high-pass 85Hz (fan/hum/rumble cut) -> low-pass 10kHz (hiss/
   chee-chee feedback cut) -> adaptive noise gate (bol nahi rahe to
   background noise -26dB dab jata hai, kamre ka shor dusre ko nahi
   jata) -> compressor (zor se bolne par awaaz fati/fat-fat nahi hoti).
   Browser ka apna echoCancellation/noiseSuppression isse pehle chalta
   hai, ye uske upar dusri safai hai. Chain fail ho to raw stream. */
let rawMicStream=null,micProc=null;
function processMicStream(raw){
  let _ownCtx=null; /* BUILD 470 fail/early-return par own ctx close karne ke liye */
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return raw;
    /* Game wala audioCtx reuse: pointerdown par unlock ho chuka hota hai,
       naya ctx iPhone par suspended rehkar mic band kar sakta tha. */
    const ownCtx=!(audioCtx&&audioCtx.state==='running');
    const ctx=ownCtx?new AC({sampleRate:48000}):audioCtx;if(ownCtx)_ownCtx=ctx;
    if(ctx.state!=='running'){ctx.resume().catch(()=>{});if(ownCtx){try{ctx.close()}catch(e){}return raw}} /* BUILD 470 suspended own ctx leak band; BUILD 467 silent mic se raw AEC behtar */
    const src=ctx.createMediaStreamSource(raw);
    const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=85;hp.Q.value=.7;
    const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=10000;lp.Q.value=.5;
    const gate=ctx.createGain();gate.gain.value=.06;
    const comp=ctx.createDynamicsCompressor();
    comp.threshold.value=-18;comp.knee.value=18;comp.ratio.value=3;
    comp.attack.value=.003;comp.release.value=.18;
    const dest=ctx.createMediaStreamDestination();
    const an=ctx.createAnalyser();an.fftSize=1024;
    src.connect(hp);hp.connect(lp);lp.connect(gate);gate.connect(comp);comp.connect(dest);
    lp.connect(an);
    const buf=new Float32Array(an.fftSize),hist=[];let holdUntil=0,open=false;
    const timer=setInterval(()=>{
      an.getFloatTimeDomainData(buf);
      let sum=0;for(let i=0;i<buf.length;i++)sum+=buf[i]*buf[i];
      const rms=Math.sqrt(sum/buf.length);
      if(!open){hist.push(rms);if(hist.length>120)hist.shift()} /* BUILD 310 lagatar bolne par gate beech me band */
      const floor=(hist.length?Math.min(...hist):0)*1.2;
      const openAt=Math.min(.018,Math.max(.009,floor*2.5)),closeAt=Math.min(.013,Math.max(.006,floor*1.7)); /* BUILD 427 noisy room me soft awaaz gate me na dabe */
      const now=performance.now();
      if(rms>openAt){open=true;holdUntil=now+300}
      else if(open&&rms<closeAt&&now>holdUntil)open=false;
      gate.gain.setTargetAtTime(open?1:.12,ctx.currentTime,open?.008:.12);
    },25);
    micProc={ctx,timer,ownCtx,src,nodes:[src,hp,lp,gate,comp,dest,an]}; /* BUILD 410 saare nodes band karne ke liye */
    return dest.stream;
  }catch(e){if(_ownCtx&&!(micProc&&micProc.ctx===_ownCtx))try{_ownCtx.close()}catch(_){}return raw} /* BUILD 470 chain fail par own ctx leak band */
}
function applyMicDuck(){
  /* Mic on ho to game ke sounds/music speaker par halke: speaker ki
     awaaz mic me wapas ghuskar echo/chee-chee nahi banati. */
  try{if(masterGain)masterGain.gain.setTargetAtTime(micOn?.35:1.15,audioCtx.currentTime,.1)}catch(e){}
}
function stopLocalMic(){
  if(micProc){clearInterval(micProc.timer);(micProc.nodes||[micProc.src]).forEach(n=>{try{n.disconnect()}catch(e){}});if(micProc.ownCtx)try{micProc.ctx.close()}catch(e){}micProc=null} /* BUILD 410 har mic toggle par dead node chain leak band */
  if(rawMicStream){try{rawMicStream.getTracks().forEach(t=>{try{t.stop()}catch(e){}})}catch(e){}rawMicStream=null}
  if(localStream){try{localStream.getTracks().forEach(t=>{try{t.stop()}catch(e){}})}catch(e){}}
  localStream=null;
}
function removeRemoteAudio(peerId){
  document.querySelectorAll('audio[data-peer="'+CSS.escape(peerId)+'"]').forEach(el=>{
    try{el.pause()}catch(e){} el.srcObject=null; el.remove();
  });
}
function closeVoiceOut(peerId){
  const c=voiceOut[peerId];delete voiceOut[peerId];
  if(c){try{c.close()}catch(e){}}
}
let _micGen=0; /* BUILD 401 pending mic leave+rejoin par resurrect */
function cleanupVoice(){_micGen++;
  Object.keys(voiceOut).forEach(closeVoiceOut);
  Object.entries(voiceIn).forEach(([pid,c])=>{try{c.close()}catch(e){}removeRemoteAudio(pid)});
  voiceIn={};micOn=false;stopLocalMic();
  deafened=false;if(typeof updateDeafenBtn==='function')updateDeafenBtn(); /* BUILD 306 deafen agle room me carry hota tha, voice kharab lagti thi */
  const box=$('voiceAudios');if(box)box.innerHTML='';
  updateMicBtn();
}
async function acquireMic(){
  stopLocalMic(); // purani stream hamesha saaf, phir nayi
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:MIC_AUDIO,video:false})}
  catch(e){
    if(e&&(e.name==='OverconstrainedError'||e.name==='NotReadableError'))
      stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
    else throw e;
  }
  /* Kuch browser constraints chup-chaap ignore kar dete hain — track par
     dobara apply karke pakka karo. */
  stream.getAudioTracks().forEach(t=>{
    t.enabled=true;
    t.onended=()=>{if(!micOn)return;micOn=false;Object.keys(voiceOut).forEach(closeVoiceOut);stopLocalMic();updateMicBtn();toast('Mic disconnected — tap mic to reconnect'); /* BUILD 317 headset unplug/revoke par badge ON na atke */
      if(isHost&&state){const me=playerById(myId);if(me){me.mic=false;broadcastState()}}
      else sendToHostQuiet({type:'mic',on:false,voiceId:(peer&&peer.id)||''})};
    if(t.applyConstraints)t.applyConstraints(MIC_AUDIO).catch(()=>{});
  });
  rawMicStream=stream;
  return processMicStream(stream); /* BUILD 308 noise gate chain */
}
let _micBusy=false;
$('micBtn').onclick=async()=>{
  if(!inRoom&&!micOn){toast('Join a room first to use voice');return} /* BUILD709 Options me mic permission maang kar chup band ho jata tha */
  if(isMirrorTab&&!micOn){toast('Voice is in your other tab');return} /* BUILD 406 mirror double-host voice band; BUILD 474 mirror me ON atka ho to OFF allow */
  if(_micBusy){try{beep(349,.08,'triangle',0,.5);beep(262,.11,'triangle',.07,.45)}catch(e){} toast('Please wait — mic is starting…');return} /* BUILD 399 busy tap dead button lagta tha */ _micBusy=true;
  try{
  if(micOn){
    micOn=false;
    Object.keys(voiceOut).forEach(closeVoiceOut); // meri awaaz jaana band
    stopLocalMic(); // tracks asal me band, sirf enabled=false nahi
    try{beep(880,.08,'sine',0,.55);beep(587,.1,'sine',.08,.5)}catch(e){} /* BUILD 313 */
    toast('Mic off');
  }else{
    try{
      Object.keys(voiceOut).forEach(closeVoiceOut);_voiceRetry={};_voiceRetryUntil={}; /* BUILD 467 retry cap har mic-on fresh */
      const _micRoom=roomCode,_micIn=inRoom,_micG=_micGen; /* BUILD 307 permission pending me Leave/new room ho to mic wapas zinda na ho */
      localStream=await acquireMic();if(!localStream||!localStream.getAudioTracks().some(t=>t.readyState==='live')||!rawMicStream||!rawMicStream.getAudioTracks().some(t=>t.readyState==='live')) /* BUILD557 processed silence dead raw mic na chhupaye */{stopLocalMic();throw Object.assign(new Error('mic ended'),{name:'NotFoundError'})} /* BUILD556 permission ke beech dead track mic ON na dikhe */
      if(roomCode!==_micRoom||inRoom!==_micIn||!inRoom||_micG!==_micGen){stopLocalMic();micOn=false;updateMicBtn();return} /* BUILD 401 */
      micOn=true;try{beep(554,.08,'sine',0,.55);beep(831,.1,'sine',.08,.55)}catch(e){} /* BUILD 418 mic-on Invite notes se takrata tha */ /* BUILD 402 mic-on sound deafen-on jaisa tha */
      toast('Mic on — players can hear you');
    }catch(e){try{beep(370,.09,'triangle',0,.5);beep(247,.12,'triangle',.08,.45)}catch(_){} /* BUILD 408 mic-error = deafen-off sound tha */
      toast(e&&e.name==='NotFoundError'?'No microphone found — game still works without voice':e&&e.name==='NotAllowedError'?'Mic permission denied — game still works without voice':'Mic could not start — game still works without voice'); /* BUILD 317 sahi wajah */
      micOn=false;stopLocalMic()}
  }
  updateMicBtn();
  if(!isMirrorTab){if(isHost&&state){const me=playerById(myId);if(me){me.mic=micOn;me.voiceId=(peer&&peer.id)||me.voiceId||'';broadcastState()}}
  else sendToHostQuiet({type:'mic',on:micOn,voiceId:(peer&&peer.id)||''})} /* BUILD 317; BUILD 474 mirror-off local hi, host badge hijack nahi */
  if(micOn&&state)state.players.forEach(p=>{if(p.id!==myId&&p.connected!==false)callVoice(p)}); /* BUILD 311 ghost call band */
  }finally{_micBusy=false}
};
function voiceTargetId(p){
  if(!p)return '';
  if(p.voiceId)return p.voiceId;
  if(p.host)return ''; /* BUILD502 stale host tab ko mic na jaye, voiceId aane par hi call */
  return String(p.id||'').indexOf('mq-')===0?'':p.id; /* BUILD 406 mq- id PeerJS id nahi, bogus call band */
}
function callVoice(p){
  if(!peer||!peer.id||!localStream||!micOn)return;
  const target=voiceTargetId(p);
  if(!target||target===peer.id||Date.now()<(_voiceRetryUntil[target]||0))return; /* BUILD556 */
  if(voiceOut[target]){const _pc=voiceOut[target].peerConnection,_st=_pc&&_pc.iceConnectionState;
    if(_st==='connected'||_st==='completed'||Date.now()-(voiceOut[target]._startedAt||0)<8000)return;
    try{voiceOut[target].close()}catch(e){}delete voiceOut[target]} /* BUILD 310 atki voice call retry */
  try{
    const call=peer.call(target,localStream,{metadata:{from:myId},sdpTransform:opusSdp});
    if(call)setupVoiceOut(call);
  }catch(e){}
}
function setupVoiceOut(call){
  const old=voiceOut[call.peer];
  if(old&&old!==call){try{old.close()}catch(e){}}
  call._startedAt=Date.now();voiceOut[call.peer]=call;
  /* Outgoing call par aayi stream KABHI play nahi: dusre ki awaaz sirf
     uski apni one-way call se aayegi, warna do copy = echo. */
  call.on('stream',()=>{delete _voiceRetry[call.peer];delete _voiceRetryUntil[call.peer]}); /* BUILD556 success par retry fresh */
  try{const _pc2=call.peerConnection;if(_pc2)_pc2.oniceconnectionstatechange=()=>{if(_pc2.iceConnectionState==='connected'||_pc2.iceConnectionState==='completed'){delete _voiceRetry[call.peer];delete _voiceRetryUntil[call.peer]}}}catch(e){} /* BUILD557 one-way call stream nahi aata, ICE success hi reset */
  const done=()=>{if(voiceOut[call.peer]!==call)return;delete voiceOut[call.peer];_voiceRetryUntil[call.peer]=Date.now()+((_voiceRetry[call.peer]||0)<3?1500:60000); /* BUILD556 */ /* BUILD 414 call mic-state se pehle pahunchi to reject, lobby me retry kabhi nahi — mic ON par awaaz dead */ if(micOn&&inRoom&&state){const _pl=state.players.find(x=>x.id!==myId&&x.connected!==false&&voiceTargetId(x)===call.peer);if(_pl){const _vrd=(_voiceRetry[call.peer]||0)<3?1500:60000;_voiceRetry[call.peer]=(_voiceRetry[call.peer]||0)+1;const _vrc=roomCode,_vpid=_pl.id;setTimeout(()=>{if(micOn&&inRoom&&roomCode===_vrc&&state){const _cur=state.players.find(x=>x.id===_vpid&&x.connected!==false);if(_cur)callVoice(_cur)}},_vrd) /* BUILD557 60s gate ke baad wakeup */}} /* leave+new room ke baad purane player ko voice call na jaye */};
  call.on('close',done);call.on('error',done);
}
function answerVoice(call){
  /* BUILD 293: sirf room ke current player ki call answer ho — host peer id
     predictable hai, pehle koi bhi (kicked/full/not-joined) call karke
     room me suna ja sakta tha. voiceId state me aane se pehle ki race ke
     liye metadata.from player id se match bhi chalega. Cap 8 incoming (creator-reclaim 9/8 room samet). */
  const _ok=inRoom&&state&&state.players.some(p=>p.connected!==false&&
    (p.voiceId===call.peer||p.id===call.peer)); /* BUILD502 mic-state race par call reject band, mesh prune mic-off par band karega; stale host peer fallback band */ /* BUILD 406 metadata.from spoof/mute-bypass band, sirf authenticated peer id + mic on */
  if(!_ok||Object.keys(voiceIn).filter(k=>k!==call.peer).length>=8){try{call.close()}catch(e){}return} /* BUILD543 creator-reclaim 9/8 room me 8th caller ki awaaz cap-7 se hamesha band thi */ /* BUILD 301: full room me mic re-toggle apni stale entry se reject hota tha */
  /* Bina stream answer: meri awaaz meri apni outgoing call se jayegi. */
  try{call.answer(undefined,{sdpTransform:opusSdp})}catch(e){try{call.answer()}catch(_){}}
  setupVoiceIn(call);
}
function setupVoiceIn(call){
  const old=voiceIn[call.peer];
  if(old&&old!==call){try{old.close()}catch(e){}removeRemoteAudio(call.peer)}
  voiceIn[call.peer]=call;call._inAt=Date.now(); /* BUILD507 mic-state race grace */
  call.on('stream',stream=>{
    if(voiceIn[call.peer]!==call)return; // purani call ki stream ignore
    if(peer&&call.peer===peer.id)return; // apni awaaz khud ko kabhi nahi
    let el=document.querySelector('audio[data-peer="'+CSS.escape(call.peer)+'"]');
    if(!el){el=document.createElement('audio');el.autoplay=true;el.dataset.peer=call.peer;$('voiceAudios').appendChild(el)}
    if(el.srcObject!==stream)el.srcObject=stream;
    el.volume=muted?0:0.85*volume/100;el.playsInline=true; /* BUILD 310 mute/volume voice par */
    const owner=state?state.players.find(x=>x.voiceId===call.peer||x.id===call.peer):null; /* audit: metadata.from spoof se mute bypass band */
    el.muted=deafened||mutedPlayers.has(call.peer)||!owner||owner.mic!==true||mutedPlayers.has(owner.id)||mutedPlayers.has(normalizeShortCode(owner.friendCode)); /* BUILD512 mic-off caller audible band, mic-state race me muted rahega */
    el.play&&el.play().catch(()=>{});
  });
  const done=()=>{if(voiceIn[call.peer]===call){delete voiceIn[call.peer];removeRemoteAudio(call.peer)}};
  call.on('close',done);call.on('error',done);
}
function maybeStartVoiceMesh(s){
  /* BUILD 307 chale gaye player ki voice call/audio prune */
  const _vids=new Set();s.players.forEach(p=>{if(p.connected!==false){_vids.add(voiceTargetId(p));if(p.voiceId)_vids.add(p.voiceId);_vids.add(p.id);if(p.host&&p.voiceId)_vids.add(p.voiceId)}});
  Object.keys(voiceOut).forEach(k=>{if(!_vids.has(k))closeVoiceOut(k)});
  Object.entries(voiceIn).forEach(([k,c])=>{const _o=s.players.find(x=>x.id===k||x.voiceId===k||(x.host&&x.voiceId===k));if(!_o||_o.connected===false||(_o.mic!==true&&Date.now()-(c._inAt||0)>4000)||!_vids.has(k)) /* BUILD507 call mic-state se pehle aaye to turant band na ho, mic-off 4s baad pakka band */{try{c.close()}catch(e){}delete voiceIn[k];removeRemoteAudio(k)}}); /* BUILD484 mic off ke baad voice audible na rahe; audit: metadata.from spoof disconnected/mic-off caller ko zinda rakhta tha */
  if(typeof applyDeafen==='function')applyDeafen(); /* BUILD505 identity badle to muted player phir audible na ho */
  if(!micOn||!localStream||!peer)return;
  s.players.forEach(p=>{if(p.id!==myId&&p.connected!==false)callVoice(p)}); /* BUILD 311 */
}
updateMicBtn();if(typeof updateDeafenBtn==='function')updateDeafenBtn(); /* BUILD 334 deafen OFF par green dikhta tha */


/* ---------- init: invite link ?room=K7P2X ---------- */
(function init(){
  const params=new URLSearchParams(location.search);
  let _roomParam='',_emptyRoomParam=false;for(const [_k,_v] of params){if(_k.toLowerCase()==='room'){if(_v){_roomParam=_v;break}_emptyRoomParam=true}} /* BUILD 420 ?rOoM= ignore hota tha */
  const _hashRoom=location.hash.match(/\broom[=:\/]([^&\s#]*)/i); /* BUILD 759 #bedroom=ABC12 galat room join karta tha, #room=AB/ABC123/empty chup-chaap atka rehta tha */
  const _rawRoom=_roomParam||(_hashRoom?_hashRoom[1]:''); /* BUILD 400 ?ROOM= ignore hota tha */
  const room=params.has('test')?'':extractRoomCode(_rawRoom); /* test mode me asli room join nahi */ /* BUILD 330 ?room=AB/ABC123 har reload par atka na rahe */
  if(!room&&(_rawRoom||_hashRoom||_emptyRoomParam)&&!params.has('test')){try{history.replaceState(null,'',location.pathname)}catch(e){}toast('That invite link is not valid',4500)}
  if(room){
    if(identitySet&&myName){toast('Joining room '+room+'…');setTimeout(()=>joinRoom(room),0)}
    else{$('homeStatus').textContent='You were invited to room '+room+'.';
      openIdentityPopup(()=>joinRoom(room))}
  }else if(identitySet&&myName&&!params.has('test')){
    const active=loadActiveRoomSession();
    if(active){ // page was refreshed mid-game: rejoin same room as same player
      setTimeout(()=>{if(active.host)createRoom(active.code,{restore:true});else joinRoom(active.code)},0);
    }
  }
})();

window.__dgAudioState=()=>({unlocked:audioUnlocked,state:audioCtx?audioCtx.state:'none',volume:volume,muted:muted,masterGain:masterGain?masterGain.gain.value:0});

/* BUILD 68 perf: tab hidden ho to saari animation pause (CPU/battery) */
document.addEventListener('visibilitychange',()=>{
  document.body.classList.toggle('perf-paused',document.visibilityState!=='visible');
});


/* ===== BUILD 20261210-85 UI: popups on body, glass dropdowns, parallax =====
   Presentation only: room/game logic and native select values unchanged. */
(function(){
  document.querySelectorAll('.design3-popup').forEach(function(el){document.body.appendChild(el)});var _pc=document.getElementById('profileChip');if(_pc)document.body.appendChild(_pc);

  function enhanceSelect(select){
    if(!select||select.dataset.glassEnhanced)return;
    select.dataset.glassEnhanced='1';
    /* BUILD 260: native select popup kabhi na khule — label/field par
       click bhi wahi custom glass dropdown kholega. */
    select.tabIndex=-1;select.setAttribute('aria-hidden','true');
    select.addEventListener('mousedown',function(ev){ev.preventDefault()});
    select.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation()});
    var wrap=document.createElement('span');
    wrap.className='glass-select';
    select.parentNode.insertBefore(wrap,select);
    wrap.appendChild(select);
    var btn=document.createElement('button');
    btn.type='button';btn.className='glass-select-btn';var _selIdx={'setMaxPlayers':0,'setLanguage':1,'setDrawTime':2,'setRounds':3,'setGameMode':4,'setWordCount':5,'setHints':6}[select.id];if(_selIdx==null)_selIdx=7;btn.dataset.note=300+_selIdx*13; /* BUILD 310 */
    btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
    var label=document.createElement('span');btn.appendChild(label);
    var menu=document.createElement('div');
    menu.className='glass-select-menu';menu.setAttribute('role','listbox');menu.hidden=true;
    wrap.appendChild(btn);wrap.appendChild(menu);

    function sync(){
      var opt=select.options[select.selectedIndex];
      label.textContent=opt?opt.textContent:'';
      /* BUILD 287: screen reader ko field naam + value dono */
      var _fl=select.closest?select.closest('label'):null;
      var _fn=_fl?(_fl.childNodes[0]&&_fl.childNodes[0].textContent||'').trim():'';
      btn.setAttribute('aria-label',(_fn?_fn+': ':'')+(opt?opt.textContent:''));
      btn.disabled=!!select.disabled;
      Array.prototype.forEach.call(menu.children,function(child){
        child.setAttribute('aria-selected',String(child.dataset.value===select.value));
      });
    }
    function close(){
      const _hadFocus=menu.contains(document.activeElement);
      menu.hidden=true;wrap.classList.remove('open');wrap.classList.remove('open-up');btn.setAttribute('aria-expanded','false');
      menu.style.position='';menu.style.top='';menu.style.left='';menu.style.right='';menu.style.bottom='';menu.style.width='';menu.style.maxHeight=''; /* BUILD 297/683 */
      if(menu.parentNode!==wrap)wrap.appendChild(menu); /* BUILD 298 wapas */
      if(_hadFocus)try{btn.focus()}catch(e){} /* BUILD 406 resize/scroll close par focus body par band */
    }
    window.addEventListener('resize',function(){if(!menu.hidden)close()}); /* BUILD 297 fixed menu purani jagah na atke */
    window.addEventListener('scroll',function(ev){if(!menu.hidden&&ev.target!==menu&&!(menu.contains&&menu.contains(ev.target)))close()},true); /* BUILD 299: portalled menu scroll par button se alag tairta tha */
    function open(){
      if(select.disabled)return;
      document.querySelectorAll('.glass-select.open').forEach(function(other){
        if(other!==wrap){other.classList.remove('open');other.classList.remove('open-up');var m=other.querySelector('.glass-select-menu')||document.querySelector('body>.glass-select-menu');if(m){m.hidden=true;if(m.parentNode!==other)other.appendChild(m)} /* BUILD 298 */
          var b=other.querySelector('.glass-select-btn');if(b)b.setAttribute('aria-expanded','false')}
      });
      document.body.appendChild(menu); /* BUILD 298: panel backdrop-filter/overflow fixed menu ko bhi clip karta tha */
      sync();menu.hidden=false;wrap.classList.add('open');btn.setAttribute('aria-expanded','true');
      /* BUILD 297: menu position:fixed — lobby panel ka overflow absolute
         menu ko clip karta tha, upar ke options (15, Players 2-5) scroll
         se bhi nahi milte the (live FAIL 295/296). Fixed + viewport ke
         andar top/left/max-height JS se set. */
      var _r=btn.getBoundingClientRect();
      menu.style.position='fixed';menu.style.zIndex='300';menu.style.right='auto';menu.style.bottom='auto';
      /* BUILD683 ROUNDS/HINTS menu right overflow: width viewport se cap,
         left asal measured width se clamp — kinara kabhi bahar nahi */
      var _saT=0,_saB=0,_saL=0,_saR=0;try{var _probe=document.createElement('div');_probe.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(_probe);var _pcs=getComputedStyle(_probe);_saT=parseFloat(_pcs.paddingTop)||0;_saB=parseFloat(_pcs.paddingBottom)||0;_saL=parseFloat(_pcs.paddingLeft)||0;_saR=parseFloat(_pcs.paddingRight)||0;_probe.remove()}catch(e){} /* BUILD 423 left/right notch bhi */
      var _mw=Math.min(Math.max(_r.width,150),Math.max(96,window.innerWidth-16-_saL-_saR));
      menu.style.width=_mw+'px';
      var _ml=Math.max(8+_saL,Math.min(_r.left,window.innerWidth-_mw-8-_saR));
      menu.style.left=_ml+'px';
      var _actual=menu.offsetWidth||_mw; /* CSS min-width/padding ka asal size */
      if(_ml+_actual>window.innerWidth-8-_saR)menu.style.left=Math.max(8+_saL,window.innerWidth-_actual-8-_saR)+'px';
      menu.style.setProperty('max-height',Math.max(72,window.innerHeight-16-_saT-_saB)+'px','important');menu.style.top='0px';menu.style.visibility='hidden';
      var _content=menu.scrollHeight||200;
      var _below=window.innerHeight-_saB-_r.bottom-14,_above=_r.top-_saT-14;
      var _up=(_below<Math.min(_content,280)&&_above>_below)||(_content<=280&&_below<_content+130&&_above>=_content); /* BUILD784 chhoti list neeche Back to Home wale zone me pahunche to upar khule (783 margin kam tha, Game Mode menu Back ka kinara phir dhakta tha) */
      /* BUILD 391: menu height sirf viewport se cap — neeche jagah kam ho to
         top clamp menu ko upar shift karke saare options dikhayega (Players
         ka '8' 1365x647 par bottom edge par kata tha, scroll ke peeche). */
      /* BUILD 620: menu apne button ko kabhi cover nahi karega — pehle height
         viewport se cap + top clamp menu ko button ke upar le aata tha
         (Rounds/Draw Time), dusra click toggle band nahi karta tha. Ab height
         button ke neeche/uper ki asal jagah tak, bachi list menu ke andar
         scroll (selected option neeche center me dikhta hai). */
      var _avail=_up?_above:_below;
      var _h=Math.min(_content,280,Math.max(72,_avail)); /* BUILD650 menu tall opaque header-cover band */
      var _limitBottom=window.innerHeight-140-_saB;try{document.querySelectorAll('button').forEach(function(_bb){if(!/back/i.test(_bb.textContent||''))return;var _br=_bb.getBoundingClientRect();if(_br.width&&_br.top>_r.bottom&&_br.left<_ml+_actual&&_br.right>_ml)_limitBottom=Math.min(_limitBottom,_br.top-6)})}catch(e){} /* BUILD788 asal Back button ki jagah se cap (786 ka vh-140 andaza galat tha, Players menu phir Back dhakta tha) */
      if(!_up)_h=Math.min(_h,Math.max(72,_limitBottom-_r.bottom-6));
      menu.style.setProperty('max-height',_h+'px','important');
      menu.style.top=(_up?Math.max(8+_saT,_r.top-6-_h):_r.bottom+6)+'px';
      if(_content<=280&&_h<_content&&(_up||_r.bottom+6+_content<=_limitBottom)){ /* BUILD786 poori-height sirf tab jab Back zone na dhake (Players list scroll hogi); BUILD781 Game Mode poora dikhe */ menu.style.setProperty('max-height',_content+'px','important');menu.style.top=Math.max(8+_saT,Math.min(_up?_r.top-6-_content:_r.bottom+6,window.innerHeight-8-_saB-_content))+'px';_h=_content}
      menu.style.visibility='';
      wrap.classList.toggle('open-up',_up);
      var selected=menu.querySelector('[aria-selected="true"]');
      /* BUILD 272: selected (jaise Players 8) par scroll karne se pehla
         option (2) upar clip ho jata tha. Chhoti list upar se khule,
         lambi list me sirf menu ke andar scroll (page nahi hilega). */
      /* BUILD 274: selected option hamesha dikhe (Players 8 neeche chhupa tha);
         menu ke andar hi scroll, selected ko beech me rakho. */
      /* BUILD655 dropdown top values clip band: selected ko centre karne
         se pehle options upar clip ho jate the. Ab top se khule, selected
         dikhane ke liye sirf utna hi scroll jitna zaroori ho. */
      /* BUILD694 dropdown top option half-cut fix: menu height poori rows
         me snap + scroll row-boundary par, upar wala option (Players 2 /
         Draw Time 60s) aadha kata nahi dikhega, selected phir bhi visible */
      try{var _opts=menu.querySelectorAll('.glass-select-option');if(_opts.length>1){var _step=_opts[1].offsetTop-_opts[0].offsetTop; /* BUILD781 snap sirf tab jab aadhi row se zyada chhupa ho: Game Mode 3-option list padding/gap ke chhote diff par 2-row sikud ke Hard clip karti thi */ if(_step>0&&menu.scrollHeight>menu.clientHeight+_step/2){var _rows=Math.max(1,Math.floor((menu.clientHeight-12)/_step));var _nh=14+_rows*_step;if(_nh<menu.offsetHeight){menu.style.setProperty('max-height',_nh+'px','important');if(_up)menu.style.top=Math.max(8+_saT,_r.top-6-_nh)+'px'}}}}catch(e){}
      /* BUILD768 final clamp: asal rendered rect viewport se bahar ho to top/height wahi theek karo (1365x647 Draw Time menu bottom off-screen tha) */
      try{var _mr=menu.getBoundingClientRect();if(_mr.bottom>window.innerHeight-8){var _nh2=Math.max(72,window.innerHeight-8-_mr.top);menu.style.setProperty('max-height',_nh2+'px','important')}}catch(e){} /* BUILD771 menu upar shift karke Back to Home na dhake; height viewport tak cap, bachi list andar scroll */
      menu.scrollTop=0;
      if(selected){var _selTop=selected.getBoundingClientRect().top-menu.getBoundingClientRect().top+menu.scrollTop;var _selBot=_selTop+selected.offsetHeight;if(_selBot>menu.clientHeight){var _t=Math.min(menu.scrollHeight-menu.clientHeight,_selBot-menu.clientHeight+6);var _o2=menu.querySelectorAll('.glass-select-option');if(_o2.length>1){var _st2=_o2[1].offsetTop-_o2[0].offsetTop;if(_st2>0)_t=Math.min(menu.scrollHeight-menu.clientHeight,Math.ceil(_t/_st2)*_st2)}menu.scrollTop=_t}}
    }
    Array.prototype.forEach.call(select.options,function(opt,_oi){
      var item=document.createElement('button');
      item.type='button';item.className='glass-select-option';item.dataset.value=opt.value;item.dataset.note=420+_selIdx*110+_oi*11; /* BUILD 310 har option pakka alag note */
      item.textContent=opt.textContent;item.setAttribute('role','option');
      item.addEventListener('click',function(ev){
        ev.preventDefault();ev.stopPropagation();
        if(select.disabled){close();return} /* BUILD 406 disabled hote hue open menu se value change band */
        if(select.value!==opt.value){
          select.value=opt.value;
          select.dispatchEvent(new Event('change',{bubbles:true}));
        }
        sync();close();btn.focus();
      });
      menu.appendChild(item);
    });
    var _lab=select.closest?select.closest('label'):null;
    if(_lab)_lab.addEventListener('click',function(ev){
      if(ev.target.closest&&ev.target.closest('.glass-select-option'))return;
      ev.preventDefault();
      if(ev.target.closest&&ev.target.closest('.glass-select-btn'))return;
      ev.stopPropagation(); /* BUILD 268: label click document-handler se turant band ho raha tha */
      if(select.disabled)return;
      /* BUILD 277: label click par bhi sound (value-button par tha, label par nahi) */
      try{if(wrap.classList.contains('open')&&!menu.hidden)beep((+btn.dataset.note||831)*.67,.08,'triangle',0,.45);else buttonSound(btn)}catch(e){} /* BUILD 427 label se band = descending */ /* BUILD 309 label sound = usi dropdown ka */
      if(wrap.classList.contains('open')&&!menu.hidden)close();else open();
    },true);
    btn.addEventListener('click',function(ev){
      ev.preventDefault();ev.stopPropagation();
      /* BUILD 274: toggle open-class se (Escape ke baad hidden/open mismatch se band nahi hota tha) */
      if(wrap.classList.contains('open')&&!menu.hidden)close();else open();
    });
    /* BUILD 619: lambi list (Players 2-10) ka fixed menu viewport clamp se
       apne hi button ke upar aa jata tha — dusra click button par nahi menu
       par padta tha, dropdown band hi nahi hota tha (sirf Escape). Button
       wali jagah par click = toggle band, chahe menu upar ho. */
    var _suppressClickUntil=0;
    document.addEventListener('pointerdown',function(ev){
      if(menu.hidden||!wrap.classList.contains('open'))return;
      if(ev.target===btn||btn.contains(ev.target))return;
      var r=btn.getBoundingClientRect();
      if(ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom){
        _suppressClickUntil=Date.now()+500;close();
        try{beep((+btn.dataset.note||831)*.67,.08,'triangle',0,.45)}catch(e){}
        ev.preventDefault();ev.stopPropagation();
      }
    },true);
    document.addEventListener('click',function(ev){
      if(Date.now()<_suppressClickUntil){ev.preventDefault();ev.stopPropagation()}
    },true);
    menu.addEventListener('click',function(ev){if(ev.target===menu)close()});
    btn.addEventListener('keydown',function(ev){
      if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();
        try{beep(+btn.dataset.note||831,.07,'triangle',0,.5)}catch(e){}
        open();var _sel=menu.querySelector('[aria-selected="true"]')||menu.firstChild;if(_sel)_sel.focus()}
      if(ev.key==='Escape'){close();try{beep((+btn.dataset.note||831)*.67,.08,'triangle',0,.45)}catch(e){}}
    });
    menu.addEventListener('keydown',function(ev){ /* BUILD 310 portal menu keyboard navigation */
      var items=Array.prototype.slice.call(menu.children),i=items.indexOf(document.activeElement);
      if(ev.key==='ArrowDown'){ev.preventDefault();(items[i+1]||items[0]).focus()}
      else if(ev.key==='ArrowUp'){ev.preventDefault();(items[i-1]||items[items.length-1]).focus()}
      else if(ev.key==='Home'){ev.preventDefault();items[0].focus()}
      else if(ev.key==='End'){ev.preventDefault();items[items.length-1].focus()}
      else if(ev.key==='Escape'){ev.preventDefault();close();btn.focus()}
      else if(ev.key==='Tab'){ev.preventDefault();close();btn.focus()} /* BUILD 316 Tab par focus gum nahi */ /* BUILD 311 Tab par menu open reh jata tha */
    });
    select.addEventListener('change',sync);
    select.addEventListener('glass-sync',sync); /* BUILD 156 */
    new MutationObserver(function(){sync();if(select.disabled&&!menu.hidden)close()}).observe(select,{attributes:true,attributeFilter:['disabled']}); /* BUILD 406 */
    /* BUILD 287: 700ms polling hata — change/glass-sync/MutationObserver kaafi hai */
    sync();
  }
  document.querySelectorAll('#hostSettings select').forEach(enhanceSelect);
  document.addEventListener('click',function(ev){
    if(!ev.target.closest('.glass-select')&&!ev.target.closest('.glass-select-menu')&&!(ev.target.closest('label')&&ev.target.closest('label').querySelector('.glass-select'))){
      document.querySelectorAll('.glass-select.open').forEach(function(wrap){
        wrap.classList.remove('open');wrap.classList.remove('open-up');
        var menu=wrap.querySelector('.glass-select-menu')||document.querySelector('body>.glass-select-menu');if(menu){menu.hidden=true;if(menu.parentNode!==wrap)wrap.appendChild(menu)} /* BUILD 298 */
        var btn=wrap.querySelector('.glass-select-btn');if(btn)btn.setAttribute('aria-expanded','false');
      });
    }
  });
  document.addEventListener('keydown',function(ev){
    /* BUILD 274: Escape par poora close (open class + aria bhi), sirf hidden nahi */
    if(ev.key==='Escape'&&document.querySelector('.glass-select.open')){ev.preventDefault();ev.stopPropagation(); /* BUILD654 ek Escape sirf dropdown band kare, neeche wala popup/modal bhi band ho jata tha (capture close ke baad bubble handler ko open nahi milta tha) */document.querySelectorAll('.glass-select.open').forEach(function(wrap){
      wrap.classList.remove('open');wrap.classList.remove('open-up');
      var m=wrap.querySelector('.glass-select-menu')||document.querySelector('body>.glass-select-menu');if(m){m.hidden=true;if(m.parentNode!==wrap)wrap.appendChild(m)} /* BUILD 298 */
      var b=wrap.querySelector('.glass-select-btn');if(b){b.setAttribute('aria-expanded','false');
        if(wrap.contains(document.activeElement)||(m&&m.contains(document.activeElement)))b.focus()} /* BUILD 287/299: focus body par na gire (portalled menu) */
    });}
  },true);

  var fine=window.matchMedia&&window.matchMedia('(pointer:fine)').matches;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(fine&&!reduced){
    var raf=0;
    window.addEventListener('pointermove',function(ev){
      if(raf)return;
      raf=requestAnimationFrame(function(){
        raf=0;
        var x=(ev.clientX/window.innerWidth-.5),y=(ev.clientY/window.innerHeight-.5);
        document.documentElement.style.setProperty('--bg-x',(-x*18).toFixed(1)+'px');
        document.documentElement.style.setProperty('--bg-y',(-y*14).toFixed(1)+'px');
        document.documentElement.style.setProperty('--doodle-x',(x*26).toFixed(1)+'px');
        document.documentElement.style.setProperty('--doodle-y',(y*20).toFixed(1)+'px');
        document.documentElement.style.setProperty('--par-x',(x*34).toFixed(1)+'px');
        document.documentElement.style.setProperty('--par-y',(y*26).toFixed(1)+'px');
      });
    },{passive:true});
  }
})();

/* Asal background elements par mouse hover: cursor pen/bulb/brush/book/
   palette ke paas jaye to wahi aligned hissa zyada zoom/hile + sound. */
(function(){
  var zones=[
    {sel:'.cut-pencil',x:.10,y:.16,r:.17,note:660},
    {sel:'.cut-bulb',x:.91,y:.15,r:.15,note:880},
    {sel:'.cut-brush',x:.96,y:.50,r:.20,note:740},
    {sel:'.cut-book',x:.13,y:.87,r:.22,note:523},
    {sel:'.cut-palette',x:.35,y:.94,r:.16,note:587}
  ];
  var lastSound=0;
  window.addEventListener('pointermove',function(ev){
    if(ev.pointerType&&ev.pointerType!=='mouse')return;
    if(!document.body.classList.contains('on-home'))return; /* BUILD 313 game me khali jagah par element sound bajta tha */
    var px=ev.clientX/window.innerWidth,py=ev.clientY/window.innerHeight;
    zones.forEach(function(z){
      var el=z.el||(z.el=document.querySelector(z.sel));if(!el)return; /* BUILD 313 har pointermove par querySelector nahi */
      var d=Math.hypot(px-z.x,(py-z.y)*.75);
      var active=d<z.r;
      if(active&&!el.classList.contains('cut-hover')){
        el.classList.add('cut-hover');
        var now=Date.now();
        if(now-lastSound>250&&audioUnlocked&&!muted&&volume>0){lastSound=now;beep(z.note,.09,'triangle',0,.25)}
      }else if(!active)el.classList.remove('cut-hover');
    });
  },{passive:true});
})();

/* ===== BUILD 20261210-107: home animation behaviour =====
   Element hover sounds, bulb on/off toggle, artwork parallax.
   No duplicate layers: artwork moves as one piece, hotspots inside. */
(function(){
  var stage=document.getElementById('homeArtStage');
  if(!stage)return;
  var lastNote=0;
  function note(freq,dur,gain){
    var now=Date.now();
    if(now-lastNote<160)return;
    lastNote=now;
    if(audioUnlocked&&!muted&&volume>0)beep(freq,dur||.09,'sine',0,gain||.22);
  }
  document.querySelectorAll('.el-zone[data-note]').forEach(function(z){
    z.addEventListener('pointerenter',function(ev){
      if(ev.pointerType&&ev.pointerType!=='mouse')return; /* BUILD 284: phone tap par hover+click double sound na ho */
      note(+z.dataset.note); /* BUILD 413 cut-* zones DOM me hain hi nahi, pens/brush/book/palette hover silent the */ z.classList.add('touch-glow');setTimeout(()=>z.classList.remove('touch-glow'),450);
    });
    /* BUILD 261: pointerdown note yahan nahi — global handler data-note
       already bajata hai, dono se double sound hota tha. Hover note rahega. */
  });
  document.querySelectorAll('.hotspot').forEach(function(h){
    h.addEventListener('pointerenter',function(ev){
      if(ev.pointerType&&ev.pointerType!=='mouse')return; /* BUILD 284 touch double sound */
      note(h.classList.contains('hs-play')?784:h.classList.contains('hs-how')?698:h.classList.contains('hs-record')?1047:1175,.05,.1);h.classList.add('touch-glow') /* BUILD 270 har hotspot alag hover note */;setTimeout(()=>h.classList.remove('touch-glow'),450);
    });
  });
  var bulb=document.getElementById('bulbZone');
  if(store.get('bulbOff',false)===true||store.get('bulbOff',false)==='true'){stage.classList.add('bulb-off') /* BUILD 757 corrupt 'false' string bulb off kar deti thi */;bulb.setAttribute('aria-pressed','false')} /* BUILD 330 bulb off reload par bhi rahe */
  function toggleBulb(){
    var off=stage.classList.toggle('bulb-off');store.set('bulbOff',off);
    bulb.setAttribute('aria-pressed',String(!off));
    lastNote=0;
    if(off){note(660,.1,.3);setTimeout(function(){lastNote=0;note(440,.14,.3)},90)}
    else{note(990,.1,.3);setTimeout(function(){lastNote=0;note(1320,.16,.3)},90)}
  }
  bulb.addEventListener('click',toggleBulb);
  bulb.addEventListener('keydown',function(ev){
    if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();toggleBulb()}
  });
  /* subtle parallax: whole stage (artwork + hotspots) drifts a few px */
  if(window.matchMedia&&matchMedia('(pointer:fine)').matches&&
     !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var tx=0,ty=0,cx=0,cy=0,raf=0;
    function loop(){
      cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
      stage.style.setProperty('--px',cx.toFixed(2)+'px');
      stage.style.setProperty('--py',cy.toFixed(2)+'px');
      if(Math.abs(tx-cx)>.05||Math.abs(ty-cy)>.05)raf=requestAnimationFrame(loop);
      else raf=0;
    }
    window.addEventListener('pointermove',function(ev){
      if(ev.pointerType&&ev.pointerType!=='mouse')return;
      if(!document.body.classList.contains('on-home'))return;
      tx=(ev.clientX/window.innerWidth-.5)*-12;
      ty=(ev.clientY/window.innerHeight-.5)*-9;
      if(!raf)raf=requestAnimationFrame(loop);
    },{passive:true});
  }
})();

/* BUILD 20261210-124: mouse/finger move par glass tilt + sparkle */
(function(){
  let last=0;
  function sparkle(x,y){
    const now=performance.now(); if(now-last<150)return; last=now;
    const s=document.createElement('span'); s.className='glass-sparkle';
    const size=14+Math.random()*10;
    const cols=['#f472b6','#38bdf8','#facc15','#4ade80','#a78bfa','#fb923c'];s.style.cssText=`left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${cols[Math.floor(Math.random()*cols.length)]};border-radius:50% 46% 54% 48%`;
    document.body.appendChild(s); s.style.transition='opacity 2.5s ease'; requestAnimationFrame(()=>{s.style.opacity='0'}); setTimeout(()=>s.remove(),2700);
  }
  function move(e){
    const card=e.target.closest&&e.target.closest(
      '.design3-popup,#screen-settings .photo-popup,.home-art-stage');
    if(document.body.classList.contains('on-home')&&!(e.target.closest&&e.target.closest('.design3-popup,.modal-card,.menu-drawer,.card,button,input,select,textarea,a')))sparkle(e.clientX,e.clientY);
    if(!card||card.classList.contains('home-art-stage'))return;
    const r=card.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
    card.style.setProperty('--tilt-x',(px*7).toFixed(2)+'deg');
    card.style.setProperty('--tilt-y',(-py*7).toFixed(2)+'deg');
  }
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerleave',()=>{
    document.querySelectorAll('.design3-popup,#screen-settings .photo-popup').forEach(c=>{
      c.style.setProperty('--tilt-x','0deg');c.style.setProperty('--tilt-y','0deg')});
  },true);
})();


/* BUILD 301: ek hi music system. Pehle do alag pad engine the (Options
   slider wala + relax button wala) — dono ek saath baj sakte the,
   slider Options me silent tha, mute/volume relax par lagta hi nahi
   tha, aur tez double-tap par button ON dikhata tha lekin awaaz band.
   Ab 🎵 button wahi Options music on/off karta hai. Music sirf home
   (+ Options preview) par, game me auto-off. */
(function(){
  /* BUILD 302: button topnav me tha lekin topnav home par hidden hai
     aur button home ke bahar hidden tha — kahin dikhta hi nahi tha.
     Ab home topbar (profile chip ke saamne) me hai. */
  var nav=document.body; /* BUILD 303: home asal me artwork hai, card.hero/home-topbar display:none hai */
  var btn=document.createElement('button');
  btn.id='musicBtn';btn.className='pill-btn';btn.type='button';
  btn.title='Music on/off';btn.setAttribute('aria-label','Music');
  nav.appendChild(btn);
  function syncBtn(){var on=(typeof musicVolume!=='undefined'&&musicVolume>0&&!(typeof muted!=='undefined'&&muted)&&!(typeof volume!=='undefined'&&volume<=0)); /* BUILD 313 */ /* BUILD 307 muted par icon jhooth nahi */
    btn.textContent=on?'🎶':'🎵';btn.setAttribute('aria-pressed',on?'true':'false')}
  syncBtn();
  btn.onclick=function(){
    if(typeof musicVolume==='undefined')return;
    var _on=musicVolume>0&&!(typeof muted!=='undefined'&&muted)&&!(typeof volume!=='undefined'&&volume<=0);
    if(!_on&&(musicVolume>0||(typeof muted!=='undefined'&&muted)||(typeof volume!=='undefined'&&volume<=0))){ /* BUILD 378 muted+musicVolume=0 par pehla tap jhootha on, dusra tap asal on tha */ var _needBeep=(typeof muted!=='undefined'&&muted)||(typeof volume!=='undefined'&&volume<=0); /* BUILD 468 pointerdown beep pehle baj chuka ho to restore par double sound band */
      if(musicVolume<=0){var _pv=+store.get('musicPrevVolume',60);musicVolume=isFinite(_pv)&&_pv>0?Math.min(100,_pv):60;store.set('musicVolume',musicVolume)}
      if(typeof muted!=='undefined'&&muted){muted=false;try{store.set('muted',false);var _mc=document.getElementById('muteInput');if(_mc)_mc.checked=false}catch(e){}try{applyDeafen()}catch(e){}}
      if(typeof volume!=='undefined'&&volume<=0){volume=70;try{store.set('volume',70);var _vi=document.getElementById('volumeInput');if(_vi)_vi.value=70}catch(e){}try{volLabel()}catch(e){}}
      if(document.body.classList.contains('on-home'))startMusic();
      var _mi=document.getElementById('musicInput');if(_mi){_mi.value=musicVolume;_mi.style.setProperty('--fill',musicVolume+'%')} /* BUILD 369 */ var _ml2=document.getElementById('musicLabel');if(_ml2)_ml2.textContent='('+musicVolume+'%)'; /* BUILD 411 unmute-restore par label (0%) stale na rahe */
      if(_needBeep)try{buttonSound(btn)}catch(e){} /* BUILD 410 muted/volume-0 se music on par distinct beep gate me dab jata tha */
      syncBtn();return;
    }
    if(musicVolume>0){
      store.set('musicPrevVolume',musicVolume);musicVolume=0;
      store.set('musicVolume',0);stopMusic();
    }else{
      if(!document.body.classList.contains('on-home'))return; /* game me start nahi */
      var prev=+store.get('musicPrevVolume',60);
      musicVolume=isFinite(prev)&&prev>0?Math.min(100,prev):60;
      store.set('musicVolume',musicVolume);startMusic();
    }
    var mi=document.getElementById('musicInput');if(mi){mi.value=musicVolume;mi.style.setProperty('--fill',musicVolume+'%')} /* BUILD 369 music toggle par slider fill purana (0% par aadha bhara) */
    var ml=document.getElementById('musicLabel');if(ml)ml.textContent='('+musicVolume+'%)';
    syncBtn();
  };
})();

/* ===== TEST MODE (temporary, sirf ?test= par) =====
   Mohit: bina dusra player bulaye, bina timer wait kiye har page direct
   check ho. ?test=home|lobby|choose|drawing|guessing|summary|winner|
   options|record — mock state se wahi asli screen render hoti hai.
   Param na ho to ye code chalta hi nahi; normal game bilkul same. */
(function(){
  var params=new URLSearchParams(location.search);
  var view=(params.get('test')||'').toLowerCase();
  var VIEWS=['home','lobby','choose','drawing','guessing','summary','winner','options','record'];
  if(VIEWS.indexOf(view)<0)return;
  window.__dgTestMode=view;
  document.body.classList.add('test-mode');
  /* screen-switch buttons: click se ?test= badalta hai, sirf test mode me */
  var nav=document.createElement('div');
  nav.setAttribute('aria-label','Test screens');
  nav.className='test-nav';nav.style.cssText='position:fixed;top:4px;left:6px;right:6px;z-index:9999;display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;gap:4px;justify-content:flex-start;background:rgba(0,0,0,.55);padding:4px;border-radius:999px';
  VIEWS.forEach(function(v){
    var b=document.createElement('button');
    b.type='button';
    b.textContent=v.charAt(0).toUpperCase()+v.slice(1);
    b.style.cssText='flex:none;border:0;cursor:pointer;font:700 11px system-ui;padding:3px 8px;min-height:24px;border-radius:999px;color:'+(v===view?'#1a1a2e':'#fff')+';background:'+(v===view?'#ffd93d':'rgba(255,255,255,.18)');
    b.addEventListener('click',function(){
      var u=new URL(location.href);u.searchParams.set('test',v);location.href=u.toString();
    });
    nav.appendChild(b);
  });
  document.body.appendChild(nav);
  /* overflow ho to right par scroll hint (›), end par gayab */
  var hint=document.createElement('div');hint.textContent='\u203a';hint.setAttribute('aria-hidden','true');
  hint.style.cssText='position:fixed;top:4px;right:6px;z-index:10000;width:26px;height:32px;display:none;place-items:center;font:900 20px system-ui;color:#ffd93d;background:linear-gradient(90deg,transparent,rgba(0,0,0,.85) 45%);border-radius:0 999px 999px 0;pointer-events:none';
  document.body.appendChild(hint);
  var updHint=function(){hint.style.display=(nav.scrollWidth>nav.clientWidth+4&&nav.scrollLeft<nav.scrollWidth-nav.clientWidth-4)?'grid':'none'};
  nav.addEventListener('scroll',updHint);window.addEventListener('resize',updHint);
  var act=nav.children[VIEWS.indexOf(view)];if(act&&act.scrollIntoView)act.scrollIntoView({inline:'center',block:'nearest'});
  updHint();setTimeout(updHint,300);
  var idm=document.getElementById('identityModal');if(idm)idm.classList.add('hidden');
  if(view==='home'){showScreen('home',false);return}
  if(view==='options'){showScreen('settings',false);return}
  if(view==='record'){
    showScreen('home',false);renderRecord();
    $('recordName').textContent=myName||'Mohit';
    $('recGames').textContent='12';$('recWins').textContent='5';
    $('recLikes').textContent='34';$('recDislikes').textContent='2';
    $('recordPanel').classList.remove('hidden');return;
  }
  /* game screens: mock room, koi network nahi */
  myId='test-me';if(!myName)myName='Mohit';
  inRoom=true;isHost=true;roomConfirmed=true;roomCode='TEST1';
  var P=function(id,name,score,style,host){return{id:id,name:name,score:score,wins:0,likes:3,dislikes:0,host:!!host,mic:false,deafened:false,connected:true,friendCode:'',avatar:{style:style,photo:''}}};
  var players=[P('test-me',myName,860,2,true),P('test-a','Aarav',743,5),P('test-b','Meeta',512,9),P('test-c','Kabir',298,12)];
  var phase={lobby:'lobby',choose:'choosing',drawing:'drawing',guessing:'drawing',summary:'turnEnd',winner:'podium'}[view];
  state={phase:phase,players:players,
    settings:{maxPlayers:8,language:'English',drawTime:80,rounds:3,gameMode:'Medium',wordCount:3,hints:2,customWords:'',customOnly:false},
    round:view==='lobby'?0:2,order:players.map(function(p){return p.id}),turnIdx:0,
    hostEpoch:0,hostId:'test-me',creatorCode:'',
    drawerId:view==='guessing'?'test-a':'test-me',
    word:(view==='drawing'||view==='guessing')?'elephant':null,
    choices:view==='choose'?['elephant','castle','guitar']:[],
    usedWords:[],endsAt:Date.now()+3600000,timeLeft:view==='choose'?12:42,
    revealed:view==='guessing'?[0,3]:[],guessed:view==='summary'?['test-a','test-b']:[],
    turnPoints:view==='summary'?{'test-me':180,'test-a':415,'test-b':320,'test-c':0}:{},
    lastWord:view==='summary'?'elephant':null,rated:{},gameId:null,scoreMemory:{},
    turnSeq:1,participantKeys:players.map(function(p){return p.id}),
    podiumSnapshot:view==='winner'?players.map(function(p){return{id:p.id,name:p.name,score:p.score,style:p.avatar.style,friendCode:''}}):null};
  showScreen('game',false);
  renderState(state);
  /* sample drawing taaki canvas khali na lage (guessing/summary/winner) */
  if(view==='drawing'||view==='guessing'||view==='summary'){
    var seg=function(x1,y1,x2,y2,c,s){return{kind:'seg',a:{x:x1/800,y:y1/600},b:{x:x2/800,y:y2/600},colour:c,size:s||8}}; /* audit: seg coords 0-1 hote hain, pixel coords canvas se bahar the — sample drawing dikhti hi nahi thi */
    actions=[
      seg(250,420,250,260,'#333333'),seg(250,260,400,150,'#333333'),
      seg(400,150,550,260,'#333333'),seg(550,260,550,420,'#333333'),
      seg(250,420,550,420,'#333333'),seg(360,420,360,330,'#8b4513'),
      seg(360,330,440,330,'#8b4513'),seg(440,330,440,420,'#8b4513'),
      seg(610,180,660,130,'#ffd700'),seg(660,130,710,180,'#ffd700'),
      seg(710,180,660,230,'#ffd700'),seg(660,230,610,180,'#ffd700'),
      seg(150,500,650,500,'#00c000',12)];
    try{redrawAll()}catch(e){}
  }
  addChat({kind:'system',text:'Room created! Share the room link.'});
  addChat({kind:'guess',name:'Aarav',text:'is it a house?',fromId:'test-a'});
  addChat({kind:'guess',name:'Meeta',text:'elephant!',fromId:'test-b'});
  if(view==='summary')addChat({kind:'correct',text:'🎉 Aarav has guessed the word +415 pts!',guesserId:'test-a',announceName:'Aarav',pointsSuffix:' +415 pts!'});
  /* chhota badge taaki pata chale ye test screen hai, asli game nahi */
  var badge=document.createElement('div');
  badge.textContent='TEST: '+view;
  badge.style.cssText='position:fixed;right:6px;top:40px;z-index:9999;background:rgba(0,0,0,.6);color:#ffd93d;font:700 10px system-ui;padding:2px 7px;border-radius:999px;pointer-events:none';
  document.body.appendChild(badge);
})();

/* BUILD 460: iOS keyboard par guess box upar */
/* BUILD 473: tablet (>700) guess chat glass ke andar static tha, keyboard
   use dhak deta tha aur inline bottom ka koi asar nahi tha — kb par
   kb-float (fixed purple glass) ; pinch-zoom/desktop par jhootha kb nahi
   (sirf coarse pointer). Phone par pehle jaisa fixed + bottom offset. */
(function(){try{if(!window.visualViewport)return;var f=document.getElementById('guessForm');if(!f)return;
function adj(){var vv=visualViewport,gi=document.getElementById('guessInput');
var coarse=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
var kb=(coarse&&document.activeElement===gi)?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;
var _ae=document.activeElement,_kbAny=(coarse&&_ae&&(_ae.tagName==='INPUT'||_ae.tagName==='TEXTAREA'))?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;document.documentElement.style.setProperty('--kb',_kbAny+'px'); /* BUILD505 measured keyboard: Android dvh khud shrink (kb~0), iOS kb=keyboard — popup double-subtract band */
var cn=document.getElementById('chatNewBtn'),tt=document.getElementById('toast'); /* BUILD 474 keyboard par chat-new/toast guess ke peeche na dabein */
if(kb>40){f.style.bottom=(kb+6)+'px';if(window.innerWidth>700)f.classList.add('kb-float');
if(tt)tt.style.bottom=(kb+128)+'px';
if(cn)cn.style.bottom=(kb+70)+'px'} /* BUILD505 tablet landscape chat-new keyboard ke peeche na dabe */ /* BUILD503 tablet portrait keyboard ke peeche chat-new na dabe */
else{f.style.bottom='';f.classList.remove('kb-float');if(tt)tt.style.bottom='';if(cn)cn.style.bottom=''}}
visualViewport.addEventListener('resize',function(){adj();try{boardRect=null}catch(e){}});
visualViewport.addEventListener('scroll',adj);
var gi2=document.getElementById('guessInput');
if(gi2){gi2.addEventListener('blur',function(){setTimeout(adj,50)});
gi2.addEventListener('focus',function(){setTimeout(adj,60)})}
document.addEventListener('focusin',function(){setTimeout(adj,60)});document.addEventListener('focusout',function(){setTimeout(adj,60)});}catch(e){}})();
