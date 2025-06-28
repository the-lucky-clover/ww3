// Cold War: Global Brinkmanship - World Data
const worldRegions = {
  northAmerica: {
    name: "North America",
    countries: ["usa", "canada", "mexico"],
    resourceLevel: "high",
    stability: 85,
    strategicImportance: 95
  },
  southAmerica: {
    name: "South America",
    countries: ["brazil", "argentina", "chile", "peru", "colombia", "venezuela"],
    resourceLevel: "medium",
    stability: 60,
    strategicImportance: 65
  },
  westernEurope: {
    name: "Western Europe",
    countries: ["uk", "france", "westGermany", "italy", "spain", "portugal", "belgium", "netherlands", "luxembourg", "denmark", "norway", "sweden", "greece", "turkey"],
    resourceLevel: "medium",
    stability: 80,
    strategicImportance: 90
  },
  easternEurope: {
    name: "Eastern Europe",
    countries: ["ussr", "poland", "eastGermany", "czechoslovakia", "hungary", "romania", "bulgaria", "yugoslavia", "albania"],
    resourceLevel: "medium",
    stability: 70,
    strategicImportance: 85
  },
  middleEast: {
    name: "Middle East",
    countries: ["iran", "iraq", "saudi_arabia", "israel", "egypt", "syria", "jordan", "lebanon"],
    resourceLevel: "high",
    stability: 40,
    strategicImportance: 80
  },
  africa: {
    name: "Africa",
    countries: ["south_africa", "nigeria", "egypt", "algeria", "morocco", "libya", "ethiopia", "kenya", "congo"],
    resourceLevel: "high",
    stability: 30,
    strategicImportance: 60
  },
  southAsia: {
    name: "South Asia",
    countries: ["india", "pakistan", "bangladesh", "afghanistan"],
    resourceLevel: "medium",
    stability: 50,
    strategicImportance: 70
  },
  eastAsia: {
    name: "East Asia",
    countries: ["china", "japan", "southKorea", "northKorea", "taiwan", "vietnam", "cambodia", "laos", "philippines", "indonesia", "malaysia", "thailand"],
    resourceLevel: "medium",
    stability: 60,
    strategicImportance: 85
  },
  oceania: {
    name: "Oceania",
    countries: ["australia", "new_zealand"],
    resourceLevel: "medium",
    stability: 85,
    strategicImportance: 60
  }
};

