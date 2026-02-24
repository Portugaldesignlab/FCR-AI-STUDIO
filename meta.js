/* ═══════════════════════════════════════════════════════════════
   DESIGN ATLAS — META EXTENSION
   Adds: city/flag/company, automotive designers, Portugal Heritage
   Loaded AFTER data.js so it can extend DESIGNERS array
   ═══════════════════════════════════════════════════════════════ */

// ── Override world dimensions for larger, well-spaced canvas ────
WORLD_W = 11200;
WORLD_H = 7800;
PX_PER_YEAR = 56; // wider horizontal spacing → less card overlap

// ── Update lane Y positions for better spacing ───────────────────
// (re-assign to reduce vertical crowding between lanes)
LANES[0].y = 680;   // origins
LANES[1].y = 1560;  // usa
LANES[2].y = 2500;  // europe
LANES[3].y = 3380;  // nordic
LANES[4].y = 4220;  // italy (now explicitly Italian + automotive)
LANES[4].label = 'Italy · Automotive Design';
LANES[5].y = 5120;  // iberia
LANES[6].y = 6050;  // asia

// ── DESIGNER_META: city, country, flag, company for every designer
const DESIGNER_META = {
    101: { city: 'London', country: 'United Kingdom', flag: '🇬🇧', company: 'Morris & Co.' },
    102: { city: 'Glasgow/London', country: 'United Kingdom', flag: '🇬🇧', company: 'Mintons · Hukin & Heath' },
    103: { city: 'Paris', country: 'France', flag: '🇫🇷', company: 'École Guérin · Art Nouveau Bing' },
    104: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Tiffany Studios' },
    201: { city: 'Chicago', country: 'USA', flag: '🇺🇸', company: 'Adler & Sullivan' },
    202: { city: 'Chicago · Scottsdale', country: 'USA', flag: '🇺🇸', company: 'Taliesin Fellowship' },
    203: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Norman Bel Geddes Inc.' },
    204: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Walter Dorwin Teague Associates' },
    205: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Russel Wright Inc.' },
    206: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Raymond Loewy Associates' },
    207: { city: 'Venice, CA', country: 'USA', flag: '🇺🇸', company: 'Herman Miller · Vitra' },
    208: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Herman Miller' },
    209: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Henry Dreyfuss Associates · AT&T' },
    210: { city: 'New York', country: 'USA', flag: '🇺🇸', company: 'Knoll International' },
    211: { city: 'New Canaan, CT', country: 'USA', flag: '🇺🇸', company: 'IBM · Noyes Associates' },
    212: { city: 'Bloomfield Hills, MI', country: 'USA', flag: '🇺🇸', company: 'Knoll · TWA' },
    213: { city: 'San Francisco', country: 'UK / USA', flag: '🇬🇧', company: 'Apple Inc.' },
    214: { city: 'Detroit', country: 'USA', flag: '🇺🇸', company: 'General Motors Design' },
    215: { city: 'Auburn, IN', country: 'USA', flag: '🇺🇸', company: 'Cord Corporation · GM' },
    301: { city: 'Berlin', country: 'Germany', flag: '🇩🇪', company: 'AEG' },
    302: { city: 'Weimar · Cambridge', country: 'Germany', flag: '🇩🇪', company: 'Bauhaus · Harvard GSD' },
    303: { city: 'Dessau · New York', country: 'Hungary', flag: '🇩🇪', company: 'Knoll · Breuer Associates' },
    304: { city: 'Paris', country: 'Switzerland', flag: '🇫🇷', company: 'Atelier Le Corbusier · Cassina' },
    305: { city: 'Berlin · Chicago', country: 'Germany', flag: '🇩🇪', company: 'IIT · Knoll' },
    306: { city: 'Paris', country: 'Ireland', flag: '🇮🇪', company: 'Atelier Jean Désert' },
    307: { city: 'Utrecht', country: 'Netherlands', flag: '🇳🇱', company: 'Metz & Co. · De Stijl' },
    308: { city: 'Paris', country: 'France', flag: '🇫🇷', company: 'Cassina · Atelier Le Corbusier' },
    309: { city: 'Kronberg', country: 'Germany', flag: '🇩🇪', company: 'Braun AG · Vitsœ' },
    401: { city: 'Copenhagen', country: 'Denmark', flag: '🇩🇰', company: 'Louis Poulsen' },
    402: { city: 'Helsinki', country: 'Finland', flag: '🇫🇮', company: 'Artek · Iittala' },
    403: { city: 'Copenhagen', country: 'Denmark', flag: '🇩🇰', company: 'Fritz Hansen · Stelton' },
    404: { city: 'Copenhagen', country: 'Denmark', flag: '🇩🇰', company: 'Carl Hansen & Søn · PP Møbler' },
    405: { city: 'Basel', country: 'Denmark', flag: '🇩🇰', company: 'Verner Panton Design · Vitra' },
    406: { city: 'Helsinki', country: 'Finland', flag: '🇫🇮', company: 'Marimekko' },
    501: { city: 'Milan', country: 'Italy', flag: '🇮🇹', company: 'Domus · Cassina · Ideal Standard' },
    502: { city: 'Milan', country: 'Italy', flag: '🇮🇹', company: 'Flos · Zanotta · Gavina' },
    503: { city: 'Milan', country: 'Italy', flag: '🇮🇹', company: 'Kartell · Bayer · O-Luce' },
    504: { city: 'Milan', country: 'Italy', flag: '🇮🇹', company: 'Olivetti · Memphis Group' },
    505: { city: 'Milan', country: 'Italy', flag: '🇮🇹', company: 'Cassina · Artemide · De Padova' },
    506: { city: 'Milan', country: 'Italy', flag: '🇮🇹', company: 'Olivetti · Cassina · B&B Italia' },
    507: { city: 'Turin', country: 'Italy', flag: '🇮🇹', company: 'Carrozzeria Pininfarina' },
    508: { city: 'Turin', country: 'Italy', flag: '🇮🇹', company: 'Italdesign · Volkswagen · Fiat' },
    509: { city: 'Turin', country: 'Italy', flag: '🇮🇹', company: 'Bertone · Lamborghini · Renault' },
    601: { city: 'Barcelona', country: 'Spain', flag: '🇪🇸', company: 'Coderch & Valls' },
    602: { city: 'Barcelona', country: 'Spain', flag: '🇪🇸', company: 'ADI-FAD · André Ricard Studio' },
    603: { city: 'Barcelona', country: 'Spain', flag: '🇪🇸', company: 'Tramo · BD Barcelona' },
    604: { city: 'Barcelona', country: 'Spain/Argentina', flag: '🇪🇸', company: 'Jorge Pensi Design Studio' },
    605: { city: 'Lisbon', country: 'Portugal', flag: '🇵🇹', company: 'ESBAL · TAP Air Portugal' },
    606: { city: 'Porto', country: 'Portugal', flag: '🇵🇹', company: 'Álvaro Siza Vieira Arquitectos' },
    607: { city: 'Lisbon', country: 'Portugal', flag: '🇵🇹', company: 'IADE · CP Comboios de Portugal' },
    701: { city: 'Ahmedabad', country: 'India', flag: '🇮🇳', company: 'HCP Design · Council of Architecture' },
    702: { city: 'Mumbai', country: 'India', flag: '🇮🇳', company: 'Charles Correa Associates' },
    703: { city: 'New Delhi', country: 'India', flag: '🇮🇳', company: 'Asian Heritage Foundation' },
    704: { city: 'Ahmedabad', country: 'India', flag: '🇮🇳', company: 'National Institute of Design' },
    705: { city: 'Singapore', country: 'Singapore', flag: '🇸🇬', company: 'Lim Associates Architects' },
    706: { city: 'Singapore', country: 'Singapore', flag: '🇸🇬', company: 'AA Asia · William Lim Associates' },
    707: { city: 'Kuala Lumpur', country: 'Malaysia', flag: '🇲🇾', company: 'T.R. Hamzah & Yeang Sdn. Bhd.' },
    708: { city: 'Kuala Lumpur', country: 'Malaysia', flag: '🇲🇾', company: 'Hijjas Kasturi Associates' },
    709: { city: 'Singapore', country: 'Singapore', flag: '🇸🇬', company: 'Ministry of Design (MOD)' },
};

