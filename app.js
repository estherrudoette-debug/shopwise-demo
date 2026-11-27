// =====================================================
// SHOPWISE DEMO – all data below is illustrative
// =====================================================

// ---------- LOCATION & STORE DATA ----------
const locations = {
  "Akwa Ibom": ["Uyo"],
  "Cross River": ["Calabar"],
  "Rivers": ["Port Harcourt"],
  "Lagos": ["Ikeja", "Lekki", "Victoria Island", "Surulere", "Yaba"],
  "FCT": ["Abuja (Wuse)", "Maitama", "Gwarinpa"]
};

// Supermarkets per city (placeholders – replace with real partner stores)
const storesByCity = {
  "Uyo": ["Nteps", "Market Square", "ValuePlus", "Hangers", "Shoprite"],
  "Calabar": ["Shoprite", "Spar", "Justrite", "Market Square"],
  "Port Harcourt": ["Shoprite", "Spar", "Justrite", "Market Square", "Ebeano"]
};
const storesByState = {
  "Lagos": ["Shoprite", "Spar", "Justrite", "Ebeano", "Market Square"],
  "FCT": ["Shoprite", "Spar", "Ebeano", "Market Square", "Justrite"]
};
function storesFor(state, city) {
  return storesByCity[city] || storesByState[state] || [];
}

const storeFactor = {
  "Shoprite": 1.0, "Spar": 1.06, "Justrite": 0.96, "Ebeano": 0.93, "Market Square": 0.88,
  "Nteps": 0.97, "ValuePlus": 0.95, "Hangers": 1.02
};
// small price difference between cities
const cityFactor = { "Uyo": 1.0, "Calabar": 1.02, "Port Harcourt": 1.04, "Abuja (Wuse)": 1.05, "Maitama": 1.07, "Gwarinpa": 1.04 };

// ---------- INGREDIENT DATABASE (base price per pack, in naira) ----------
const ingredients = [
  // Grains, Tubers & Legumes
  { id: "rice", name: "Rice", unit: "1 kg", emoji: "🍚", cat: "Grains, Tubers & Legumes", price: 2200 },
  { id: "beans", name: "Beans", unit: "1 kg", emoji: "🫘", cat: "Grains, Tubers & Legumes", price: 2400, alias: ["brown beans", "honey beans", "black eyed peas"] },
  { id: "yam", name: "Yam", unit: "1 medium tuber", emoji: "🍠", cat: "Grains, Tubers & Legumes", price: 3000 },
  { id: "sweetpotato", name: "Sweet potatoes", unit: "1 kg", emoji: "🍠", cat: "Grains, Tubers & Legumes", price: 2200, alias: ["sweet potato"] },
  { id: "potatoes", name: "Irish potatoes", unit: "1 kg", emoji: "🥔", cat: "Grains, Tubers & Legumes", price: 2800, alias: ["irish potato", "potato"] },
  { id: "plantain", name: "Plantain", unit: "bunch of 3", emoji: "🍌", cat: "Grains, Tubers & Legumes", price: 2000 },
  { id: "garri", name: "Garri", unit: "1 kg", emoji: "🥣", cat: "Grains, Tubers & Legumes", price: 1400, alias: ["gari", "eba"] },
  { id: "semo", name: "Semo", unit: "1 kg", emoji: "🥣", cat: "Grains, Tubers & Legumes", price: 2000, alias: ["semolina"] },
  { id: "pasta", name: "Spaghetti", unit: "500 g", emoji: "🍝", cat: "Grains, Tubers & Legumes", price: 1500, alias: ["pasta"] },
  { id: "noodles", name: "Instant noodles", unit: "pack of 5", emoji: "🍜", cat: "Grains, Tubers & Legumes", price: 1700, alias: ["noodles", "indomie"] },
  { id: "bread", name: "Bread", unit: "1 loaf", emoji: "🍞", cat: "Grains, Tubers & Legumes", price: 1800 },

  // Proteins
  { id: "beef", name: "Beef", unit: "1 kg", emoji: "🥩", cat: "Proteins", price: 7500 },
  { id: "chicken", name: "Chicken", unit: "1 kg", emoji: "🍗", cat: "Proteins", price: 6500 },
  { id: "fish", name: "Fish", unit: "1 kg", emoji: "🐟", cat: "Proteins", price: 6000, alias: ["catfish", "titus", "mackerel"] },
  { id: "eggs", name: "Eggs", unit: "1 dozen", emoji: "🥚", cat: "Proteins", price: 2600 },
  { id: "crayfish", name: "Crayfish", unit: "100 g", emoji: "🦐", cat: "Proteins", price: 1500 },

  // Vegetables
  { id: "tomatoes", name: "Tomatoes", unit: "small basket", emoji: "🍅", cat: "Vegetables", price: 2500 },
  { id: "pepper", name: "Pepper (tatashe/rodo)", unit: "small pack", emoji: "🌶️", cat: "Vegetables", price: 1500, alias: ["pepper", "tatashe", "rodo", "ata rodo", "scotch bonnet"] },
  { id: "onions", name: "Onions", unit: "1 kg", emoji: "🧅", cat: "Vegetables", price: 1500 },
  { id: "spinach", name: "Ugu / Spinach", unit: "1 bunch", emoji: "🥬", cat: "Vegetables", price: 800, alias: ["ugu", "spinach", "efo", "pumpkin leaf"] },
  { id: "okra", name: "Okra", unit: "small pack", emoji: "🌿", cat: "Vegetables", price: 1200, alias: ["okro"] },
  { id: "mixveg", name: "Mixed vegetables", unit: "1 pack", emoji: "🥕", cat: "Vegetables", price: 1200, alias: ["mixed veg"] },

  // Oils & Soup bases
  { id: "palmoil", name: "Palm oil", unit: "1 litre", emoji: "🛢️", cat: "Oils & Soup Bases", price: 3000 },
  { id: "vegoil", name: "Vegetable oil", unit: "1 litre", emoji: "🛢️", cat: "Oils & Soup Bases", price: 3200, alias: ["groundnut oil", "cooking oil"] },
  { id: "egusi", name: "Egusi", unit: "500 g", emoji: "🥜", cat: "Oils & Soup Bases", price: 3000, alias: ["melon seeds"] },
  { id: "ogbono", name: "Ogbono", unit: "250 g", emoji: "🥜", cat: "Oils & Soup Bases", price: 2500 },
  { id: "tomatopaste", name: "Tomato paste", unit: "1 tin", emoji: "🥫", cat: "Oils & Soup Bases", price: 600 },

  // Seasonings (assumed to be basics at home)
  { id: "stock", name: "Seasoning cubes", unit: "1 pack", emoji: "🧂", cat: "Seasonings", price: 700, staple: true, alias: ["maggi", "knorr", "seasoning", "seasoning cube", "stock cube"] },
  { id: "curry", name: "Curry & thyme", unit: "1 pack", emoji: "🌿", cat: "Seasonings", price: 500, staple: true, alias: ["curry", "thyme"] },
  { id: "salt", name: "Salt", unit: "500 g", emoji: "🧂", cat: "Seasonings", price: 400, staple: true }
];
const ingById = Object.fromEntries(ingredients.map(i => [i.id, i]));
const categories = [...new Set(ingredients.map(i => i.cat))];