const countryData = {
  // Major Powers
  usa: {
    id: "usa",
    name: "United States",
    fullName: "United States of America",
    flagCode: "us",
    capital: "Washington D.C.",
    government: "democracy",
    population: 152271000, // 1950 data
    gdp: 2800, // billions USD (1950)
    militaryStrength: 95,
    nuclearCapability: true,
    spaceCapability: true,
    startingResources: {
      money: 1000,
      oil: 800,
      production: 900,
      agriculture: 850,
      uranium: 200
    },
    regions: ["northAmerica"],
    neighbors: ["canada", "mexico"],
    navalAccess: true,
    stability: 90,
    research: 95,
    superpower: true
  },
  ussr: {
    id: "ussr",
    name: "Soviet Union",
    fullName: "Union of Soviet Socialist Republics",
    flagCode: "su",
    capital: "Moscow",
    government: "communist",
    population: 178547000, // 1950 data
    gdp: 1200, // billions USD equivalent (1950)
    militaryStrength: 90,
    nuclearCapability: true,
    spaceCapability: true,
    startingResources: {
      money: 800,
      oil: 900,
      production: 800,
      agriculture: 650,
      uranium: 250
    },
    regions: ["easternEurope"],
    neighbors: ["poland", "romania", "hungary", "czechoslovakia", "afghanistan", "china", "northKorea", "finland", "norway", "turkey", "iran"],
    navalAccess: true,
    stability: 80,
    research: 90,
    superpower: true
  },
  china: {
    id: "china",
    name: "China",
    fullName: "People's Republic of China",
    flagCode: "cn",
    capital: "Beijing",
    government: "communist",
    population: 554760000, // 1950 data
    gdp: 600, // billions USD equivalent (1950)
    militaryStrength: 75,
    nuclearCapability: false, // Initially
    spaceCapability: false, // Initially
    startingResources: {
      money: 500,
      oil: 400,
      production: 600,
      agriculture: 500,
      uranium: 100
    },
    regions: ["eastAsia"],
    neighbors: ["ussr", "northKorea", "vietnam", "india", "nepal", "bhutan", "myanmar", "afghanistan"],
    navalAccess: true,
    stability: 65,
    research: 70,
    superpower: false
  },
  uk: {
    id: "uk",
    name: "United Kingdom",
    fullName: "United Kingdom of Great Britain and Northern Ireland",
    flagCode: "gb",
    capital: "London",
    government: "democracy",
    population: 50616000, // 1950 data
    gdp: 350, // billions USD (1950)
    militaryStrength: 70,
    nuclearCapability: false, // Initially
    spaceCapability: false,
    startingResources: {
      money: 750,
      oil: 300,
      production: 700,
      agriculture: 600,
      uranium: 150
    },
    regions: ["westernEurope"],
    neighbors: ["ireland"],
    navalAccess: true,
    stability: 85,
    research: 85,
    superpower: false
  },
  france: {
    id: "france",
    name: "France",
    fullName: "French Republic",
    flagCode: "fr",
    capital: "Paris",
    government: "democracy",
    population: 41829000, // 1950 data
    gdp: 200, // billions USD (1950)
    militaryStrength: 65,
    nuclearCapability: false, // Initially
    spaceCapability: false,
    startingResources: {
      money: 700,
      oil: 200,
      production: 650,
      agriculture: 700,
      uranium: 150
    },
    regions: ["westernEurope"],
    neighbors: ["westGermany", "italy", "spain", "belgium", "luxembourg", "switzerland"],
    navalAccess: true,
    stability: 75,
    research: 80,
    superpower: false
  },
  
  // European Nations
  westGermany: {
    id: "westGermany",
    name: "West Germany",
    fullName: "Federal Republic of Germany",
    flagCode: "de",
    capital: "Bonn",
    government: "democracy",
    population: 50958000, // 1950 data for combined Germany, approximately 2/3 in West
    gdp: 160, // billions USD (1950)
    militaryStrength: 60,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 600,
      oil: 200,
      production: 700,
      agriculture: 600,
      uranium: 50
    },
    regions: ["westernEurope"],
    neighbors: ["france", "belgium", "netherlands", "luxembourg", "denmark", "eastGermany", "switzerland", "austria"],
    navalAccess: true,
    stability: 70,
    research: 75,
    superpower: false
  },
  eastGermany: {
    id: "eastGermany",
    name: "East Germany",
    fullName: "German Democratic Republic",
    flagCode: "dd",
    capital: "East Berlin",
    government: "communist",
    population: 18392000, // 1950 data, approximately 1/3 of combined Germany
    gdp: 80, // billions USD equivalent (1950)
    militaryStrength: 50,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 400,
      oil: 100,
      production: 500,
      agriculture: 400,
      uranium: 50
    },
    regions: ["easternEurope"],
    neighbors: ["westGermany", "poland", "czechoslovakia"],
    navalAccess: true,
    stability: 60,
    research: 65,
    superpower: false
  },
  poland: {
    id: "poland",
    name: "Poland",
    fullName: "Polish People's Republic",
    flagCode: "pl",
    capital: "Warsaw",
    government: "communist",
    population: 24824000, // 1950 data
    gdp: 70, // billions USD equivalent (1950)
    militaryStrength: 45,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 350,
      oil: 150,
      production: 400,
      agriculture: 450,
      uranium: 50
    },
    regions: ["easternEurope"],
    neighbors: ["ussr", "eastGermany", "czechoslovakia"],
    navalAccess: true,
    stability: 65,
    research: 60,
    superpower: false
  },
  
  // Asian Nations
  japan: {
    id: "japan",
    name: "Japan",
    fullName: "Japan",
    flagCode: "jp",
    capital: "Tokyo",
    government: "democracy",
    population: 82900000, // 1950 data
    gdp: 160, // billions USD (1950)
    militaryStrength: 40,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 500,
      oil: 100,
      production: 600,
      agriculture: 350,
      uranium: 50
    },
    regions: ["eastAsia"],
    neighbors: [],
    navalAccess: true,
    stability: 70,
    research: 80,
    superpower: false
  },
  northKorea: {
    id: "northKorea",
    name: "North Korea",
    fullName: "Democratic People's Republic of Korea",
    flagCode: "kp",
    capital: "Pyongyang",
    government: "communist",
    population: 9622000, // 1950 estimate
    gdp: 15, // billions USD equivalent (1950)
    militaryStrength: 40,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 200,
      oil: 50,
      production: 300,
      agriculture: 250,
      uranium: 30
    },
    regions: ["eastAsia"],
    neighbors: ["ussr", "china", "southKorea"],
    navalAccess: true,
    stability: 60,
    research: 45,
    superpower: false
  },
  southKorea: {
    id: "southKorea",
    name: "South Korea",
    fullName: "Republic of Korea",
    flagCode: "kr",
    capital: "Seoul",
    government: "democracy",
    population: 20189000, // 1950 estimate
    gdp: 25, // billions USD (1950)
    militaryStrength: 35,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 250,
      oil: 50,
      production: 250,
      agriculture: 300,
      uranium: 20
    },
    regions: ["eastAsia"],
    neighbors: ["northKorea"],
    navalAccess: true,
    stability: 55,
    research: 50,
    superpower: false
  },
  
  // Middle Eastern Nations
  iran: {
    id: "iran",
    name: "Iran",
    fullName: "Imperial State of Iran",
    flagCode: "ir",
    capital: "Tehran",
    government: "monarchy",
    population: 16913000, // 1950 data
    gdp: 30, // billions USD (1950)
    militaryStrength: 35,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 300,
      oil: 800,
      production: 200,
      agriculture: 300,
      uranium: 50
    },
    regions: ["middleEast"],
    neighbors: ["ussr", "turkey", "iraq", "afghanistan", "pakistan"],
    navalAccess: true,
    stability: 60,
    research: 45,
    superpower: false
  },
  
  // Latin American Nations
  cuba: {
    id: "cuba",
    name: "Cuba",
    fullName: "Republic of Cuba",
    flagCode: "cu",
    capital: "Havana",
    government: "dictatorship", // Pre-revolution
    population: 5920000, // 1950 data
    gdp: 20, // billions USD (1950)
    militaryStrength: 25,
    nuclearCapability: false,
    spaceCapability: false,
    startingResources: {
      money: 200,
      oil: 50,
      production: 150,
      agriculture: 400,
      uranium: 10
    },
    regions: ["southAmerica"],
    neighbors: [],
    navalAccess: true,
    stability: 50,
    research: 40,
    superpower: false
  }
};