// ── NEW AUTOMOTIVE DESIGNERS ─────────────────────────────────────
DESIGNERS.push(
    {
        id: 214, name: "Harley Earl", born: 1893, died: 1969, peakYear: 1955, lane: 'usa',
        emoji: "🚗", tagline: "Father of automotive styling; invented the concept car and the tail fin",
        nationality: "American", categories: ["automotive", "industrial"],
        quote: "You can design a car so that every time you get in it, it's a relief — you know you're special.",
        bio: "Harley Earl was the first VP of Design in American corporate history, spending 31 years as head of General Motors' Art and Color Section (later Design Staff). He invented the concept car with the Buick Y-Job (1938), popularised chrome, tail fins, and two-tone paint, and created the Chevrolet Corvette (1953). His Hollywood roots gave GM's cars a theatrical, cinematic glamour that defined postwar American aspirational culture.",
        works: [{ name: "Chevrolet Corvette", year: "1953", icon: "🏎️" }, { name: "Buick Y-Job Concept", year: "1938", icon: "🚗" }, { name: "Cadillac Eldorado", year: "1953", icon: "✨" }],
        influenced: [215]
    },
    {
        id: 215, name: "Gordon Buehrig", born: 1904, died: 1990, peakYear: 1936, lane: 'usa',
        emoji: "🏅", tagline: "Cord 810; most beautiful American car — coffin nose & hidden headlamps",
        nationality: "American", categories: ["automotive", "industrial"],
        quote: "Design should be so good it needs no decoration.",
        bio: "Gordon Buehrig designed the Cord 810/812 (1936) — widely called the most beautiful American car ever made — with its coffin-nose hood, pontoon fenders, and retractable headlights operated by hand cranks, all years before any competitor attempted them. The Auburn Speedster (1935) was equally radical. He worked at GM, Buick, and Duesenberg before producing his masterpiece at age 31.",
        works: [{ name: "Cord 810/812", year: "1936", icon: "🏅" }, { name: "Auburn Speedster", year: "1935", icon: "💨" }, { name: "Duesenberg SJ", year: "1932", icon: "🚗" }],
        influenced: [214]
    },
    {
        id: 507, name: "Battista Pininfarina", born: 1893, died: 1966, peakYear: 1952, lane: 'italy',
        emoji: "🏎️", tagline: "Ferrari's eternal sculptor; coachbuilding → industrial design dynasty",
        nationality: "Italian", categories: ["automotive", "industrial"],
        quote: "A car must be beautiful because it must be good.",
        bio: "Battista 'Pinin' Farina founded Carrozzeria Pininfarina in Turin in 1930, creating the most celebrated automotive coachbuilding house in history. His partnership with Ferrari — begun in 1952 — defined the look of the prancing horse for generations. The Cisitalia 202 (1947) is the only car in MoMA's permanent collection, acquired as a design masterpiece.",
        works: [{ name: "Cisitalia 202", year: "1947", icon: "🏎️" }, { name: "Ferrari 250 GT", year: "1954", icon: "🔴" }, { name: "Alfa Romeo Duetto", year: "1966", icon: "🌊" }],
        influenced: [508]
    },
    {
        id: 508, name: "Giorgetto Giugiaro", born: 1938, died: null, peakYear: 1974, lane: 'italy',
        emoji: "🚙", tagline: "VW Golf, Fiat Panda — Car Designer of the Century",
        nationality: "Italian", categories: ["automotive", "industrial"],
        quote: "Design is the synthesis of a thousand details.",
        bio: "Giorgetto Giugiaro founded Italdesign in Turin in 1968 and designed more cars in volume production than any designer in history. The Volkswagen Golf Mk1 (1974) created an entire vehicle segment still dominant today; the Fiat Panda (1980) brought modernist economy to the masses. In 1999 he was voted Car Designer of the Century by a global expert jury. He also designed cameras (Nikon F3), watches, and pasta shapes.",
        works: [{ name: "Volkswagen Golf Mk1", year: "1974", icon: "🚙" }, { name: "Fiat Panda", year: "1980", icon: "🚗" }, { name: "BMW M1", year: "1978", icon: "🏎️" }],
        influenced: [509]
    },
    {
        id: 509, name: "Marcello Gandini", born: 1938, died: 2024, peakYear: 1972, lane: 'italy',
        emoji: "🔺", tagline: "Lamborghini Countach; the wedge that defined the supercar forever",
        nationality: "Italian", categories: ["automotive"],
        quote: "A car must provoke a reaction. Indifference is the only failure.",
        bio: "Marcello Gandini joined Bertone at 27 and immediately designed the Lamborghini Miura (1966) — the world's first mid-engined supercar — before following it with the iconic Countach (1974), whose radical low wedge shape and scissor doors defined the 'supercar' visual archetype for 50 years. His range extended to the prosaic: the Citroën BX, Renault 5, and Lancia Stratos proved genius has no market limit.",
        works: [{ name: "Lamborghini Countach", year: "1974", icon: "🔺" }, { name: "Lamborghini Miura", year: "1966", icon: "🏎️" }, { name: "Lancia Stratos", year: "1971", icon: "⚡" }],
        influenced: []
    }
);