// ---------- MEAL DATABASE ----------
// ing = [ingredientId, packs needed for 4 people]
const meals = [
  { id: "plantegg", name: "Fried Plantain & Egg Sauce", emoji: "🍳", slots: ["breakfast"], cuisine: "Pan-Nigerian",
    ing: [["plantain",1],["eggs",0.5],["tomatoes",0.2],["onions",0.1],["pepper",0.1],["vegoil",0.2]] },
  { id: "yamegg", name: "Yam & Egg Sauce", emoji: "🍠", slots: ["breakfast"], cuisine: "Yoruba",
    ing: [["yam",0.6],["eggs",0.5],["tomatoes",0.25],["onions",0.1],["pepper",0.1],["vegoil",0.2]] },
  { id: "sweetpotegg", name: "Sweet Potato & Egg Sauce", emoji: "🍠", slots: ["breakfast"], cuisine: "Pan-Nigerian",
    ing: [["sweetpotato",0.8],["eggs",0.5],["tomatoes",0.25],["onions",0.1],["pepper",0.1],["vegoil",0.2]] },
  { id: "omelette", name: "Bread & Omelette", emoji: "🥪", slots: ["breakfast"], cuisine: "Continental",
    ing: [["bread",1],["eggs",0.5],["onions",0.1],["tomatoes",0.1],["vegoil",0.1]] },
  { id: "moimoi", name: "Moi Moi", emoji: "🫘", slots: ["breakfast","lunch","dinner"], cuisine: "Yoruba",
    ing: [["beans",0.5],["pepper",0.2],["onions",0.1],["palmoil",0.1],["crayfish",0.2],["stock",0.2]] },
  { id: "indomie", name: "Indomie & Egg", emoji: "🍜", slots: ["breakfast","dinner"], cuisine: "Continental",
    ing: [["noodles",1],["eggs",0.5],["mixveg",0.3],["onions",0.1],["vegoil",0.1]] },
  { id: "potatoegg", name: "Irish Potato & Egg Sauce", emoji: "🥔", slots: ["breakfast","dinner"], cuisine: "Continental",
    ing: [["potatoes",0.7],["eggs",0.5],["tomatoes",0.2],["onions",0.1],["vegoil",0.2]] },

  { id: "jollofchicken", name: "Jollof Rice & Chicken", emoji: "🍛", slots: ["lunch","dinner"], cuisine: "Pan-Nigerian",
    ing: [["rice",0.5],["tomatoes",0.5],["pepper",0.3],["onions",0.2],["tomatopaste",0.5],["chicken",0.6],["vegoil",0.2],["stock",0.3],["curry",0.2]] },
  { id: "jollofplantain", name: "Jollof Rice & Fried Plantain", emoji: "🍛", slots: ["lunch","dinner"], cuisine: "Pan-Nigerian",
    ing: [["rice",0.5],["tomatoes",0.5],["pepper",0.3],["onions",0.2],["tomatopaste",0.5],["plantain",0.5],["vegoil",0.2],["stock",0.3],["curry",0.2]] },
  { id: "friedrice", name: "Fried Rice & Chicken", emoji: "🍗", slots: ["lunch","dinner"], cuisine: "Pan-Nigerian",
    ing: [["rice",0.5],["mixveg",0.6],["chicken",0.5],["vegoil",0.2],["stock",0.3],["curry",0.2],["onions",0.1]] },
  { id: "whiterice", name: "White Rice & Beef Stew", emoji: "🍚", slots: ["lunch","dinner"], cuisine: "Pan-Nigerian",
    ing: [["rice",0.5],["tomatoes",0.5],["pepper",0.3],["beef",0.4],["vegoil",0.2],["onions",0.1],["stock",0.2]] },
  { id: "beansplantain", name: "Beans & Fried Plantain", emoji: "🍌", slots: ["lunch","dinner"], cuisine: "Pan-Nigerian",
    ing: [["beans",0.5],["plantain",0.8],["palmoil",0.2],["onions",0.1],["pepper",0.2]] },
  { id: "egusi", name: "Egusi Soup & Garri", emoji: "🥣", slots: ["lunch","dinner"], cuisine: "Yoruba",
    ing: [["egusi",0.5],["spinach",0.5],["palmoil",0.2],["beef",0.4],["crayfish",0.2],["pepper",0.2],["onions",0.1],["stock",0.2],["garri",0.4]] },
  { id: "efo", name: "Efo Riro & Semo", emoji: "🥬", slots: ["lunch","dinner"], cuisine: "Yoruba",
    ing: [["spinach",0.8],["palmoil",0.2],["pepper",0.3],["fish",0.3],["crayfish",0.2],["semo",0.4],["onions",0.1]] },
  { id: "asaro", name: "Yam Pottage (Asaro)", emoji: "🍠", slots: ["lunch","dinner"], cuisine: "Yoruba",
    ing: [["yam",0.8],["palmoil",0.2],["spinach",0.3],["fish",0.3],["crayfish",0.1],["pepper",0.1],["onions",0.1]] },
  { id: "ogbono", name: "Ogbono Soup & Semo", emoji: "🍲", slots: ["lunch","dinner"], cuisine: "Igbo",
    ing: [["ogbono",0.5],["beef",0.4],["palmoil",0.2],["crayfish",0.2],["spinach",0.3],["pepper",0.2],["stock",0.2],["semo",0.4]] },
  { id: "okra", name: "Okra Soup & Garri", emoji: "🌿", slots: ["lunch","dinner"], cuisine: "Igbo",
    ing: [["okra",0.5],["fish",0.4],["palmoil",0.15],["crayfish",0.2],["pepper",0.2],["stock",0.2],["garri",0.4]] },
  { id: "peppersoup", name: "Catfish Pepper Soup & Yam", emoji: "🍖", slots: ["dinner"], cuisine: "Igbo",
    ing: [["fish",0.5],["yam",0.5],["pepper",0.2],["onions",0.1],["stock",0.2]] },
  { id: "tuwo", name: "Tuwo Shinkafa & Vegetable Soup", emoji: "🍲", slots: ["lunch","dinner"], cuisine: "Hausa",
    ing: [["rice",0.5],["spinach",0.5],["okra",0.3],["beef",0.3],["palmoil",0.1],["pepper",0.2],["stock",0.2]] },
  { id: "dambu", name: "Dambu Shinkafa", emoji: "🍚", slots: ["lunch","dinner"], cuisine: "Hausa",
    ing: [["rice",0.5],["mixveg",0.4],["beef",0.3],["onions",0.1],["vegoil",0.1],["pepper",0.1]] },
  { id: "spaghetti", name: "Spaghetti & Beef Stew", emoji: "🍝", slots: ["lunch","dinner"], cuisine: "Continental",
    ing: [["pasta",1],["tomatoes",0.4],["pepper",0.3],["onions",0.1],["tomatopaste",0.5],["beef",0.3],["vegoil",0.15],["stock",0.2]] }
];
const mealById = Object.fromEntries(meals.map(m => [m.id, m]));

