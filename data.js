/* ═══════════════════════════════════════════════════════════════
   DESIGN ATLAS — DATA : Designers across Centuries & Regions
   ═══════════════════════════════════════════════════════════════ */

// ── WORLD CONFIG ────────────────────────────────────────────────
const WORLD_W = 9200;
const WORLD_H = 5800;
const YEAR_ORIGIN = 1840;
const BASE_X = 380;
const PX_PER_YEAR = 46;

function yearToX(year) {
    return BASE_X + (year - YEAR_ORIGIN) * PX_PER_YEAR;
}

// ── LANES  (each is a horizontal timeline at a fixed Y) ─────────
const LANES = [
    { id: 'origins', label: 'Origins · 19th Century', flag: '⚗️', color: '#a78bfa', y: 650 },
    { id: 'usa', label: 'United States of America', flag: '🇺🇸', color: '#f87171', y: 1480 },
    { id: 'europe', label: 'Europe · UK · France · Germany', flag: '🇪🇺', color: '#60a5fa', y: 2250 },
    { id: 'nordic', label: 'Scandinavia · Nordic', flag: '❄️', color: '#22d3ee', y: 3020 },
    { id: 'italy', label: 'Italy · Iberian Peninsula', flag: '🇮🇹', color: '#fbbf24', y: 3750 },
    { id: 'iberia', label: 'Spain · Portugal', flag: '🌊', color: '#34d399', y: 4450 },
    { id: 'asia', label: 'India · Malaysia · Singapore', flag: '🌏', color: '#fb923c', y: 5180 },
];

// ── DESIGNERS ────────────────────────────────────────────────────
// Each designer: id, name, born, died, peakYear, lane, emoji,
//   tagline, nationality, categories, quote, bio, works[], influenced[]
// side is auto-computed (alternating) unless overridden.

