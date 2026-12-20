// Browse pages ("hubs"): one static page per Texas metro and per kind of show,
// built by scripts/build-pages.mjs, with preview images from scripts/render-og.mjs.
// The homepage footer links to them too. Membership is decided here only.

const AUSTIN = ["Austin", "Round Rock", "Cedar Park", "Georgetown", "Pflugerville", "Leander", "Hutto", "Taylor",
  "McDade", "Bastrop", "Elgin", "Lockhart", "Kyle", "Buda", "San Marcos", "Dripping Springs", "Lakeway", "Manor"];
const DFW = ["Dallas", "Fort Worth", "Arlington", "Frisco", "McKinney", "Plano", "Allen", "Richardson", "Southlake",
  "Irving", "Grapevine", "Denton", "Garland", "Carrollton", "Lewisville", "Mesquite", "Grand Prairie", "Flower Mound",
  "Keller", "Rockwall", "Mansfield", "Addison", "Coppell", "Colleyville", "Prosper", "Little Elm", "Wylie", "Weatherford"];
const HOUSTON = ["Houston", "The Woodlands", "Magnolia", "Galveston", "Todd Mission", "Katy", "Sugar Land", "Pearland",
  "Conroe", "Spring", "Tomball", "Kemah", "League City", "Cypress", "Humble", "Baytown", "Pasadena", "Richmond",
  "Friendswood", "Montgomery", "Kingwood"];
const SA_HILL = ["San Antonio", "Seguin", "Boerne", "New Braunfels", "Gruene (New Braunfels)", "Fredericksburg",
  "Wimberley", "Kerrville", "Comfort", "Bandera", "Helotes", "Schertz", "Castroville", "Blanco", "Johnson City"];

const WEST = ["El Paso", "Midland", "Odessa", "Lubbock", "Amarillo", "San Angelo", "Abilene", "Alpine", "Marfa",
  "Fort Davis", "Big Spring", "Wichita Falls", "Canyon", "Plainview", "Snyder", "Sweetwater", "Fort Stockton"];
const EAST = ["Canton", "Longview", "Kilgore", "Palestine", "Nacogdoches", "Tyler", "Lufkin", "Marshall", "Jefferson",
  "Texarkana", "Mineola", "Athens", "Jacksonville", "Henderson", "Mount Pleasant", "Sulphur Springs", "Crockett"];

const inCities = (list) => (e) => e.state === "TX" && list.includes(e.city);

// The spring the "spring" page is about: this year through May, then next year.
const NOW = new Date();
const SPRING_YEAR = NOW.getMonth() > 4 ? NOW.getFullYear() + 1 : NOW.getFullYear();
const inSpring = (e) => { const m = +e.start.slice(5, 7); return +e.start.slice(0, 4) === SPRING_YEAR && m >= 3 && m <= 5; };