// Initialize relationships between countries
const initialRelations = {
  // Format: [country1]_[country2]: relationValue
  // 100 = maximum alliance, -100 = war
  usa_ussr: -50,
  usa_uk: 95,
  usa_france: 90,
  usa_westGermany: 85,
  usa_japan: 80,
  usa_china: -70,
  usa_northKorea: -60,
  usa_southKorea: 85,
  usa_cuba: 60, // Pre-revolution
  
  ussr_china: 80, // Initially friendly
  ussr_eastGermany: 90,
  ussr_poland: 85,
  ussr_northKorea: 80,
  ussr_uk: -50,
  ussr_france: -45,
  ussr_iran: -30,
  
  china_northKorea: 85,
  china_uk: -60,
  china_france: -55,
  
  uk_france: 85,
  uk_westGermany: 75,
  uk_iran: 60,
  
  northKorea_southKorea: -90
};

// Define strategic resources and their locations
const strategicResources = {
  oil: {
    name: "Oil",
    description: "Essential for military operations and economic growth",
    majorProducers: ["usa", "ussr", "iran", "saudi_arabia", "venezuela"],
    worldImportance: 95
  },
  uranium: {
    name: "Uranium",
    description: "Required for nuclear weapons and power development",
    majorProducers: ["usa", "ussr", "canada", "congo", "australia"],
    worldImportance: 90
  },
  industrial: {
    name: "Industrial Capacity",
    description: "Manufacturing capability for military and civilian production",
    majorProducers: ["usa", "ussr", "uk", "westGermany", "japan", "france"],
    worldImportance: 85
  },
  agriculture: {
    name: "Agricultural Output",
    description: "Food production capability affecting population growth and stability",
    majorProducers: ["usa", "ussr", "china", "india", "canada", "argentina"],
    worldImportance: 80
  }
};