const DESIGNERS = [

    /* ════════════════════ ORIGINS (19th century) ══════════════════ */
    {
        id: 101, name: "William Morris", born: 1834, died: 1896, peakYear: 1878, lane: 'origins',
        emoji: "🌿", tagline: "Father of Arts & Crafts; handcraft against industrialism",
        nationality: "British", categories: ["craft", "modernism"],
        quote: "Have nothing in your houses that you do not know to be useful or believe to be beautiful.",
        bio: "William Morris founded the Arts & Crafts movement as a direct rebellion against soulless Victorian mass production, championing fine handcraft in wallpapers, textiles, and furniture through his firm Morris & Co. His Red House (1859) and richly patterned Strawberry Thief textile became icons of the movement. Morris proved that beauty and usefulness need not be separate, planting the seed for every reforming design school that followed.",
        works: [{ name: "Red House", year: "1859", icon: "🏠" }, { name: "Strawberry Thief", year: "1883", icon: "🌿" }, { name: "Kelmscott Press", year: "1891", icon: "📚" }],
        influenced: [201, 301, 302]
    },
    {
        id: 102, name: "Christopher Dresser", born: 1834, died: 1904, peakYear: 1872, lane: 'origins',
        emoji: "🫙", tagline: "Britain's first professional industrial designer; radical functionalism",
        nationality: "British", categories: ["industrial", "craft"],
        quote: "Fitness for purpose is the first law of ornament.",
        bio: "Christopher Dresser is regarded as the first true industrial designer, working across ceramics, glass, metalwork, and textiles a full century before 'industrial design' became a recognised profession. His angular, pared-back metalwork — toast racks, teapots, claret jugs — anticipated 20th-century modernism by decades. He was also among the earliest Western designers to study Japanese design seriously, bringing its principles back to British manufacturing.",
        works: [{ name: "Clutha Glass Vases", year: "1885", icon: "🫙" }, { name: "Toast Rack", year: "1878", icon: "🔧" }, { name: "Silver Teapot", year: "1881", icon: "🍵" }],
        influenced: [301, 401]
    },
    {
        id: 103, name: "Eugène Grasset", born: 1845, died: 1917, peakYear: 1890, lane: 'origins',
        emoji: "🌸", tagline: "Art Nouveau poster master; Swiss typographer and illustrator",
        nationality: "Swiss–French", categories: ["graphic", "craft"],
        quote: "Design should be as natural as a flower unfolding.",
        bio: "Eugène Grasset was one of the central figures of European Art Nouveau, pioneering the integration of flat organic forms and rich colour into graphic design, posters, and typefaces. His 'Grasset' typeface (1898) and his influential 1905 manual 'La Plante et ses Applications Ornementales' shaped a generation of designers in France and beyond. His work is a bridge between 19th-century ornamentalism and the poster typography of the 20th century.",
        works: [{ name: "Morphine Poster", year: "1897", icon: "🌸" }, { name: "Grasset Typeface", year: "1898", icon: "🔤" }, { name: "Vittel Poster", year: "1895", icon: "💧" }],
        influenced: [303, 304]
    },
    {
        id: 104, name: "Louis Comfort Tiffany", born: 1848, died: 1933, peakYear: 1895, lane: 'origins',
        emoji: "🪟", tagline: "Stained glass master; luxury Americana at the turn of the century",
        nationality: "American", categories: ["craft", "furniture"],
        quote: "Color is to the eye what music is to the ear.",
        bio: "Louis Comfort Tiffany transformed American decorative arts by applying Art Nouveau sensibilities to glasswork, lamps, and interior design. His Favrile art glass and the iconic Tiffany lamp — with its leaded stained-glass shade — became the defining luxury object of the Gilded Age. Tiffany Studios created interiors for the White House and Mark Twain's home, cementing his status as America's supreme decorator.",
        works: [{ name: "Tiffany Lamp", year: "1893", icon: "🪔" }, { name: "White House Redecoration", year: "1882", icon: "🏛️" }, { name: "Favrile Glass", year: "1895", icon: "🪟" }],
        influenced: [201]
    },

    /* ════════════════════ USA ══════════════════════════════════ */
    {
        id: 201, name: "Louis Sullivan", born: 1856, died: 1924, peakYear: 1890, lane: 'usa',
        emoji: "🏢", tagline: "Father of the skyscraper; 'form follows function'",
        nationality: "American", categories: ["modernism", "industrial"],
        quote: "Form follows function — that has been misunderstood. Form and function should be one.",
        bio: "Louis Sullivan coined the phrase 'form follows function' and created the vocabulary of the American skyscraper, designing soaring steel-frame buildings adorned with intricate organic ornament — a paradox that defined his genius. His Wainwright Building and Guaranty Building demonstrated that tall commercial structures could be architecturally noble. His protégé Frank Lloyd Wright carried his ideas into the next century.",
        works: [{ name: "Wainwright Building", year: "1891", icon: "🏢" }, { name: "Guaranty Building", year: "1895", icon: "🏛️" }, { name: "Carson Pirie Scott Store", year: "1904", icon: "🏪" }],
        influenced: [202]
    },
    {
        id: 202, name: "Frank Lloyd Wright", born: 1867, died: 1959, peakYear: 1910, lane: 'usa',
        emoji: "🏡", tagline: "Organic architecture; Prairie Houses and Fallingwater",
        nationality: "American", categories: ["modernism", "furniture"],
        quote: "The mother art is architecture. Without an architecture of our own we have no soul of our own civilization.",
        bio: "Frank Lloyd Wright invented the American Prairie style — low, horizontal houses with open floor plans that grew naturally from the landscape — and went on to design some of the most celebrated buildings of the 20th century, including Fallingwater (1935) and the Guggenheim Museum (1959). His furniture, always designed as part of a unified whole with his architecture, established the idea of the Total Work of Art in American design. He practiced for 70 years, producing over 1,000 works.",
        works: [{ name: "Fallingwater", year: "1935", icon: "💦" }, { name: "Guggenheim Museum", year: "1959", icon: "🌀" }, { name: "Usonian Furniture", year: "1936", icon: "🪑" }],
        influenced: [207, 208]
    },
    {
        id: 203, name: "Norman Bel Geddes", born: 1893, died: 1958, peakYear: 1934, lane: 'usa',
        emoji: "🚀", tagline: "Prophet of streamlining; Futurama at the 1939 World's Fair",
        nationality: "American", categories: ["industrial", "automotive"],
        quote: "Every generation laughs at the old fashions but follows religiously the new.",
        bio: "Norman Bel Geddes was the visionary showman of American industrial design, introducing the streamlined teardrop aesthetic to everything from cars and ocean liners to radios and stage sets. His 'Futurama' installation at the 1939 New York World's Fair — imagining America's highway future — attracted 25 million visitors and became the most influential design exhibition of the century. He published 'Horizons' (1932), the manifesto of streamline design.",
        works: [{ name: "Futurama Exhibit", year: "1939", icon: "🔮" }, { name: "Model 1 Radio", year: "1928", icon: "📻" }, { name: "Aerial Restaurant", year: "1929", icon: "🍽️" }],
        influenced: [206, 217]
    },
    {
        id: 204, name: "Walter Dorwin Teague", born: 1883, died: 1960, peakYear: 1936, lane: 'usa',
        emoji: "📷", tagline: "'Dean of Industrial Design'; Kodak Brownie, Boeing interiors",
        nationality: "American", categories: ["industrial", "graphic"],
        quote: "Good design is the most potent sales force an article can have.",
        bio: "Walter Dorwin Teague was among the first four industrial designers to establish independent studios in America. His 45-year relationship with Kodak produced a string of beloved cameras including the Baby Brownie and the Kodak 35; he also designed Boeing aircraft interiors, Texaco service stations, and the National Cash Register. Teague was a founding member of the Industrial Designers Society of America and its first president.",
        works: [{ name: "Kodak Baby Brownie", year: "1934", icon: "📷" }, { name: "Texaco Stations", year: "1936", icon: "⛽" }, { name: "Boeing 707 Interior", year: "1958", icon: "✈️" }],
        influenced: [206, 207]
    },
    {
        id: 205, name: "Russel Wright", born: 1904, died: 1976, peakYear: 1939, lane: 'usa',
        emoji: "🍽️", tagline: "American Modern; organic forms for everyday dining",
        nationality: "American", categories: ["industrial", "craft"],
        quote: "Good design can make everyday things beautiful.",
        bio: "Russel Wright's 'American Modern' dinnerware collection (1939) — biomorphic, earth-toned ceramic forms — became one of the best-selling dinnerware lines in American history and introduced organic modernism to the middle-class American table. His 'Guide to Easier Living' (1950) co-authored with his wife Mary preached casual, informal domestic design as a democratic ideal. Wright made modernism approachable and American.",
        works: [{ name: "American Modern Dinnerware", year: "1939", icon: "🍽️" }, { name: "Iroquois Casual China", year: "1946", icon: "🫙" }, { name: "Spun Aluminum Ware", year: "1930", icon: "🥣" }],
        influenced: [207, 210]
    },
    {
        id: 206, name: "Raymond Loewy", born: 1893, died: 1986, peakYear: 1950, lane: 'usa',
        emoji: "🚂", tagline: "Never leave well enough alone; streamlined America",
        nationality: "French–American", categories: ["industrial", "automotive", "graphic"],
        quote: "Between two products equal in price, function and quality, the better looking will outsell the other.",
        bio: "Raymond Loewy was America's first celebrity designer, gracing the cover of Time Magazine in 1949. He streamlined everything from the Pennsylvania Railroad's GG1 locomotive to Coca-Cola bottles, NASA's Skylab interior, and the Lucky Strike pack. His studio operated for five decades, demonstrating that aesthetics and commerce were inseparable. He coined the MAYA principle — Most Advanced Yet Acceptable — still the guiding philosophy of commercial design.",
        works: [{ name: "Coca-Cola Bottle redesign", year: "1955", icon: "🥤" }, { name: "GG1 Locomotive", year: "1934", icon: "🚂" }, { name: "Studebaker Starliner", year: "1953", icon: "🚗" }],
        influenced: [204, 209]
    },
    {
        id: 207, name: "Charles & Ray Eames", born: 1907, died: 1978, peakYear: 1950, lane: 'usa',
        emoji: "🪑", tagline: "Molded plywood, fiberglass & the power of good design",
        nationality: "American", categories: ["furniture", "industrial", "modernism"],
        quote: "The details are not the details. They make the design.",
        bio: "The husband-and-wife team of Charles and Ray Eames transformed mid-century design through relentless experimentation with materials — plywood, fiberglass, aluminum — married to a playful, human-centered sensibility. The Eames Lounge Chair, the Plastic Shell Chair, and their molded plywood leg splints (made for the US Navy) demonstrate their belief that good design and mass production are not contradictory. Their films, exhibitions, and toys reinforced their holistic vision.",
        works: [{ name: "Eames Lounge Chair", year: "1956", icon: "🛋️" }, { name: "LCW Plywood Chair", year: "1946", icon: "🪑" }, { name: "Plastic Shell Chair", year: "1948", icon: "💺" }],
        influenced: [208, 209, 210]
    },
    {
        id: 208, name: "George Nelson", born: 1908, died: 1986, peakYear: 1952, lane: 'usa',
        emoji: "🕰️", tagline: "Herman Miller design director; Ball Clock, Bubble Lamp",
        nationality: "American", categories: ["furniture", "industrial", "graphic"],
        quote: "Everything is designed. Few things are designed well.",
        bio: "George Nelson served as design director at Herman Miller for over two decades, hiring Charles and Ray Eames and Alexander Girard, and shaping one of the most influential design programs in American history. His own products — the Marshmallow Sofa, the Ball Clock, the Bubble Lamps — balanced wit with utility. He was also a brilliant design theorist; his essays redefined the meaning of 'style' and 'design thinking'.",
        works: [{ name: "Ball Clock", year: "1947", icon: "🕰️" }, { name: "Marshmallow Sofa", year: "1956", icon: "🛋️" }, { name: "Bubble Lamp", year: "1952", icon: "💡" }],
        influenced: [207]
    },
    {
        id: 209, name: "Henry Dreyfuss", born: 1904, died: 1972, peakYear: 1949, lane: 'usa',
        emoji: "📞", tagline: "Pioneered human-factors design; Bell 500 Telephone",
        nationality: "American", categories: ["industrial"],
        quote: "We bear in mind that the object being worked on is going to be ridden in, sat upon, looked at, talked into, activated, operated, or in some way used by people.",
        bio: "Henry Dreyfuss was among the first industrial designers to formalise ergonomics and human-factors research, publishing 'Designing for People' (1955) and 'Humanscale' reference charts. His studio produced the Bell Model 302 and 500 telephones, the Hoover Model 150, John Deere tractors, and the 20th Century Limited locomotive — a body of work defined by the user's physical needs. He established user-centred design as a discipline long before UX existed.",
        works: [{ name: "Bell 500 Telephone", year: "1949", icon: "📞" }, { name: "Hoover 150 Vacuum", year: "1936", icon: "🧹" }, { name: "John Deere Tractors", year: "1938", icon: "🚜" }],
        influenced: [206, 213]
    },
    {
        id: 210, name: "Florence Knoll", born: 1917, died: 2019, peakYear: 1956, lane: 'usa',
        emoji: "🗂️", tagline: "Redefined the modern office interior; Knoll Planning Unit",
        nationality: "American", categories: ["furniture", "industrial"],
        quote: "I designed what I needed and what was not available in the market.",
        bio: "Florence Knoll (née Schust) studied under Mies van der Rohe, Alvar Aalto, and Eliel Saarinen before co-running Knoll Associates with her husband. Her Knoll Planning Unit pioneered total interior design — conceiving an office space holistically from furniture to fabrics to art. Her furniture designs, such as the Knoll Sofa and Credenza, remain in production and embody rigorous corporate modernism.",
        works: [{ name: "Knoll Sofa", year: "1954", icon: "🛋️" }, { name: "Knoll Credenza", year: "1955", icon: "📦" }, { name: "Executive Office System", year: "1961", icon: "🗂️" }],
        influenced: [211]
    },
    {
        id: 211, name: "Eliot Noyes", born: 1910, died: 1977, peakYear: 1961, lane: 'usa',
        emoji: "⌨️", tagline: "Shaped IBM's design identity; the first corporate design consultant",
        nationality: "American", categories: ["industrial", "graphic"],
        quote: "Good design is good business.",
        bio: "Eliot Noyes served as IBM's first corporate design director and later consultant, creating unified visual and product design programs across the company's entire output — from typewriters to mainframes to showrooms. He also enlisted Paul Rand, Eero Saarinen, and Marcel Breuer to the IBM cause, establishing the template for in-house corporate design programs worldwide.",
        works: [{ name: "IBM Selectric Typewriter", year: "1961", icon: "⌨️" }, { name: "IBM Corporate Identity", year: "1956", icon: "🏷️" }, { name: "IBM 531 Calculator", year: "1973", icon: "🖩" }],
        influenced: [213]
    },
    {
        id: 212, name: "Eero Saarinen", born: 1910, died: 1961, peakYear: 1956, lane: 'usa',
        emoji: "🌷", tagline: "Tulip Chair, TWA Terminal — sculptural organic modernism",
        nationality: "Finnish–American", categories: ["furniture", "modernism"],
        quote: "Always design a thing by considering it in its next larger context.",
        bio: "Eero Saarinen's short career (he died at 51) produced some of the century's most beloved design objects. Disturbed by the 'slum of legs' under tables and chairs, he designed the Tulip Chair and Pedestal Table as a unified sculptural form on a single aluminum stem. The TWA Flight Center at JFK is pure concrete poetry — a building designed to feel like flight itself.",
        works: [{ name: "Tulip Chair", year: "1956", icon: "🌷" }, { name: "Womb Chair", year: "1948", icon: "🪑" }, { name: "TWA Terminal", year: "1962", icon: "✈️" }],
        influenced: [208, 210]
    },
    {
        id: 213, name: "Jonathan Ive", born: 1967, died: null, peakYear: 2001, lane: 'usa',
        emoji: "📱", tagline: "iMac, iPod, iPhone — design as the soul of Apple",
        nationality: "British–American", categories: ["industrial", "graphic"],
        quote: "True simplicity is derived from so much more than just the absence of clutter and ornamentation.",
        bio: "Sir Jony Ive joined Apple in 1992 and became the creative force behind its renaissance under Steve Jobs. The translucent iMac G3 (1998) announced that consumer electronics could be objects of desire; the iPod, iPhone, and iPad redefined entire industries. Ive's method — obsessive refinement of materials, process, and detail — drew directly from Dieter Rams, closing a design lineage that ran unbroken from the Bauhaus.",
        works: [{ name: "iMac G3", year: "1998", icon: "🖥️" }, { name: "iPod", year: "2001", icon: "🎵" }, { name: "iPhone", year: "2007", icon: "📱" }],
        influenced: []
    },

    /* ════════════════════ EUROPE ══════════════════════════════════ */
    {
        id: 301, name: "Peter Behrens", born: 1868, died: 1940, peakYear: 1910, lane: 'europe',
        emoji: "⚡", tagline: "AEG's first design director; grandfather of corporate identity",
        nationality: "German", categories: ["industrial", "graphic", "modernism"],
        quote: "Art should not be a luxury for the few, but an integral part of the life of the people.",
        bio: "Peter Behrens served as artistic director of AEG from 1907, designing not just products and posters but factories, showrooms, and typefaces — creating the world's first coherent corporate identity programme. Remarkably, both Le Corbusier, Mies van der Rohe, and Walter Gropius all worked in his studio, making him the most influential single teacher in 20th-century design history.",
        works: [{ name: "AEG Turbine Factory", year: "1909", icon: "⚙️" }, { name: "AEG Kettle", year: "1909", icon: "🫖" }, { name: "AEG Corporate Identity", year: "1907", icon: "⚡" }],
        influenced: [302, 304, 305]
    },
    {
        id: 302, name: "Walter Gropius", born: 1883, died: 1969, peakYear: 1919, lane: 'europe',
        emoji: "🏛️", tagline: "Founder of the Bauhaus school; unity of art and craft",
        nationality: "German", categories: ["bauhaus", "modernism"],
        quote: "The ultimate aim of all creative work is building.",
        bio: "Walter Gropius founded the Bauhaus school in Weimar in 1919, revolutionising design education by dismantling the divide between fine art and applied craft. His pedagogy — learning by doing under master craftsmen — shaped designers for the entire 20th century. After fleeing Nazi Germany he joined Harvard, spreading the modernist gospel to a new generation of American designers and architects.",
        works: [{ name: "Bauhaus School Building", year: "1926", icon: "🏗️" }, { name: "Fagus Factory", year: "1911", icon: "🏭" }, { name: "TAC Chair", year: "1968", icon: "🪑" }],
        influenced: [303, 305, 307]
    },
    {
        id: 303, name: "Marcel Breuer", born: 1902, died: 1981, peakYear: 1925, lane: 'europe',
        emoji: "💺", tagline: "Tubular steel furniture pioneer; the Wassily Chair",
        nationality: "Hungarian–American", categories: ["bauhaus", "furniture", "modernism"],
        quote: "The chair is a work of art, not a utilitarian object.",
        bio: "Marcel Breuer studied and later taught at the Bauhaus, where his experiments with bent tubular steel — inspired by his bicycle handlebars — produced icons like the Wassily Chair (1925) and the Cesca Chair (1928). His clean, industrially produced furniture democratised modern design and remains in production today. After the war he pivoted to architecture, designing the Whitney Museum of American Art.",
        works: [{ name: "Wassily Chair", year: "1925", icon: "💺" }, { name: "Cesca Chair", year: "1928", icon: "🪑" }, { name: "Whitney Museum", year: "1966", icon: "🏛️" }],
        influenced: [210, 402]
    },
    {
        id: 304, name: "Le Corbusier", born: 1887, died: 1965, peakYear: 1928, lane: 'europe',
        emoji: "🏠", tagline: "Machine for living; Purism in architecture and furniture",
        nationality: "Swiss–French", categories: ["modernism", "furniture"],
        quote: "A house is a machine for living in.",
        bio: "Charles-Édouard Jeanneret, known as Le Corbusier, synthesised Purism, Cubism, and industrial production into an entirely new design language. His Five Points of Architecture and the LC chair range — designed with Charlotte Perriand — remain defining objects of the modern era. His controversial urban planning visions reshaped cities from Chandigarh to Marseille.",
        works: [{ name: "LC4 Chaise Longue", year: "1928", icon: "🛋️" }, { name: "Villa Savoye", year: "1931", icon: "🏠" }, { name: "Chandigarh Capitol", year: "1953", icon: "🏛️" }],
        influenced: [305, 308, 701]
    },
    {
        id: 305, name: "Ludwig Mies van der Rohe", born: 1886, died: 1969, peakYear: 1929, lane: 'europe',
        emoji: "⬛", tagline: "Less is more; steel, glass, and absolute precision",
        nationality: "German–American", categories: ["bauhaus", "modernism", "furniture"],
        quote: "Less is more.",
        bio: "Mies van der Rohe was the third and final director of the Bauhaus. His Barcelona Pavilion and Barcelona Chair — designed for the 1929 World Exposition — encapsulate a philosophy of material honesty and spatial reduction. After emigrating to America he designed the iconic glass towers of the IIT campus and the Seagram Building, making him the defining force of corporate modernism.",
        works: [{ name: "Barcelona Chair", year: "1929", icon: "💺" }, { name: "Barcelona Pavilion", year: "1929", icon: "🏛️" }, { name: "Seagram Building", year: "1958", icon: "🏢" }],
        influenced: [210, 302]
    },
    {
        id: 306, name: "Eileen Gray", born: 1878, died: 1976, peakYear: 1929, lane: 'europe',
        emoji: "🟤", tagline: "Irish modernist; the E.1027 house and lacquer furniture",
        nationality: "Irish", categories: ["furniture", "modernism"],
        quote: "To create, one must first question everything.",
        bio: "Eileen Gray was one of the most radical designers of the 20th century and one of the first women to achieve international recognition in architecture and design. Her handcrafted lacquer screens and her E.1027 house (1929) — designed with Jean Badovici on the Côte d'Azur — were masterpieces of early modernism. Rediscovered only in the 1970s, she is now recognised as a pioneer equal to any of her male contemporaries.",
        works: [{ name: "E.1027 House", year: "1929", icon: "🏠" }, { name: "Bibendum Chair", year: "1926", icon: "💺" }, { name: "Lacquer Screen", year: "1923", icon: "🟤" }],
        influenced: [308]
    },
    {
        id: 307, name: "Gerrit Rietveld", born: 1888, died: 1964, peakYear: 1923, lane: 'europe',
        emoji: "🟥", tagline: "Red Blue Chair; De Stijl in three dimensions",
        nationality: "Dutch", categories: ["furniture", "modernism"],
        quote: "Construction is the core of architecture; furniture is construction on a small scale.",
        bio: "Gerrit Rietveld translated the principles of De Stijl — primary colours, right angles, and spiritual abstraction — into three dimensions with his Red Blue Chair (1923) and the Schröder House (1924). Though visually radical, his furniture was made with joiner's precision by a self-taught cabinetmaker. The Schröder House is now a UNESCO World Heritage site.",
        works: [{ name: "Red Blue Chair", year: "1923", icon: "🟥" }, { name: "Schröder House", year: "1924", icon: "🏠" }, { name: "Zig Zag Chair", year: "1934", icon: "⚡" }],
        influenced: [302, 402]
    },
    {
        id: 308, name: "Charlotte Perriand", born: 1903, died: 1999, peakYear: 1928, lane: 'europe',
        emoji: "🛋️", tagline: "LC series with Le Corbusier; mountain architecture pioneer",
        nationality: "French", categories: ["furniture", "modernism"],
        quote: "The home is a living machine. Functions served efficiently, without waste.",
        bio: "Charlotte Perriand walked into Le Corbusier's studio in 1927 and was initially turned away — yet within months her steel-and-leather furniture prototypes had convinced him to collaborate for a decade. She designed the LC4 Chaise Longue, the LC7 swivel chair, and numerous other pieces attributed for years solely to Le Corbusier. Her later work in Japan synthesised modernism with traditional Japanese craft.",
        works: [{ name: "LC4 Chaise Longue", year: "1928", icon: "🛋️" }, { name: "Bibliothèque", year: "1952", icon: "📚" }, { name: "Les Arcs Resort", year: "1968", icon: "⛷️" }],
        influenced: [210, 304]
    },
    {
        id: 309, name: "Dieter Rams", born: 1932, died: null, peakYear: 1960, lane: 'europe',
        emoji: "📻", tagline: "Ten Principles of Good Design; Braun's aesthetic soul",
        nationality: "German", categories: ["industrial", "modernism"],
        quote: "Less, but better.",
        bio: "Dieter Rams spent four decades shaping Braun's product language, creating radios, calculators, shavers and hi-fi systems of uncompromising functional clarity. His Ten Principles of Good Design became the ethical and aesthetic foundation of industrial design. Jony Ive has openly cited Rams as the primary inspiration for Apple's design language.",
        works: [{ name: "SK4 Phonosuper", year: "1956", icon: "📻" }, { name: "T3 Pocket Radio", year: "1958", icon: "📡" }, { name: "606 Shelving", year: "1960", icon: "📦" }],
        influenced: [213, 309]
    },

    /* ════════════════════ NORDIC / SCANDINAVIA ════════════════════ */
    {
        id: 401, name: "Poul Henningsen", born: 1894, died: 1967, peakYear: 1926, lane: 'nordic',
        emoji: "💡", tagline: "PH Lamp; anti-glare lighting as a philosophical stance",
        nationality: "Danish", categories: ["furniture", "industrial"],
        quote: "Light is the essential raw material of design.",
        bio: "Poul Henningsen devoted his career to solving the problem of glare-free artificial light, developing a series of multi-shade lamps for Louis Poulsen in which every surface reflects light downward without exposing the bulb. The PH 5 (1958) remains one of the most produced Danish design objects of all time. He was equally prolific as a cultural critic and provocateur.",
        works: [{ name: "PH 5 Lamp", year: "1958", icon: "💡" }, { name: "Artichoke Lamp", year: "1958", icon: "🌿" }, { name: "PH 2/1 Table Lamp", year: "1927", icon: "🕯️" }],
        influenced: [403]
    },
    {
        id: 402, name: "Alvar Aalto", born: 1898, died: 1976, peakYear: 1933, lane: 'nordic',
        emoji: "🌊", tagline: "Organic modernism; bent plywood and warmth of humanity",
        nationality: "Finnish", categories: ["furniture", "modernism"],
        quote: "The supreme goal of architecture is the humanization of design.",
        bio: "Finland's greatest designer–architect, Alvar Aalto rejected cold rationalism and developed an organic modernism rooted in natural materials — particularly bent birch wood. His Paimio Chair (1932) was specifically designed to ease the breathing of tuberculosis patients. The Savoy Vase (1936) captures his poetic, flowing aesthetic in glass, and the Stool 60 has been in continuous production for over 80 years.",
        works: [{ name: "Paimio Chair", year: "1932", icon: "🪑" }, { name: "Savoy Vase", year: "1936", icon: "🫙" }, { name: "Stool 60", year: "1933", icon: "🪑" }],
        influenced: [403, 405]
    },
    {
        id: 403, name: "Arne Jacobsen", born: 1902, died: 1971, peakYear: 1958, lane: 'nordic',
        emoji: "🥚", tagline: "The Egg, The Swan — Danish modernism at its warmest",
        nationality: "Danish", categories: ["furniture", "modernism"],
        quote: "The ideal is to achieve something very balanced and very simple.",
        bio: "Arne Jacobsen fused Danish craft traditions with Bauhaus modernism to produce chairs that remain in production more than half a century later. The Egg Chair and the Swan (1958, for the SAS Royal Hotel) are marvels of sculptural upholstery; the Series 7 Chair (1955) became one of the best-selling chairs in history. Jacobsen always saw furniture, architecture, and landscape as a single unified discipline.",
        works: [{ name: "Egg Chair", year: "1958", icon: "🥚" }, { name: "Swan Chair", year: "1958", icon: "🦢" }, { name: "Series 7 Chair", year: "1955", icon: "💺" }],
        influenced: [404, 405]
    },
    {
        id: 404, name: "Hans Wegner", born: 1914, died: 2007, peakYear: 1949, lane: 'nordic',
        emoji: "🪑", tagline: "The Chair; 500 furniture designs of incomparable craft",
        nationality: "Danish", categories: ["furniture", "craft"],
        quote: "A chair is only finished when someone sits in it.",
        bio: "Hans Wegner designed more than 500 chairs across his career — he considered it the ultimate design challenge — and his Round Chair (1949) became so iconic that the American press simply called it 'The Chair' after John F. Kennedy sat in it during the 1960 presidential debates. His deep respect for wood and joinery defined the highest aspirations of Danish craft modernism.",
        works: [{ name: "The Round Chair", year: "1949", icon: "🪑" }, { name: "Wishbone Chair", year: "1950", icon: "🌿" }, { name: "Shell Chair", year: "1963", icon: "💺" }],
        influenced: [403]
    },
    {
        id: 405, name: "Verner Panton", born: 1926, died: 1998, peakYear: 1967, lane: 'nordic',
        emoji: "💜", tagline: "Panton Chair; psychedelic pop in one-piece plastic",
        nationality: "Danish", categories: ["furniture", "modernism"],
        quote: "The main purpose of my work is to encourage people to use their imagination.",
        bio: "Verner Panton was the enfant terrible of Scandinavian design, embracing synthetic materials and vivid colour when his contemporaries refined natural tones. The Panton Chair (1967) — the world's first single-material, single-piece injection-moulded plastic chair — summarises his audacity. His immersive 'Visiona' environments for Bayer were total colour experiences decades before 'experience design' existed.",
        works: [{ name: "Panton Chair", year: "1967", icon: "💺" }, { name: "Flowerpot Lamp", year: "1968", icon: "💡" }, { name: "Visiona 2", year: "1970", icon: "🌈" }],
        influenced: [501, 503]
    },
    {
        id: 406, name: "Maija Isola", born: 1927, died: 2001, peakYear: 1960, lane: 'nordic',
        emoji: "🌺", tagline: "Marimekko's Unikko poppy; bold Finnish graphic textile design",
        nationality: "Finnish", categories: ["graphic", "craft"],
        quote: "I design for the joy of it.",
        bio: "Maija Isola created over 500 prints for Marimekko between 1949 and 1987, including the legendary Unikko poppy pattern (1964) which became a global emblem of Finnish design. Jackie Kennedy's purchase of Marimekko dresses in 1960 brought the brand to international attention. Isola's bold, flat, oversized patterns placed Finnish textile design at the forefront of 20th-century graphic innovation.",
        works: [{ name: "Unikko Pattern", year: "1964", icon: "🌺" }, { name: "Kivet Pattern", year: "1956", icon: "⚫" }, { name: "Melooni Pattern", year: "1963", icon: "🍈" }],
        influenced: [403]
    },

    /* ════════════════════ ITALY ══════════════════════════════════ */
    {
        id: 501, name: "Gio Ponti", born: 1891, died: 1979, peakYear: 1955, lane: 'italy',
        emoji: "✍️", tagline: "Superleggera chair, Pirelli Tower; Italian design's founding father",
        nationality: "Italian", categories: ["furniture", "modernism"],
        quote: "A designer knows he has achieved perfection not when there is nothing left to add, but when there is nothing left to take away.",
        bio: "Gio Ponti was the dominant figure of Italian design for five decades — architect, furniture designer, editor of Domus magazine (which he founded in 1928), and cultural impresario. His Superleggera Chair (1957), weighing just 1.7 kg, distilled the Italian craft tradition of rush-seated chairs to its most refined and producible form. The Pirelli Tower (1958) remains a landmark of modernist skyscrapers.",
        works: [{ name: "Superleggera Chair", year: "1957", icon: "💺" }, { name: "Pirelli Tower", year: "1958", icon: "🏢" }, { name: "Domus Magazine", year: "1928", icon: "📖" }],
        influenced: [502, 503]
    },
    {
        id: 502, name: "Achille Castiglioni", born: 1918, died: 2002, peakYear: 1962, lane: 'italy',
        emoji: "💡", tagline: "Arco lamp, ready-mades; wit as a design method",
        nationality: "Italian", categories: ["furniture", "industrial"],
        quote: "Good design starts with honesty, ends with satisfaction.",
        bio: "Achille Castiglioni — working with his brothers Pier Giacomo and Livio — brought an infectious playfulness to Italian design. His ready-made approach (appropriating a tractor seat for the Mezzadro stool, a bicycle seat for the Sella stool) pre-dated product hackers by decades. The Arco floor lamp (1962), with its Carrara marble base and sweeping arc, is one of the most reproduced lamps in history.",
        works: [{ name: "Arco Floor Lamp", year: "1962", icon: "💡" }, { name: "Mezzadro Stool", year: "1957", icon: "🪑" }, { name: "Toio Floor Lamp", year: "1962", icon: "🔦" }],
        influenced: [503, 504]
    },
    {
        id: 503, name: "Joe Colombo", born: 1930, died: 1971, peakYear: 1968, lane: 'italy',
        emoji: "🔭", tagline: "Futurist of plastic; the Boby Trolley, Total Furnishing Unit",
        nationality: "Italian", categories: ["furniture", "industrial"],
        quote: "We must design the future — not simply the product, but the environment.",
        bio: "Joe Colombo packed an extraordinary amount of innovation into his 41 years. Working in Milan at the height of Italian design radicalism, he embraced injection-moulded plastic and polyurethane foam as tools of social transformation. The Boby Trolley (1970) is still in production. His 'Total Furnishing Unit' envisioned a sleeping/living/eating pod years before compact living became fashionable.",
        works: [{ name: "Boby Trolley", year: "1970", icon: "🗂️" }, { name: "Tube Chair", year: "1969", icon: "🔵" }, { name: "Multi-Chair", year: "1970", icon: "🔄" }],
        influenced: [504]
    },
    {
        id: 504, name: "Ettore Sottsass", born: 1917, died: 2007, peakYear: 1969, lane: 'italy',
        emoji: "🌈", tagline: "Memphis Group; anti-design rebellion in bold colour",
        nationality: "Italian–Austrian", categories: ["furniture", "industrial", "graphic"],
        quote: "Design is a way of discussing life.",
        bio: "Ettore Sottsass's long career moved from elegant Olivetti products (the Valentine typewriter, 1969) to explosive postmodern rebellion. In 1981 he founded Memphis, the design group whose first collection — bold geometric patterns, clashing primary colours, laminated plastics — shocked the design world and declared that functionalism was dead. Memphis polarised opinion but liberated designers everywhere from the tyranny of 'good taste'.",
        works: [{ name: "Valentine Typewriter", year: "1969", icon: "❤️" }, { name: "Carlton Bookcase", year: "1981", icon: "📚" }, { name: "Tahiti Lamp", year: "1981", icon: "🌴" }],
        influenced: [601, 603]
    },
    {
        id: 505, name: "Vico Magistretti", born: 1920, died: 2006, peakYear: 1963, lane: 'italy',
        emoji: "🌙", tagline: "Eclisse lamp, Maralunga sofa; pragmatic Italian elegance",
        nationality: "Italian", categories: ["furniture", "industrial"],
        quote: "A good design is one that does not need explanation.",
        bio: "Vico Magistretti was one of the most commercially successful and intellectually rigorous Italian designers of the post-war era, designing for Cassina, Artemide, and De Padova across five decades. The Eclisse table lamp (1966) — with its inner shade that rotates to dim the light — is a masterpiece of integrated mechanical thinking and visual simplicity. His Maralunga sofa (1973) with its adjustable headrest remains a cornerstone of Italian domestic design.",
        works: [{ name: "Eclisse Lamp", year: "1966", icon: "🌙" }, { name: "Maralunga Sofa", year: "1973", icon: "🛋️" }, { name: "Selene Chair", year: "1969", icon: "💺" }],
        influenced: [502, 504]
    },
    {
        id: 506, name: "Mario Bellini", born: 1935, died: null, peakYear: 1975, lane: 'italy',
        emoji: "🖨️", tagline: "Olivetti's poet; Cab Chair, Divisumma 18 calculator",
        nationality: "Italian", categories: ["industrial", "furniture"],
        quote: "Function is not enough; objects must also speak.",
        bio: "Mario Bellini led Italian industrial design in the 1970s and 80s, most memorably through his 25-year collaboration with Olivetti, for which he designed a series of typewriters and calculators that were simultaneously sculptural and ergonomic. His Divisumma 18 calculator (1973), its entire surface covered in a single rubber skin, was as much a tactile object as a functional tool. The Cab Chair (1977) — a steel frame covered with leather zipped on — is equally inventive.",
        works: [{ name: "Divisumma 18 Calculator", year: "1973", icon: "🖩" }, { name: "Cab Chair", year: "1977", icon: "💺" }, { name: "Le Bambole Sofa", year: "1972", icon: "🛋️" }],
        influenced: [504]
    },

    /* ════════════════════ IBERIA — Spain & Portugal ══════════════ */
    {
        id: 601, name: "José Antonio Coderch", born: 1913, died: 1984, peakYear: 1954, lane: 'iberia',
        emoji: "🌅", tagline: "Spain's first modern furniture designer; humanist Mediterranean modernism",
        nationality: "Spanish", categories: ["furniture", "modernism"],
        quote: "Architecture must be related to landscape, light, and climate.",
        bio: "José Antonio Coderch was the first Spanish designer to gain international recognition in the post-war era, combining modernist principles with a deep sensitivity to Mediterranean light, material, and tradition. His Disa lamp (1954) — a latticed wooden shade that casts beautiful dappled light — and his residential architecture in Barcelona remain touchstones of Spanish design. He was a passionate advocate for craft quality over industrial expedience.",
        works: [{ name: "Disa Lamp", year: "1954", icon: "💡" }, { name: "Trenza Chair", year: "1950", icon: "🪑" }, { name: "Casa Ugalde", year: "1951", icon: "🏠" }],
        influenced: [602, 603]
    },
    {
        id: 602, name: "André Ricard", born: 1929, died: 2022, peakYear: 1962, lane: 'iberia',
        emoji: "🏅", tagline: "Barcelona school pioneer; Olympic torch designer",
        nationality: "Spanish", categories: ["industrial", "craft"],
        quote: "Design is the intelligence of things.",
        bio: "André Ricard was the founding father of industrial design in Spain and co-founder of the Barcelona Design School tradition. His Amfora ashtray (1962) and the iconic Olympic Torch for the 1992 Barcelona Games cemented his reputation for objects of restrained, functional beauty. He founded the ADI-FAD design association in 1961 and spent five decades advocating for the social value of design in Spain.",
        works: [{ name: "Olympic Torch 1992", year: "1991", icon: "🏅" }, { name: "Amfora Ashtray", year: "1962", icon: "🫙" }, { name: "Jet Tableware", year: "1962", icon: "🍽️" }],
        influenced: [603, 604]
    },
    {
        id: 603, name: "Miguel Milá", born: 1931, died: null, peakYear: 1961, lane: 'iberia',
        emoji: "🔆", tagline: "TMC Floor Lamp; intimate craftsmanship from Barcelona",
        nationality: "Spanish", categories: ["furniture", "industrial"],
        quote: "I only know that I want objects to be good companions.",
        bio: "Miguel Milá is the quiet conscience of Spanish design — a self-taught designer whose deeply personal, handcraft-rooted objects stand apart from industrial mass production. His TMC floor lamp (1961) — a simple adjustable reflector on an elegant pipe — has been in continuous production for over 60 years. His Cesta lamp (1962) encases a candle bulb in a wicker basket, fusing Spanish craft tradition with modernist form.",
        works: [{ name: "TMC Floor Lamp", year: "1961", icon: "💡" }, { name: "Cesta Lamp", year: "1962", icon: "🧺" }, { name: "Tramo Chair", year: "1957", icon: "🪑" }],
        influenced: [602, 604]
    },
    {
        id: 604, name: "Jorge Pensi", born: 1946, died: null, peakYear: 1988, lane: 'iberia',
        emoji: "🪑", tagline: "Toledo Chair; Barcelona design's international ambassador",
        nationality: "Argentinian–Spanish", categories: ["furniture", "industrial"],
        quote: "Design is the harmony between form, material, and process.",
        bio: "Jorge Pensi moved from Buenos Aires to Barcelona in 1977 and became one of the defining voices of the 'Barcelona style' that emerged after Franco's death. His Toledo Chair (1988) — cast aluminium, stackable, for outdoor use — won the Spanish National Design Prize and was adopted by cafés across Europe. He embodied the idea of democratic design: beautiful, affordable, and durable.",
        works: [{ name: "Toledo Chair", year: "1988", icon: "🪑" }, { name: "Regina Lamp", year: "1988", icon: "💡" }, { name: "Talis Table", year: "1995", icon: "🪑" }],
        influenced: []
    },
    {
        id: 605, name: "Daciano da Costa", born: 1930, died: 2005, peakYear: 1965, lane: 'iberia',
        emoji: "🌊", tagline: "Father of Portuguese industrial design; modernism under dictatorship",
        nationality: "Portuguese", categories: ["industrial", "furniture", "modernism"],
        quote: "Design is a dialogue between man and his environment.",
        bio: "Daciano da Costa worked under Salazar's Estado Novo regime, creating modern furniture and interiors that quietly expanded the idea of what Portuguese design could be. His work for the TAP airline and his furniture for Portuguese public institutions demonstrated that modernist design could emerge from a peripheral, conservative culture. He taught at ESBAL (Lisbon's Fine Arts School) for decades, shaping Portugal's first generation of professional designers.",
        works: [{ name: "TAP Airline Interiors", year: "1958", icon: "✈️" }, { name: "Canas Chair", year: "1955", icon: "🪑" }, { name: "Publicações Europa-América", year: "1960", icon: "📚" }],
        influenced: [606]
    },
    {
        id: 606, name: "Álvaro Siza Vieira", born: 1933, died: null, peakYear: 1980, lane: 'iberia',
        emoji: "🏛️", tagline: "Pritzker Prize; lyrical concrete and Portugal's global voice",
        nationality: "Portuguese", categories: ["modernism", "furniture"],
        quote: "Architects don't invent anything; they transform reality.",
        bio: "Álvaro Siza Vieira is Portugal's most celebrated designer–architect and winner of the Pritzker Prize (1992). His architecture — rooted in the landscape, climate, and material culture of Portugal — is quietly radical, resisting fashion while remaining deeply modern. His furniture designs for BD Barcelona and Vitra share the same poetic restraint he brings to buildings. His reconstruction of Lisbon's Chiado district after the 1988 fire is a landmark of contextual modernism.",
        works: [{ name: "Boa Nova Teahouse", year: "1966", icon: "🍵" }, { name: "Serralves Museum", year: "1999", icon: "🏛️" }, { name: "Álvaro Siza Chair", year: "1984", icon: "🪑" }],
        influenced: []
    },
    {
        id: 607, name: "Pedro Silva Dias", born: 1958, died: null, peakYear: 1995, lane: 'iberia',
        emoji: "🔩", tagline: "Contemporary Portuguese industrial design; tools and systems",
        nationality: "Portuguese", categories: ["industrial"],
        quote: "Design is about solving real problems for real people.",
        bio: "Pedro Silva Dias is among the leading figures of contemporary Portuguese industrial and product design, known for a methodical, user-centred approach applied to everything from professional tools to public transport interiors. His work has helped position Portugal as a serious contributor to European design culture in the post-EU era, and he has played a key role in establishing design education through IADE and other institutions.",
        works: [{ name: "CP Train Interior redesign", year: "1999", icon: "🚂" }, { name: "EFAFLEX systems", year: "2002", icon: "🔩" }, { name: "Public Transport UI", year: "2005", icon: "🚌" }],
        influenced: []
    },

    /* ════════════════════ ASIA — India · Malaysia · Singapore ════ */
    {
        id: 701, name: "Achyut Kanvinde", born: 1916, died: 2002, peakYear: 1960, lane: 'asia',
        emoji: "🏗️", tagline: "Indian modernism's pioneer; IIT Kanpur campus architect",
        nationality: "Indian", categories: ["modernism", "industrial"],
        quote: "Architecture must grow from the soil it stands on.",
        bio: "Achyut Kanvinde studied under Walter Gropius at Harvard on a Tata scholarship and returned to India in 1947 to become one of the founding practitioners of Indian modernism. He designed the ATIRA research institute, the Indian Agricultural Research Institute, and the landmark IIT Kanpur campus, proving that modernist principles could be adapted to India's climate, culture, and resources. He was a founding force in the Council of Architecture.",
        works: [{ name: "ATIRA Institute", year: "1952", icon: "🔬" }, { name: "IIT Kanpur Campus", year: "1964", icon: "🏛️" }, { name: "Nehru Science Centre", year: "1977", icon: "🔭" }],
        influenced: [702, 703]
    },
    {
        id: 702, name: "Charles Correa", born: 1930, died: 2015, peakYear: 1975, lane: 'asia',
        emoji: "☀️", tagline: "India's greatest architect; climate, form, and open-to-sky spaces",
        nationality: "Indian", categories: ["modernism", "industrial"],
        quote: "Form follows climate.",
        bio: "Charles Correa was India's most celebrated architect and urban thinker, developing a modernism that took India's climate, density, and culture as its primary inputs. His 'open-to-sky' spaces — courtyards and terraces as integral design elements — became a signature of a genuinely Indian modernism. His Belapur Housing in Navi Mumbai and the Jawahar Kala Kendra in Jaipur (inspired by the ancient Navagraha mandala) are landmarks of humane urban design.",
        works: [{ name: "Belapur Housing", year: "1986", icon: "🏘️" }, { name: "Jawahar Kala Kendra", year: "1992", icon: "🎨" }, { name: "Bharat Bhavan", year: "1981", icon: "🏛️" }],
        influenced: [703]
    },
    {
        id: 703, name: "Rajeev Sethi", born: 1949, died: null, peakYear: 1985, lane: 'asia',
        emoji: "🎭", tagline: "Cultural designer; India's craft traditions on the world stage",
        nationality: "Indian", categories: ["craft", "graphic"],
        quote: "Design in India cannot be separated from its makers — the artisans.",
        bio: "Rajeev Sethi is India's most internationally recognised cultural designer, having curated large-scale exhibitions that present India's living craft traditions to global audiences. His Festival of India exhibitions in the 1980s — in the USA, UK, France, USSR, and Japan — redefined how Indian culture was communicated abroad. He founded the Asian Heritage Foundation and has championed the integration of traditional craft knowledge into contemporary design practice.",
        works: [{ name: "Festival of India — USA", year: "1985", icon: "🎭" }, { name: "Mahabharata Costumes", year: "1985", icon: "🎨" }, { name: "Asian Heritage Foundation", year: "1997", icon: "🌏" }],
        influenced: []
    },
    {
        id: 704, name: "National Institute of Design", born: 1961, died: null, peakYear: 1970, lane: 'asia',
        emoji: "📐", tagline: "India's Bauhaus; NID Ahmedabad shaped a nation's design culture",
        nationality: "Indian", categories: ["industrial", "graphic", "craft"],
        quote: "Design is the conscious and intuitive effort to impose meaningful order — NID Charter.",
        bio: "The National Institute of Design (NID) was established in Ahmedabad in 1961 following a recommendation by Charles and Ray Eames in their famous 'India Report' to the Indian Government. Inspired by the Bauhaus, it brought together craft, industrial, and communication design under one roof. NID graduates have gone on to shape India's design industry across automotive, textile, digital, and product sectors, making it the most influential design institution in South and Southeast Asia.",
        works: [{ name: "India Report by Eames", year: "1958", icon: "📋" }, { name: "NID Foundation Programme", year: "1961", icon: "📐" }, { name: "Craft Documentation Centre", year: "1975", icon: "📚" }],
        influenced: [703]
    },
    {
        id: 705, name: "Lim Chong Keat", born: 1930, died: null, peakYear: 1967, lane: 'asia',
        emoji: "🏙️", tagline: "Singapore's pioneering modernist architect; People's Park Complex",
        nationality: "Singaporean", categories: ["modernism", "industrial"],
        quote: "Architecture in the tropics must breathe.",
        bio: "Lim Chong Keat was one of Singapore's first modernist architects, co-designing the iconic People's Park Centre and Complex — Southeast Asia's first large-scale mixed-use developments — at the height of Singapore's post-independence building boom. He studied at the AA School in London and brought a rigorous modernism back to the equatorial tropics, adapting it to climate, density, and the social needs of a new nation.",
        works: [{ name: "People's Park Complex", year: "1973", icon: "🏙️" }, { name: "Woh Hup Complex", year: "1969", icon: "🏢" }, { name: "SIA Interior", year: "1972", icon: "✈️" }],
        influenced: [706]
    },
    {
        id: 706, name: "William Lim", born: 1932, died: 2023, peakYear: 1978, lane: 'asia',
        emoji: "🌿", tagline: "Singapore postmodernism; architecture as cultural identity",
        nationality: "Singaporean", categories: ["modernism", "furniture"],
        quote: "Architecture in Asia must reflect Asian values, not Western templates.",
        bio: "William Lim Siew Wai was among the first architects to challenge the dominance of International Style modernism in Southeast Asia, arguing for an architecture rooted in Asian cultural identity. His Woh Hup Complex and his theoretical writings influenced a generation of Singapore architects. He was a co-founder of AA Asia, advocating for plural modernities in the region's built environment and design culture.",
        works: [{ name: "Subordinate Courts Building", year: "1975", icon: "🏛️" }, { name: "GoldenMile Complex", year: "1973", icon: "🏢" }, { name: "AA Asia Foundation", year: "1996", icon: "🌏" }],
        influenced: [707, 708]
    },
    {
        id: 707, name: "Ken Yeang", born: 1948, died: null, peakYear: 1992, lane: 'asia',
        emoji: "🌱", tagline: "Bioclimatic green skyscraper pioneer; tropics-specific modernism",
        nationality: "Malaysian", categories: ["modernism", "industrial"],
        quote: "The building is a living organism — it must breathe, filter, and respond to the sun.",
        bio: "Ken Yeang is Malaysia's most internationally celebrated architect and the pioneer of bioclimatic design — buildings conceived as literal ecosystems, with natural ventilation, sky gardens, and passive solar design embedded in their structure. His Menara Mesiniaga (1992) was among the first green skyscrapers in the world and remains a landmark of tropical high-rise design. His research and practice have influenced sustainable architecture globally.",
        works: [{ name: "Menara Mesiniaga", year: "1992", icon: "🌱" }, { name: "Roof-Roof House", year: "1984", icon: "🏠" }, { name: "Ampang Hospital Wing", year: "2006", icon: "🏥" }],
        influenced: []
    },
    {
        id: 708, name: "Hijjas Kasturi", born: 1930, died: null, peakYear: 1986, lane: 'asia',
        emoji: "🗼", tagline: "Malaysia's architectural identity; Tabung Haji Tower, Dayabumi",
        nationality: "Malaysian", categories: ["modernism"],
        quote: "A building must express the culture and the people who use it.",
        bio: "Hijjas Kasturi is the patriarch of Malaysian architecture, having designed some of the country's most recognisable buildings including the Tabung Haji Tower, the Kuala Lumpur Tower, and the Dayabumi Complex — all of which integrate Islamic decorative traditions within a modernist structural language. His work defined a distinctly Malaysian modernism that was commercially successful and culturally meaningful in the post-colonial context.",
        works: [{ name: "Dayabumi Complex", year: "1984", icon: "🕌" }, { name: "Tabung Haji Tower", year: "1986", icon: "🗼" }, { name: "Kuala Lumpur Tower", year: "1996", icon: "📡" }],
        influenced: [707]
    },
    {
        id: 709, name: "Ministry of Design", born: 2004, died: null, peakYear: 2012, lane: 'asia',
        emoji: "🔮", tagline: "Singapore's most experimental design studio; retail as narrative",
        nationality: "Singaporean", categories: ["graphic", "industrial"],
        quote: "Spaces are stories. We write them in three dimensions.",
        bio: "Ministry of Design (MOD) was founded in Singapore in 2004 by Colin Seah, rapidly establishing itself as Southeast Asia's most conceptually ambitious design practice. Working across architecture, interiors, and branded environments, MOD creates spaces that function as immersive narratives — most notably their work for fashion retailers, hotels, and cultural institutions in Singapore, Shanghai, and beyond. They represent a new generation of Southeast Asian design studios with global reach.",
        works: [{ name: "Hotel Fort Canning", year: "2018", icon: "🏨" }, { name: "Club Street restaurant interiors", year: "2012", icon: "🍽️" }, { name: "Paragon Mall redesign", year: "2010", icon: "🛍️" }],
        influenced: []
    },

];