// ---------- RECIPES ----------
// items = [name, amount for 4 people, unit]. amount null = "to taste". Amounts scale with household size.
const stewBase = [
  "Wash and blend the tomatoes, pepper and half the onion into a smooth paste.",
  "Pour the blend into a pot and boil on medium heat for 15 minutes until the water reduces."
];
const recipes = {
  plantegg: { time: "25 min", items: [["Ripe plantains",3,"medium"],["Eggs",6,""],["Tomatoes",3,"medium"],["Onion",1,"medium"],["Pepper (tatashe/rodo)",2,""],["Vegetable oil",6,"tbsp"],["Salt",null,"to taste"]],
    steps: ["Peel the plantains and slice diagonally. Sprinkle with a pinch of salt.", "Shallow-fry in hot oil for 2–3 minutes per side until golden. Drain on paper towel.", "Chop the tomatoes, pepper and onion. Fry in 3 tbsp oil for 8–10 minutes until the water dries out.", "Crack in the eggs, season with salt and stir gently until just set.", "Serve the egg sauce hot with the fried plantain."] },
  yamegg: { time: "35 min", items: [["Yam",1,"small tuber"],["Eggs",6,""],["Tomatoes",3,"medium"],["Onion",1,"medium"],["Pepper (tatashe/rodo)",2,""],["Vegetable oil",6,"tbsp"],["Salt",null,"to taste"]],
    steps: ["Peel the yam, cut into slices, wash and boil in salted water for 15–20 minutes until tender.", "Chop the tomatoes, pepper and onion and fry in oil for 8–10 minutes.", "Add the beaten eggs, season and stir until cooked.", "Drain the yam and serve with the egg sauce."] },
  sweetpotegg: { time: "30 min", items: [["Sweet potatoes",800,"g"],["Eggs",6,""],["Tomatoes",3,"medium"],["Onion",1,"medium"],["Pepper (tatashe/rodo)",2,""],["Vegetable oil",6,"tbsp"],["Salt",null,"to taste"]],
    steps: ["Peel the sweet potatoes, cut into thick slices and wash.", "Boil in lightly salted water for 12–15 minutes until soft but not mushy (or fry if you prefer).", "Chop the tomatoes, pepper and onion and fry in oil for 8–10 minutes.", "Add the beaten eggs and stir gently until set.", "Serve the sweet potato with the egg sauce."] },
  omelette: { time: "15 min", items: [["Bread",1,"loaf"],["Eggs",6,""],["Onion",1,"small"],["Tomatoes",1,"medium"],["Vegetable oil",3,"tbsp"],["Salt",null,"to taste"]],
    steps: ["Chop the onion and tomato finely.", "Beat the eggs with the vegetables and a pinch of salt.", "Heat oil in a pan and pour in the mixture. Cook on medium heat until set, then flip.", "Serve with sliced bread."] },
  moimoi: { time: "1 hr 30 min", items: [["Beans",3,"cups"],["Pepper (tatashe/rodo)",3,""],["Onion",1,"medium"],["Palm oil",4,"tbsp"],["Ground crayfish",3,"tbsp"],["Seasoning cubes",2,""],["Salt",null,"to taste"]],
    steps: ["Soak the beans for 10 minutes, rub between your palms to remove the skins and rinse.", "Blend the beans with the pepper and onion using a little water until smooth.", "Stir in the palm oil, crayfish, crushed seasoning cubes and salt. The batter should be thick.", "Pour into moi moi leaves, foil cups or small containers.", "Steam in a pot with a little water for 45–60 minutes until firm.", "Serve warm on its own, with pap or with bread."] },
  indomie: { time: "10 min", items: [["Instant noodles",5,"packs"],["Eggs",4,""],["Mixed vegetables",1,"pack"],["Onion",1,"small"],["Vegetable oil",3,"tbsp"]],
    steps: ["Boil the noodles in a little water for 2 minutes and drain most of the water.", "Fry the onion and vegetables in oil for 2 minutes.", "Add the noodles and the seasoning sachets and stir through.", "Fry or boil the eggs and serve on top."] },
  potatoegg: { time: "30 min", items: [["Irish potatoes",800,"g"],["Eggs",6,""],["Tomatoes",2,"medium"],["Onion",1,"medium"],["Vegetable oil",6,"tbsp"],["Salt",null,"to taste"]],
    steps: ["Peel and cut the potatoes into cubes. Boil in salted water for 10–12 minutes and drain.", "Fry the chopped tomatoes and onion in oil for 8 minutes.", "Add the beaten eggs and stir until set.", "Serve the potatoes with the egg sauce, or fold the potatoes into the sauce."] },

  jollofchicken: { time: "1 hr 15 min", items: [["Rice",3,"cups"],["Chicken",600,"g"],["Tomatoes",5,"medium"],["Pepper (tatashe/rodo)",3,""],["Onions",2,"medium"],["Tomato paste",3,"tbsp"],["Vegetable oil",6,"tbsp"],["Seasoning cubes",2,""],["Curry & thyme",2,"tsp"],["Salt",null,"to taste"]],
    steps: ["Season the chicken with a cube, half an onion, thyme and salt. Boil for 20 minutes and keep the stock.", "Blend the tomatoes, pepper and half an onion. Boil the blend for 15 minutes until it reduces.", "Fry a chopped onion in oil, add the tomato paste and fry for 5 minutes, then add the boiled blend and fry for 10 minutes.", "Add the chicken stock (about 3 cups), curry, thyme, a cube and salt. Bring to a boil.", "Add washed rice, cover tightly with foil and a lid, and cook on low heat for 30 minutes.", "Stir gently, fry the chicken until golden, and serve on the rice."] },
  jollofplantain: { time: "1 hr 10 min", items: [["Rice",3,"cups"],["Plantains",3,"medium"],["Tomatoes",5,"medium"],["Pepper (tatashe/rodo)",3,""],["Onions",2,"medium"],["Tomato paste",3,"tbsp"],["Vegetable oil",6,"tbsp"],["Seasoning cubes",2,""],["Curry & thyme",2,"tsp"],["Salt",null,"to taste"]],
    steps: ["Blend the tomatoes, pepper and half an onion. Boil for 15 minutes until reduced.", "Fry a chopped onion in oil, add tomato paste for 5 minutes, then add the boiled blend and fry for 10 minutes.", "Add 3 cups of water, curry, thyme, a cube and salt. Bring to a boil.", "Add washed rice, cover tightly and cook on low heat for 30 minutes.", "Slice the plantains and fry until golden.", "Serve the jollof hot with the fried plantain."] },
  friedrice: { time: "1 hr", items: [["Rice",3,"cups"],["Chicken",500,"g"],["Mixed vegetables",1,"pack"],["Onion",1,"medium"],["Vegetable oil",6,"tbsp"],["Seasoning cubes",2,""],["Curry & thyme",2,"tsp"],["Salt",null,"to taste"]],
    steps: ["Boil the chicken with a cube, salt and thyme for 20 minutes. Cut into pieces and keep the stock.", "Parboil the rice in the stock with curry for 10 minutes, then drain and set aside.", "Stir-fry the onion and mixed vegetables in oil for 3 minutes.", "Add the rice, a crushed cube and salt. Toss on low heat for 5 minutes.", "Serve with the chicken."] },
  whiterice: { time: "1 hr", items: [["Rice",3,"cups"],["Beef",400,"g"],["Tomatoes",5,"medium"],["Pepper (tatashe/rodo)",3,""],["Onion",1,"medium"],["Vegetable oil",6,"tbsp"],["Seasoning cubes",2,""],["Salt",null,"to taste"]],
    steps: ["Boil the rice in salted water for 15–20 minutes until soft, then drain and rinse.", "Boil the beef with onion, a cube and salt until tender.", ...stewBase, "Fry the blend in hot oil for 10 minutes, add the beef, stock and a cube. Simmer for 10 minutes.", "Serve the stew over the white rice."] },
  beansplantain: { time: "1 hr 20 min", items: [["Beans",3,"cups"],["Plantains",3,"medium"],["Palm oil",4,"tbsp"],["Onion",1,"medium"],["Pepper (tatashe/rodo)",2,""],["Salt",null,"to taste"]],
    steps: ["Pick and wash the beans. Boil with half the onion for 45–60 minutes until soft.", "Add palm oil, blended pepper and salt. Simmer for 10 minutes and mash a few beans to thicken.", "Slice the plantains and fry until golden brown.", "Serve the beans with the fried plantain."] },
  egusi: { time: "1 hr", items: [["Ground egusi",2,"cups"],["Ugu / Spinach",1,"bunch"],["Beef",400,"g"],["Palm oil",8,"tbsp"],["Ground crayfish",3,"tbsp"],["Pepper (tatashe/rodo)",3,""],["Onion",1,"medium"],["Seasoning cubes",2,""],["Garri (for eba)",3,"cups"],["Salt",null,"to taste"]],
    steps: ["Boil the beef with onion, a cube and salt until tender. Keep the stock.", "Blend the pepper and half the onion. Mix the egusi with a little water into a thick paste.", "Heat the palm oil, fry the pepper blend for 5 minutes, then add the egusi paste in lumps. Fry for 10 minutes without stirring too much.", "Add the stock, beef, crayfish and a cube. Simmer for 15–20 minutes.", "Add the chopped ugu or spinach and cook for 3 minutes.", "Pour garri into hot water and stir hard to make eba. Serve with the soup."] },
  efo: { time: "50 min", items: [["Ugu / Spinach",2,"bunches"],["Fish",300,"g"],["Palm oil",6,"tbsp"],["Pepper (tatashe/rodo)",4,""],["Onion",1,"medium"],["Ground crayfish",3,"tbsp"],["Seasoning cubes",2,""],["Semo",3,"cups"],["Salt",null,"to taste"]],
    steps: ["Wash the spinach, chop it and squeeze out the excess water.", "Blend the pepper and onion coarsely.", "Heat the palm oil, fry the pepper blend for 10 minutes until the water dries.", "Add the crayfish, fish, cubes and salt. Cook for 5 minutes.", "Stir in the spinach and simmer for 5 minutes.", "Sprinkle semo into boiling water, stir until smooth and firm, and serve with the efo."] },
  asaro: { time: "50 min", items: [["Yam",1,"medium tuber"],["Fish",300,"g"],["Palm oil",4,"tbsp"],["Ugu / Spinach",1,"bunch"],["Ground crayfish",2,"tbsp"],["Pepper (tatashe/rodo)",2,""],["Onion",1,"small"],["Salt",null,"to taste"]],
    steps: ["Peel the yam, cut into chunks, wash and boil in just enough water for 15 minutes.", "Add the blended pepper and onion, palm oil, crayfish, fish and salt.", "Simmer until the yam is soft and starts to thicken the sauce, then mash a few pieces.", "Add the chopped vegetables, cook for 3 minutes and serve hot."] },
  ogbono: { time: "1 hr", items: [["Ground ogbono",1,"cup"],["Beef",400,"g"],["Palm oil",6,"tbsp"],["Ground crayfish",3,"tbsp"],["Ugu / Spinach",1,"bunch"],["Pepper (tatashe/rodo)",2,""],["Seasoning cubes",2,""],["Semo",3,"cups"],["Salt",null,"to taste"]],
    steps: ["Boil the beef with a cube and salt until tender. Keep the stock.", "Warm the palm oil on low heat and stir in the ground ogbono until it blends.", "Add the stock slowly, stirring until the soup draws (becomes slimy).", "Add the pepper, crayfish, beef and a cube. Simmer for 10 minutes.", "Add the chopped vegetables for the last 3 minutes.", "Serve with semo."] },
  okra: { time: "40 min", items: [["Okra, chopped",3,"cups"],["Fish",400,"g"],["Palm oil",3,"tbsp"],["Ground crayfish",3,"tbsp"],["Pepper (tatashe/rodo)",2,""],["Seasoning cubes",2,""],["Garri (for eba)",3,"cups"],["Salt",null,"to taste"]],
    steps: ["Steam or boil the fish with a cube and salt for 10 minutes. Keep the stock.", "Chop the okra finely. Blend the pepper.", "Heat the palm oil with the pepper for 3 minutes, then add the stock.", "Add the okra and crayfish and cook for 5 minutes only, to keep it green and slimy.", "Add the fish and a cube, and simmer for 3 minutes.", "Serve with eba made from garri."] },
  peppersoup: { time: "45 min", items: [["Fish (catfish)",500,"g"],["Yam",1,"small tuber"],["Pepper (tatashe/rodo)",2,""],["Onion",1,"medium"],["Pepper soup spice",2,"tsp"],["Seasoning cubes",2,""],["Salt",null,"to taste"]],
    steps: ["Peel the yam, cut into chunks, wash and boil until just tender. Set aside.", "Clean the fish and place in a pot with chopped onion, pepper, spice, cubes, salt and 4 cups of water.", "Boil on medium heat for 15 minutes.", "Serve the hot soup with the yam."] },
  tuwo: { time: "1 hr 15 min", items: [["Rice (for tuwo)",3,"cups"],["Ugu / Spinach",1,"bunch"],["Okra, chopped",1,"cup"],["Beef",300,"g"],["Palm oil",2,"tbsp"],["Pepper (tatashe/rodo)",2,""],["Seasoning cubes",2,""],["Salt",null,"to taste"]],
    steps: ["Boil the rice with plenty of water for 30 minutes until very soft, then mash until smooth.", "Mould the tuwo into balls and keep warm.", "Boil the beef with a cube and salt until tender.", "Add the pepper, palm oil, okra and ugu. Simmer for 5–8 minutes.", "Serve the soup with the tuwo."] },
  dambu: { time: "50 min", items: [["Rice",3,"cups"],["Mixed vegetables",1,"pack"],["Beef",300,"g"],["Onion",1,"medium"],["Vegetable oil",2,"tbsp"],["Pepper (tatashe/rodo)",1,""],["Salt",null,"to taste"]],
    steps: ["Pulse the rice in a blender briefly until coarse.", "Steam the rice for 20 minutes, fluff it and sprinkle with a little water and salt.", "Steam again for 10 minutes.", "Fry the beef, onion and pepper in oil, add the vegetables for 2 minutes.", "Mix everything together and serve warm."] },
  spaghetti: { time: "40 min", items: [["Spaghetti",500,"g"],["Beef",300,"g"],["Tomatoes",3,"medium"],["Pepper (tatashe/rodo)",3,""],["Onion",1,"medium"],["Tomato paste",3,"tbsp"],["Vegetable oil",4,"tbsp"],["Seasoning cubes",2,""],["Salt",null,"to taste"]],
    steps: ["Boil the spaghetti in salted water for 8–10 minutes, drain and rinse.", "Boil the beef with a cube and salt until tender.", "Blend the tomatoes and pepper. Fry the chopped onion and tomato paste in oil for 5 minutes.", "Add the blend and fry for 10 minutes. Add the beef, a little stock and simmer for 8 minutes.", "Pour the stew over the spaghetti and serve."] }
};

