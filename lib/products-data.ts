export type Product = {
  id: string;
  name: { en: string; ta: string };
  category: "raw" | "forest" | "organic" | "ghee" | "special";
  description: { en: string; ta: string };
  benefits: { en: string[]; ta: string[] };
  packaging: { en: string[]; ta: string[] };
  specs: {
    moisture: string;
    shelfLife: string;
    color: string;
    purity: string;
  };
  image: string;
};

export const productsData: Product[] = [
  {
    id: "raw-honey",
    name: { en: "Raw Honey", ta: "பச்சை தேன் (Raw Honey)" },
    category: "raw",
    description: {
      en: "100% raw honey, completely unpasteurized and unfiltered, retaining all natural pollen, enzymes, and medicinal nutrients straight from the hive.",
      ta: "எந்தவொரு சூடுபடுத்தலோ அல்லது வடிகட்டுதலோ இன்றி, இயற்கையான மகரந்தம் மற்றும் நொதிகள் அப்படியே கொண்ட 100% கச்சாத் தேன்.",
    },
    benefits: {
      en: ["Rich in active enzymes and antioxidants", "Boosts immune system naturally", "Acts as a natural cough suppressant"],
      ta: ["இயற்கை நொதிகள் மற்றும் ஆக்ஸிஜனேற்றிகள் நிறைந்தது", "நோய் எதிர்ப்பு சக்தியை இயற்கையாக அதிகரிக்கும்", "இருமல் மற்றும் தொண்டை வலிக்கு மிகச்சிறந்தது"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar", "1kg Glass Jar", "300kg Food-Grade Drums (Wholesale)"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்", "1 கிலோ கண்ணாடி பாட்டில்", "300 கிலோ உணவுத் தர பேரல்கள் (மொத்த விற்பனை)"],
    },
    specs: {
      moisture: "< 18%",
      shelfLife: "2 Years / 24 Months",
      color: "Light Amber",
      purity: "100% Raw & Certified Adulteration-free",
    },
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "wild-forest-honey",
    name: { en: "Wild Forest Honey", ta: "காட்டுத் தேன்" },
    category: "forest",
    description: {
      en: "Harvested from deep within the Western Ghats forest biosphere, collected by native tribes from wild honeybee colonies nesting on tall trees.",
      ta: "மேற்கு தொடர்ச்சி மலையின் அடர்ந்த காட்டுப்பகுதிகளில் உயர்ந்த மரங்களில் உள்ள தேன்கூடுகளிலிருந்து பழங்குடியினரால் சேகரிக்கப்படும் தேன்.",
    },
    benefits: {
      en: ["Sourced from wild multi-floral nectars", "High therapeutic and mineral value", "Sustainably harvested"],
      ta: ["பலவகை காட்டு மலர்களின் தேன் சாறு கொண்டது", "அதிக கனிமங்கள் மற்றும் மருத்துவ குணங்கள் கொண்டது", "நிலையான முறையில் சேகரிக்கப்பட்டது"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar", "1kg Glass Jar", "35kg Food-grade Carboys"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்", "1 கிலோ கண்ணாடி பாட்டில்", "35 கிலோ கேன்கள்"],
    },
    specs: {
      moisture: "< 18.5%",
      shelfLife: "2 Years",
      color: "Dark Amber",
      purity: "Wild Multi-floral, Organic Grade",
    },
    image: "https://images.unsplash.com/photo-1585137522533-31f14673778d?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "organic-honey",
    name: { en: "Organic Honey", ta: "கரிம தேன் (Organic)" },
    category: "organic",
    description: {
      en: "Certified organic honey produced in strictly controlled apiaries where bees forage only on certified organic pastures and crop lands.",
      ta: "இயற்கை விவசாய நிலங்களில் வளர்க்கப்படும் தேனீ பெட்டிகளில் இருந்து பெறப்படும் சான்றளிக்கப்பட்ட கரிம தேன்.",
    },
    benefits: {
      en: ["Zero chemical residue or pesticides", "Certified organic origin", "Gentle, balanced natural sweetness"],
      ta: ["பூச்சிக்கொல்லி அல்லது இரசாயன எச்சங்கள் இல்லை", "சான்றளிக்கப்பட்ட இயற்கை தயாரிப்பு", "சமச்சீரான இயற்கை இனிப்புச் சுவை"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar", "1kg Glass Jar", "300kg Drums (Export-grade)"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்", "1 கிலோ கண்ணாடி பாட்டில்", "300 கிலோ பேரல்கள் (ஏற்றுமதி தரம்)"],
    },
    specs: {
      moisture: "< 17.5%",
      shelfLife: "24 Months",
      color: "Amber",
      purity: "Certified Organic, Lab Tested for Pesticide Residues",
    },
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "pure-forest-honey",
    name: { en: "Pure Forest Honey", ta: "சுத்தமான வனத் தேன்" },
    category: "forest",
    description: {
      en: "Pure forest honey collected from hives nesting in deciduous and evergreen biomes. High pollen count and mineral rich.",
      ta: "இலைதிர் மற்றும் பசுமைமாறாக் காடுகளிலிருந்து சேகரிக்கப்படும் சுத்தமான வனத் தேன். அதிக மகரந்தம் கொண்டது.",
    },
    benefits: {
      en: ["Increases overall physical energy", "Antifungal and antibacterial compounds", "Supports healthy digestion"],
      ta: ["உடலின் ஆற்றலை மேம்படுத்தும்", "பூஞ்சை காளான் மற்றும் பாக்டீரியா எதிர்ப்புத் திறன்", "நல்ல செரிமானத்திற்கு உதவும்"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar", "1kg Glass Jar", "35kg Carboys"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்", "1 கிலோ கண்ணாடி பாட்டில்", "35 கிலோ கேன்கள்"],
    },
    specs: {
      moisture: "< 18%",
      shelfLife: "2 Years",
      color: "Rich Golden Amber",
      purity: "100% Pure Natural Forest Nectar",
    },
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "kurinji-honey",
    name: { en: "Kurinji Honey", ta: "குறிஞ்சி தேன்" },
    category: "forest",
    description: {
      en: "A rare nectar harvested once in 12 years during the massive bloom of the Strobilanthes kunthiana (Kurinji) flower in the Western Ghats range.",
      ta: "மேற்கு தொடர்ச்சி மலைகளில் 12 ஆண்டுகளுக்கு ஒருமுறை மட்டுமே பூக்கும் நீலக்குறிஞ்சி மலரிலிருந்து சேகரிக்கப்படும் உலகின் மிக அரிய தேன்.",
    },
    benefits: {
      en: ["Extremely rare botanical origin", "Distinct herbal taste and dark complexion", "High active medicinal value"],
      ta: ["மிகவும் அரிய தாவர வம்சாவளி", "தனித்துவமான மூலிகைச் சுவை மற்றும் அடர் தங்க நிறம்", "உயர்ந்த மருத்துவ குணங்கள் வாய்ந்தது"],
    },
    packaging: {
      en: ["200g Hexagonal Premium Jar", "450g Premium Glass Jar"],
      ta: ["200 கிராம் பிரீமியம் ஜாடி", "450 கிராம் பிரீமியம் கண்ணாடி ஜாடி"],
    },
    specs: {
      moisture: "< 19%",
      shelfLife: "3 Years",
      color: "Very Dark Amber with greenish tint",
      purity: "Strobilanthes kunthiana Mono-floral (Verified)",
    },
    image: "https://images.unsplash.com/photo-1619890831007-aa154e3602b2?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "rock-honey",
    name: { en: "Rock Honey", ta: "மலைத்தேன்" },
    category: "forest",
    description: {
      en: "Harvested from wild hives built on steep mountain cliffs. Collected with sheer bravery by tribal honey gatherers.",
      ta: "செங்குத்தான மலைப்பாறைகளில் உள்ள பெரிய தேன்கூடுகளிலிருந்து காட்டு பழங்குடியினரால் ஆபத்தான முறையில் சேகரிக்கப்படும் பாறைத்தேன்.",
    },
    benefits: {
      en: ["Wild multi-floral variety", "Enriched with wild forest minerals", "Unprocessed and raw"],
      ta: ["மலைப்பாறைகளின் பலவகை மலர்களின் சாறு", "இயற்கையான தாதுக்கள் மிகுந்தது", "செயலாக்கப்படாத தூய வடிவம்"],
    },
    packaging: {
      en: ["500g Glass Jar", "1kg Glass Jar", "35kg Carboys"],
      ta: ["500 கிராம் கண்ணாடி பாட்டில்", "1 கிலோ கண்ணாடி பாட்டில்", "35 கிலோ கேன்கள்"],
    },
    specs: {
      moisture: "< 18%",
      shelfLife: "2 Years",
      color: "Deep Brownish Golden",
      purity: "100% Wild Rock Cliffs Honey",
    },
    image: "https://images.unsplash.com/photo-1568644391225-889856f62a4f?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "comb-honey",
    name: { en: "Comb Honey", ta: "தேன்கூடு தேன்" },
    category: "raw",
    description: {
      en: "Sections of honey-filled beeswax comb directly cut from the hive. Edible, chewy, and provides honey in its absolute natural container.",
      ta: "தேன்கூட்டின் மெழுகு அறைகளுடன் கூடிய இயற்கை வடிவம். மென்று சாப்பிடக்கூடியது மற்றும் தேனை அதன் அசல் அமைப்பில் வழங்குகிறது.",
    },
    benefits: {
      en: ["Unprocessed beeswax holds active compounds", "Fun, tactile honeycomb chewing experience", "100% raw state assurance"],
      ta: ["தேன்கூடு மெழுகில் உள்ள ஆரோக்கிய நன்மைகள்", "தேன்கூட்டை மென்று சாப்பிடும் தனித்துவமான சுவை", "எந்தவொரு மனித குறுக்கீடும் இல்லாத வடிவம்"],
    },
    packaging: {
      en: ["250g Sealed Container", "500g Luxury Wooden Box"],
      ta: ["250 கிராம் மூடி சீல் செய்யப்பட்ட பெட்டி", "500 கிராம் ஆடம்பர மரப் பெட்டி"],
    },
    specs: {
      moisture: "Hives native moisture level",
      shelfLife: "18 Months",
      color: "Bright Yellow Comb / Amber Honey",
      purity: "Intact Hives Comb Cut directly",
    },
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "bamboo-honey",
    name: { en: "Bamboo Honey", ta: "மூங்கில் தேன்" },
    category: "forest",
    description: {
      en: "A rare honey harvested from beehives located inside hollow wild bamboo shafts in dense forest zones.",
      ta: "அடர்ந்த வனப்பகுதிகளில் காட்டு மூங்கில் குழாய்களுக்குள் அமைந்துள்ள தேன்கூடுகளிலிருந்து சேகரிக்கப்படும் அரிய வகை தேன்.",
    },
    benefits: {
      en: ["Unique silica mineral enrichment", "Deep herbal and woody aroma", "Traditionally used for respiratory health"],
      ta: ["தனித்துவமான சிலிக்கா தாதுக்கள் நிறைந்தது", "அடர்ந்த மூலிகை மற்றும் மர நறுமணம் கொண்டது", "சுவாச ஆரோக்கியத்திற்கு பாரம்பரியமாகப் பயன்படுத்தப்படுகிறது"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்"],
    },
    specs: {
      moisture: "< 18.2%",
      shelfLife: "2 Years",
      color: "Light Straw Yellow",
      purity: "100% Hollow Bamboo Apiary harvested",
    },
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "bee-pollen",
    name: { en: "Bee Pollen", ta: "தேன் மகரந்தம்" },
    category: "special",
    description: {
      en: "Natural pollen granules collected by bees, packed with protein, free amino acids, vitamins, and minerals. An exceptional superfood supplement.",
      ta: "தேனீக்களால் சேகரிக்கப்படும் இயற்கை மகரந்த துகள்கள். புரதம், அமினோ அமிலங்கள் மற்றும் வைட்டமின்கள் நிறைந்த ஒரு சிறந்த இயற்கை சூப்பர்ஃபுட்.",
    },
    benefits: {
      en: ["High protein and nutrient profile", "Boosts athletic stamina and energy levels", "Acts as an anti-inflammatory agent"],
      ta: ["அதிக புரதம் மற்றும் ஊட்டச்சத்துக்கள் நிறைந்தது", "உடலின் ஆற்றல் மற்றும் சகிப்புத்தன்மையை அதிகரிக்கும்", "ஆரோக்கியத்தை வலுப்படுத்தும் இயற்கை ஊக்கி"],
    },
    packaging: {
      en: ["100g Glass Bottle", "250g Pouch", "25kg Paper Sacks (Bulk)"],
      ta: ["100 கிராம் கண்ணாடி பாட்டில்", "250 கிராம் பவுச்", "25 கிலோ மொத்த விற்பனை மூடைகள்"],
    },
    specs: {
      moisture: "< 8% (Dehydrated naturally)",
      shelfLife: "18 Months",
      color: "Mixed Yellow, Orange, Gold grains",
      purity: "100% Natural Apiary Collected Pollen",
    },
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "honey-wax",
    name: { en: "Honey Wax (Beeswax)", ta: "தேனீ மெழுகு" },
    category: "special",
    description: {
      en: "Pure organic yellow beeswax blocks processed from empty honeycombs. Ideal for cosmetics, lip balms, and natural candles.",
      ta: "வெற்று தேன்கூடுகளிலிருந்து எடுக்கப்படும் தூய்மையான இயற்கை தேனீ மெழுகு. அழகுசாதனப் பொருட்கள் மற்றும் மெழுகுவர்த்தி செய்யப் பயன்படுகிறது.",
    },
    benefits: {
      en: ["100% natural skin protective barrier", "Antibacterial and non-comedogenic", "Locks moisture in skin textures"],
      ta: ["சருமத்தைப் பாதுகாக்கும் 100% இயற்கை அடுக்கு", "பாக்டீரியா எதிர்ப்பு மற்றும் சரும துளைகளை அடைக்காதது", "சரும ஈரப்பதத்தை நீண்ட நேரம் தக்கவைக்கும்"],
    },
    packaging: {
      en: ["250g Blocks", "1kg Blocks", "25kg Carton Boxes (Wholesale)"],
      ta: ["250 கிராம் மெழுகு கட்டி", "1 கிலோ மெழுகு கட்டி", "25 கிலோ அட்டைப் பெட்டிகள்"],
    },
    specs: {
      moisture: "< 0.2%",
      shelfLife: "Indefinite / Under safe storage",
      color: "Golden Yellow blocks",
      purity: "100% Organic Beeswax, Paraffin-free",
    },
    image: "https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "cow-ghee",
    name: { en: "Cow Ghee", ta: "பசு நெய்" },
    category: "ghee",
    description: {
      en: "Pure cow ghee prepared traditionally using the bilona curd churning process. Yields rich granules and a mesmerizing traditional aroma.",
      ta: "நாட்டுப் பசுவின் தயிரைக் கடைந்து பாரம்பரிய முறையில் தயாரிக்கப்படும் மணல் மணலான தூய பசு நெய்.",
    },
    benefits: {
      en: ["Rich in fat-soluble vitamins (A, D, E, K)", "Improves digestion and gut health", "Great source of healthy saturated fats"],
      ta: ["கொழுப்பில் கரையக்கூடிய வைட்டமின்கள் கொண்டது", "செரிமானம் மற்றும் குடல் ஆரோக்கியத்தை மேம்படுத்தும்", "ஆரோக்கியமான கொழுப்புகளின் சிறந்த ஆதாரம்"],
    },
    packaging: {
      en: ["250ml Glass Jar", "500ml Glass Jar", "1L Glass Jar", "15kg Tin Containers"],
      ta: ["250 மி.லி கண்ணாடி பாட்டில்", "500 மி.லி கண்ணாடி பாட்டில்", "1 லிட்டர் கண்ணாடி பாட்டில்", "15 கிலோ தகர டப்பாக்கள்"],
    },
    specs: {
      moisture: "< 0.3%",
      shelfLife: "1 Year / 12 Months",
      color: "Golden Yellow Granular",
      purity: "100% Milk Fat, No Vegetable Fat or Colors",
    },
    image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "natural-essential-oils",
    name: { en: "Natural Essential Oils", ta: "இயற்கை நறுமண எண்ணெய்கள்" },
    category: "special",
    description: {
      en: "100% pure essential oils steam-distilled from local plants, eucalyptus leaves, and lemongrass in the foothills of Western Ghats near Pollachi.",
      ta: "பொள்ளாச்சிக்கு அருகிலுள்ள மேற்கு தொடர்ச்சி மலை அடிவாரத்தில் உள்ள தாவரங்கள் மற்றும் இலைகளில் இருந்து நீராவி வடித்தல் மூலம் பெறப்படும் நறுமண எண்ணெய்கள்.",
    },
    benefits: {
      en: ["Premium grade aromatherapy oils", "Relieves muscle tension and stress", "Natural sanitizing and insect repellent properties"],
      ta: ["உயர்தர அரோமாதெரபி எண்ணெய்கள்", "தசை வலி மற்றும் மன அழுத்தத்தைப் போக்கும்", "இயற்கையான பூச்சி விரட்டி குணங்கள்"],
    },
    packaging: {
      en: ["15ml Dropper Bottle", "50ml Glass Bottle", "1L Aluminium Bottles (Bulk)"],
      ta: ["15 மி.லி துளிசொட்டி பாட்டில்", "50 மி.லி கண்ணாடி பாட்டில்", "1 லிட்டர் அலுமினிய பாட்டில்கள்"],
    },
    specs: {
      moisture: "Nil (100% anhydrous oil)",
      shelfLife: "3 Years",
      color: "Clear / Light yellow tint",
      purity: "100% Steam Distilled Essential Extracts",
    },
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "natural-soaps",
    name: { en: "Honey & Essential Oil Soaps", ta: "தேன் மற்றும் இயற்கை சோப்புகள்" },
    category: "special",
    description: {
      en: "Handmade cold-processed soaps made from pure honey, organic essential oils, and virgin coconut oil. Keeps skin soft and radiant.",
      ta: "தூய தேன், இயற்கை அத்தியாவசிய எண்ணெய்கள் மற்றும் தேங்காய் எண்ணெய் கொண்டு கைமுறையாக குளிர்ந்த முறையில் தயாரிக்கப்படும் இயற்கை சோப்புகள்.",
    },
    benefits: {
      en: ["Moisturizes skin with natural honey humectants", "Chemical and paraben free", "Delightful natural aromatherapy oils"],
      ta: ["தேனின் ஈரப்பதமூட்டும் தன்மையால் சருமத்தை மென்மையாக்கும்", "இரசாயனம் மற்றும் பாரபென் இல்லாதது", "இயற்கையான நறுமண எண்ணெய்கள் கொண்டது"],
    },
    packaging: {
      en: ["100g Paper Bar Wrapper", "Gift Box of 3 Bars"],
      ta: ["100 கிராம் காகித உறை", "3 சோப்புகள் கொண்ட பரிசுப் பெட்டி"],
    },
    specs: {
      moisture: "Cold process soap cured moisture",
      shelfLife: "24 Months",
      color: "Various natural beige/brown hues depending on oil",
      purity: "Free from SLS, Parabens, and Synthetic Perfumes",
    },
    image: "https://images.unsplash.com/photo-1607006342411-17f309b41865?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "honey-amla",
    name: { en: "Honey Amla", ta: "தேன் நெல்லி" },
    category: "special",
    description: {
      en: "Fresh forest gooseberries (Amla) steeped in raw honey, preserving the high vitamin C levels and creating a delicious sweet-tart chew.",
      ta: "வைட்டமின் சி நிறைந்த புதிய காட்டு நெல்லிக்காய்களை தூய தேனில் ஊறவைத்து தயாரிக்கப்படும் சுவையான தேன் நெல்லி.",
    },
    benefits: {
      en: ["Powerhouse of Vitamin C and antioxidants", "Improves skin health and digestion", "Acts as a blood purifier"],
      ta: ["வைட்டமின் சி மற்றும் ஆன்டிஆக்ஸிடன்ட்களின் ஆற்றல் மையம்", "சரும ஆரோக்கியம் மற்றும் செரிமானத்தை மேம்படுத்தும்", "இரத்தத்தை சுத்திகரிக்கும் இயற்கை மூலிகை"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்"],
    },
    specs: {
      moisture: "Standard steeped fruit syrup moisture",
      shelfLife: "12 Months",
      color: "Warm Golden Brown with translucent amla fruits",
      purity: "No chemical food colors or synthetic thickeners",
    },
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "honey-garlic",
    name: { en: "Honey Garlic", ta: "தேன் பூண்டு" },
    category: "special",
    description: {
      en: "Selected mountain garlic cloves fermented naturally in raw wild honey. A powerful ancient remedy for cardiac health and blood pressure.",
      ta: "மலைப் பூண்டு பற்கள் தூய கச்சாத் தேனில் இயற்கையாக ஊறவைக்கப்பட்டு தயாரிக்கப்படும் பாரம்பரிய ஆரோக்கிய கலவை.",
    },
    benefits: {
      en: ["Excellent for cardiovascular health", "Natural antibacterial and immunity booster", "Helps regulate blood pressure"],
      ta: ["இதய ஆரோக்கியத்திற்கு மிகவும் நல்லது", "இயற்கையான பாக்டீரியா எதிர்ப்பு மற்றும் நோய் எதிர்ப்பு சக்தி", "இரத்த அழுத்தத்தை சீராக்க உதவுகிறது"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்"],
    },
    specs: {
      moisture: "Safe fermented moisture balance",
      shelfLife: "18 Months",
      color: "Rich Dark Brown with whole garlic cloves",
      purity: "No artificial flavors or vinegar added",
    },
    image: "https://images.unsplash.com/photo-1608797178974-15b35a61d121?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "honey-with-dry-fruits",
    name: { en: "Honey with Dry Fruits", ta: "உலர் பழங்கள் தேன்" },
    category: "special",
    description: {
      en: "A premium energy blend containing almonds, cashews, pistachios, and walnuts soaked in rich, high-quality organic honey.",
      ta: "பாதாம், முந்திரி, பிஸ்தா மற்றும் அக்ரூட் போன்ற உலர் பருப்புகளை தூய கரிம தேனில் ஊறவைத்து தயாரிக்கப்படும் சத்துக்கள் நிறைந்த பிரீமியம் கலவை.",
    },
    benefits: {
      en: ["Instant healthy energy booster", "Rich source of proteins and healthy fats", "Great for children and active adults"],
      ta: ["உடனடி ஆரோக்கியமான ஆற்றல் பூஸ்டர்", "புரதங்கள் மற்றும் ஆரோக்கியமான கொழுப்புகளின் சிறந்த மூலம்", "குழந்தைகள் மற்றும் விளையாட்டு வீரர்களுக்கு ஏற்றது"],
    },
    packaging: {
      en: ["350g Premium Glass Jar", "700g Premium Glass Jar"],
      ta: ["350 கிராம் பிரீமியம் கண்ணாடி பாட்டில்", "700 கிராம் பிரீமியம் கண்ணாடி பாட்டில்"],
    },
    specs: {
      moisture: "< 18% base honey",
      shelfLife: "12 Months",
      color: "Golden Amber packed with nuts",
      purity: "100% Premium nuts and organic honey only",
    },
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "honey-with-fig",
    name: { en: "Honey with Fig", ta: "அத்திப்பழ தேன்" },
    category: "special",
    description: {
      en: "Delicious organic Turkish figs soaked and fermented gently in raw honey. Yields high dietary fiber and iron content.",
      ta: "அத்திப்பழங்களை தூய கச்சாத் தேனில் ஊறவைத்து மெதுவாக நொதிக்க வைத்து தயாரிக்கப்படும் இரும்புச்சத்து நிறைந்த ஆரோக்கியத் தேன்.",
    },
    benefits: {
      en: ["Rich in dietary fiber and essential minerals", "Improves hemoglobin count and energy", "Relieves digestive sluggishness"],
      ta: ["நார்ச்சத்து மற்றும் அத்தியாவசிய தாதுக்கள் நிறைந்தது", "ஹீமோகுளோபின் அளவு மற்றும் ஆற்றலை மேம்படுத்தும்", "மலச்சிக்கல் மற்றும் செரிமானக் கோளாறுகளைப் போக்கும்"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்"],
    },
    specs: {
      moisture: "Steeped fruit syrup density",
      shelfLife: "12 Months",
      color: "Dark Amber with whole soft figs",
      purity: "100% natural, no synthetic colors or sugars",
    },
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "honey-with-flaxseed",
    name: { en: "Honey with Flaxseed", ta: "ஆளிவிதை தேன்" },
    category: "special",
    description: {
      en: "Roasted organic flaxseeds blended in raw honey, yielding a rich crunchy superfood loaded with Omega-3 fatty acids.",
      ta: "வறுக்கப்பட்ட கரிம ஆளிவிதைகள் கச்சாத் தேனில் கலக்கப்பட்டு தயாரிக்கப்படும் ஒமேகா-3 கொழுப்பு அமிலங்கள் நிறைந்த சூப்பர்ஃபுட்.",
    },
    benefits: {
      en: ["High Omega-3 and dietary lignans source", "Supports cardiovascular fitness", "Promotes glowing skin and hair"],
      ta: ["அதிக ஒமேகா-3 மற்றும் லிக்னான் சத்துக்கள் கொண்டது", "இதய ஆரோக்கியத்தை மேம்படுத்தும்", "பளபளப்பான சருமம் மற்றும் முடி வளர்ச்சிக்கு உதவும்"],
    },
    packaging: {
      en: ["250g Glass Jar", "500g Glass Jar"],
      ta: ["250 கிராம் கண்ணாடி பாட்டில்", "500 கிராம் கண்ணாடி பாட்டில்"],
    },
    specs: {
      moisture: "< 18% base honey",
      shelfLife: "12 Months",
      color: "Amber with floating crunchy brown seeds",
      purity: "Roasted organic flaxseeds and pure raw honey only",
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600",
  },
];
