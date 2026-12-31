/* DATA STRUCTURES: concept dictionary (N) and cause-effect graph (EDGES) */
const N = {
  runoff: { l: 'surface runoff', a: ['runoff'], d: 'Runoff: water flowing over the land surface instead of soaking in.' },

  sunlight: {
    l: 'incoming sunlight',
    a: [],
    d: 'Sun: the star that provides energy; also, to place something in the sun.'
  },
  solar: {
    l: 'solar energy',
    a: ['solar'],
    d: 'Solar: relating to the sun; also, relating to a solar (single) unit.'
  },
  radiation: {
    l: 'solar radiation',
    a: ['radiation'],
    d: 'Radiation: energy emitted as rays; also, harmful nuclear emission.'
  },
  sunshine: {
    l: 'bright sunshine',
    a: ['sunshine'],
    d: 'Sunshine: direct sunlight; also, cheerful happiness.'
  },
  sunny: {
    l: 'sunny weather',
    a: ['sunny'],
    d: 'Sunny: full of sunlight; also, cheerful in mood.'
  },
  heat: {
    l: 'thermal energy',
    a: [],
    d: 'Heat: thermal energy; also, to make something hot.'
  },
  hot: {
    l: 'high temperature',
    a: [],
    d: 'Hot: having high heat; also, very popular or spicy.'
  },
  hotter: {
    l: 'more hot',
    a: [],
    d: 'Hotter: having more heat; also, more exciting or intense.'
  },
  warm: {
    l: 'pleasantly warm',
    a: [],
    d: 'Warm: mildly heated; also, friendly and kind.'
  },
  warmer: {
    l: 'more warm',
    a: [],
    d: 'Warmer: more warm in temperature; also, a device that heats.'
  },
  warming: {
    l: 'becoming warm',
    a: ['warming'],
    d: 'Warming: rising in temperature; also, making someone feel welcome.'
  },
  cold: {
    l: 'low temperature',
    a: ['cold'],
    d: 'Cold: having low heat; also, unfriendly; also, an illness.'
  },
  colder: {
    l: 'more cold',
    a: ['colder'],
    d: 'Colder: lower in temperature; also, less friendly.'
  },
  cool: {
    l: 'slightly cool',
    a: ['cool'],
    d: 'Cool: moderately cold; also, stylish; also, to become less hot.'
  },
  heatwave: {
    l: 'prolonged heat',
    a: ['heatwave'],
    d: 'Heatwave: a long period of extreme heat; also, a sudden surge of popularity.'
  },
  thermal: {
    l: 'thermal property',
    a: ['thermal'],
    d: 'Thermal: relating to heat; also, designed to retain warmth.'
  },
  temperature: {
    l: 'temperature reading',
    a: ['temperature', 'heat', 'hot', 'hotter', 'warm', 'warmer'],
    d: 'Temperature: measure of molecular energy; also, degree of intensity.'
  },
  evaporate: {
    l: 'turn to vapor',
    a: ['evaporate'],
    d: 'Evaporate: to turn into vapor; also, to disappear suddenly.'
  },
  vaporize: {
    l: 'become vapor',
    a: ['vaporize'],
    d: 'Vaporize: to change into gas; also, to destroy completely.'
  },
  dry: {
    l: 'free from moisture',
    a: ['dry'],
    d: 'Dry: lacking water; also, dull; also, to remove moisture.'
  },
  drying: {
    l: 'removing moisture',
    a: ['drying'],
    d: 'Drying: becoming dry; also, making something dull.'
  },
  transpire: {
    l: 'release vapor',
    a: ['transpire'],
    d: 'Transpire: to release water vapor; also, to happen or become known.'
  },
  stomata: {
    l: 'leaf pores',
    a: ['stomata'],
    d: 'Stomata: tiny leaf openings; the plural of stoma.'
  },
  humid: {
    l: 'damp air',
    a: ['humid'],
    d: 'Humid: containing much moisture; also, heavy and uncomfortable.'
  },
  humidity: {
    l: 'air moisture',
    a: ['humidity'],
    d: 'Humidity: amount of water vapor; also, a state of dampness.'
  },
  vapor: {
    l: 'gaseous water',
    a: ['vapor'],
    d: 'Vapor: substance in gas form; also, a faint trace.'
  },
  steam: {
    l: 'hot vapor',
    a: ['steam'],
    d: 'Steam: hot water vapor; also, power; also, to cook; also, to get angry.'
  },
  condense: {
    l: 'vapor to liquid',
    a: ['condense'],
    d: 'Condense: to become liquid; also, to shorten or compress.'
  },
  dew: {
    l: 'morning droplets',
    a: ['dew'],
    d: 'Dew: moisture on surfaces; also, something fresh and pure.'
  },
  fog: {
    l: 'low cloud',
    a: ['fog'],
    d: 'Fog: thick low mist; also, confusion; also, to obscure.'
  },
  dewpoint: {
    l: 'saturation point',
    a: ['dew point'],
    d: 'Dew point: temperature for saturation; also, a critical threshold.'
  },
  cloud: {
    l: 'visible mass',
    a: ['cloud'],
    d: 'Cloud: suspended droplets; also, to make unclear; also, a computing network.'
  },
  cloudy: {
    l: 'overcast sky',
    a: ['cloudy'],
    d: 'Cloudy: covered with clouds; also, unclear or uncertain.'
  },
  overcast: {
    l: 'fully covered sky',
    a: ['overcast'],
    d: 'Overcast: covered by clouds; also, gloomy in mood.'
  },
  rain: {
    l: 'falling water',
    a: ['rain'],
    d: 'Rain: water falling; also, to fall in large amounts.'
  },
  rainfall: {
    l: 'amount of rain',
    a: ['rainfall'],
    d: 'Rainfall: total rain received; also, a heavy outpouring.'
  },
  rainy: {
    l: 'marked by rain',
    a: ['rainy'],
    d: 'Rainy: having rain; also, gloomy or unpromising.'
  },
  snow: {
    l: 'frozen crystals',
    a: ['snow'],
    d: 'Snow: frozen precipitation; also, to deceive; also, a white substance.'
  },
  hail: {
    l: 'frozen pellets',
    a: ['hail'],
    d: 'Hail: frozen pellets; also, to greet; also, to call out.'
  },
  storm: {
    l: 'violent weather',
    a: ['storm'],
    d: 'Storm: violent weather; also, a sudden outburst; also, to attack.'
  },
  drizzle: {
    l: 'light rain',
    a: ['drizzle'],
    d: 'Drizzle: fine light rain; also, to pour in thin drops.'
  },
  monsoon: {
    l: 'seasonal rains',
    a: ['monsoon'],
    d: 'Monsoon: seasonal wind bringing rain; also, a prolonged rainy season.'
  },
  drought: {
    l: 'prolonged dryness',
    a: ['drought'],
    d: 'Drought: long lack of rain; also, a severe shortage.'
  },
  flood: {
    l: 'water overflow',
    a: ['flood'],
    d: 'Flood: overflowing water; also, to inundate; also, a huge quantity.'
  },
  flooding: {
    l: 'inundation',
    a: ['flooding'],
    d: 'Flooding: overflow of water; also, overwhelming someone.'
  },
  erosion: {
    l: 'wearing away',
    a: ['erosion'],
    d: 'Erosion: gradual wearing away; also, slow loss of value.'
  },
  surface: {
    l: 'outer layer',
    a: ['surface'],
    d: 'Surface: outer part; also, to appear; also, to bring up.'
  },
  aquifer: {
    l: 'water-bearing layer',
    a: ['aquifer'],
    d: 'Aquifer: underground water layer; also, a natural storage system.'
  },
  water: {
    l: 'liquid supply',
    a: [],
    d: 'Water: clear liquid; also, to irrigate; also, to dilute.'
  },
  underground: {
    l: 'below ground',
    a: ['underground'],
    d: 'Underground: below the surface; also, secret or unofficial.'
  },
  percolation: {
    l: 'slow filtering',
    a: ['percolation'],
    d: 'Percolation: liquid seeping through; also, gradual spread.'
  },
  infiltration: {
    l: 'soaking in',
    a: ['infiltration'],
    d: 'Infiltration: entering a substance; also, secretly entering a group.'
  },
  seep: {
    l: 'to ooze',
    a: ['seep'],
    d: 'Seep: to flow slowly; also, a small leak.'
  },
  soil: {
    l: 'ground material',
    a: ['soil'],
    d: 'Soil: earth for plants; also, to make dirty or stain.'
  },
  moisture: {
    l: 'slight wetness',
    a: ['moisture'],
    d: 'Moisture: small amount of water; also, damp quality.'
  },
  wet: {
    l: 'containing water',
    a: ['wet'],
    d: 'Wet: soaked with liquid; also, rainy; also, to moisten.'
  },
  irrigation: {
    l: 'artificial watering',
    a: ['irrigation'],
    d: 'Irrigation: supplying water; also, a system of support.'
  },
  plant: {
    l: 'living vegetation',
    a: ['plant'],
    d: 'Plant: living green organism; also, to place firmly; also, a factory.'
  },
  tree: {
    l: 'woody plant',
    a: ['tree'],
    d: 'Tree: tall woody plant; also, a diagram structure.'
  },
  leaf: {
    l: 'foliage part',
    a: ['leaf'],
    d: 'Leaf: flat plant part; also, a page; also, to leave.'
  },
  forest: {
    l: 'dense woodland',
    a: ['forest'],
    d: 'Forest: large area of trees; also, a dense collection.'
  },
  crop: {
    l: 'cultivated plant',
    a: ['crop'],
    d: 'Crop: farm produce; also, a short whip; also, to cut short.'
  },
  roots: {
    l: 'underground parts',
    a: ['roots'],
    d: 'Roots: plant anchors; also, origins; also, to establish.'
  },
  grass: {
    l: 'low vegetation',
    a: ['grass'],
    d: 'Grass: low green plants; also, marijuana; also, to cover with grass.'
  },
  pressure: {
    l: 'force per area',
    a: ['pressure'],
    d: 'Pressure: force applied; also, stress; also, to persuade.'
  },
  atmospheric: {
    l: 'relating to air',
    a: ['atmospheric'],
    d: 'Atmospheric: relating to the atmosphere; also, evocative in mood.'
  },
  barometer: {
    l: 'air measuring tool',
    a: ['barometer'],
    d: 'Barometer: instrument for pressure; also, an indicator of change.'
  },
  altitude: {
    l: 'height above sea',
    a: ['altitude', 'mountain', 'elevation'],
    d: 'Altitude: elevation; also, a high level or status.'
  },
  mountain: {
    l: 'large landform',
    a: [],
    d: 'Mountain: huge natural elevation; also, a great obstacle.'
  },
  elevation: {
    l: 'height measurement',
    a: [],
    d: 'Elevation: height above ground; also, promotion; also, a drawing.'
  },
  height: {
    l: 'upward measurement',
    a: ['height'],
    d: 'Height: how tall something is; also, the peak of success.'
  },
  boil: {
    l: 'to bubble',
    a: ['boil'],
    d: 'Boil: to bubble from heat; also, a painful skin swelling.'
  },
  boiling: {
    l: 'at boiling point',
    a: ['boiling'],
    d: 'Boiling: at boiling temperature; also, very angry.'
  },
  breeze: {
    l: 'gentle wind',
    a: ['breeze'],
    d: 'Breeze: light wind; also, an easy task; also, to move casually.'
  },
  gale: {
    l: 'strong wind',
    a: ['gale'],
    d: 'Gale: very strong wind; also, a burst of laughter.'
  },
  windy: {
    l: 'having wind',
    a: ['windy'],
    d: 'Windy: full of wind; also, wordy or boastful.'
  },
  wind: {
    l: 'moving air',
    a: ['wind'],
    d: 'Wind: moving air; also, to twist; also, to exhaust.'
  },
  ocean: {
    l: 'vast saltwater',
    a: ['ocean'],
    d: 'Ocean: huge sea; also, an immense amount.'
  },
  sea: {
    l: 'saltwater body',
    a: ['sea'],
    d: 'Sea: large saltwater; also, a vast expanse.'
  },
  lake: {
    l: 'inland water',
    a: ['lake'],
    d: 'Lake: enclosed body of water; also, a storage area.'
  },
  river: {
    l: 'flowing water',
    a: ['river'],
    d: 'River: natural flowing water; also, a continuous stream.'
  },
  pond: {
    l: 'small water body',
    a: ['pond'],
    d: 'Pond: small still water; also, a small pool of something.'
  },
  reservoir: {
    l: 'stored water',
    a: ['reservoir'],
    d: 'Reservoir: water storage; also, a supply or reserve.'
  },
  stream: {
    l: 'small flow',
    a: ['stream'],
    d: 'Stream: small flowing water; also, a continuous flow; also, to broadcast.'
  },
  sun: {
    l: 'the sun',
    a: ['sun', 'sunlight'],
    d: 'Sun: the star; also, to expose to sunlight.'
  },
  star: {
    l: 'celestial body',
    a: ['star'],
    d: 'Star: glowing celestial body; also, a famous performer; also, to feature.'
  },
  ray: {
    l: 'light beam',
    a: ['ray'],
    d: 'Ray: narrow beam; also, a marine fish; also, to emit.'
  },
  energy: {
    l: 'capacity to work',
    a: ['energy'],
    d: 'Energy: capacity to do work; also, vitality or enthusiasm.'
  },
  cycle: {
    l: 'repeating process',
    a: ['cycle'],
    d: 'Cycle: repeating sequence; also, a bicycle; also, to ride.'
  },
  vaporization: {
    l: 'change to gas',
    a: ['vaporization'],
    d: 'Vaporization: conversion to vapor; also, the act of vanishing.'
  },
  saturation: {
    l: 'full of moisture',
    a: ['saturation'],
    d: 'Saturation: being fully soaked; also, maximum level.'
  },
  atmosphere: {
    l: 'surrounding air',
    a: ['atmosphere'],
    d: 'Atmosphere: air around Earth; also, the mood of a place.'
  },
  droplet: {
    l: 'tiny liquid drop',
    a: ['droplet'],
    d: 'Droplet: a tiny drop; also, a minute trace.'
  },
  gravity: {
    l: 'downward force',
    a: ['gravity'],
    d: 'Gravity: gravitational force; also, seriousness.'
  },
  current: {
    l: 'flowing movement',
    a: ['current'],
    d: 'Current: presently happening; also, flowing; also, an electrical flow.'
  },
  weather: {
    l: 'atmospheric conditions',
    a: ['weather'],
    d: 'Weather: atmospheric state; also, to endure.'
  },
  climate: {
    l: 'long-term weather',
    a: ['climate'],
    d: 'Climate: average weather; also, the general mood of a group.'
  },
  watercycle: {
    l: 'continuous water movement',
    a: ['water cycle'],
    d: 'Water cycle: continuous circulation of water; also, a repeating natural system.'
  },
  breeze: {
    l: 'gentle air',
    a: ['breeze'],
    d: 'Breeze: a light wind; also, something very easy.'
  },
  gust: {
    l: 'sudden wind',
    a: ['gust'],
    d: 'Gust: a sudden blast of wind; also, a sudden outburst.'
  },
  gale: {
    l: 'strong wind',
    a: ['gale'],
    d: 'Gale: a very strong wind; also, a burst of laughter.'
  },
  draft: {
    l: 'flow of air',
    a: ['draft'],
    d: 'Draft: a current of air; also, an early version; also, to select.'
  },
  air: {
    l: 'gaseous mixture',
    a: ['air'],
    d: 'Air: the atmosphere; also, a melody; also, to expose publicly.'
  },
  atmosphere: {
    l: 'surrounding air',
    a: ['atmosphere'],
    d: 'Atmosphere: the layer of gases; also, the mood of a place.'
  },
  sky: {
    l: 'upper expanse',
    a: ['sky'],
    d: 'Sky: the space above Earth; also, the highest level.'
  },
  storm: {
    l: 'violent weather',
    a: ['storm'],
    d: 'Storm: severe weather; also, a sudden attack; also, to rush.'
  },
  shower: {
    l: 'brief rainfall',
    a: ['shower'],
    d: 'Shower: a short fall of rain; also, a party; also, to pour over.'
  },
  drizzle: {
    l: 'fine rain',
    a: ['drizzle'],
    d: 'Drizzle: very light rain; also, to pour in tiny drops.'
  },
  downpour: {
    l: 'heavy rain',
    a: ['downpour'],
    d: 'Downpour: a sudden heavy rainfall; also, a flood of words.'
  },
  hail: {
    l: 'frozen pellets',
    a: ['hail'],
    d: 'Hail: balls of ice; also, to greet; also, to call.'
  },
  frost: {
    l: 'frozen coating',
    a: ['frost'],
    d: 'Frost: thin ice crystals; also, coldness of manner.'
  },
  ice: {
    l: 'frozen water',
    a: ['ice'],
    d: 'Ice: solid frozen water; also, diamonds; also, to chill.'
  },
  snow: {
    l: 'frozen flakes',
    a: ['snow'],
    d: 'Snow: frozen precipitation; also, to deceive; also, white stuff.'
  },
  slush: {
    l: 'partly melted snow',
    a: ['slush'],
    d: 'Slush: soft muddy snow; also, sentimental writing.'
  },
  mist: {
    l: 'fine droplets',
    a: ['mist'],
    d: 'Mist: a thin fog; also, a faint haze; also, to obscure.'
  },
  haze: {
    l: 'atmospheric obscurity',
    a: ['haze'],
    d: 'Haze: suspended fine particles; also, confusion; also, to harass.'
  },
  dew: {
    l: 'morning moisture',
    a: ['dew'],
    d: 'Dew: water droplets; also, freshness and purity.'
  },
  fog: {
    l: 'thick mist',
    a: ['fog'],
    d: 'Fog: dense low cloud; also, confusion; also, to hide.'
  },
  vapor: {
    l: 'gaseous form',
    a: ['vapor'],
    d: 'Vapor: matter in gas form; also, a faint trace.'
  },
  steam: {
    l: 'hot vapor',
    a: ['steam'],
    d: 'Steam: boiling water vapor; also, energy; also, to cook.'
  },
  boil: {
    l: 'bubbling liquid',
    a: ['boil'],
    d: 'Boil: to bubble from heat; also, a painful sore.'
  },
  simmer: {
    l: 'gentle boiling',
    a: ['simmer'],
    d: 'Simmer: to cook gently; also, to be barely restrained.'
  },
  melt: {
    l: 'solid to liquid',
    a: ['melt'],
    d: 'Melt: to become liquid; also, to soften emotionally.'
  },
  freeze: {
    l: 'liquid to solid',
    a: ['freeze'],
    d: 'Freeze: to turn into ice; also, to stop suddenly.'
  },
  chill: {
    l: 'coolness',
    a: ['chill'],
    d: 'Chill: a mild cold; also, relaxed; also, to cool.'
  },
  warmth: {
    l: 'pleasant heat',
    a: ['warmth'],
    d: 'Warmth: mild heat; also, kindness and affection.'
  },
  glow: {
    l: 'soft light',
    a: ['glow'],
    d: 'Glow: steady soft light; also, a healthy appearance; also, to shine.'
  },
  ray: {
    l: 'light beam',
    a: ['ray'],
    d: 'Ray: a narrow beam; also, a flat sea creature.'
  },
  beam: {
    l: 'shaft of light',
    a: ['beam'],
    d: 'Beam: a ray of light; also, a structural bar; also, to smile.'
  },
  shade: {
    l: 'area out of sun',
    a: ['shade'],
    d: 'Shade: shelter from light; also, a slight difference; also, to darken.'
  },
  shadow: {
    l: 'dark silhouette',
    a: ['shadow'],
    d: 'Shadow: a dark shape; also, a faint copy; also, to follow.'
  },
  light: {
    l: 'illumination',
    a: ['light'],
    d: 'Light: brightness; also, not heavy; also, to ignite.'
  },
  bright: {
    l: 'full of light',
    a: ['bright'],
    d: 'Bright: shining strongly; also, intelligent; also, cheerful.'
  },
  dim: {
    l: 'faint light',
    a: ['dim'],
    d: 'Dim: not bright; also, dull in mind; also, to weaken.'
  },
  clear: {
    l: 'free from cloud',
    a: ['clear'],
    d: 'Clear: easy to see; also, obvious; also, to remove; also, to acquit.'
  },
  overcast: {
    l: 'cloud-covered',
    a: ['overcast'],
    d: 'Overcast: covered with clouds; also, gloomy.'
  },
  damp: {
    l: 'slightly wet',
    a: ['damp'],
    d: 'Damp: somewhat moist; also, to discourage.'
  },
  soaked: {
    l: 'thoroughly wet',
    a: ['soaked'],
    d: 'Soaked: completely wet; also, heavily drunk.'
  },
  arid: {
    l: 'very dry',
    a: ['arid'],
    d: 'Arid: extremely dry; also, dull and uninteresting.'
  },
  parched: {
    l: 'intensely dry',
    a: ['parched'],
    d: 'Parched: dried out; also, extremely thirsty.'
  },
  oasis: {
    l: 'fertile spot',
    a: ['oasis'],
    d: 'Oasis: a fertile place in a desert; also, a peaceful refuge.'
  },
  spring: {
    l: 'natural water source',
    a: ['spring'],
    d: 'Spring: water from the ground; also, the season; also, to jump.'
  },
  brook: {
    l: 'small stream',
    a: ['brook'],
    d: 'Brook: a small stream; also, to tolerate.'
  },
  creek: {
    l: 'small waterway',
    a: ['creek'],
    d: 'Creek: a narrow stream; also, a remote inlet.'
  },
  river: {
    l: 'large flowing water',
    a: ['river'],
    d: 'River: natural flowing water; also, a steady stream.'
  },
  current: {
    l: 'flowing force',
    a: ['current'],
    d: 'Current: flowing movement; also, present; also, electrical flow.'
  },
  tide: {
    l: 'sea level rise',
    a: ['tide'],
    d: 'Tide: regular rise and fall; also, a trend; also, to drift.'
  },
  wave: {
    l: 'moving ridge',
    a: ['wave'],
    d: 'Wave: a moving swell; also, a gesture; also, to flap.'
  },
  ripple: {
    l: 'small wave',
    a: ['ripple'],
    d: 'Ripple: a tiny wave; also, a spreading effect.'
  },
  shore: {
    l: 'land edge',
    a: ['shore'],
    d: 'Shore: land beside water; also, to support.'
  },
  beach: {
    l: 'sandy coast',
    a: ['beach'],
    d: 'Beach: sandy or pebbly shore; also, to pull a boat ashore.'
  },
  bank: {
    l: 'land beside river',
    a: ['bank'],
    d: 'Bank: the edge of water; also, a financial institution; also, to tilt.'
  },
  delta: {
    l: 'river deposit',
    a: ['delta'],
    d: 'Delta: sediment at a river mouth; also, a Greek letter.'
  },
  estuary: {
    l: 'tidal inlet',
    a: ['estuary'],
    d: 'Estuary: where river meets sea; also, a mixed habitat.'
  },
  marsh: {
    l: 'wet grassland',
    a: ['marsh'],
    d: 'Marsh: soft wet land; also, a low, soggy area.'
  },
  swamp: {
    l: 'waterlogged land',
    a: ['swamp'],
    d: 'Swamp: heavily waterlogged land; also, to overwhelm.'
  },
  bog: {
    l: 'spongy wetland',
    a: ['bog'],
    d: 'Bog: soft acidic wetland; also, to get stuck.'
  },
  mud: {
    l: 'soft wet earth',
    a: ['mud'],
    d: 'Mud: wet sticky soil; also, slander.'
  },
  silt: {
    l: 'fine sediment',
    a: ['silt'],
    d: 'Silt: fine particles; also, to clog with sediment.'
  },
  sand: {
    l: 'granular material',
    a: ['sand'],
    d: 'Sand: fine grains; also, to smooth with an abrasive.'
  },
  gravel: {
    l: 'small stones',
    a: ['gravel'],
    d: 'Gravel: loose small rocks; also, to cover with stones.'
  },
  rock: {
    l: 'solid mineral mass',
    a: ['rock'],
    d: 'Rock: hard stone; also, music; also, to sway.'
  },
  stone: {
    l: 'hard mineral',
    a: ['stone'],
    d: 'Stone: solid rock; also, a seed; also, to pelt.'
  },
  soil: {
    l: 'earth material',
    a: ['soil'],
    d: 'Soil: ground for growing; also, to make dirty.'
  },
  clay: {
    l: 'fine earth',
    a: ['clay'],
    d: 'Clay: sticky fine soil; also, a natural material for shaping.'
  },
  loam: {
    l: 'rich soil',
    a: ['loam'],
    d: 'Loam: fertile mixed soil; also, good growing ground.'
  },
  root: {
    l: 'plant anchor',
    a: ['root'],
    d: 'Root: underground plant part; also, an origin; also, to cheer.'
  },
  stem: {
    l: 'plant support',
    a: ['stem'],
    d: 'Stem: main plant stalk; also, to stop; also, to originate.'
  },
  branch: {
    l: 'tree limb',
    a: ['branch'],
    d: 'Branch: woody offshoot; also, a division; also, to diverge.'
  },
  bark: {
    l: 'tree covering',
    a: ['bark'],
    d: 'Bark: outer tree layer; also, a dog’s sound; also, to scrape.'
  },
  bud: {
    l: 'young shoot',
    a: ['bud'],
    d: 'Bud: undeveloped flower; also, a friend; also, to begin.'
  },
  bloom: {
    l: 'flowering stage',
    a: ['bloom'],
    d: 'Bloom: a flower; also, a rosy glow; also, to flourish.'
  },
  petal: {
    l: 'flower part',
    a: ['petal'],
    d: 'Petal: colorful flower segment; also, a delicate part.'
  },
  seed: {
    l: 'plant embryo',
    a: ['seed'],
    d: 'Seed: reproductive grain; also, a beginning; also, to plant.'
  },
  crop: {
    l: 'farm produce',
    a: ['crop'],
    d: 'Crop: cultivated produce; also, a whip; also, to cut short.'
  },
  harvest: {
    l: 'gathering crops',
    a: ['harvest'],
    d: 'Harvest: collecting ripe crops; also, the result of effort.'
  },
  weed: {
    l: 'unwanted plant',
    a: ['weed'],
    d: 'Weed: an unwanted plant; also, something useless; also, to remove.'
  },
  vine: {
    l: 'climbing plant',
    a: ['vine'],
    d: 'Vine: trailing plant; also, a grape-producing plant.'
  },
  moss: {
    l: 'soft green growth',
    a: ['moss'],
    d: 'Moss: tiny dense plants; also, a fuzzy covering.'
  },
  fern: {
    l: 'leafy plant',
    a: ['fern'],
    d: 'Fern: a flowerless plant with fronds; also, a shade-loving plant.'
  },
  shrub: {
    l: 'woody bush',
    a: ['shrub'],
    d: 'Shrub: a small woody plant; also, a low bush.'
  },
  grove: {
    l: 'small woodland',
    a: ['grove'],
    d: 'Grove: a group of trees; also, a quiet wooded area.'
  },
  jungle: {
    l: 'dense forest',
    a: ['jungle'],
    d: 'Jungle: thick tropical forest; also, a chaotic situation.'
  },
  meadow: {
    l: 'grass field',
    a: ['meadow'],
    d: 'Meadow: open grassland; also, a pasture for grazing.'
  },
  prairie: {
    l: 'wide grassland',
    a: ['prairie'],
    d: 'Prairie: vast grassy plain; also, an open treeless expanse.'
  },
  hill: {
    l: 'small elevation',
    a: ['hill'],
    d: 'Hill: a raised landform; also, a small mountain.'
  },
  valley: {
    l: 'low land',
    a: ['valley'],
    d: 'Valley: low area between hills; also, a sheltered lowland.'
  },
  ridge: {
    l: 'long crest',
    a: ['ridge'],
    d: 'Ridge: a narrow raised crest; also, a long elevated line.'
  },
  cliff: {
    l: 'steep rock face',
    a: ['cliff'],
    d: 'Cliff: a steep rock face; also, a dangerous edge.'
  },
  cavern: {
    l: 'large cave',
    a: ['cavern'],
    d: 'Cavern: a large underground chamber; also, a deep hollow.'
  },
  cave: {
    l: 'natural hollow',
    a: ['cave'],
    d: 'Cave: an underground hollow; also, to give in.'
  },
  plain: {
    l: 'flat land',
    a: ['plain'],
    d: 'Plain: flat open land; also, simple; also, clear.'
  },
  plateau: {
    l: 'high flat area',
    a: ['plateau'],
    d: 'Plateau: elevated flat land; also, a stable level.'
  },
  horizon: {
    l: 'sky boundary',
    a: ['horizon'],
    d: 'Horizon: where sky meets land; also, the limit of knowledge.'
  },
  equator: {
    l: 'middle latitude',
    a: ['equator'],
    d: 'Equator: Earth’s central line; also, the dividing line.'
  },
  tropics: {
    l: 'hot regions',
    a: ['tropics'],
    d: 'Tropics: warm zones; also, regions of intense heat.'
  },
  polar: {
    l: 'near the poles',
    a: ['polar'],
    d: 'Polar: relating to the poles; also, directly opposite.'
  },
  desert: {
    l: 'dry region',
    a: ['desert'],
    d: 'Desert: arid land; also, to abandon.'
  },
  tundra: {
    l: 'cold treeless land',
    a: ['tundra'],
    d: 'Tundra: frozen treeless plain; also, a harsh cold environment.'
  },
  wetland: {
    l: 'water-rich area',
    a: ['wetland'],
    d: 'Wetland: land saturated with water; also, a vital habitat.'
  },
  habitat: {
    l: 'natural home',
    a: ['habitat'],
    d: 'Habitat: an organism’s home; also, a suitable environment.'
  },
  species: {
    l: 'kind of organism',
    a: ['species'],
    d: 'Species: a group of similar organisms; also, a distinct kind.'
  },
  wildlife: {
    l: 'wild animals',
    a: ['wildlife'],
    d: 'Wildlife: wild living things; also, undomesticated nature.'
  },
  ecosystem: {
    l: 'living system',
    a: ['ecosystem'],
    d: 'Ecosystem: organisms plus environment; also, an interconnected system.'
  }
};
// cause-effect edges: [from, to, sign(+1 same direction / -1 opposite), mechanism]
const EDGES = [
  ['sun','temperature',1,'The sun supplies solar radiation that warms the surface and the air'],
  ['temperature','evaporate',1,'Warmer water molecules gain more kinetic energy, so more escape from the surface'],
  ['temperature','transpire',1,'Warm leaves open their stomata and release more water vapor'],
  ['plant','transpire',1,'Plants release water vapor through their leaf pores'],
  ['moisture','transpire',1,'Roots can only absorb water that is present in the soil'],
  ['transpire','humidity',1,'Water vapor released by plants mixes into the surrounding air'],
  ['evaporate','humidity',1,'Water that evaporates becomes vapor held in the air'],
  ['wind','evaporate',1,'Moving air carries away humid air, allowing more water to escape'],
  ['pressure','evaporate',-1,'Lower air pressure means fewer air molecules oppose escaping water molecules'],
  ['pressure','boil',1,'Water boils when its vapor pressure equals the surrounding air pressure'],
  ['altitude','pressure',-1,'At higher elevation, less air is stacked above a person'],
  ['altitude','temperature',-1,'Thin air generally becomes cooler as elevation increases'],
  ['humidity','condense',1,'Higher humidity makes it easier for air to reach its dew point'],
  ['condense','cloud',1,'Condensed droplets gather and form visible clouds'],
  ['cloud','rain',1,'Droplets grow until gravity pulls them down as precipitation'],
  ['cloud','temperature',-1,'Clouds reflect some incoming sunlight back into space'],
  ['rain','moisture',1,'Rainfall soaks into the soil and increases its moisture'],
  ['rain','runoff',1,'Water that cannot infiltrate flows over the surface'],
  ['rain','aquifer',1,'Some water percolates downward and recharges underground aquifers'],
  ['moisture','aquifer',1,'Wetter soil allows more water to continue moving downward'],
  ['moisture','plant',1,'Plants need soil moisture to grow and survive'],
  ['plant','runoff',-1,'Roots and vegetation slow the flow and help water infiltrate'],
  ['runoff','ocean',1,'Surface runoff drains into rivers, lakes, and oceans'],
  ['aquifer','stream',1,'Groundwater seeps out as baseflow into streams and lakes'],
  ['ocean','evaporate',1,'Large open water surfaces provide the greatest source of evaporation']
].map(([f,t,s,r]) => ({f,t,s,r}));
