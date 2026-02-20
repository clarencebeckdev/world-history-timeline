// High-level eras and entries for "Threads of Time".
// Years: negative = BCE, positive = CE.
// Coverage notes (rough):
// - Origins & First Cities (c. 10,000–3,000 BCE): ~8 entries across all five threads.
// - Bronze Age Networks & Collapses (c. 3,000–1,000 BCE): ~10 entries, early states and long-distance trade in multiple regions.
// - Classical Peaks & Great Religions (c. 1,000 BCE–600 CE): ~14 entries, empires and major religious / philosophical traditions.
// - Caliphates, Kingdoms & Silk Roads (c. 600–1300): ~14 entries, Islamic golden age, Afro-Eurasian trade, regional kingdoms.
// - Empires, Plagues & Renaissances (c. 1300–1700): ~14 entries, Black Death, early modern empires, printing, cultural florescences.
// - Revolutions & Machines (c. 1700–1914): existing era, expanded slightly; ~10 entries.
// - World Wars & Ideologies (c. 1914–1991): ~14 entries, mass war, decolonization, Cold War.
// - Globalization, Web & Climate Crunch (c. 1991–today): ~14 entries, internet, rising Asia, climate change, everyday digital life.

const THREADS = [
  {
    id: "civilizations",
    label: "Civilizations & Empires",
    subtitle: "Who holds power, where borders move",
  },
  {
    id: "ideas",
    label: "Myth, Religion & Philosophy",
    subtitle: "How people explain the world",
  },
  {
    id: "science",
    label: "Science & Technology",
    subtitle: "What people can build and discover",
  },
  {
    id: "culture",
    label: "Art & Culture",
    subtitle: "What life feels like: stories, music, buildings",
  },
  {
    id: "life",
    label: "Everyday Life",
    subtitle: "What a normal day is like for most people",
  },
];

const REGIONS = {
  "med-europe": "Mediterranean & Europe",
  mena: "Middle East & North Africa",
  "south-asia": "South Asia",
  "east-asia": "East Asia",
  africa: "Sub-Saharan Africa",
  americas: "Americas",
  oceania: "Oceania & Pacific",
};

