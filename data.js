const SPECIES_DATA = [
  {
    id: "orangutan-kalimantan",
    emoji: "🦧",
    name: "Orangutan Kalimantan",
    latin: "Pongo pygmaeus",
    category: "mammal",
    status: "critical",
    statusLabel: { id: "Kritis", en: "Critical" },
    location: { lat: 0.9619, lng: 114.5548 },
    description: {
      id: "Orangutan Kalimantan adalah primata besar endemik pulau Kalimantan. Nama 'orangutan' berasal dari bahasa Melayu yang berarti 'manusia hutan'. Mereka berbagi 97% DNA dengan manusia. Populasinya terus menurun drastis akibat deforestasi dan alih fungsi lahan menjadi perkebunan sawit.",
      en: "The Bornean orangutan is a large primate endemic to the island of Borneo. The name 'orangutan' comes from Malay meaning 'person of the forest'. They share 97% of DNA with humans. Their population is rapidly declining due to deforestation and conversion of land to palm oil plantations."
    },
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Mammalia",
      order: "Primates",
      family: "Hominidae",
      genus: "Pongo",
      species: "Pongo pygmaeus"
    },
    threats: [
      { icon: "🌲", title: "Deforestation", desc: { id: "Penebangan hutan untuk perkebunan sawit menghancurkan habitat.", en: "Forest clearing for palm oil destroys natural habitat." } },
      { icon: "🔥", title: "Forest Fire", desc: { id: "Kebakaran hutan yang sering terjadi di Kalimantan.", en: "Frequent forest fires devastate large habitat areas." } },
      { icon: "🎯", title: "Poaching", desc: { id: "Diburu untuk diperdagangkan sebagai hewan peliharaan ilegal.", en: "Hunted and traded illegally as exotic pets." } },
      { icon: "🏗️", title: "Habitat Fragmentation", desc: { id: "Pembangunan infrastruktur memecah habitat menjadi pulau kecil.", en: "Infrastructure development fragments habitat into isolated patches." } }
    ]
  },
  {
    id: "harimau-sumatera",
    emoji: "🐅",
    name: "Harimau Sumatera",
    latin: "Panthera tigris sumatrae",
    category: "mammal",
    status: "critical",
    statusLabel: { id: "Kritis", en: "Critical" },
    location: { lat: -0.5897, lng: 101.3431 },
    description: {
      id: "Harimau Sumatera adalah satu-satunya subspesies harimau yang tersisa di Indonesia. Populasinya diperkirakan kurang dari 400 ekor di alam liar. Mereka adalah predator puncak yang menjaga keseimbangan ekosistem hutan Sumatera.",
      en: "The Sumatran tiger is the only remaining tiger subspecies in Indonesia. Their population is estimated at fewer than 400 individuals in the wild. They are apex predators that maintain the balance of Sumatra's forest ecosystem."
    },
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Mammalia",
      order: "Carnivora",
      family: "Felidae",
      genus: "Panthera",
      species: "Panthera tigris sumatrae"
    },
    threats: [
      { icon: "🌲", title: "Deforestation", desc: { id: "Hutan Sumatera hilang dengan kecepatan yang mengkhawatirkan.", en: "Sumatra's forests are disappearing at an alarming rate." } },
      { icon: "🎯", title: "Poaching", desc: { id: "Diburu untuk kulit, tulang, dan organ tubuh.", en: "Hunted for skin, bones, and body parts for illegal trade." } },
      { icon: "⚔️", title: "Human Conflict", desc: { id: "Konflik dengan manusia saat harimau memasuki lahan pertanian.", en: "Conflict with humans when tigers enter agricultural land." } },
      { icon: "🏗️", title: "Habitat Loss", desc: { id: "Konversi hutan menjadi lahan pertanian dan perkebunan.", en: "Forest conversion to farmland and plantations." } }
    ]
  },
  {
    id: "rafflesia-arnoldii",
    emoji: "🌺",
    name: "Rafflesia arnoldii",
    latin: "Rafflesia arnoldii",
    category: "plant",
    status: "vulnerable",
    statusLabel: { id: "Rentan", en: "Vulnerable" },
    location: { lat: -3.7928, lng: 102.2608 },
    description: {
      id: "Rafflesia arnoldii adalah bunga terbesar di dunia, dengan diameter bisa mencapai 1 meter dan berat hingga 10 kg. Ia adalah parasit tanpa daun, batang, maupun akar — hanya muncul sebagai bunga dari inangnya. Hanya ditemukan di hutan hujan Sumatera.",
      en: "Rafflesia arnoldii is the world's largest flower, reaching up to 1 meter in diameter and weighing up to 10 kg. It is a parasite with no leaves, stem, or roots — appearing only as a flower from its host plant. Found only in Sumatra's rainforests."
    },
    taxonomy: {
      kingdom: "Plantae",
      phylum: "Magnoliophyta",
      class: "Magnoliopsida",
      order: "Malpighiales",
      family: "Rafflesiaceae",
      genus: "Rafflesia",
      species: "Rafflesia arnoldii"
    },
    threats: [
      { icon: "🌲", title: "Deforestation", desc: { id: "Bergantung pada hutan hujan yang utuh untuk bertahan hidup.", en: "Depends on intact rainforest to survive." } },
      { icon: "👣", title: "Human Disturbance", desc: { id: "Wisatawan yang tidak bertanggung jawab merusak bunga yang sedang mekar.", en: "Irresponsible tourists damage blooming flowers." } },
      { icon: "🌡️", title: "Climate Change", desc: { id: "Perubahan iklim mengganggu siklus hidup inang dan parasit.", en: "Climate change disrupts the life cycle of host and parasite." } },
      { icon: "🧪", title: "Illegal Collection", desc: { id: "Dipetik untuk dijual sebagai tanaman hias atau obat tradisional.", en: "Picked to be sold as ornamental plants or traditional medicine." } }
    ]
  },
  {
    id: "elang-jawa",
    emoji: "🦅",
    name: "Elang Jawa",
    latin: "Nisaetus bartelsi",
    category: "bird",
    status: "critical",
    statusLabel: { id: "Kritis", en: "Critical" },
    location: { lat: -7.6145, lng: 110.7122 },
    description: {
      id: "Elang Jawa adalah raptor endemik Pulau Jawa yang diyakini menjadi inspirasi lambang negara Garuda Pancasila. Ia adalah predator puncak hutan pegunungan Jawa. Habitatnya terus menyusut seiring dengan konversi hutan menjadi lahan pertanian.",
      en: "The Javan hawk-eagle is a raptor endemic to Java, believed to be the inspiration for the national emblem Garuda Pancasila. It is the apex predator of Java's montane forests, whose habitat continues to shrink due to forest conversion."
    },
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Aves",
      order: "Accipitriformes",
      family: "Accipitridae",
      genus: "Nisaetus",
      species: "Nisaetus bartelsi"
    },
    threats: [
      { icon: "🌲", title: "Deforestation", desc: { id: "Hutan pegunungan Jawa terus berkurang setiap tahunnya.", en: "Java's montane forests continue to shrink every year." } },
      { icon: "🎯", title: "Poaching", desc: { id: "Ditangkap untuk dipelihara karena penampilannya yang gagah.", en: "Captured to be kept as pets due to its majestic appearance." } },
      { icon: "👥", title: "Overpopulation", desc: { id: "Pulau Jawa adalah pulau terpadat di dunia, menekan habitat.", en: "Java is the world's most densely populated island, pressuring habitat." } },
      { icon: "🏗️", title: "Habitat Loss", desc: { id: "Alih fungsi hutan menjadi lahan pertanian dan permukiman.", en: "Forest conversion to farmland and settlements." } }
    ]
  },
  {
    id: "komodo",
    emoji: "🦎",
    name: "Komodo",
    latin: "Varanus komodoensis",
    category: "reptile",
    status: "critical",
    statusLabel: { id: "Kritis", en: "Critical" },
    location: { lat: -8.5500, lng: 119.4800 },
    description: {
      id: "Komodo adalah kadal terbesar di dunia, bisa mencapai panjang 3 meter dan berat 70 kg. Ia adalah predator puncak di pulau-pulau kecil di Nusa Tenggara Timur. Air liurnya mengandung bakteri mematikan dan racun antikoagulan.",
      en: "The Komodo dragon is the world's largest lizard, reaching 3 meters in length and 70 kg in weight. It is the apex predator on small islands in East Nusa Tenggara. Its saliva contains deadly bacteria and anticoagulant venom."
    },
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Reptilia",
      order: "Squamata",
      family: "Varanidae",
      genus: "Varanus",
      species: "Varanus komodoensis"
    },
    threats: [
      { icon: "🌡️", title: "Climate Change", desc: { id: "Kenaikan permukaan laut mengancam pulau-pulau habitat komodo.", en: "Rising sea levels threaten the islands where komodos live." } },
      { icon: "🎯", title: "Poaching", desc: { id: "Diperdagangkan secara ilegal ke kolektor reptil internasional.", en: "Illegally traded to international reptile collectors." } },
      { icon: "🦌", title: "Prey Decline", desc: { id: "Penurunan populasi mangsa akibat perburuan oleh manusia.", en: "Decline in prey population due to human hunting." } },
      { icon: "🏖️", title: "Tourism Pressure", desc: { id: "Tekanan wisata yang tidak terkelola mengganggu perilaku alami.", en: "Unmanaged tourism pressure disrupts natural behavior." } }
    ]
  },
  {
    id: "cendrawasih",
    emoji: "🐦",
    name: "Cendrawasih Kuning",
    latin: "Paradisaea minor",
    category: "bird",
    status: "vulnerable",
    statusLabel: { id: "Rentan", en: "Vulnerable" },
    location: { lat: -5.8656, lng: 134.6551 },
    description: {
      id: "Cendrawasih Kuning atau Lesser Bird-of-Paradise adalah salah satu burung paling indah di dunia, endemik Papua. Bulu emasnya yang panjang menjadikannya target perburuan selama berabad-abad. Kini dilindungi penuh oleh hukum Indonesia.",
      en: "The Lesser Bird-of-Paradise is one of the world's most beautiful birds, endemic to Papua. Its long golden plumes made it a hunting target for centuries. It is now fully protected under Indonesian law."
    },
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Aves",
      order: "Passeriformes",
      family: "Paradisaeidae",
      genus: "Paradisaea",
      species: "Paradisaea minor"
    },
    threats: [
      { icon: "🎯", title: "Poaching", desc: { id: "Diburu selama berabad-abad untuk bulunya yang indah.", en: "Hunted for centuries for its beautiful plumes." } },
      { icon: "🌲", title: "Deforestation", desc: { id: "Hutan Papua mulai terancam oleh ekspansi perkebunan.", en: "Papua's forests are increasingly threatened by plantation expansion." } },
      { icon: "🌡️", title: "Climate Change", desc: { id: "Perubahan iklim mengubah pola berbunga pohon inang.", en: "Climate change alters the flowering patterns of host trees." } },
      { icon: "🏘️", title: "Habitat Encroachment", desc: { id: "Perluasan permukiman manusia ke kawasan hutan.", en: "Human settlement expansion into forest areas." } }
    ]
  },
  {
    id: "badak-sumatera",
    emoji: "🦏",
    name: "Badak Sumatera",
    latin: "Dicerorhinus sumatrensis",
    category: "mammal",
    status: "critical",
    statusLabel: { id: "Kritis", en: "Critical" },
    location: { lat: 4.6097, lng: 117.8997 },
    description: {
      id: "Badak Sumatera adalah badak terkecil di dunia dan satu-satunya badak Asia yang memiliki dua cula. Populasinya diperkirakan kurang dari 80 ekor, menjadikannya salah satu mamalia paling terancam punah di bumi. Upaya penangkaran intensif sedang dilakukan di Sabah dan Sumatera.",
      en: "The Sumatran rhinoceros is the world's smallest rhino and the only Asian rhino with two horns. Its population is estimated at fewer than 80 individuals, making it one of the most endangered mammals on Earth. Intensive captive breeding efforts are underway in Sabah and Sumatra."
    },
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Chordata",
      class: "Mammalia",
      order: "Perissodactyla",
      family: "Rhinocerotidae",
      genus: "Dicerorhinus",
      species: "Dicerorhinus sumatrensis"
    },
    threats: [
      { icon: "🎯", title: "Poaching", desc: { id: "Diburu untuk culanya yang bernilai sangat tinggi di pasar gelap.", en: "Poached for its horn which is highly valued on the black market." } },
      { icon: "🌲", title: "Deforestation", desc: { id: "Habitat hutan terus menyusut akibat konversi lahan.", en: "Forest habitat continues to shrink due to land conversion." } },
      { icon: "💔", title: "Low Reproduction", desc: { id: "Tingkat reproduksi yang sangat rendah mempersulit pemulihan populasi.", en: "Very low reproduction rate makes population recovery extremely difficult." } },
      { icon: "🏝️", title: "Isolation", desc: { id: "Populasi yang terisolasi menyebabkan inbreeding dan penurunan genetik.", en: "Isolated populations cause inbreeding and genetic decline." } }
    ]
  }
];