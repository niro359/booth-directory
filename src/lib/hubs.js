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

const inCities = (list) => (e) => e.state === "TX" && list.includes(e.city);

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
];

/** The metro hub and the kind-of-show hubs a listing belongs to. */
export const hubsFor = (e) => HUBS.filter((h) => h.match(e));
