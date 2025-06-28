// Cold War: Global Brinkmanship - Faction Data
const factions = {
  usa: {
    id: "usa",
    name: "United States",
    flagCode: "us",
    ideology: "democracy",
    alliance: "NATO",
    description: "A global superpower leading the Western democratic bloc. Strong economic and military capabilities with global force projection.",
    leaderName: "Harry S. Truman",
    leaderTitle: "President",
    startYear: 1947,
    capital: "Washington DC",
    stats: {
      economy: 85,
      military: 90,
      technology: 85,
      diplomacy: 75,
      espionage: 70
    },
    startingResources: {
      money: 1000,
      industry: 800,
      oil: 500,
      uranium: 100,
      food: 900
    },
    specialAbilities: [
      {
        name: "Marshall Plan",
        description: "Can provide economic aid to rebuild allied nations, significantly improving relations and influence.",
        cooldown: 5,
        actionPointCost: 3
      },
      {
        name: "CIA Operations",
        description: "Enhanced covert operations with increased success rate for regime change and sabotage missions.",
        passive: true
      },
      {
        name: "Nuclear Deterrence",
        description: "Maintain nuclear superiority, reducing chance of direct attack by major powers.",
        passive: true
      }
    ],
    startingTechnologies: [
      "Nuclear Weapons",
      "Strategic Bombers",
      "Radar Systems",
      "Electronic Computing"
    ],
    aiPersonality: {
      aggressiveness: 60,
      caution: 70,
      diplomacy: 75,
      nuclearWillingness: 30
    },
    historicalLeaders: [
      { name: "Harry S. Truman", period: "1947-1953" },
      { name: "Dwight D. Eisenhower", period: "1953-1961" },
      { name: "John F. Kennedy", period: "1961-1963" },
      { name: "Lyndon B. Johnson", period: "1963-1969" },
      { name: "Richard Nixon", period: "1969-1974" },
      { name: "Gerald Ford", period: "1974-1977" },
      { name: "Jimmy Carter", period: "1977-1981" },
      { name: "Ronald Reagan", period: "1981-1989" },
      { name: "George H. W. Bush", period: "1989-1993" }
    ],
    startingAllies: ["United Kingdom", "France", "Canada", "Australia"],
    startingEnemies: ["Soviet Union", "China"],
    coreTerritory: ["United States", "Alaska", "Hawaii"]
  },
  
  ussr: {
    id: "ussr",
    name: "Soviet Union",
    flagCode: "su",
    ideology: "communism",
    alliance: "Warsaw Pact",
    description: "A socialist superpower leading the Eastern bloc. Strong military with emphasis on land forces and internal security.",
    leaderName: "Joseph Stalin",
    leaderTitle: "General Secretary",
    startYear: 1947,
    capital: "Moscow",
    stats: {
      economy: 70,
      military: 95,
      technology: 80,
      diplomacy: 60,
      espionage: 85
    },
    startingResources: {
      money: 800,
      industry: 700,
      oil: 600,
      uranium: 120,
      food: 600
    },
    specialAbilities: [
      {
        name: "KGB Operations",
        description: "Enhanced counterintelligence, reducing enemy spy success and increasing spy network security.",
        passive: true
      },
      {
        name: "Five-Year Plan",
        description: "Boost industrial production for 5 turns at the cost of civilian goods production.",
        cooldown: 10,
        actionPointCost: 4
      },
      {
        name: "Communist Revolution",
        description: "Higher chance of successful communist uprisings in unstable nations.",
        passive: true
      }
    ],
    startingTechnologies: [
      "Heavy Industry",
      "Tank Production",
      "Air Defense Systems",
      "Nuclear Research"
    ],
    aiPersonality: {
      aggressiveness: 70,
      caution: 65,
      diplomacy: 50,
      nuclearWillingness: 35
    },
    historicalLeaders: [
      { name: "Joseph Stalin", period: "1947-1953" },
      { name: "Nikita Khrushchev", period: "1953-1964" },
      { name: "Leonid Brezhnev", period: "1964-1982" },
      { name: "Yuri Andropov", period: "1982-1984" },
      { name: "Konstantin Chernenko", period: "1984-1985" },
      { name: "Mikhail Gorbachev", period: "1985-1991" }
    ],
    startingAllies: ["Poland", "East Germany", "Czechoslovakia", "Hungary"],
    startingEnemies: ["United States", "United Kingdom", "West Germany"],
    coreTerritory: ["Soviet Union", "Ukraine", "Belarus", "Kazakhstan"]
  },
  
  china: {
    id: "china",
    name: "China",
    flagCode: "cn",
    ideology: "communism",
    alliance: "Independent",
    description: "An emerging communist power with massive population and developing industrial base. Initially aligned with USSR but later independent.",
    leaderName: "Mao Zedong",
    leaderTitle: "Chairman",
    startYear: 1949,
    capital: "Beijing",
    stats: {
      economy: 60,
      military: 75,
      technology: 60,
      diplomacy: 50,
      espionage: 65
    },
    startingResources: {
      money: 500,
      industry: 400,
      oil: 300,
      uranium: 50,
      food: 600
    },
    specialAbilities: [
      {
        name: "Mass Mobilization",
        description: "Can rapidly raise large armies at lower cost but with reduced effectiveness.",
        cooldown: 8,
        actionPointCost: 3
      },
      {
        name: "Great Leap Forward",
        description: "Dramatically increase industrial capacity at significant cost to food production and population.",
        cooldown: 15,
        actionPointCost: 5
      },
      {
        name: "People's Diplomacy",
        description: "Improved relations with non-aligned and developing nations.",
        passive: true
      }
    ],
    startingTechnologies: [
      "Guerrilla Warfare",
      "Basic Industry",
      "Commune Agriculture",
      "Mass Literacy"
    ],
    aiPersonality: {
      aggressiveness: 65,
      caution: 75,
      diplomacy: 60,
      nuclearWillingness: 20
    },
    historicalLeaders: [
      { name: "Mao Zedong", period: "1949-1976" },
      { name: "Hua Guofeng", period: "1976-1978" },
      { name: "Deng Xiaoping", period: "1978-1989" },
      { name: "Jiang Zemin", period: "1989-1991" }
    ],
    startingAllies: ["Soviet Union", "North Korea"],
    startingEnemies: ["United States", "Taiwan", "Japan"],
    coreTerritory: ["China", "Tibet", "Inner Mongolia"]
  },
  
  uk: {
    id: "uk",
    name: "United Kingdom",
    flagCode: "gb",
    ideology: "democracy",
    alliance: "NATO",
    description: "Former global empire maintaining significant global influence. Special relationship with the United States and declining colonial possessions.",
    leaderName: "Clement Attlee",
    leaderTitle: "Prime Minister",
    startYear: 1947,
    capital: "London",
    stats: {
      economy: 75,
      military: 80,
      technology: 80,
      diplomacy: 85,
      espionage: 80
    },
    startingResources: {
      money: 800,
      industry: 650,
      oil: 300,
      uranium: 70,
      food: 600
    },
    specialAbilities: [
      {
        name: "MI6 Operations",
        description: "Enhanced intelligence operations, particularly in former colonies and Commonwealth nations.",
        passive: true
      },
      {
        name: "Commonwealth Alliance",
        description: "Strengthen ties with Commonwealth nations, gaining resource bonuses and improved relations.",
        cooldown: 6,
        actionPointCost: 3
      },
      {
        name: "Colonial Legacy",
        description: "Increased influence in former colonies, enabling special diplomatic actions.",
        passive: true
      }
    ],
    startingTechnologies: [
      "Jet Aircraft",
      "Radar Systems",
      "Naval Warfare",
      "Nuclear Research"
    ],
    aiPersonality: {
      aggressiveness: 55,
      caution: 75,
      diplomacy: 85,
      nuclearWillingness: 25
    },
    historicalLeaders: [
      { name: "Clement Attlee", period: "1947-1951" },
      { name: "Winston Churchill", period: "1951-1955" },
      { name: "Anthony Eden", period: "1955-1957" },
      { name: "Harold Macmillan", period: "1957-1963" },
      { name: "Alec Douglas-Home", period: "1963-1964" },
      { name: "Harold Wilson", period: "1964-1970" },
      { name: "Edward Heath", period: "1970-1974" },
      { name: "Harold Wilson", period: "1974-1976" },
      { name: "James Callaghan", period: "1976-1979" },
      { name: "Margaret Thatcher", period: "1979-1990" },
      { name: "John Major", period: "1990-1991" }
    ],
    startingAllies: ["United States", "Canada", "Australia", "New Zealand"],
    startingEnemies: ["Soviet Union"],
    coreTerritory: ["United Kingdom", "Northern Ireland"]
  },
  
  france: {
    id: "france",
    name: "France",
    flagCode: "fr",
    ideology: "democracy",
    alliance: "NATO",
    description: "Recovering from Nazi occupation, maintaining colonial empire while rebuilding its European influence.",
    leaderName: "Vincent Auriol",
    leaderTitle: "President",
    startYear: 1947,
    capital: "Paris",
    stats: {
      economy: 70,
      military: 70,
      technology: 75,
      diplomacy: 80,
      espionage: 75
    },
    startingResources: {
      money: 700,
      industry: 600,
      oil: 200,
      uranium: 90,
      food: 750
    },
    specialAbilities: [
      {
        name: "Colonial Administration",
        description: "Improved resource extraction from colonial possessions.",
        passive: true
      },
      {
        name: "Force de Frappe",
        description: "Develop independent nuclear deterrent, reducing reliance on NATO and increasing global prestige.",
        cooldown: 12,
        actionPointCost: 5
      },
      {
        name: "Cultural Diplomacy",
        description: "Enhanced diplomatic influence, particularly in former colonies and francophone nations.",
        passive: true
      }
    ],
    startingTechnologies: [
      "Military Aviation",
      "Modern Artillery",
      "Colonial Infrastructure",
      "Urban Planning"
    ],
    aiPersonality: {
      aggressiveness: 60,
      caution: 70,
      diplomacy: 80,
      nuclearWillingness: 40
    },
    historicalLeaders: [
      { name: "Vincent Auriol", period: "1947-1954" },
      { name: "René Coty", period: "1954-1959" },
      { name: "Charles de Gaulle", period: "1959-1969" },
      { name: "Georges Pompidou", period: "1969-1974" },
      { name: "Valéry Giscard d'Estaing", period: "1974-1981" },
      { name: "François Mitterrand", period: "1981-1991" }
    ],
    startingAllies: ["United States", "United Kingdom", "West Germany"],
    startingEnemies: ["Soviet Union", "Algeria (independence movement)"],
    coreTerritory: ["France", "Corsica"]
  }
};