export const HUBS = [
  {
    key: "austin", label: "Austin area", path: "/austin-craft-fairs-and-markets/",
    title: "Austin craft fairs & markets taking vendors: deadlines and booth fees",
    h1: "Austin craft fairs &amp; <em>markets</em>",
    ogTitle: "Austin craft fairs &amp; <em>markets</em>",
    lede: "Craft fairs, art fairs, maker markets and monthly markets in Austin and the towns around it (Round Rock, Cedar Park, Georgetown and nearby) that take vendor applications. Fixed deadlines come first, then the markets you can apply to any time.",
    match: inCities(AUSTIN),
  },
  {
    key: "dfw", label: "Dallas–Fort Worth", path: "/dallas-fort-worth-craft-fairs-and-markets/",
    title: "Dallas–Fort Worth craft fairs & markets taking vendors: deadlines and booth fees",
    h1: "DFW craft fairs &amp; <em>markets</em>",
    ogTitle: "Dallas–Fort Worth craft fairs &amp; <em>markets</em>",
    lede: "Craft fairs, art festivals, conventions and maker markets across Dallas, Fort Worth and the suburbs (Frisco, McKinney, Arlington, Richardson and more) that take vendor applications. Fixed deadlines come first, then the markets you can apply to any time.",
    match: inCities(DFW),
  },
  {
    key: "houston", label: "Houston area", path: "/houston-craft-fairs-and-markets/",
    title: "Houston craft fairs & markets taking vendors: deadlines and booth fees",
    h1: "Houston craft fairs &amp; <em>markets</em>",
    ogTitle: "Houston craft fairs &amp; <em>markets</em>",
    lede: "Craft fairs, art festivals, conventions and markets in Houston and nearby (The Woodlands, Magnolia, Galveston and more) that take vendor applications. Fixed deadlines come first, then the markets you can apply to any time.",
    match: inCities(HOUSTON),
  },
  {
    key: "san-antonio", label: "San Antonio & Hill Country", path: "/san-antonio-hill-country-craft-fairs-and-markets/",
    title: "San Antonio & Hill Country craft fairs & markets taking vendors",
    h1: "San Antonio &amp; Hill Country <em>markets</em>",
    ogTitle: "San Antonio &amp; Hill Country <em>markets</em>",
    lede: "Market days, craft fairs and art fairs in San Antonio and the Hill Country (Boerne, New Braunfels, Seguin, Wimberley, Fredericksburg and more) that take vendor applications. Fixed deadlines come first, then the markets you can apply to any time.",
    match: inCities(SA_HILL),
  },
  {
    key: "artist-alley", label: "Artist alleys & cons", path: "/texas-artist-alley-applications/",
    title: "Texas artist alley & convention vendor applications: deadlines and table fees",
    h1: "Texas artist alley <em>applications</em>",
    ogTitle: "Texas artist alley <em>applications</em>",
    lede: "Anime, comic and fan conventions in Texas with an artist alley or vendor hall, with table fees, deadlines and whether tables are juried. Many sell out months ahead, and some only take waitlist applications.",
    match: (e) => e.state === "TX" && (e.type === "Convention" || (e.tags || []).includes("artist alley")),
  },
  {
    key: "craft-fairs", label: "Craft fairs & maker markets", path: "/texas-craft-fairs-and-maker-markets/",
    title: "Texas craft fairs & maker markets taking vendors: deadlines and booth fees",
    h1: "Texas craft fairs &amp; maker <em>markets</em>",
    ogTitle: "Texas craft fairs &amp; maker <em>markets</em>",
    lede: "Holiday bazaars, craft shows, fiber festivals and maker markets across Texas that take handmade vendors, with booth fees, deadlines and whether they're juried.",
    match: (e) => e.state === "TX" && (e.type === "Craft fair" || e.type === "Maker market"),
  },
  {
    key: "monthly", label: "Monthly markets", path: "/texas-monthly-markets-for-vendors/",
    title: "Texas monthly markets for vendors: booth fees and how to apply",
    h1: "Texas monthly <em>markets</em>",
    ogTitle: "Texas monthly <em>markets</em>",
    lede: "Market days, trade days, art walks and other standing markets that run every week or month in Texas. Most take vendors on a rolling basis, so the useful facts are the booth fee, the next date and how far ahead to apply.",
    match: (e) => e.state === "TX" && e.type === "Standing market",
  },
  {
    key: "west-texas", label: "West Texas & Panhandle", path: "/west-texas-craft-fairs-and-markets/",
    descNoun: "West Texas and Panhandle shows",
    title: "West Texas craft fairs, art shows & cons taking vendors: El Paso, Lubbock, Midland",
    h1: "West Texas &amp; Panhandle <em>markets</em>",
    ogTitle: "West Texas &amp; Panhandle <em>markets</em>",
    lede: "Craft fairs, art shows, market days and conventions in El Paso, Lubbock, Amarillo, Midland, Odessa, San Angelo, Wichita Falls and the rest of West Texas that take vendor applications. Fixed deadlines come first, then the shows you can apply to any time.",
    match: inCities(WEST),
  },
  {
    key: "east-texas", label: "East Texas", path: "/east-texas-craft-fairs-and-markets/",
    descNoun: "East Texas shows",
    title: "East Texas craft fairs, festivals & trade days taking vendors: Canton, Tyler, Longview",
    h1: "East Texas craft fairs &amp; <em>markets</em>",
    ogTitle: "East Texas craft fairs &amp; <em>markets</em>",
    lede: "Trade days, festivals, art pavilions and fiber fests in Canton, Longview, Kilgore, Tyler, Palestine, Nacogdoches and the rest of the Piney Woods that take vendor applications. Fixed deadlines come first, then the shows you can apply to any time.",
    match: inCities(EAST),
  },
  {
    key: "art-festivals", label: "Art festivals", path: "/texas-art-festivals-artist-applications/",
    descNoun: "Texas art festivals",
    title: "Texas art festivals accepting artist applications: deadlines, booth and jury fees",
    h1: "Texas art festivals taking <em>artists</em>",
    ogTitle: "Texas art festivals taking <em>artists</em>",
    lede: "Outdoor and indoor art festivals across Texas that take artist applications, most of them juried through ZAPP, Eventeny or the festival’s own form. Each row has the booth fee and whether there’s a jury; the listing has the application fee and what the jury looks at.",
    match: (e) => e.state === "TX" && e.type === "Art fair",
  },
  {
    key: "spring", label: `Spring ${SPRING_YEAR} shows`, path: "/texas-spring-craft-fairs-and-art-festivals/",
    descNoun: `Texas shows happening in spring ${SPRING_YEAR}`,
    title: `Texas spring ${SPRING_YEAR} craft fairs & art festivals taking vendors`,
    h1: `Spring ${SPRING_YEAR} Texas <em>shows</em>`,
    ogTitle: `Spring ${SPRING_YEAR} Texas <em>shows</em>`,
    lede: `Craft fairs, art festivals, maker markets and conventions in Texas that happen from March through May ${SPRING_YEAR}. Spring shows fill up early, and many of the juried ones close applications in winter, so the deadlines here come sooner than the shows.`,
    match: (e) => e.state === "TX" && e.type !== "Standing market" && inSpring(e),
  },
  {
    key: "under-100", label: "Booths $100 or less", path: "/texas-vendor-booths-under-100/",
    descNoun: "Texas shows with a booth for $100 or less",
    title: "Cheap vendor booths in Texas: markets and fairs with booths $100 or less",
    h1: "Texas booths for <em>$100 or less</em>",
    ogTitle: "Texas booths for <em>$100 or less</em>",
    lede: "Texas markets, fairs and conventions where the cheapest booth or table is $100 or less, which makes them a lower-risk way to try a new show. The fee shown is the lowest published one; some charge per day, add an application fee or price corners and power higher.",
    match: (e) => e.state === "TX" && e.fee != null && e.fee <= 100,
  },
  {
    key: "fiber", label: "Fiber festivals", path: "/texas-fiber-festivals-vendors/",
    descNoun: "Texas fiber festivals",
    title: "Texas fiber festivals taking vendors: yarn, fiber and fiber-arts markets",
    h1: "Texas fiber <em>festivals</em>",
    ogTitle: "Texas fiber <em>festivals</em>",
    lede: "Fiber festivals and yarn markets in Texas that take vendors: dyers, spinners, fiber farms, knitting and crochet makers and tool sellers. Most review applications for fit and product mix, so the listing notes what each one looks for.",
    match: (e) => e.state === "TX" && (e.tags || []).some((t) => t === "fiber arts" || t === "yarn"),
  },
];

/** The metro hub and the kind-of-show hubs a listing belongs to. */
export const hubsFor = (e) => HUBS.filter((h) => h.match(e));
