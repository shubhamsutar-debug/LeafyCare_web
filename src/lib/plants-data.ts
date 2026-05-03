// Plant database for LeafyCare

export interface PlantData {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  description: string;
  careLevel: string;
  sunlight: string;
  watering: string;
}

export const plantsDatabase: PlantData[] = [
  {
    id: "1",
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8c76ea2?w=600&h=400&fit=crop&auto=format",
    description: "Succulent with healing properties, easy to care for",
    careLevel: "Easy",
    sunlight: "Bright, indirect",
    watering: "Low"
  },
  {
    id: "2",
    name: "Snake Plant",
    scientificName: "Sansevieria trifasciata",
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=600&h=400&fit=crop&auto=format",
    description: "Hardy plant that purifies air, tolerates neglect",
    careLevel: "Easy",
    sunlight: "Low to bright",
    watering: "Low"
  },
  {
    id: "3",
    name: "Monstera",
    scientificName: "Monstera deliciosa",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop&auto=format",
    description: "Tropical plant with iconic split leaves",
    careLevel: "Moderate",
    sunlight: "Bright, indirect",
    watering: "Moderate"
  },
  {
    id: "4",
    name: "Pothos",
    scientificName: "Epipremnum aureum",
    image: "https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=600&h=400&fit=crop&auto=format",
    description: "Trailing vine plant, excellent for beginners",
    careLevel: "Easy",
    sunlight: "Low to medium",
    watering: "Moderate"
  },
  {
    id: "5",
    name: "Peace Lily",
    scientificName: "Spathiphyllum",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&h=400&fit=crop&auto=format",
    description: "Beautiful white flowers, air purifying",
    careLevel: "Easy",
    sunlight: "Low to medium",
    watering: "Moderate"
  },
  {
    id: "6",
    name: "Spider Plant",
    scientificName: "Chlorophytum comosum",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format",
    description: "Adaptable plant with arching leaves",
    careLevel: "Easy",
    sunlight: "Bright, indirect",
    watering: "Moderate"
  },
  {
    id: "7",
    name: "Rubber Plant",
    scientificName: "Ficus elastica",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&h=400&fit=crop&auto=format",
    description: "Large glossy leaves, air purifying",
    careLevel: "Moderate",
    sunlight: "Bright, indirect",
    watering: "Moderate"
  },
  {
    id: "8",
    name: "ZZ Plant",
    scientificName: "Zamioculcas zamiifolia",
    image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600&h=400&fit=crop&auto=format",
    description: "Extremely drought tolerant, glossy leaves",
    careLevel: "Easy",
    sunlight: "Low to bright",
    watering: "Low"
  },
  {
    id: "9",
    name: "Fiddle Leaf Fig",
    scientificName: "Ficus lyrata",
    image: "https://images.unsplash.com/photo-1508022713622-df2d8fb7b4cd?w=600&h=400&fit=crop&auto=format",
    description: "Large violin-shaped leaves, statement plant",
    careLevel: "Moderate",
    sunlight: "Bright, indirect",
    watering: "Moderate"
  },
  {
    id: "10",
    name: "Chinese Money Plant",
    scientificName: "Pilea peperomioides",
    image: "https://images.unsplash.com/photo-1525058863061-aa2e31cd9f2f?w=600&h=400&fit=crop&auto=format",
    description: "Round coin-like leaves, easy propagation",
    careLevel: "Easy",
    sunlight: "Bright, indirect",
    watering: "Moderate"
  },
  {
    id: "11",
    name: "Boston Fern",
    scientificName: "Nephrolepis exaltata",
    image: "https://images.unsplash.com/photo-1597305877032-0668b3c6413a?w=600&h=400&fit=crop&auto=format",
    description: "Lush feathery fronds, loves humidity",
    careLevel: "Moderate",
    sunlight: "Indirect",
    watering: "High"
  },
  {
    id: "12",
    name: "Jade Plant",
    scientificName: "Crassula ovata",
    image: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=600&h=400&fit=crop&auto=format",
    description: "Succulent with thick oval leaves",
    careLevel: "Easy",
    sunlight: "Bright",
    watering: "Low"
  },
  {
    id: "13",
    name: "Philodendron",
    scientificName: "Philodendron hederaceum",
    image: "https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?w=600&h=400&fit=crop&auto=format",
    description: "Heart-shaped leaves, easy to grow",
    careLevel: "Easy",
    sunlight: "Low to bright",
    watering: "Moderate"
  },
  {
    id: "14",
    name: "English Ivy",
    scientificName: "Hedera helix",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop&auto=format",
    description: "Classic trailing vine, air purifying",
    careLevel: "Easy",
    sunlight: "Medium",
    watering: "Moderate"
  },
  {
    id: "15",
    name: "Dracaena",
    scientificName: "Dracaena marginata",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&h=400&fit=crop&auto=format",
    description: "Spiky leaves, slow-growing tree",
    careLevel: "Easy",
    sunlight: "Low to bright",
    watering: "Low"
  },
  {
    id: "16",
    name: "Lavender",
    scientificName: "Lavandula",
    image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600&h=400&fit=crop&auto=format",
    description: "Fragrant purple flowers, calming scent",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "17",
    name: "Basil",
    scientificName: "Ocimum basilicum",
    image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=600&h=400&fit=crop&auto=format",
    description: "Culinary herb with aromatic leaves",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "18",
    name: "Rosemary",
    scientificName: "Salvia rosmarinus",
    image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=600&h=400&fit=crop&auto=format",
    description: "Woody herb with needle-like leaves",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "19",
    name: "African Violet",
    scientificName: "Saintpaulia",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=600&h=400&fit=crop&auto=format",
    description: "Compact plant with velvety flowers",
    careLevel: "Moderate",
    sunlight: "Bright, indirect",
    watering: "Moderate"
  },
  {
    id: "20",
    name: "Orchid",
    scientificName: "Phalaenopsis",
    image: "https://images.unsplash.com/photo-1566907225472-514215c9e6e4?w=600&h=400&fit=crop&auto=format",
    description: "Elegant flowers, requires special care",
    careLevel: "Advanced",
    sunlight: "Bright, indirect",
    watering: "Low"
  },
  {
    id: "21",
    name: "Cactus",
    scientificName: "Cactaceae",
    image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=600&h=400&fit=crop&auto=format",
    description: "Desert plant with spines, very low maintenance",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Very low"
  },
  {
    id: "22",
    name: "Succulents Mix",
    scientificName: "Various",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=400&fit=crop&auto=format",
    description: "Variety of small water-storing plants",
    careLevel: "Easy",
    sunlight: "Bright",
    watering: "Low"
  },
  {
    id: "23",
    name: "Bird of Paradise",
    scientificName: "Strelitzia reginae",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=600&h=400&fit=crop&auto=format",
    description: "Tropical plant with orange flowers",
    careLevel: "Moderate",
    sunlight: "Bright",
    watering: "Moderate"
  },
  {
    id: "24",
    name: "Calathea",
    scientificName: "Calathea ornata",
    image: "https://images.unsplash.com/photo-1614594895304-fe7116ac3b33?w=600&h=400&fit=crop&auto=format",
    description: "Decorative leaves with unique patterns",
    careLevel: "Advanced",
    sunlight: "Low to medium",
    watering: "High"
  },
  {
    id: "25",
    name: "String of Hearts",
    scientificName: "Ceropegia woodii",
    image: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=600&h=400&fit=crop&auto=format",
    description: "Trailing succulent with heart-shaped leaves",
    careLevel: "Easy",
    sunlight: "Bright, indirect",
    watering: "Low"
  },

  // ── Indian household plants ──
  {
    id: "26",
    name: "Tulsi (Holy Basil)",
    scientificName: "Ocimum tenuiflorum",
    image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=600&h=400&fit=crop&auto=format",
    description: "Sacred herb in every Indian home, medicinal and aromatic",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "27",
    name: "Neem",
    scientificName: "Azadirachta indica",
    image: "https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?w=600&h=400&fit=crop&auto=format",
    description: "Traditional medicinal tree with antibacterial properties",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "28",
    name: "Curry Leaf",
    scientificName: "Murraya koenigii",
    image: "https://images.unsplash.com/photo-1599598425947-5202edd56bdb?w=600&h=400&fit=crop&auto=format",
    description: "Essential kitchen herb used daily in Indian cooking",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "29",
    name: "Marigold",
    scientificName: "Tagetes erecta",
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&h=400&fit=crop&auto=format",
    description: "Bright orange-yellow flowers used in puja and festivals",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "30",
    name: "Hibiscus",
    scientificName: "Hibiscus rosa-sinensis",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&h=400&fit=crop&auto=format",
    description: "Vibrant red flowers, used in hair care and worship",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "31",
    name: "Jasmine",
    scientificName: "Jasminum sambac",
    image: "https://images.unsplash.com/photo-1587530309786-5d5a4f9f7e3e?w=600&h=400&fit=crop&auto=format",
    description: "Intensely fragrant white flowers, used in garlands",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "32",
    name: "Money Plant",
    scientificName: "Epipremnum aureum",
    image: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=600&h=400&fit=crop&auto=format",
    description: "Believed to bring good luck and prosperity, very common indoors",
    careLevel: "Easy",
    sunlight: "Low to medium",
    watering: "Low"
  },
  {
    id: "33",
    name: "Ashwagandha",
    scientificName: "Withania somnifera",
    image: "https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=600&h=400&fit=crop&auto=format",
    description: "Ayurvedic medicinal shrub grown in home gardens",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "34",
    name: "Banana Plant",
    scientificName: "Musa acuminata",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&h=400&fit=crop&auto=format",
    description: "Large tropical plant, auspicious in Indian culture",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "High"
  },
  {
    id: "35",
    name: "Bougainvillea",
    scientificName: "Bougainvillea spectabilis",
    image: "https://images.unsplash.com/photo-1596438459194-f275f413d6ff?w=600&h=400&fit=crop&auto=format",
    description: "Stunning magenta bracts, thrives on Indian balconies",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "36",
    name: "Areca Palm",
    scientificName: "Dypsis lutescens",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop&auto=format",
    description: "Popular indoor palm, excellent air purifier",
    careLevel: "Moderate",
    sunlight: "Bright, indirect",
    watering: "Moderate"
  },
  {
    id: "37",
    name: "Croton",
    scientificName: "Codiaeum variegatum",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=600&h=400&fit=crop&auto=format",
    description: "Multicolored bold leaves, popular in Indian gardens",
    careLevel: "Moderate",
    sunlight: "Bright",
    watering: "Moderate"
  },
  {
    id: "38",
    name: "Coriander",
    scientificName: "Coriandrum sativum",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&h=400&fit=crop&auto=format",
    description: "Essential kitchen herb grown on windowsills across India",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "39",
    name: "Mint",
    scientificName: "Mentha spicata",
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=600&h=400&fit=crop&auto=format",
    description: "Refreshing herb used in chutneys, drinks and cooking",
    careLevel: "Easy",
    sunlight: "Partial sun",
    watering: "High"
  },
  {
    id: "40",
    name: "Fenugreek (Methi)",
    scientificName: "Trigonella foenum-graecum",
    image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&h=400&fit=crop&auto=format",
    description: "Widely grown herb, leaves and seeds used in Indian cuisine",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "41",
    name: "Champa (Plumeria)",
    scientificName: "Plumeria rubra",
    image: "https://images.unsplash.com/photo-1596438459194-f275f413d6ff?w=600&h=400&fit=crop&auto=format",
    description: "Fragrant temple flowers in white, yellow and pink",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "42",
    name: "Brahmi",
    scientificName: "Bacopa monnieri",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format",
    description: "Ayurvedic herb known for memory and brain health",
    careLevel: "Easy",
    sunlight: "Partial sun",
    watering: "High"
  },
  {
    id: "43",
    name: "Drumstick (Moringa)",
    scientificName: "Moringa oleifera",
    image: "https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?w=600&h=400&fit=crop&auto=format",
    description: "Superfood tree with highly nutritious leaves and pods",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "44",
    name: "Parijat (Night Jasmine)",
    scientificName: "Nyctanthes arbor-tristis",
    image: "https://images.unsplash.com/photo-1587530309786-5d5a4f9f7e3e?w=600&h=400&fit=crop&auto=format",
    description: "Sacred tree with fragrant white flowers that bloom at night",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "45",
    name: "Lemon Tree",
    scientificName: "Citrus limon",
    image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=600&h=400&fit=crop&auto=format",
    description: "Dwarf lemon trees grown in pots on Indian terraces",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "46",
    name: "Sadabahar (Periwinkle)",
    scientificName: "Catharanthus roseus",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=600&h=400&fit=crop&auto=format",
    description: "Hardy flowering plant in pink and white, blooms year-round",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Low"
  },
  {
    id: "47",
    name: "Bamboo",
    scientificName: "Bambusoideae",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600&h=400&fit=crop&auto=format",
    description: "Lucky bamboo kept indoors for positive energy and decor",
    careLevel: "Easy",
    sunlight: "Low to medium",
    watering: "Moderate"
  },
  {
    id: "48",
    name: "Aparajita (Butterfly Pea)",
    scientificName: "Clitoria ternatea",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&h=400&fit=crop&auto=format",
    description: "Vivid blue flowers, used in Ayurveda and natural dyes",
    careLevel: "Easy",
    sunlight: "Full sun",
    watering: "Moderate"
  },
  {
    id: "49",
    name: "Giloy (Guduchi)",
    scientificName: "Tinospora cordifolia",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop&auto=format",
    description: "Immunity-boosting Ayurvedic climber, widely grown at home",
    careLevel: "Easy",
    sunlight: "Partial sun",
    watering: "Moderate"
  },
  {
    id: "50",
    name: "Rose",
    scientificName: "Rosa indica",
    image: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&h=400&fit=crop&auto=format",
    description: "Classic fragrant flower grown in every Indian garden",
    careLevel: "Moderate",
    sunlight: "Full sun",
    watering: "Moderate"
  }
];