// Alliance data structures
const alliances = {
  NATO: {
    name: "North Atlantic Treaty Organization",
    founded: 1949,
    leader: "usa",
    members: ["usa", "uk", "canada", "denmark", "iceland", "italy", "norway", "portugal", "belgium", "netherlands", "luxembourg", "france"],
    description: "Military alliance of democratic Western nations formed to counter Soviet expansion in Europe.",
    benefits: {
      militaryCoordination: "Joint military command structure reduces cost and increases effectiveness of operations.",
      nuclearUmbrella: "Nuclear powers provide protection to all member states.",
      defensePact: "Attack on one member is considered an attack on all."
    }
  },
  WarsawPact: {
    name: "Warsaw Pact",
    founded: 1955,
    leader: "ussr",
    members: ["ussr", "poland", "eastgermany", "czechoslovakia", "hungary", "romania", "bulgaria", "albania"],
    description: "Military alliance of Eastern European communist states under Soviet leadership.",
    benefits: {
      sovietSupport: "Military and economic support from the Soviet Union.",
      integratedCommand: "Unified military command under Soviet leadership.",
      defensePact: "Mutual defense obligations among all member states."
    }
  },
  NonAligned: {
    name: "Non-Aligned Movement",
    founded: 1961,
    leader: "yugoslavia",
    members: ["yugoslavia", "india", "egypt", "indonesia", "ghana"],
    description: "Coalition of nations seeking independence from the superpower blocs and Cold War politics.",
    benefits: {
      diplomaticFlexibility: "Ability to negotiate with both power blocs without alliance commitments.",
      tradeDiversity: "Trade relationships with countries from both blocs.",
      nonInterference: "Protection from direct superpower intervention."
    }
  }
};