// Historical conflicts and crises data
const historicalConflicts = [
  {
    id: "korean_war",
    name: "Korean War",
    startYear: 1950,
    endYear: 1953,
    participants: {
      sideA: ["northKorea", "china", "ussr"],
      sideB: ["southKorea", "usa", "un_coalition"]
    },
    description: "Conflict between communist North Korea and US-backed South Korea that established the ongoing division of the Korean peninsula."
  },
  {
    id: "cuban_missile_crisis",
    name: "Cuban Missile Crisis",
    startYear: 1962,
    endYear: 1962,
    participants: {
      sideA: ["ussr", "cuba"],
      sideB: ["usa"]
    },
    description: "Confrontation between the United States and Soviet Union over Soviet ballistic missile deployment in Cuba."
  },
  {
    id: "vietnam_war",
    name: "Vietnam War",
    startYear: 1955,
    endYear: 1975,
    participants: {
      sideA: ["northVietnam", "ussr", "china"],
      sideB: ["southVietnam", "usa"]
    },
    description: "Protracted conflict in Vietnam that became a proxy war between the United States and Soviet/Chinese-backed North Vietnam."
  },
  {
    id: "soviet_afghanistan",
    name: "Soviet-Afghan War",
    startYear: 1979,
    endYear: 1989,
    participants: {
      sideA: ["ussr"],
      sideB: ["afghanistan_mujahideen", "usa_support"]
    },
    description: "Soviet military intervention in Afghanistan that faced resistance from US-backed mujahideen fighters."
  }
];

// Export functions for accessing the data
function getCountryData(countryId) {
  return countryData[countryId] || null;
}

function getRegionData(regionId) {
  return worldRegions[regionId] || null;
}

function getAllCountries() {
  return Object.values(countryData);
}

function getRelationValue(country1, country2) {
  const relationKey1 = `${country1}_${country2}`;
  const relationKey2 = `${country2}_${country1}`;
  
  return initialRelations[relationKey1] || initialRelations[relationKey2] || 0;
}

function getStrategicResource(resourceId) {
  return strategicResources[resourceId] || null;
}

function getHistoricalConflict(conflictId) {
  return historicalConflicts.find(conflict => conflict.id === conflictId) || null;
}

function getCountriesInRegion(regionId) {
  const region = worldRegions[regionId];
  if (!region) return [];
  
  return region.countries.map(countryId => countryData[countryId]).filter(Boolean);
}

function getNeighboringCountries(countryId) {
  const country = countryData[countryId];
  if (!country) return [];
  
  return country.neighbors.map(neighborId => countryData[neighborId]).filter(Boolean);
}

function areCountriesNeighbors(country1Id, country2Id) {
  const country1 = countryData[country1Id];
  if (!country1) return false;
  
  return country1.neighbors.includes(country2Id);
}