// ---------- PREFERENCE OPTIONS ----------
const goalOptions = {
  none: "No specific goal",
  protein: "💪 Working out · more protein",
  lighter: "🥗 Lose weight · lighter meals"
};
const dietOptions = ["Vegetarian", "Pescatarian"];
const allergyMap = { "Fish": ["fish"], "Eggs": ["eggs"], "Shellfish": ["crayfish"], "Gluten": ["semo", "pasta", "noodles", "bread"] };
const dislikeMap = { "Okra": "okra", "Beans": "beans", "Beef": "beef", "Chicken": "chicken", "Fish": "fish", "Plantain": "plantain", "Egusi": "egusi", "Yam": "yam" };
const cuisineOptions = ["Yoruba", "Igbo", "Hausa", "Pan-Nigerian", "Continental"];
const meatIds = ["beef", "chicken", "fish", "crayfish"];
const landMeatIds = ["beef", "chicken"];
const slots = ["breakfast", "lunch", "dinner"];
const slotLabels = { breakfast: "🌅 Breakfast", lunch: "☀️ Lunch", dinner: "🌙 Dinner" };
const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// ---------- APP STATE ----------
const state = {
  state: "", city: "", stores: [],
  household: 4,
  pantry: new Set(), custom: [],
  period: "weekly", planDays: 7,
  seed: 1, plan: null, shop: null, recipeBack: "home"
};
const prefs = {
  goal: "none",
  diet: new Set(), allergies: new Set(), dislikes: new Set(), cuisines: new Set(),
  otherAllergies: [], otherDislikes: []
};
const otherKey = { allergy: "otherAllergies", dislike: "otherDislikes" };

// ---------- HELPERS ----------
const naira = n => "₦" + Math.round(n).toLocaleString("en-NG");
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return (h % 1000) / 1000;
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("screen-" + name).classList.add("active");
  window.scrollTo(0, 0);
}
function activeScreen() {
  return document.querySelector(".screen.active").id.replace("screen-", "");
}