// ── INFLUENCE CONNECTIONS [fromId, toId] ─────────────────────────
const INFLUENCES = [
    // Origins → Europe
    [101, 302], [101, 301], [101, 303],
    [102, 301], [102, 402],
    [103, 308],
    // Origins → USA
    [101, 202], [104, 201],
    // USA internal
    [201, 202], [202, 207], [202, 208],
    [203, 206], [203, 204],
    [204, 206], [204, 209],
    [205, 207], [205, 210],
    [206, 207], [206, 209],
    [207, 208], [207, 209], [207, 210], [207, 704],
    [208, 207], [210, 211], [211, 213],
    [209, 213], [212, 208], [212, 210],
    // USA → Europe
    [207, 309], [204, 309],
    // Europe internal
    [301, 302], [301, 304], [301, 305],
    [302, 303], [302, 305], [302, 307],
    [303, 210], [304, 308], [304, 305],
    [305, 210], [306, 308],
    [307, 402],
    // Europe → Nordic
    [302, 402], [303, 402],
    // Europe → Italy
    [305, 501], [302, 501],
    // Europe → Asia
    [304, 701], [302, 701],
    // Nordic internal
    [401, 403], [402, 403], [402, 405],
    [403, 404], [403, 405],
    // Nordic → Italy
    [405, 501], [405, 503],
    // Italy internal
    [501, 502], [501, 503], [502, 503],
    [502, 504], [503, 504], [504, 601],
    [505, 502], [506, 504],
    // Italy → Iberia
    [504, 603], [501, 601],
    // Iberia internal
    [601, 602], [601, 603], [602, 603],
    [602, 604], [603, 604], [605, 606],
    // Asia internal
    [701, 702], [701, 703], [702, 703],
    [704, 703], [705, 706], [706, 707],
    [706, 708], [707, 708],
    // Cross-region Asia
    [304, 702], [307, 705],
];