// Diplomatic relations status types
const relationshipTypes = {
  ALLIED: {
    name: "Allied",
    description: "Formal military alliance with mutual defense guarantees.",
    tradeBonus: 50,
    militaryAccess: true,
    diplomaticSupport: true,
    value: 90
  },
  FRIENDLY: {
    name: "Friendly",
    description: "Close diplomatic and economic ties without formal alliance.",
    tradeBonus: 30,
    militaryAccess: false,
    diplomaticSupport: true,
    value: 70
  },
  CORDIAL: {
    name: "Cordial",
    description: "Positive diplomatic relations with regular cooperation.",
    tradeBonus: 20,
    militaryAccess: false,
    diplomaticSupport: false,
    value: 50
  },
  NEUTRAL: {
    name: "Neutral",
    description: "Neither positive nor negative relations.",
    tradeBonus: 0,
    militaryAccess: false,
    diplomaticSupport: false,
    value: 30
  },
  TENSE: {
    name: "Tense",
    description: "Strained relations with limited diplomatic contact.",
    tradeBonus: -20,
    militaryAccess: false,
    diplomaticSupport: false,
    value: 10
  },
  HOSTILE: {
    name: "Hostile",
    description: "Near-conflict relations with possible proxy wars.",
    tradeBonus: -50,
    militaryAccess: false,
    diplomaticSupport: false,
    value: -10
  },
  WAR: {
    name: "At War",
    description: "Open military conflict between nations.",
    tradeBonus: -100,
    militaryAccess: true, // Military access during war for invasion
    diplomaticSupport: false,
    value: -50
  }
};