document.addEventListener("click", e => {
  const target = e.target.closest("[data-go]");
  if (target) showScreen(target.dataset.go);
  const r = e.target.closest("[data-recipe]");
  if (r) showRecipe(r.dataset.recipe, activeScreen());
});

// ---------- PRICING ENGINE (simulated supermarket data) ----------
function priceAt(id, store) {
  const v = 0.94 + 0.12 * hash(id + store);
  const cf = cityFactor[state.city] || 1;
  return Math.round((ingById[id].price * (storeFactor[store] || 1) * cf * v) / 10) * 10;
}
function inStock(id, store) {
  return hash(id + store + "stock") < 0.93;
}
function storeOffers(id) {
  const offers = state.stores.map(s => ({ store: s, price: priceAt(id, s), stock: inStock(id, s) }));
  if (!offers.some(o => o.stock)) offers[0].stock = true;
  return offers;
}
function best(id) {
  return storeOffers(id).filter(o => o.stock).sort((a, b) => a.price - b.price)[0];
}

// =====================================================
// SCREEN 1: SETUP (state → city → supermarkets)
// =====================================================
const stateSelect = document.getElementById("state");
const citySelect = document.getElementById("city");
const storeCard = document.getElementById("store-card");
const storeList = document.getElementById("store-list");
const continueBtn = document.getElementById("continue-btn");

Object.keys(locations).forEach(st => {
  const opt = document.createElement("option");
  opt.value = st; opt.textContent = st;
  stateSelect.appendChild(opt);
});

stateSelect.addEventListener("change", () => {
  state.state = stateSelect.value;
  state.city = "";
  state.stores = [];
  citySelect.innerHTML = '<option value="">Select city</option>';
  storeCard.style.display = "none";
  if (state.state) {
    locations[state.state].forEach(c => {
      const opt = document.createElement("option");
      opt.value = c; opt.textContent = c;
      citySelect.appendChild(opt);
    });
    citySelect.disabled = false;
    // auto-select when the state has only one city
    if (locations[state.state].length === 1) {
      citySelect.value = locations[state.state][0];
      citySelect.dispatchEvent(new Event("change"));
    }
  } else {
    citySelect.disabled = true;
  }
  updateContinue();
});

citySelect.addEventListener("change", () => {
  state.city = citySelect.value;
  state.stores = [];
  if (state.city) renderStores(); else storeCard.style.display = "none";
  updateContinue();
});

function renderStores() {
  storeList.innerHTML = "";
  storesFor(state.state, state.city).forEach(name => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.textContent = name;
    chip.addEventListener("click", () => {
      chip.classList.toggle("selected");
      state.stores = [...storeList.querySelectorAll(".chip.selected")].map(c => c.textContent);
      updateContinue();
    });
    storeList.appendChild(chip);
  });
  storeCard.style.display = "block";
}

function updateContinue() {
  continueBtn.disabled = !(state.state && state.city && state.stores.length > 0);
}

continueBtn.addEventListener("click", () => {
  document.getElementById("location-pill").textContent = "📍 " + state.city + ", " + state.state;
  document.getElementById("selected-stores").textContent = "Comparing prices at: " + state.stores.join(", ");
  showScreen("home");
});
document.getElementById("back-setup").addEventListener("click", () => showScreen("setup"));

// =====================================================
// SHARED CONTROLS
// =====================================================
document.addEventListener("click", e => {
  const b = e.target.closest(".hh-btn");
  if (!b) return;
  state.household = Math.min(20, Math.max(1, state.household + Number(b.dataset.delta)));
  document.querySelectorAll(".hh-val").forEach(el => el.textContent = state.household);
});

document.querySelectorAll(".seg").forEach(seg => {
  seg.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    seg.querySelectorAll("button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    if (seg.id === "budget-period") state.period = b.dataset.v;
    if (seg.id === "plan-length") state.planDays = Number(b.dataset.v);
  });
});

function chipGroup(containerId, options, set) {
  const el = document.getElementById(containerId);
  options.forEach(o => {
    const c = document.createElement("div");
    c.className = "chip";
    c.textContent = o;
    c.addEventListener("click", () => {
      set.has(o) ? set.delete(o) : set.add(o);
      c.classList.toggle("selected");
    });
    el.appendChild(c);
  });
}
chipGroup("diet-chips", dietOptions, prefs.diet);
chipGroup("allergy-chips", Object.keys(allergyMap), prefs.allergies);
chipGroup("dislike-chips", Object.keys(dislikeMap), prefs.dislikes);
chipGroup("cuisine-chips", cuisineOptions, prefs.cuisines);

// Food goal: pick one
const goalEl = document.getElementById("goal-chips");
Object.entries(goalOptions).forEach(([key, label]) => {
  const c = document.createElement("div");
  c.className = "chip" + (key === prefs.goal ? " selected" : "");
  c.textContent = label;
  c.dataset.goal = key;
  c.addEventListener("click", () => {
    prefs.goal = key;
    goalEl.querySelectorAll(".chip").forEach(x => x.classList.toggle("selected", x.dataset.goal === key));
  });
  goalEl.appendChild(c);
});

// ---------- OTHER ALLERGIES / DISLIKES (free text) ----------
function renderOthers() {
  document.querySelectorAll(".other-box").forEach(box => {
    const list = prefs[otherKey[box.dataset.kind]];
    box.querySelector(".other-list").innerHTML = list
      .map((t, i) => `<div class="chip selected ochip" data-kind="${box.dataset.kind}" data-idx="${i}">${esc(t)} ✕</div>`)
      .join("");
  });
}

function addOther(box) {
  const input = box.querySelector(".other-input");
  const text = input.value.trim();
  if (!text) return;
  const kind = box.dataset.kind;
  const list = prefs[otherKey[kind]];
  if (list.some(t => t.toLowerCase() === text.toLowerCase())) {
    toast(`"${text}" is already added`);
    return;
  }
  list.push(text);
  input.value = "";
  renderOthers();
  toast(`Added "${text}" to your ${kind === "allergy" ? "allergies" : "dislikes"}`);
}

document.addEventListener("click", e => {
  const add = e.target.closest(".other-add");
  if (add) { addOther(add.closest(".other-box")); return; }
  const chip = e.target.closest(".ochip");
  if (chip) {
    prefs[otherKey[chip.dataset.kind]].splice(Number(chip.dataset.idx), 1);
    renderOthers();
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.classList.contains("other-input")) {
    addOther(e.target.closest(".other-box"));
  }
});
renderOthers();

// ---------- KITCHEN INVENTORY ----------
function renderPantry() {
  document.querySelectorAll(".pantry-box").forEach(box => {
    let html = "";
    categories.forEach(cat => {
      html += `<div class="cat-title">${cat}</div><div class="chips">`;
      ingredients.filter(i => i.cat === cat).forEach(i => {
        html += `<div class="chip pchip ${state.pantry.has(i.id) ? "selected" : ""}" data-id="${i.id}">${i.emoji} ${i.name}</div>`;
      });
      html += `</div>`;
    });
    html += `<div class="cat-title">Other items you have</div><div class="chips">`;
    state.custom.forEach((c, idx) => {
      html += `<div class="chip selected cchip" data-idx="${idx}">${esc(c)} ✕</div>`;
    });
    html += `</div>
      <div class="add-row">
        <input class="custom-input" placeholder="Add an ingredient not listed…" />
        <button class="btn-small custom-add">Add</button>
      </div>`;
    box.innerHTML = html;
  });
  const n = state.pantry.size + state.custom.length;
  document.querySelectorAll(".pantry-count").forEach(el => el.textContent = n ? `(${n} selected)` : "");
}