// Add automotive influence connections
INFLUENCES.push(
    [507, 508], [508, 509],
    [214, 215], [203, 214],
    [206, 214]
);

// ── PORTUGAL HERITAGE DATA ───────────────────────────────────────
var PORTUGAL_HERITAGE = [
    {
        id: 'ph1', name: "The Portuguese Caravel", yearRange: "1415–1460", year: 1440,
        emoji: "⛵", category: "Naval Engineering · Product Design",
        tagline: "The ship that made history — world's first high-performance ocean-going vessel",
        quote: "Portugal launched the world into discovery. The caravel was the instrument.",
        bio: "The Portuguese caravel was arguably history's most consequential product design — a radical three-masted hull combining lateen and square sails that allowed sailing against prevailing winds, enabling true oceanic navigation. Developed at Prince Henry's Sagres school by unnamed Portuguese shipwrights, it carried Vasco da Gama to India (1498), Pedro Álvares Cabral to Brazil (1500), and Bartolomeu Dias around the Cape of Good Hope (1488).",
        impact: "Enabled the Age of Discoveries; template for Western oceanic exploration for 200 years.",
        designers: ["Anonymous Portuguese Shipwrights · Sagres Naval School"],
        companies: ["Casa da Índia · Crown of Portugal · Ordem de Cristo"]
    },
    {
        id: 'ph2', name: "Manueline Ornament", yearRange: "1490–1521", year: 1500,
        emoji: "🌊", category: "Architecture · Applied Arts · National Style",
        tagline: "Stone frozen mid-ocean — the world's first globalised decorative vocabulary",
        quote: "We built in stone what the sea gave us in wonder.",
        bio: "Manueline (Portuguese Late Gothic) flourished under King Manuel I, integrating maritime motifs — ropes, coral, armillary spheres, the Cross of Christ — into architectural stonework. The Jerónimos Monastery (1502) and the Tower of Belém (1519) are its supreme expressions. It is the world's first truly global design vocabulary, absorbing Moorish, Indian, Flemish, and Brazilian influences absorbed through trade and conquest.",
        impact: "UNESCO World Heritage masterworks; first globally influenced design style in history.",
        designers: ["Diogo Boitac · João de Castilho · Francisco de Arruda"],
        companies: ["Ordem de Cristo · Crown of Portugal"]
    },
    {
        id: 'ph3', name: "Azulejo Tile Tradition", yearRange: "1584–present", year: 1650,
        emoji: "🔷", category: "Applied Arts · Ceramics · Public Design",
        tagline: "Blue painted tiles — Portugal's most enduring design export",
        quote: "Silence is blue and tile-deep.",
        bio: "Portugal's azulejo tradition — initially imported from Moorish Spain, then domesticated and reinvented — became one of the country's most enduring design contributions. From 17th-century blue-and-white narrative panels to 20th-century modernist experiments by Maria Keil, azulejos defined Portuguese interior and urban space. The practice of tiling entire building facades (introduced c.1700) is unique to Portugal and Brazil.",
        impact: "Defining Portuguese public art form; exported to Brazil, Macau, Goa, and Angola.",
        designers: ["Gabriel del Barco · Bartolomeu Antunes · António de Oliveira Bernardes"],
        companies: ["Real Fábrica do Rato · Viúva Lamego · Sant'Anna"]
    },
    {
        id: 'ph4', name: "Colonial & Pombaline Design", yearRange: "1550–1780", year: 1720,
        emoji: "🪑", category: "Furniture · Urban Planning · Applied Craft",
        tagline: "Cadeira de sola, Goa ivory furniture, and the world's first planned city rebuild",
        quote: "The chair carries the mark of every trade route Portugal opened.",
        bio: "Portuguese colonial furniture — particularly the Cadeira de Sola leather chair and Goan teak-and-ivory pieces — synthesised European forms with Indian, Chinese, and African materials. The Pombaline style, imposed after the 1755 Lisbon earthquake, created a rationalised, modular architectural standard that prefigures modern urban planning. Marquis of Pombal's reconstruction of Lisbon was the world's first planned modular urban design program.",
        impact: "Spread Portuguese design idioms to Brazil, India, Macau, Mozambique, Cape Verde.",
        designers: ["Escola de Évora · Mestre Teodósio de Frias · Eugénio dos Santos (Pombal)"],
        companies: ["Companhia Geral do Grão-Pará · Casa do Risco (Pombaline planning office)"]
    },
    {
        id: 'ph5', name: "Rafael Bordalo Pinheiro", yearRange: "1846–1905", year: 1884,
        emoji: "🐸", category: "Ceramics · Graphic Design · Satire",
        tagline: "Faience caricature; Zé Povinho — satire made permanent in clay",
        quote: "I sculpt what I cannot say in words.",
        bio: "Rafael Bordalo Pinheiro was Portugal's greatest satirical illustrator and one of its most important ceramic artists, whose Caldas da Rainha workshop pioneered naturalistic faience — cabbage-leaf dishes, frog figurines, and the classic 'Zé Povinho' common-man figure. His workshop is still active today. He also shaped Portuguese graphic culture through his irreverent illustrated magazines A Paródia and Pontos nos ii.",
        impact: "Founded ceramic design tradition still in production; defined Portuguese caricature tradition.",
        designers: ["Rafael Bordalo Pinheiro"],
        companies: ["Fábrica de Faianças das Caldas da Rainha · Museu Bordalo Pinheiro"]
    },
    {
        id: 'ph6', name: "Maria Keil — Metro Tiles", yearRange: "1957–1972", year: 1960,
        emoji: "🚇", category: "Applied Arts · Public Design · Graphic",
        tagline: "Lisbon Metro azulejos; modernism made public and permanent",
        quote: "I worked with tiles as I would with any other material — but the medium demanded truth.",
        bio: "Maria Keil designed the azulejo panels for Lisbon's original metro stations (1957–1972), applying modernist sensibility to Portugal's most historic craft. Her geometric, abstract compositions transformed public transit into a continuous moving gallery, launching the Lisbon Metro art programme — now considered one of the world's finest integrated public art systems. She was also a prolific illustrator and graphic designer.",
        impact: "Established Lisbon Metro as a global model for public art; 13 station panels still in place.",
        designers: ["Maria Keil do Amaral"],
        companies: ["Metropolitano de Lisboa · Viúva Lamego"]
    },
    {
        id: 'ph7', name: "Daciano da Costa", yearRange: "1930–2005", year: 1965,
        emoji: "✈️", category: "Industrial Design · Furniture · Education",
        tagline: "Father of Portuguese industrial design; trained a generation under dictatorship",
        quote: "Design is a dialogue between man and his environment.",
        bio: "Daciano da Costa was the first Portuguese designer to systematically practice and teach industrial design as a discipline. Working through the Estado Novo restrictive era, he created modernist furniture and interiors for TAP airline and public institutions. As a professor at ESBAL for 35 years, he trained essentially every significant Portuguese designer of the late 20th century, founding an indigenous design culture.",
        impact: "Founded Portuguese industrial design education; every major Portuguese designer traces roots to his teaching.",
        designers: ["Daciano da Costa"],
        companies: ["TAP Air Portugal · ESBAL · Metalúrgica da Longra"]
    },
    {
        id: 'ph8', name: "Álvaro Siza — Porto School", yearRange: "1963–present", year: 1985,
        emoji: "🏛️", category: "Architecture · Furniture · Urban Design",
        tagline: "Pritzker Prize; the Porto School transformed Portugal's global design image",
        quote: "Architects don't invent anything; they transform reality.",
        bio: "Álvaro Siza Vieira won the Pritzker Prize in 1992 and established the Porto School of Architecture as a globally recognised movement. His architecture — rooted in the landscape, climate, and material culture of Portugal — is quietly radical. His reconstruction of Lisbon's Chiado district after the 1988 fire and the Serralves Museum (1999) cemented Portugal as a design nation. He pioneered Portuguese design's international reputation post-1974 Revolution.",
        impact: "Gave Portugal its global design voice; inspired an entire generation of Portuguese and foreign architects.",
        designers: ["Álvaro Siza Vieira · Eduardo Souto de Moura · Fernando Távora"],
        companies: ["Álvaro Siza Vieira Arquitectos · Vitra · BD Barcelona"]
    },
    {
        id: 'ph9', name: "Expo '98 Lisbon Design", yearRange: "1996–1998", year: 1997,
        emoji: "🌍", category: "Industrial · Graphic · Urban Design",
        tagline: "World Exposition as national design statement",
        quote: "A river can dream. Lisbon proved it.",
        bio: "The 1998 World Exposition in Lisbon — themed 'The Oceans, a Heritage for the Future' — was Portugal's most ambitious design project since the Discoveries, transforming 5km of derelict Tagus waterfront into a new urban district. Portuguese designers across every discipline — pavilions, wayfinding, graphic identity, product design — contributed to a unified national showcase. The Oriente Station by Santiago Calatrava and Portugal Pavilion by Siza became icons.",
        impact: "Regenerated Lisbon's waterfront into Parque das Nações; showcased Portuguese design internationally.",
        designers: ["Álvaro Siza · Santiago Calatrava · João Luís Carrilho da Graça"],
        companies: ["Parque Expo 98 SA · Republic of Portugal"]
    },
    {
        id: 'ph10', name: "Contemporary Portugal Design", yearRange: "2000–present", year: 2010,
        emoji: "🔮", category: "Industrial · Digital · Fashion · Ceramics",
        tagline: "Portugal's contemporary design renaissance; cork, tiles, and global studios",
        quote: "We design from the edge of Europe — which is also the beginning of the world.",
        bio: "21st-century Portugal has produced a vibrant design scene: José Levy in fashion, Henrique Cayatte in graphic design, Pedrita studio in ceramics, and firms like Experimenta Design (founded 1999) that positioned Lisbon as a European design capital. Portugal's material heritage — cork, wool, ceramic, linen — has become a sustainable luxury asset. The Alentejo design scene and Bordallo Pinheiro revival represent craft-meeting-contemporary at its finest.",
        impact: "Positioned Portugal as a European design destination; cork exported globally as a premium design material.",
        designers: ["Henrique Cayatte · José Levy · Pedro Silva Dias · Pedrita Studio"],
        companies: ["Experimenta Design · Vista Alegre · Bordallo Pinheiro · Cork Supply Group"]
    }
];