// Diplomatic actions
const diplomaticActions = {
  TRADE_AGREEMENT: {
    name: "Trade Agreement",
    description: "Establish formal trade relations, increasing economic benefits.",
    apCost: 2,
    requirements: {
      minRelationship: "NEUTRAL",
      maxRelationship: "ALLIED"
    },
    effects: {
      relationship: +5,
      economy: +3,
      stability: +1
    }
  },
  MILITARY_ACCESS: {
    name: "Military Access",
    description: "Request permission to move military units through another nation's territory.",
    apCost: 3,
    requirements: {
      minRelationship: "CORDIAL",
      maxRelationship: "ALLIED"
    },
    effects: {
      relationship: +2,
      militaryAccess: true
    }
  },
  FORM_ALLIANCE: {
    name: "Form Alliance",
    description: "Establish a formal military alliance with mutual defense obligations.",
    apCost: 5,
    requirements: {
      minRelationship: "FRIENDLY",
      maxRelationship: "FRIENDLY"
    },
    effects: {
      relationship: +20,
      militaryAccess: true,
      defensePact: true
    }
  },
  BREAK_ALLIANCE: {
    name: "Break Alliance",
    description: "Dissolve existing alliance, freeing both nations from mutual obligations.",
    apCost: 4,
    requirements: {
      minRelationship: "ALLIED",
      maxRelationship: "ALLIED"
    },
    effects: {
      relationship: -20,
      militaryAccess: false,
      defensePact: false
    }
  },
  ECONOMIC_AID: {
    name: "Economic Aid",
    description: "Provide financial assistance to improve relations and influence.",
    apCost: 3,
    moneyCost: 100,
    requirements: {
      minRelationship: "TENSE",
      maxRelationship: "FRIENDLY"
    },
    effects: {
      relationship: +10,
      influence: +5
    }
  },
  MILITARY_AID: {
    name: "Military Aid",
    description: "Provide military equipment and training to strengthen allies.",
    apCost: 4,
    moneyCost: 150,
    requirements: {
      minRelationship: "CORDIAL",
      maxRelationship: "ALLIED"
    },
    effects: {
      relationship: +8,
      influence: +10,
      recipientMilitaryStrength: +5
    }
  },
  EMBARGO: {
    name: "Economic Embargo",
    description: "Impose trade restrictions to damage another nation's economy.",
    apCost: 3,
    requirements: {
      minRelationship: "NEUTRAL",
      maxRelationship: "HOSTILE"
    },
    effects: {
      relationship: -15,
      targetEconomy: -8,
      worldTension: +3
    }
  },
  DIPLOMATIC_PRESSURE: {
    name: "Diplomatic Pressure",
    description: "Use diplomatic leverage to influence another nation's policy.",
    apCost: 2,
    requirements: {
      minRelationship: "NEUTRAL",
      maxRelationship: "HOSTILE"
    },
    effects: {
      relationship: -5,
      influence: +3,
      worldTension: +1
    }
  },
  DECLARE_WAR: {
    name: "Declare War",
    description: "Formally declare war, initiating open military conflict.",
    apCost: 5,
    requirements: {
      minRelationship: "TENSE",
      maxRelationship: "HOSTILE"
    },
    effects: {
      relationship: -50,
      worldTension: +25,
      defcon: -2
    }
  }
};

// Export the data
function getFactionData(factionId) {
  return factions[factionId] || null;
}

function getAllFactions() {
  return Object.values(factions);
}

function getAllianceData(allianceId) {
  return alliances[allianceId] || null;
}

function getRelationshipType(value) {
  if (value >= 90) return relationshipTypes.ALLIED;
  if (value >= 70) return relationshipTypes.FRIENDLY;
  if (value >= 50) return relationshipTypes.CORDIAL;
  if (value >= 30) return relationshipTypes.NEUTRAL;
  if (value >= 10) return relationshipTypes.TENSE;
  if (value >= -10) return relationshipTypes.HOSTILE;
  return relationshipTypes.WAR;
}

function getDiplomaticAction(actionId) {
  return diplomaticActions[actionId] || null;
}