// Exact-name matching only (so "sweet potato" never becomes "Irish potatoes")
function findIngredient(text) {
  const t = text.toLowerCase().trim().replace(/\s+/g, " ");
  const forms = [t, t.replace(/es$/, ""), t.replace(/s$/, ""), t + "s"];
  return ingredients.find(i => {
    const names = [i.name.toLowerCase(), i.id, ...(i.alias || [])];
    return forms.some(f => names.includes(f));
  });
}

function addCustom(input) {
  const text = input.value.trim();
  if (!text) return;
  const match = findIngredient(text);
  if (match) {
    state.pantry.add(match.id);
    toast(`"${text}" is already in the list as ${match.name}`);
  } else if (state.custom.some(c => c.toLowerCase() === text.toLowerCase())) {
    toast(`"${text}" is already added`);
  } else {
    state.custom.push(text);
    toast(`Added "${text}" to your kitchen`);
  }
  renderPantry();
}

document.addEventListener("click", e => {
  const p = e.target.closest(".pchip");
  if (p) {
    const id = p.dataset.id;
    state.pantry.has(id) ? state.pantry.delete(id) : state.pantry.add(id);
    renderPantry();
    return;
  }
  const c = e.target.closest(".cchip");
  if (c) {
    state.custom.splice(Number(c.dataset.idx), 1);
    renderPantry();
    return;
  }
  const a = e.target.closest(".custom-add");
  if (a) addCustom(a.parentElement.querySelector(".custom-input"));
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.classList.contains("custom-input")) addCustom(e.target);
});
renderPantry();

// ---------- MEAL FILTERING & GOALS ----------
function excludedIds() {
  const ids = new Set();
  for (const a of prefs.allergies) allergyMap[a].forEach(i => ids.add(i));
  for (const d of prefs.dislikes) ids.add(dislikeMap[d]);
  [...prefs.otherAllergies, ...prefs.otherDislikes].forEach(t => {
    const m = findIngredient(t);
    if (m) ids.add(m.id);
  });
  return ids;
}

function allowed(meal) {
  const ids = meal.ing.map(x => x[0]);
  if (prefs.diet.has("Vegetarian") && ids.some(i => meatIds.includes(i))) return false;
  if (prefs.diet.has("Pescatarian") && ids.some(i => landMeatIds.includes(i))) return false;
  const ex = excludedIds();
  if (ids.some(i => ex.has(i))) return false;
  // free-text items we can't match to an ingredient are checked against the meal name
  const name = meal.name.toLowerCase();
  if ([...prefs.otherAllergies, ...prefs.otherDislikes].some(t => t.length >= 3 && name.includes(t.toLowerCase()))) return false;
  return true;
}

const proteinWeight = { beef: 1.5, chicken: 1.5, fish: 1.5, eggs: 1.5, beans: 1, crayfish: 0.5 };
const carbIds = ["rice", "yam", "sweetpotato", "potatoes", "plantain", "garri", "semo", "pasta", "noodles", "bread"];
const vegIds = ["spinach", "okra", "mixveg"];
const oilIds = ["palmoil", "vegoil"];

function proteinScore(m) {
  return m.ing.reduce((s, [id, p]) => s + (proteinWeight[id] || 0) * p, 0);
}
function lightScore(m) {
  let s = 0;
  m.ing.forEach(([id, p]) => {
    if (vegIds.includes(id)) s += 2 * p;
    if (carbIds.includes(id)) s -= p;
    if (oilIds.includes(id)) s -= 2 * p;
  });
  return s + proteinScore(m) * 0.3;
}
// lower = better fit for the user's goal
function goalScore(m) {
  if (prefs.goal === "protein") return -proteinScore(m) * 3;
  if (prefs.goal === "lighter") return -lightScore(m) * 1.5;
  return 0;
}
function goalTag(m) {
  if (prefs.goal === "protein" && proteinScore(m) >= 0.7) return " · 💪 High protein";
  if (prefs.goal === "lighter" && lightScore(m) >= 0.3) return " · 🥗 Lighter";
  return "";
}

function candidates(slot) {
  const pool = meals.filter(m => m.slots.includes(slot) && allowed(m));
  const byCuisine = pool.filter(m => prefs.cuisines.size === 0 || prefs.cuisines.has(m.cuisine));
  return byCuisine.length ? byCuisine : pool;
}
function pantryScore(m) {
  const core = m.ing.filter(([id]) => !ingById[id].staple);
  return core.filter(([id]) => state.pantry.has(id)).length / core.length;
}

// ---------- SHOPPING LIST ENGINE ----------
function buildList(mealIds) {
  const need = {};
  mealIds.forEach(mid => {
    mealById[mid].ing.forEach(([id, packs]) => {
      need[id] = (need[id] || 0) + packs * state.household / 4;
    });
  });
  return Object.keys(need)
    .filter(id => !state.pantry.has(id))
    .map(id => ({ id, qty: Math.max(1, Math.ceil(need[id] - 0.001)) }))
    .sort((a, b) => categories.indexOf(ingById[a.id].cat) - categories.indexOf(ingById[b.id].cat));
}
function haveList(mealIds) {
  const s = new Set();
  mealIds.forEach(mid => mealById[mid].ing.forEach(([id]) => { if (state.pantry.has(id)) s.add(id); }));
  return [...s];
}

function analyse(items) {
  const rows = items.map(({ id, qty }) => {
    const offers = storeOffers(id);
    const b = offers.filter(o => o.stock).sort((x, y) => x.price - y.price)[0];
    return { id, qty, offers, best: b };
  });
  const splitTotal = rows.reduce((s, r) => s + r.best.price * r.qty, 0);
  const storeTotals = state.stores.map(store => {
    let total = 0, missing = 0;
    rows.forEach(r => {
      const o = r.offers.find(x => x.store === store);
      if (o.stock) total += o.price * r.qty;
      else { missing++; total += r.best.price * r.qty; }
    });
    return { store, total, missing };
  });
  const route = {};
  rows.forEach(r => { (route[r.best.store] = route[r.best.store] || []).push(r); });
  return { rows, splitTotal, storeTotals, route };
}

// =====================================================
// SCREEN 3: PLAN MY MEALS
// =====================================================
const budgetInput = document.getElementById("budget");

function planBudget() {
  const amt = Number(budgetInput.value);
  const perDay = state.period === "daily" ? amt : amt / 7;
  return perDay * state.planDays;
}
function planMealIds(plan) {
  return plan.flatMap(d => slots.map(s => d[s]).filter(Boolean));
}
function planTotal(plan) {
  const ids = planMealIds(plan);
  return ids.length ? analyse(buildList(ids)).splitTotal : 0;
}

function generatePlan() {
  const usage = {};
  const plan = [];
  for (let d = 0; d < state.planDays; d++) {
    const day = {};
    slots.forEach(slot => {
      const pool = candidates(slot);
      if (!pool.length) { day[slot] = null; return; }
      const scored = pool.map(m => ({
        m,
        s: (usage[m.id] || 0) * 3 - pantryScore(m) * 2 + goalScore(m) + (day.lunch === m.id ? 5 : 0) + hash(m.id + state.seed + d + slot) * 1.5
      }));
      scored.sort((a, b) => a.s - b.s);
      const pick = scored[0].m;
      usage[pick.id] = (usage[pick.id] || 0) + 1;
      day[slot] = pick.id;
    });
    plan.push(day);
  }
  return optimise(plan, planBudget());
}