const ERAS = [
  {
    id: "origins",
    name: "Origins & First Cities",
    start: -10000,
    end: -3000,
    tagline:
      "From ice age hunters to early fields and shrines – farming, gods, and hierarchy slowly come online.",
    entries: [
      {
        id: "origins-gobekli-tepe",
        year: -9500,
        thread: "culture",
        region: "mena",
        title: "Göbekli Tepe: Stone circles before cities",
        summary:
          "In what is now southeastern Turkey, people build massive stone circles covered in animal carvings – a ritual center thousands of years older than Stonehenge or the pyramids.",
      },
      {
        id: "origins-farming-fertile-crescent",
        year: -9000,
        thread: "science",
        region: "mena",
        title: "Farming experiments in the Fertile Crescent",
        summary:
          "Groups in the Levant and Mesopotamia start domesticating wheat, barley, sheep, and goats, slowly trading nomadism for village life.",
      },
      {
        id: "origins-rice-yangtze",
        year: -7000,
        thread: "science",
        region: "east-asia",
        title: "Rice paddies in the Yangtze valley",
        summary:
          "Communities along the lower Yangtze experiment with wet rice cultivation, turning swampy land into carefully managed paddies that can feed more people per acre.",
      },
      {
        id: "origins-andes-domestication",
        year: -5000,
        thread: "science",
        region: "americas",
        title: "Highland Andes: potatoes, llamas, and terracing",
        summary:
          "Farmers in the central Andes domesticate hardy crops and animals suited to thin mountain air, carving stepped fields into hillsides.",
      },
      {
        id: "origins-uruk-city",
        year: -3500,
        thread: "civilizations",
        region: "mena",
        title: "Uruk becomes one of the first true cities",
        summary:
          "In southern Mesopotamia, Uruk swells to tens of thousands of people – temples, bureaucracy, and mud-brick houses packed behind walls.",
      },
      {
        id: "origins-cuneiform",
        year: -3200,
        thread: "science",
        region: "mena",
        title: "Cuneiform writing appears",
        summary:
          "Officials start pressing wedge-shaped marks into clay tablets to track grain, debts, and offerings – accounting accidentally invents writing.",
      },
      {
        id: "origins-egypt-unification",
        year: -3100,
        thread: "civilizations",
        region: "mena",
        title: "Upper and Lower Egypt unite",
        summary:
          "A ruler later remembered as Narmer or Menes unites the Nile valley, setting up a kingdom that will build pyramids and monuments for millennia.",
      },
      {
        id: "origins-ancestor-worship-china",
        year: -3000,
        thread: "ideas",
        region: "east-asia",
        title: "Ancestor rites in early Chinese societies",
        summary:
          "Bronze-age elites in northern China perform elaborate rituals to honor dead ancestors, blending politics with communication to the spirit world.",
      },
      {
        id: "origins-everyday-farmer",
        year: -3200,
        thread: "life",
        region: "mena",
        title: "A day in a Sumerian farmer’s life",
        summary:
          "Most people wake before dawn, walk to irrigated fields, argue about water rights, and hope the local gods keep the river predictable.",
      },
    ],
  },
  {
    id: "bronze-age",
    name: "Bronze Age Networks & Collapses",
    start: -3000,
    end: -1000,
    tagline:
      "Palace economies, far-flung trade, and then – in many places – the late Bronze Age goes up in flames.",
    entries: [
      {
        id: "bronze-egypt-pyramids",
        year: -2600,
        thread: "culture",
        region: "mena",
        title: "Pyramids rise on the Nile",
        summary:
          "Old Kingdom pharaohs marshal tens of thousands of workers to stack limestone into mountains for the dead, turning royal tombs into horizon-sized symbols of power.",
      },
      {
        id: "bronze-indus-urbanism",
        year: -2400,
        thread: "civilizations",
        region: "south-asia",
        title: "Harappa and Mohenjo-daro: gridded cities",
        summary:
          "In the Indus valley, brick cities with drains, baths, and standardized weights flourish, linked by trade to Mesopotamia and beyond.",
      },
      {
        id: "bronze-akkadian-empire",
        year: -2300,
        thread: "civilizations",
        region: "mena",
        title: "Sargon of Akkad tries ruling it all",
        summary:
          "Sargon forges one of the first multi-ethnic empires in Mesopotamia, setting a template – and a warning – for later conquerors.",
      },
      {
        id: "bronze-mycenae",
        year: -1400,
        thread: "civilizations",
        region: "med-europe",
        title: "Mycenaean palace kingdoms",
        summary:
          "Fortified hilltop palaces in Greece oversee scribes, smiths, and warriors – the world that later Greeks remember in the tales of Agamemnon and Achilles.",
      },
      {
        id: "bronze-chariots",
        year: -1600,
        thread: "science",
        region: "mena",
        title: "Light chariots and composite bows",
        summary:
          "New horse-drawn chariots and powerful bows turn open plains into deadly racetracks for elite warriors from Egypt to China.",
      },
      {
        id: "bronze-shang-oracle-bones",
        year: -1300,
        thread: "ideas",
        region: "east-asia",
        title: "Oracle bones and early Chinese writing",
        summary:
          "Diviners in the Shang realm carve questions into bones, heat them until they crack, and read the answers – leaving the earliest known Chinese characters.",
      },
      {
        id: "bronze-saharan-trade",
        year: -1500,
        thread: "life",
        region: "africa",
        title: "Pastoralists and traders cross a greener Sahara",
        summary:
          "As the Sahara slowly dries, herders and traders move along river valleys and oases, carrying beads, stories, and early metalwork between north and south.",
      },
      {
        id: "bronze-late-bronze-collapse",
        year: -1200,
        thread: "civilizations",
        region: "med-europe",
        title: "The Late Bronze Age systems crash",
        summary:
          "Within a few decades, palaces from Greece to Hatti to parts of Egypt burn or vanish; droughts, rebellions, and mysterious 'Sea Peoples' turn connected prosperity into fragmentation.",
      },
      {
        id: "bronze-olmec",
        year: -1100,
        thread: "culture",
        region: "americas",
        title: "Olmec heads on the Gulf Coast",
        summary:
          "In what is now Mexico, artisans carve giant basalt heads and build ritual platforms – hints of a formative Mesoamerican culture.",
      },
      {
        id: "bronze-everyday-village-woman",
        year: -1400,
        thread: "life",
        region: "med-europe",
        title: "A village woman in the Bronze Age world",
        summary:
          "Her day is a loop of grinding grain, weaving cloth, fetching water, and managing children, while distant palaces and gods feel both protective and terrifyingly distant.",
      },
    ],
  },
  {
    id: "classical-peaks",
    name: "Classical Peaks & Great Religions",
    start: -1000,
    end: 600,
    tagline:
      "Iron empires, city-state drama, and big ideas – from Greek philosophy to Buddhism, Christianity, and early Chinese classics.",
    entries: [
      {
        id: "classical-neo-assyrian",
        year: -900,
        thread: "civilizations",
        region: "mena",
        title: "Neo-Assyrian terror and logistics",
        summary:
          "With iron weapons, siege engines, and a ruthless reputation, Assyria builds a fear-based empire knit together by roads and forced migrations.",
      },
      {
        id: "classical-persian-empire",
        year: -550,
        thread: "civilizations",
        region: "mena",
        title: "Cyrus the Great builds the Persian Empire",
        summary:
          "Rather than smash every culture flat, Persia rules through local governors and religious tolerance, stretching from the Aegean to the Indus.",
      },
      {
        id: "classical-greek-poleis",
        year: -750,
        thread: "civilizations",
        region: "med-europe",
        title: "Greek city-states experiment with politics",
        summary:
          "Tiny poleis like Athens and Sparta try different ways of running a community – from radical citizen assemblies to strict military oligarchies.",
      },
      {
        id: "classical-roman-republic-empire",
        year: -146,
        thread: "civilizations",
        region: "med-europe",
        title: "Rome gobbles the Mediterranean",
        summary:
          "After defeating Carthage and rivals, Rome turns the Mediterranean into a Roman lake – first as a republic, then under emperors with marble PR.",
      },
      {
        id: "classical-maurya-ashoka",
        year: -260,
        thread: "civilizations",
        region: "south-asia",
        title: "Ashoka’s pivot from conquest to dharma",
        summary:
          "After a brutal war, the Mauryan emperor Ashoka publicly rejects unnecessary violence, sponsoring Buddhist missions and moral edicts on stone pillars.",
      },
      {
        id: "classical-han-china",
        year: -140,
        thread: "civilizations",
        region: "east-asia",
        title: "Han dynasty consolidates a Chinese empire",
        summary:
          "The Han court blends Legalist bureaucracy with Confucian ideals, sending officials, soldiers, and merchants deep into Central Asia.",
      },
      {
        id: "classical-buddha",
        year: -500,
        thread: "ideas",
        region: "south-asia",
        title: "The Buddha teaches a path out of suffering",
        summary:
          "Siddhartha Gautama argues that suffering has causes – craving and ignorance – and offers an eightfold path to change how we live and see the world.",
      },
      {
        id: "classical-confucius",
        year: -500,
        thread: "ideas",
        region: "east-asia",
        title: "Confucius rethinks order after chaos",
        summary:
          "In a time of political breakdown, Confucius says good government starts with personal virtue, ritual, and people knowing their roles.",
      },
      {
        id: "classical-axial-greece",
        year: -399,
        thread: "ideas",
        region: "med-europe",
        title: "Socrates is executed in Athens",
        summary:
          "Athenian democracy puts its own critic to death, but his questions about justice and the good life echo through Plato, Aristotle, and beyond.",
      },
      {
        id: "classical-jesus-christianity",
        year: 30,
        thread: "ideas",
        region: "mena",
        title: "A small Jesus movement in the Roman Empire",
        summary:
          "A Galilean preacher is executed by Rome; his followers claim he rose again and begin spreading a message of salvation that slowly moves from sect to state religion.",
      },
      {
        id: "classical-maya-cities",
        year: 250,
        thread: "civilizations",
        region: "americas",
        title: "Classic Maya city-states",
        summary:
          "In the tropical forests of Mesoamerica, stepped pyramids, observatories, and plazas rise as Maya kings compete, ally, and record dates in stone.",
      },
      {
        id: "classical-paper-china",
        year: 100,
        thread: "science",
        region: "east-asia",
        title: "Paper begins to replace bamboo and silk",
        summary:
          "Chinese artisans mash bark, rags, and fibers into sheets, creating a cheaper writing surface that will quietly transform how ideas spread.",
      },
      {
        id: "classical-greek-tragedy",
        year: -450,
        thread: "culture",
        region: "med-europe",
        title: "Greek tragedy picks apart heroic myths",
        summary:
          "Playwrights like Aeschylus and Sophocles put familiar legends on stage, asking what happens when pride, fate, and bad choices collide.",
      },
      {
        id: "classical-everyday-roman-city",
        year: 150,
        thread: "life",
        region: "med-europe",
        title: "Crowded life in a Roman tenement",
        summary:
          "In Rome or Alexandria, most people live in multi-story apartment blocks, dodging chamber pots, street vendors, and the constant hum of empire.",
      },
    ],
  },
  {
    id: "caliphates-silk",
    name: "Caliphates, Kingdoms & Silk Roads",
    start: 600,
    end: 1300,
    tagline:
      "Caravans, manuscripts, and merchant ships knit Afro-Eurasia together while new faiths and kingdoms claim their corners.",
    entries: [
      {
        id: "caliphates-rise-of-islam",
        year: 632,
        thread: "ideas",
        region: "mena",
        title: "Islam emerges from Arabia",
        summary:
          "Following the life of Muhammad, communities across Arabia and beyond are drawn into a new monotheistic faith with its own scripture and law.",
      },
      {
        id: "caliphates-umayyad-abbasid",
        year: 750,
        thread: "civilizations",
        region: "mena",
        title: "From Umayyad to Abbasid caliphates",
        summary:
          "Power shifts from Damascus to Baghdad, and the caliphate becomes both an empire and a cosmopolitan hub pulling in knowledge from Greece, Persia, India, and beyond.",
      },
      {
        id: "caliphates-baghdad-house-of-wisdom",
        year: 830,
        thread: "science",
        region: "mena",
        title: "Baghdad’s translation movement",
        summary:
          "Scholars translate and critique texts on medicine, astronomy, and philosophy, helping preserve – and upgrade – much of the ancient world’s science.",
      },
      {
        id: "caliphates-swahili-coast",
        year: 1100,
        thread: "civilizations",
        region: "africa",
        title: "Swahili coast trading cities",
        summary:
          "Stone towns like Kilwa and Mombasa link African hinterlands to the Indian Ocean trade, exporting gold and ivory and importing textiles, beads, and ideas.",
      },
      {
        id: "caliphates-song-china",
        year: 1100,
        thread: "civilizations",
        region: "east-asia",
        title: "Song dynasty’s commercial boom",
        summary:
          "Paper money, busy markets, and dense cities along China’s rivers turn parts of East Asia into one of the most monetized, urban premodern societies.",
      },
      {
        id: "caliphates-silk-road-caravans",
        year: 900,
        thread: "life",
        region: "east-asia",
        title: "Caravan life along the Silk Roads",
        summary:
          "Merchants and guides trudge for weeks between oases, swapping silk, spices, horses, and gossip in caravanserai courtyards.",
      },
      {
        id: "caliphates-angkor-wat",
        year: 1150,
        thread: "culture",
        region: "south-asia",
        title: "Angkor’s stone cities in Southeast Asia",
        summary:
          "In the forests of Cambodia, Khmer rulers build temple-cities like Angkor Wat, mixing Hindu and later Buddhist imagery with giant reservoirs and canals.",
      },
      {
        id: "caliphates-chola-indian-ocean",
        year: 1050,
        thread: "civilizations",
        region: "south-asia",
        title: "Chola fleets and Indian Ocean trade",
        summary:
          "South Indian kings back long-distance merchants and temple networks, sending ships as far as Southeast Asia to tap into a booming ocean economy.",
      },
      {
        id: "caliphates-feudal-europe",
        year: 1200,
        thread: "civilizations",
        region: "med-europe",
        title: "Castles, cathedrals, and fragmented rule in Europe",
        summary:
          "Power in medieval Europe is patchy – local lords, bishops, and kings barter loyalty, while stone cathedrals try to point everyone’s eyes upward.",
      },
      {
        id: "caliphates-mali-empire",
        year: 1300,
        thread: "civilizations",
        region: "africa",
        title: "Mali Empire and gold routes",
        summary:
          "West African rulers control rich goldfields and trans-Saharan trade, sponsoring towns like Timbuktu that blend commerce and scholarship.",
      },
      {
        id: "caliphates-maya-everyday",
        year: 900,
        thread: "life",
        region: "americas",
        title: "Farmers and artisans after Classic Maya peaks",
        summary:
          "As some great cities decline, many Maya communities keep farming maize, weaving cloth, and observing the stars, far from royal dramas.",
      },
      {
        id: "caliphates-gunpowder-early",
        year: 1200,
        thread: "science",
        region: "east-asia",
        title: "Gunpowder edges onto the battlefield",
        summary:
          "Originally a byproduct of alchemy, gunpowder begins showing up in fire lances and crude bombs in China – noisy hints of future wars.",
      },
      {
        id: "caliphates-oceania-navigators",
        year: 1000,
        thread: "life",
        region: "oceania",
        title: "Polynesian wayfinders cross open oceans",
        summary:
          "Using stars, swells, and seabird patterns, navigators guide double-hulled canoes between tiny islands, turning the Pacific into a mental map.",
      },
      {
        id: "caliphates-european-epics",
        year: 1200,
        thread: "culture",
        region: "med-europe",
        title: "Sagas, chansons, and courtly love",
        summary:
          "From Icelandic sagas to troubadour songs, storytellers mix violence, honor, and romantic longing in the halls of chiefs and courts.",
      },
    ],
  },
  {
    id: "empires-plagues-renaissance",
    name: "Empires, Plagues & Renaissances",
    start: 1300,
    end: 1700,
    tagline:
      "Black Death, gunpowder empires, printing presses, and bursts of art and inquiry from Florence to Isfahan to Kyoto.",
    entries: [
      {
        id: "empires-black-death",
        year: 1350,
        thread: "life",
        region: "med-europe",
        title: "The Black Death rewrites everyday life",
        summary:
          "Plague ships and caravan rats carry Yersinia pestis across Eurasia and North Africa, killing huge shares of the population and upending labor, faith, and family structures.",
      },
      {
        id: "empires-ming-china",
        year: 1400,
        thread: "civilizations",
        region: "east-asia",
        title: "Ming dynasty and rebuilding after Mongols",
        summary:
          "New rulers repair canals, plant forests, and rebuild cities, mixing suspicion of foreign rule with dazzling porcelain and bureaucratic exams.",
      },
      {
        id: "empires-timurid-safavid-mughal",
        year: 1600,
        thread: "civilizations",
        region: "south-asia",
        title: "Mughal India at its height",
        summary:
          "A wealthy, diverse empire throws up gardens, forts, and marble mausoleums like the Taj Mahal, while court chroniclers spin it all into legend.",
      },
      {
        id: "empires-ottoman-empire",
        year: 1550,
        thread: "civilizations",
        region: "mena",
        title: "Ottoman rule from the Balkans to the Red Sea",
        summary:
          "Janissaries, tax farmers, and scholars hold together a multilingual empire centered on Istanbul, controlling key trade routes between continents.",
      },
      {
        id: "empires-european-exploration",
        year: 1492,
        thread: "civilizations",
        region: "americas",
        title: "Spanish and Portuguese ships reach the Americas",
        summary:
          "Atlantic crossings link Old and New Worlds in a violent, lopsided exchange of people, diseases, crops, and silver.",
      },
      {
        id: "empires-printing-press",
        year: 1450,
        thread: "science",
        region: "med-europe",
        title: "Moveable type printing in Europe",
        summary:
          "Gutenberg and other printers turn books from hand-copied luxuries into mass-producible objects, supercharging debate, propaganda, and quiet reading.",
      },
      {
        id: "empires-renaissance-art",
        year: 1500,
        thread: "culture",
        region: "med-europe",
        title: "Italian Renaissance studios",
        summary:
          "Artists like Leonardo and Michelangelo blend classical references, anatomical study, and wealthy patron money into paintings and sculptures that still dominate museum postcards.",
      },
      {
        id: "empires-japanese-sengoku",
        year: 1550,
        thread: "civilizations",
        region: "east-asia",
        title: "Warring states in Japan",
        summary:
          "Regional warlords and their samurai battle for control amid shifting alliances, castle sieges, and the first trickle of European firearms and missionaries.",
      },
      {
        id: "empires-inca-road-system",
        year: 1500,
        thread: "science",
        region: "americas",
        title: "Inca roads and quipu record-keeping",
        summary:
          "Stone-paved roads and relay runners knit Andean highlands together, while knotted cords help administrators track labor, tribute, and storehouses without alphabetic writing.",
      },
      {
        id: "empires-great-zimbabwe",
        year: 1450,
        thread: "civilizations",
        region: "africa",
        title: "Great Zimbabwe’s stone walls",
        summary:
          "Dry-stone enclosures and towers in southern Africa anchor a regional trade network dealing in gold, cattle, and imported beads from far across the ocean.",
      },
      {
        id: "empires-religious-reformations",
        year: 1550,
        thread: "ideas",
        region: "med-europe",
        title: "Reformations and religious wars in Europe",
        summary:
          "Pamphlets, preachers, and princes tear Western Christianity into competing camps, turning theology into a very literal matter of life and death.",
      },
      {
        id: "empires-art-teatro-noh",
        year: 1600,
        thread: "culture",
        region: "east-asia",
        title: "Noh and kabuki on Japanese stages",
        summary:
          "Masked Noh drama and rowdy kabuki theaters offer stylized ghosts, samurai, and love stories to audiences ranging from samurai to townspeople.",
      },
      {
        id: "empires-plantation-life-caribbean",
        year: 1700,
        thread: "life",
        region: "americas",
        title: "Life on a Caribbean sugar plantation",
        summary:
          "Enslaved Africans endure brutal labor, surveillance, and punishment to feed Europe’s sweet tooth – an everyday that’s both routine and violently unstable.",
      },
      {
        id: "empires-oceania-micronesia",
        year: 1600,
        thread: "life",
        region: "oceania",
        title: "Island life in the Pacific before full contact",
        summary:
          "Most days revolve around fishing, gardening, and ritual, while distant sails or storms occasionally remind people how small their islands are in a vast ocean.",
      },
    ],
  },
  {
    id: "revolutions-industrial",
    name: "Revolutions & Machines",
    start: 1700,
    end: 1914,
    tagline:
      "Kings fall, factories rise, and steam, wires, and railroads quietly rewire what it means to be human.",
    entries: [
      {
        id: "rev-enlightenment",
        year: 1750,
        thread: "ideas",
        region: "med-europe",
        title: "Enlightenment salons and pamphlets",
        summary:
          "Thinkers argue that reason, not birth or tradition, should guide politics and society, and their essays circulate like intellectual contraband.",
      },
      {
        id: "rev-american-revolution",
        year: 1776,
        thread: "civilizations",
        region: "americas",
        title: "Thirteen colonies declare independence",
        summary:
          "American colonists publish a break-up letter to the British crown, claiming governments derive their power from the consent of the governed.",
      },
      {
        id: "rev-french-revolution",
        year: 1789,
        thread: "civilizations",
        region: "med-europe",
        title: "French Revolution detonates monarchy",
        summary:
          "Paris crowds, debt, and bad harvests help topple the king, unleashing years of radical experiments in equality, terror, and empire.",
      },
      {
        id: "rev-haitian-revolution",
        year: 1804,
        thread: "civilizations",
        region: "americas",
        title: "Haiti: a successful slave revolt",
        summary:
          "Enslaved and free Black people on Saint-Domingue overthrow colonial rule, terrifying slaveholders across the Americas and rewriting the script on who can claim liberty.",
      },
      {
        id: "rev-steam-engine",
        year: 1770,
        thread: "science",
        region: "med-europe",
        title: "Steam engines escape the mine",
        summary:
          "Improvements by engineers like James Watt turn clunky pumps into general-purpose power sources for factories, ships, and locomotives.",
      },
      {
        id: "rev-railways",
        year: 1830,
        thread: "science",
        region: "med-europe",
        title: "Railways compress distance",
        summary:
          "Tracks and timetables let coal, cloth, and people move at speeds that would have seemed supernatural a century earlier.",
      },
      {
        id: "rev-telegraph",
        year: 1850,
        thread: "science",
        region: "med-europe",
        title: "Telegraph wires carry thoughts at light speed",
        summary:
          "For the first time, messages outrun horses and ships; a short coded tap in London can move stock prices in New York minutes later.",
      },
      {
        id: "rev-meiji-japan",
        year: 1868,
        thread: "civilizations",
        region: "east-asia",
        title: "Meiji Restoration and selective modernization",
        summary:
          "Samurai lose formal power as Japan’s leaders decide to copy Western industry and military tech while fiercely guarding their own identity.",
      },
      {
        id: "rev-romanticism",
        year: 1820,
        thread: "culture",
        region: "med-europe",
        title: "Romantic artists push back on pure reason",
        summary:
          "Poets and painters lean into wild landscapes, intense emotion, and national myths in reaction to industrial smoke and tidy rationalism.",
      },
      {
        id: "rev-scramble-for-africa",
        year: 1884,
        thread: "civilizations",
        region: "africa",
        title: "European powers carve up Africa on paper",
        summary:
          "At conferences and in back rooms, European states draw borders with little regard for local realities, then send soldiers and companies to make their maps real.",
      },
      {
        id: "rev-everyday-factory-worker",
        year: 1850,
        thread: "life",
        region: "med-europe",
        title: "Life on the factory floor",
        summary:
          "A teenager leaves a village for a grimy city, trading seasonal farm work for long shifts, loud machines, and wages that barely cover rent and food.",
      },
      {
        id: "rev-oceania-colonial",
        year: 1890,
        thread: "life",
        region: "oceania",
        title: "Colonial rule in the Pacific",
        summary:
          "Island communities navigate new missions, plantations, and administrators, trying to protect land and sacred sites as distant capitals debate their fate.",
      },
    ],
  },
  {
    id: "world-wars",
    name: "World Wars & Ideologies",
    start: 1914,
    end: 1991,
    tagline:
      "Industrial war, mass politics, decolonization, and a Cold War that turns the whole planet into a chessboard.",
    entries: [
      {
        id: "ww1-outbreak",
        year: 1914,
        thread: "civilizations",
        region: "med-europe",
        title: "World War I: alliances stumble into catastrophe",
        summary:
          "A regional crisis in the Balkans drags empires into trench warfare, barbed wire, and artillery barrages that chew up a generation.",
      },
      {
        id: "ww1-trenches-life",
        year: 1916,
        thread: "life",
        region: "med-europe",
        title: "Life in the trenches",
        summary:
          "Soldiers live with mud, rats, gas masks, and boredom punctuated by terror, while letters home try to make sense of the chaos.",
      },
      {
        id: "ww-russian-revolution",
        year: 1917,
        thread: "civilizations",
        region: "med-europe",
        title: "Revolution topples the Russian Empire",
        summary:
          "War, hunger, and anger help Bolsheviks seize power, turning one of Europe’s oldest monarchies into the first long-lived communist state.",
      },
      {
        id: "ww-decolonization-india",
        year: 1947,
        thread: "civilizations",
        region: "south-asia",
        title: "Partition and independence in South Asia",
        summary:
          "British rule ends with the creation of India and Pakistan, triggering massive migrations, violence, and new debates about nationhood.",
      },
      {
        id: "ww2-axis-allies",
        year: 1939,
        thread: "civilizations",
        region: "med-europe",
        title: "World War II and total war",
        summary:
          "Fascist expansion and older imperial rivalries explode into a global conflict of blitzkrieg, genocide, and firebombing.",
      },
      {
        id: "ww-holocaust",
        year: 1942,
        thread: "life",
        region: "med-europe",
        title: "The Holocaust’s industrialized murder",
        summary:
          "Nazi Germany and collaborators use trains, camps, and paperwork to murder millions of Jews and other targeted groups – bureaucracy turned into a weapon.",
      },
      {
        id: "ww-atomic-bomb",
        year: 1945,
        thread: "science",
        region: "americas",
        title: "Nuclear weapons usher in the atomic age",
        summary:
          "A crash program in physics and engineering unleashes bombs that can erase cities in seconds, and a new, constant background anxiety.",
      },
      {
        id: "ww-united-nations",
        year: 1945,
        thread: "civilizations",
        region: "med-europe",
        title: "The United Nations is founded",
        summary:
          "Exhausted states set up a new forum meant to prevent future world wars, even as old rivalries quietly reconfigure themselves.",
      },
      {
        id: "ww-cold-war",
        year: 1950,
        thread: "ideas",
        region: "americas",
        title: "Cold War ideologies harden",
        summary:
          "Capitalism and communism become more than economic systems; they turn into global identities, propaganda campaigns, and reasons to arm client states.",
      },
      {
        id: "ww-nonaligned",
        year: 1961,
        thread: "civilizations",
        region: "africa",
        title: "Non-aligned voices in a polarized world",
        summary:
          "Leaders from newly independent states meet to insist they are not just pawns of Washington or Moscow, sketching out a different kind of global politics.",
      },
      {
        id: "ww-space-race",
        year: 1969,
        thread: "science",
        region: "americas",
        title: "Humans walk on the Moon",
        summary:
          "Cold War rivalry pushes rockets, computers, and engineering far enough that a handful of people bounce across lunar dust while millions watch on TV.",
      },
      {
        id: "ww-civil-rights-us",
        year: 1963,
        thread: "ideas",
        region: "americas",
        title: "Civil rights movements challenge segregation",
        summary:
          "Organizers, students, and clergy confront racist laws and customs, using marches, boycotts, and cameras to force change in public.",
      },
      {
        id: "ww-everyday-tv-age",
        year: 1975,
        thread: "life",
        region: "med-europe",
        title: "Everyday life in the age of television",
        summary:
          "Evening routines in many countries now center on the glowing box – news, sitcoms, and ads subtly synchronizing what people see and talk about.",
      },
      {
        id: "ww-cold-war-ends",
        year: 1991,
        thread: "civilizations",
        region: "med-europe",
        title: "The Soviet Union dissolves",
        summary:
          "Economic strain and political reform unravel the USSR, ending the Cold War’s bipolar standoff and launching new uncertainties from Berlin to Central Asia.",
      },
    ],
  },
  {
    id: "globalization-web-climate",
    name: "Globalization, Web & Climate Crunch",
    start: 1991,
    end: 2100,
    tagline:
      "Cheap flights, fiber cables, and rising seas – the world gets hyper-connected and strangely fragile at the same time.",
    entries: [
      {
        id: "globalization-www",
        year: 1993,
        thread: "science",
        region: "med-europe",
        title: "The World Wide Web goes public",
        summary:
          "What began as a tool for physicists becomes an everyday portal, letting anyone with a dial-up modem jump between documents and conversations worldwide.",
      },
      {
        id: "globalization-mobile-phones",
        year: 2005,
        thread: "science",
        region: "africa",
        title: "Cheap mobile phones leapfrog landlines",
        summary:
          "In many countries, people skip the whole wired phase, jumping straight to pocket-sized computers that handle banking, news, and gossip.",
      },
      {
        id: "globalization-china-rise",
        year: 2010,
        thread: "civilizations",
        region: "east-asia",
        title: "China as a manufacturing and financial giant",
        summary:
          "Decades of reform turn coastal cities into global factory floors and tech hubs, reshaping trade routes that once ran mostly Westward.",
      },
      {
        id: "globalization-eu-expansion",
        year: 2004,
        thread: "civilizations",
        region: "med-europe",
        title: "European Union grows eastward",
        summary:
          "Former Eastern bloc states join a sprawling union of open borders, common regulations, and endless arguments about sovereignty.",
      },
      {
        id: "globalization-social-media",
        year: 2010,
        thread: "culture",
        region: "americas",
        title: "Social media feeds and algorithmic timelines",
        summary:
          "Statuses, selfies, and short videos become main stages for identity and politics, while unseen code decides what most people see first.",
      },
      {
        id: "globalization-bollywood-nollywood-kpop",
        year: 2015,
        thread: "culture",
        region: "south-asia",
        title: "Global pop beyond Hollywood",
        summary:
          "Bollywood musicals, Nollywood dramas, K‑pop choreographies, and Turkish soap operas find fans far from their home markets through DVDs, satellites, and streams.",
      },
      {
        id: "globalization-urban-megacities",
        year: 2020,
        thread: "life",
        region: "east-asia",
        title: "Life in a 20-million-person megacity",
        summary:
          "Commuters shuffle through subways and elevated walkways, ordering food and rides on apps while housing prices float in a different, unreal-looking universe.",
      },
      {
        id: "globalization-migrant-workers-gulf",
        year: 2015,
        thread: "life",
        region: "mena",
        title: "Migrant workers in Gulf megaprojects",
        summary:
          "Workers from South and Southeast Asia live in cramped camps and send money home, building towers and stadiums in desert cities that barely existed a few decades ago.",
      },
      {
        id: "globalization-indigenous-rights",
        year: 2010,
        thread: "ideas",
        region: "americas",
        title: "Indigenous rights and recognition movements",
        summary:
          "From Canada to the Amazon, Indigenous communities push for land rights, language revival, and a say in how resources – and histories – are managed.",
      },
      {
        id: "globalization-climate-science",
        year: 2001,
        thread: "science",
        region: "med-europe",
        title: "Climate models ring louder alarms",
        summary:
          "Successive scientific reports show more clearly that burning fossil fuels is heating the planet, raising seas and amplifying extreme weather.",
      },
      {
        id: "globalization-paris-agreement",
        year: 2015,
        thread: "civilizations",
        region: "med-europe",
        title: "Paris climate agreement",
        summary:
          "Almost every country signs on to a shared plan to limit global warming, even as their domestic politics and interests pull in different directions.",
      },
      {
        id: "globalization-digital-divide",
        year: 2020,
        thread: "life",
        region: "africa",
        title: "On the far side of the digital divide",
        summary:
          "In many rural communities, school, work, and medicine still hinge on patchy signals or slow connections, making access to the web a daily negotiation.",
      },
      {
        id: "globalization-covid19",
        year: 2020,
        thread: "life",
        region: "east-asia",
        title: "A pandemic in a connected world",
        summary:
          "A new virus hops flights and borders faster than most governments react; video calls, masks, and dashboards become part of everyday vocabulary.",
      },
      {
        id: "globalization-future-uncertain",
        year: 2050,
        thread: "ideas",
        region: "oceania",
        title: "Thinking about futures on a warming planet",
        summary:
          "In low-lying islands and coastal cities, planners and activists debate relocation, adaptation, and what justice looks like when the map itself is changing.",
      },
    ],
  },
];