// Swap meals for cheaper ones until the shopping list fits the budget (keeps variety and the food goal)
function optimise(plan, budget) {
  let total = planTotal(plan);
  const countOf = id => plan.reduce((n, dy) => n + slots.filter(s => dy[s] === id).length, 0);
  for (let iter = 0; iter < 30 && total > budget; iter++) {
    let bestSwap = null;
    plan.forEach((day, d) => slots.forEach(slot => {
      if (!day[slot]) return;
      const original = day[slot];
      candidates(slot).forEach(m => {
        if (m.id === original || countOf(m.id) >= 4) return;
        if (prefs.goal !== "none" && goalScore(m) > goalScore(mealById[original]) + 1.5) return;
        day[slot] = m.id;
        const t = planTotal(plan);
        if (t < total && (!bestSwap || t < bestSwap.t)) bestSwap = { d, slot, id: m.id, t };
      });
      day[slot] = original;
    }));
    if (!bestSwap) break;
    plan[bestSwap.d][bestSwap.slot] = bestSwap.id;
    total = bestSwap.t;
  }
  return plan;
}

function portionCost(m) {
  let c = 0;
  m.ing.forEach(([id, packs]) => {
    if (!state.pantry.has(id)) c += packs * state.household / 4 * best(id).price;
  });
  return Math.round(c / 50) * 50;
}

document.getElementById("generate-btn").addEventListener("click", () => {
  if (!(Number(budgetInput.value) >= 1000)) return toast("Enter a budget of at least ₦1,000");
  startGeneration();
});
document.getElementById("regen-btn").addEventListener("click", () => {
  state.seed++;
  startGeneration();
});

function startGeneration() {
  showScreen("loading");
  const lt = document.getElementById("loader-text");
  const steps = [
    "Reading your preferences…",
    `Checking prices at ${state.stores.join(", ")}…`,
    "Matching Nigerian meals to your household…",
    "Building your plan…"
  ];
  let i = 0;
  lt.textContent = steps[0];
  const iv = setInterval(() => { i++; if (i < steps.length) lt.textContent = steps[i]; }, 650);
  setTimeout(() => {
    clearInterval(iv);
    state.plan = generatePlan();
    renderPlan();
    showScreen("plan-result");
  }, steps.length * 650);
}

function renderPlan() {
  const plan = state.plan;
  const summary = document.getElementById("plan-summary");
  const daysBox = document.getElementById("plan-days");

  if (!planMealIds(plan).length) {
    summary.innerHTML = "";
    daysBox.innerHTML = `<div class="card center">😕 No meals match all your preferences. Try removing some dislikes or allergies.</div>`;
    return;
  }

  const tags = [
    `${state.household} people`,
    ...(prefs.goal !== "none" ? [goalOptions[prefs.goal]] : []),
    ...prefs.diet,
    ...[...prefs.allergies].map(a => "No " + a),
    ...prefs.otherAllergies.map(a => "No " + a),
    ...[...prefs.dislikes].map(d => "No " + d),
    ...prefs.otherDislikes.map(d => "No " + d),
    ...prefs.cuisines
  ];

  summary.innerHTML = `
    <div class="summary-card">
      <div class="big">${state.planDays === 1 ? "1-day" : state.planDays + "-day"} plan · ${planMealIds(plan).length} meals</div>
      <div class="prefs">Personalised for: ${tags.map(esc).join(" · ")}</div>
      <div class="tip">📖 Tap for the recipe · 🔄 to swap a meal</div>
    </div>`;

  daysBox.innerHTML = plan.map((day, d) => {
    const title = state.planDays === 1 ? "Today" : "Day " + (d + 1) + " · " + dayNames[d % 7];
    const rows = slots.map(slot => {
      const m = day[slot] ? mealById[day[slot]] : null;
      if (!m) return `<div class="meal-row"><div class="meal-info"><div class="slot">${slotLabels[slot]}</div><div class="meal-meta">No matching meal</div></div></div>`;
      return `
        <div class="meal-row">
          <div class="meal-emoji">${m.emoji}</div>
          <div class="meal-info">
            <div class="slot">${slotLabels[slot]}</div>
            <div class="meal-name">${m.name}</div>
            <div class="meal-meta">${m.cuisine} · ≈ ${naira(portionCost(m))}${goalTag(m)}</div>
          </div>
          <div class="actions">
            <button class="swap" data-recipe="${m.id}" title="View recipe">📖</button>
            <button class="swap swap-btn" data-d="${d}" data-slot="${slot}" title="Swap meal">🔄</button>
          </div>
        </div>`;
    }).join("");
    return `<div class="day-card"><div class="day-title">${title}</div>${rows}</div>`;
  }).join("");
}

document.getElementById("plan-days").addEventListener("click", e => {
  const b = e.target.closest(".swap-btn");
  if (!b) return;
  const d = Number(b.dataset.d), slot = b.dataset.slot;
  const pool = candidates(slot);
  if (pool.length < 2) return toast("No other meals match your preferences");
  const idx = pool.findIndex(m => m.id === state.plan[d][slot]);
  state.plan[d][slot] = pool[(idx + 1) % pool.length].id;
  renderPlan();
});

document.getElementById("get-list-btn").addEventListener("click", () => {
  const ids = planMealIds(state.plan);
  if (!ids.length) return toast("Generate a plan first");
  state.shop = {
    title: state.planDays === 1 ? "Today's shopping list" : "Your weekly shopping list",
    items: buildList(ids),
    have: haveList(ids),
    budget: planBudget(),
    mealId: null,
    back: "plan-result"
  };
  renderShopping();
  showScreen("shopping");
});

// =====================================================
// SCREEN 4: WHAT CAN I COOK?
// =====================================================
let cookResultsData = [];

document.getElementById("find-meals").addEventListener("click", () => {
  const out = document.getElementById("cook-results");
  if (state.pantry.size === 0) return toast("Pick at least one ingredient first");

  cookResultsData = meals.filter(allowed).map(m => {
    const core = m.ing.filter(([id]) => !ingById[id].staple);
    const have = core.filter(([id]) => state.pantry.has(id));
    const missing = core.filter(([id]) => !state.pantry.has(id));
    const cost = missing.reduce((s, [id, p]) => s + Math.max(1, Math.ceil(p * state.household / 4)) * best(id).price, 0);
    return { m, pct: have.length / core.length, have, missing, cost };
  })
  .filter(r => r.have.length > 0 && r.pct >= 0.4)
  .sort((a, b) => b.pct - a.pct || a.missing.length - b.missing.length)
  .slice(0, 8);

  if (!cookResultsData.length) {
    out.innerHTML = `<div class="card center">😕 No good matches yet. Try adding more ingredients.</div>`;
    return;
  }

  out.innerHTML = `<h2>${cookResultsData.length} meals you can cook</h2>` + cookResultsData.map((r, i) => `
    <div class="result-card">
      <div class="result-head">
        <div class="meal-emoji">${r.m.emoji}</div>
        <div class="meal-info">
          <div class="meal-name">${r.m.name}</div>
          <div class="meal-meta">${r.m.cuisine} · You have ${r.have.length} of ${r.have.length + r.missing.length} key ingredients</div>
        </div>
      </div>
      <div class="bar"><span style="width:${Math.round(r.pct * 100)}%"></span></div>
      ${r.missing.length === 0
        ? `<div class="ready">✅ You have everything. Ready to cook!</div>
           <button class="btn" data-recipe="${r.m.id}">👩🏽‍🍳 See recipe</button>`
        : `<div class="missing">You still need: ${r.missing.map(([id]) => `<span class="tag">${ingById[id].name}</span>`).join("")}<br>Estimated cost: <strong>${naira(r.cost)}</strong></div>
           <button class="btn" data-list="${i}">🧾 See what to buy</button>
           <button class="btn btn-outline" data-recipe="${r.m.id}">📖 View recipe</button>`}
    </div>`).join("");
});

document.getElementById("cook-results").addEventListener("click", e => {
  const l = e.target.closest("[data-list]");
  if (!l) return;
  const r = cookResultsData[Number(l.dataset.list)];
  state.shop = {
    title: r.m.name,
    items: r.missing.map(([id, p]) => ({ id, qty: Math.max(1, Math.ceil(p * state.household / 4)) })),
    have: r.have.map(([id]) => id),
    budget: null,
    mealId: r.m.id,
    back: "cook"
  };
  renderShopping();
  showScreen("shopping");
});

// =====================================================
// SCREEN 5: SMART SHOPPING LIST
// =====================================================
document.getElementById("shop-back").addEventListener("click", () => showScreen(state.shop ? state.shop.back : "home"));

function renderShopping() {
  const { title, items, have, budget, mealId } = state.shop;
  const box = document.getElementById("shop-content");
  const isMeal = !!mealId;
  const recipeBtn = isMeal ? `<button class="btn btn-outline" data-recipe="${mealId}">📖 View recipe</button>` : "";

  const haveBlock = have && have.length ? `
    <div class="section-title">✅ Already at home</div>
    <div class="chips">${have.map(id => `<div class="chip have">${ingById[id].emoji} ${ingById[id].name}</div>`).join("")}</div>` : "";

  if (!items.length) {
    box.innerHTML = `<h2>${title}</h2>
      <div class="card center">🎉 You already have everything you need!</div>${haveBlock}${recipeBtn}`;
    return;
  }

  const a = analyse(items);
  const byTotal = [...a.storeTotals].sort((x, y) => x.total - y.total);
  const cheapestSingle = byTotal[0];
  const highest = byTotal[byTotal.length - 1];
  const saving = highest.total - a.splitTotal;
  const multi = state.stores.length > 1;
  const maxTotal = highest.total;

  const budgetLine = budget != null
    ? `<div class="saving">${a.splitTotal <= budget
        ? `✅ Within your budget of ${naira(budget)} · ${naira(budget - a.splitTotal)} to spare`
        : `⚠️ ${naira(a.splitTotal - budget)} over your budget of ${naira(budget)}`}</div>` : "";

  const banner = `
    <div class="save-banner">
      <div class="label">${isMeal ? "Total to buy for this meal" : "Total to buy"} · ${items.length} item${items.length > 1 ? "s" : ""}</div>
      <div class="total">${naira(a.splitTotal)}</div>
      ${budgetLine}
      ${multi && saving > 0
        ? `<div class="saving" style="margin-top:8px;">💰 You save ${naira(saving)} by buying each item at its cheapest store, compared with shopping only at ${highest.store}</div>`
        : ""}
    </div>`;

  const groups = Object.keys(a.route).map(store => {
    const rs = a.route[store];
    return { store, rs, sub: rs.reduce((s, r) => s + r.best.price * r.qty, 0) };
  }).sort((x, y) => y.sub - x.sub);

  const route = groups.map((g, i) => `
    <div class="store-block">
      <div class="store-head">
        <div>${groups.length > 1 ? `<div class="stop">Stop ${i + 1}</div>` : ""}🏬 ${g.store}</div>
        <span>${naira(g.sub)}</span>
      </div>
      ${g.rs.map(r => `
        <div class="store-item">
          <span>${ingById[r.id].emoji} <strong>${ingById[r.id].name}</strong><br>
            <span class="hint">${r.qty} × ${ingById[r.id].unit} @ ${naira(r.best.price)}</span></span>
          <strong>${naira(r.best.price * r.qty)}</strong>
        </div>`).join("")}
    </div>`).join("");

  const compare = a.storeTotals.map(s => `
    <div class="cmp-row">
      <div class="cmp-top">
        <span>${s.store}${multi && s.store === cheapestSingle.store ? '<span class="badge">BEST SINGLE STORE</span>' : ""}</span>
        <strong>${naira(s.total)}</strong>
      </div>
      <div class="bar"><span style="width:${Math.round(s.total / maxTotal * 100)}%"></span></div>
      ${s.missing ? `<div class="hint">${s.missing} item${s.missing > 1 ? "s" : ""} out of stock here (bought elsewhere)</div>` : ""}
    </div>`).join("");

  const table = `
    <div class="table-wrap"><table>
      <thead><tr><th>Item</th>${state.stores.map(s => `<th>${s}</th>`).join("")}</tr></thead>
      <tbody>
        ${a.rows.map(r => `
          <tr>
            <td>${ingById[r.id].emoji} ${ingById[r.id].name}<br><span class="hint">${ingById[r.id].unit} × ${r.qty}</span></td>
            ${r.offers.map(o => !o.stock
              ? `<td class="oos">Out of stock</td>`
              : `<td class="${o.store === r.best.store ? "best" : ""}">${naira(o.price)}</td>`).join("")}
          </tr>`).join("")}
      </tbody>
    </table></div>`;

  box.innerHTML = `
    <h2>${isMeal ? "🧾 Shopping list: " + title : title}</h2>
    <p class="sub">For ${state.household} people · prices in ₦ · basic seasonings (cubes, curry, salt) are assumed to be at home${isMeal ? "" : " unless in your kitchen list"}</p>
    ${banner}
    ${haveBlock}
    <div class="section-title">🛒 What to buy and where</div>
    ${route}
    <details class="card" style="margin-top:16px;">
      <summary>📊 Compare prices across stores</summary>
      <div class="section-title" style="margin-top:6px;">Total at each single store</div>
      ${compare}
      <div class="section-title">Price per item</div>
      ${table}
    </details>
    ${recipeBtn}
    <button class="btn btn-whatsapp" id="share-wa">📲 Share list on WhatsApp</button>
    <button class="btn btn-outline" id="checkout-btn">🛍️ Buy through Shopwise</button>`;

  document.getElementById("share-wa").onclick = () => {
    const text = `🛒 Shopwise list${isMeal ? " – " + title : ""}\n\n` + groups.map(g =>
      `🏬 ${g.store} (${naira(g.sub)})\n` + g.rs.map(r => `• ${ingById[r.id].name} (${ingById[r.id].unit}) × ${r.qty}: ${naira(r.best.price * r.qty)}`).join("\n")
    ).join("\n\n") + `\n\nTotal: ${naira(a.splitTotal)}`;
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  };
  document.getElementById("checkout-btn").onclick = () =>
    toast("In the full product, you'd check out directly with partner supermarkets.");
}

// =====================================================
// SCREEN 6: RECIPE
// =====================================================
function fmtAmt(n) {
  const r = Math.round(n * 4) / 4;
  if (r === 0) return "a little";
  const w = Math.floor(r);
  const f = ({ 0: "", 0.25: "¼", 0.5: "½", 0.75: "¾" })[r - w];
  return (w || "") + f;
}

function showRecipe(id, back) {
  const m = mealById[id], r = recipes[id];
  if (!m || !r) return toast("Recipe coming soon");
  state.recipeBack = back || "home";
  const scale = state.household / 4;

  const items = r.items.map(([name, amt, unit]) =>
    amt === null
      ? `<li>${name} <span class="hint">– ${unit}</span></li>`
      : `<li><strong>${fmtAmt(amt * scale)}${unit ? " " + unit : ""}</strong> ${name}</li>`).join("");

  document.getElementById("recipe-content").innerHTML = `
    <div class="recipe-head">
      <div class="meal-emoji">${m.emoji}</div>
      <h2>${m.name}</h2>
      <div class="recipe-meta">
        <span class="pill">⏱️ ${r.time}</span>
        <span class="pill">👥 Serves ${state.household}</span>
        <span class="pill">${m.cuisine}</span>
      </div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:6px;">Ingredients</h3>
      <ul class="ing-list">${items}</ul>
    </div>
    <div class="card">
      <h3 style="margin-bottom:6px;">Method</h3>
      <ol class="steps">${r.steps.map(s => `<li><span>${s}</span></li>`).join("")}</ol>
    </div>`;
  showScreen("recipe");
}
document.getElementById("recipe-back").addEventListener("click", () => showScreen(state.recipeBack));