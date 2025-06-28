// Global Firepower military data - 2023 edition
// Source: https://www.globalfirepower.com

const globalFirepowerData = {
  "United States": {
    rank: 1,
    powerIndex: 0.0712,
    population: 337341954,
    manpower: {
      available: 147399295,
      fit: 122698222,
      reaching: 4188266
    },
    military: {
      active: 1346400,
      reserve: 850880,
      paramilitary: 0
    },
    airpower: {
      total: 13300,
      fighters: 1914,
      attackAircraft: 723,
      transports: 982,
      trainers: 2893,
      helicopters: 5894,
      attackHelicopters: 987
    },
    landForces: {
      tanks: 5500,
      armoredVehicles: 41000,
      selfPropelledArtillery: 1480,
      towedArtillery: 1339,
      rocketArtillery: 375
    },
    navalForces: {
      total: 484,
      aircraft: 11,
      helicopterCarriers: 9,
      destroyers: 92,
      frigates: 0,
      corvettes: 22,
      submarines: 68,
      patrolVessels: 13,
      warships: 11
    },
    naturalResources: {
      oilProduction: 18875000,
      oilConsumption: 19960000,
      oilReserves: 36520000000,
      logisticIndex: 8.23
    },
    financials: {
      budget: 762000000000,
      externalDebt: 20680000000000,
      reserves: 125951000000,
      purchasingPower: 22675271070000
    }
  },
  "Russia": {
    rank: 2,
    powerIndex: 0.0714,
    population: 142257519,
    manpower: {
      available: 69737187,
      fit: 46749568,
      reaching: 1293892
    },
    military: {
      active: 1350000,
      reserve: 2000000,
      paramilitary: 554000
    },
    airpower: {
      total: 4255,
      fighters: 789,
      attackAircraft: 742,
      transports: 445,
      trainers: 496,
      helicopters: 1522,
      attackHelicopters: 544
    },
    landForces: {
      tanks: 12420,
      armoredVehicles: 30122,
      selfPropelledArtillery: 6574,
      towedArtillery: 7571,
      rocketArtillery: 3391
    },
    navalForces: {
      total: 605,
      aircraft: 1,
      helicopterCarriers: 0,
      destroyers: 15,
      frigates: 11,
      corvettes: 86,
      submarines: 70,
      patrolVessels: 59,
      warships: 15
    },
    naturalResources: {
      oilProduction: 10759000,
      oilConsumption: 3310000,
      oilReserves: 80000000000,
      logisticIndex: 2.24
    },
    financials: {
      budget: 154000000000,
      externalDebt: 452000000000,
      reserves: 582279000000,
      purchasingPower: 4133000000000
    }
  },
  "China": {
    rank: 3,
    powerIndex: 0.0722,
    population: 1410539758,
    manpower: {
      available: 752855402,
      fit: 621105706,
      reaching: 19614518
    },
    military: {
      active: 2185000,
      reserve: 510000,
      paramilitary: 624000
    },
    airpower: {
      total: 3304,
      fighters: 1200,
      attackAircraft: 371,
      transports: 286,
      trainers: 399,
      helicopters: 911,
      attackHelicopters: 281
    },
    landForces: {
      tanks: 5850,
      armoredVehicles: 35000,
      selfPropelledArtillery: 4120,
      towedArtillery: 1734,
      rocketArtillery: 3160
    },
    navalForces: {
      total: 777,
      aircraft: 3,
      helicopterCarriers: 0,
      destroyers: 41,
      frigates: 49,
      corvettes: 70,
      submarines: 79,
      patrolVessels: 192,
      warships: 2
    },
    naturalResources: {
      oilProduction: 4670000,
      oilConsumption: 13570000,
      oilReserves: 25620000000,
      logisticIndex: 3.32
    },
    financials: {
      budget: 229000000000,
      externalDebt: 1000000000000,
      reserves: 3250000000000,
      purchasingPower: 30178000000000
    }
  },
  "India": {
    rank: 4,
    powerIndex: 0.1023,
    population: 1389637446,
    manpower: {
      available: 622480910,
      fit: 494951904,
      reaching: 23099263
    },
    military: {
      active: 1455550,
      reserve: 1155000,
      paramilitary: 2527235
    },
    airpower: {
      total: 2296,
      fighters: 538,
      attackAircraft: 172,
      transports: 250,
      trainers: 388,
      helicopters: 827,
      attackHelicopters: 75
    },
    landForces: {
      tanks: 4614,
      armoredVehicles: 12000,
      selfPropelledArtillery: 100,
      towedArtillery: 3587,
      rocketArtillery: 1338
    },
    navalForces: {
      total: 292,
      aircraft: 1,
      helicopterCarriers: 0,
      destroyers: 12,
      frigates: 12,
      corvettes: 21,
      submarines: 17,
      patrolVessels: 139,
      warships: 0
    },
    naturalResources: {
      oilProduction: 762000,
      oilConsumption: 4443000,
      oilReserves: 4728000000,
      logisticIndex: 3.34
    },
    financials: {
      budget: 73652000000,
      externalDebt: 555200000000,
      reserves: 476881000000,
      purchasingPower: 10220000000000
    }
  },
  "United Kingdom": {
    rank: 5,
    powerIndex: 0.1435,
    population: 67791400,
    manpower: {
      available: 30337903,
      fit: 25015158,
      reaching: 779131
    },
    military: {
      active: 194000,
      reserve: 90450,
      paramilitary: 0
    },
    airpower: {
      total: 693,
      fighters: 119,
      attackAircraft: 85,
      transports: 44,
      trainers: 136,
      helicopters: 304,
      attackHelicopters: 50
    },
    landForces: {
      tanks: 227,
      armoredVehicles: 5641,
      selfPropelledArtillery: 89,
      towedArtillery: 126,
      rocketArtillery: 44
    },
    navalForces: {
      total: 75,
      aircraft: 2,
      helicopterCarriers: 0,
      destroyers: 6,
      frigates: 12,
      corvettes: 0,
      submarines: 11,
      patrolVessels: 24,
      warships: 0
    },
    naturalResources: {
      oilProduction: 939200,
      oilConsumption: 1584000,
      oilReserves: 2754000000,
      logisticIndex: 4.16
    },
    financials: {
      budget: 61500000000,
      externalDebt: 8126000000000,
      reserves: 107000000000,
      purchasingPower: 3159000000000
    }
  },
  "Japan": {
    rank: 6,
    powerIndex: 0.1599,
    population: 123728000,
    manpower: {
      available: 54216228,
      fit: 44059162,
      reaching: 1103049
    },
    military: {
      active: 247000,
      reserve: 56000,
      paramilitary: 14000
    },
    airpower: {
      total: 1449,
      fighters: 297,
      attackAircraft: 197,
      transports: 35,
      trainers: 246,
      helicopters: 636,
      attackHelicopters: 119
    },
    landForces: {
      tanks: 588,
      armoredVehicles: 3141,
      selfPropelledArtillery: 201,
      towedArtillery: 500,
      rocketArtillery: 99
    },
    navalForces: {
      total: 156,
      aircraft: 4,
      helicopterCarriers: 4,
      destroyers: 36,
      frigates: 0,
      corvettes: 6,
      submarines: 22,
      patrolVessels: 7,
      warships: 0
    },
    naturalResources: {
      oilProduction: 3853,
      oilConsumption: 3808000,
      oilReserves: 44120000,
      logisticIndex: 3.91
    },
    financials: {
      budget: 47000000000,
      externalDebt: 3408000000000,
      reserves: 1267000000000,
      purchasingPower: 5443000000000
    }
  },
  "South Korea": {
    rank: 7,
    powerIndex: 0.1622,
    population: 51966948,
    manpower: {
      available: 23581998,
      fit: 19387421,
      reaching: 678878
    },
    military: {
      active: 600000,
      reserve: 3100000,
      paramilitary: 23800
    },
    airpower: {
      total: 1595,
      fighters: 406,
      attackAircraft: 84,
      transports: 49,
      trainers: 289,
      helicopters: 729,
      attackHelicopters: 112
    },
    landForces: {
      tanks: 2624,
      armoredVehicles: 13990,
      selfPropelledArtillery: 1900,
      towedArtillery: 2130,
      rocketArtillery: 646
    },
    navalForces: {
      total: 159,
      aircraft: 0,
      helicopterCarriers: 2,
      destroyers: 12,
      frigates: 13,
      corvettes: 23,
      submarines: 22,
      patrolVessels: 82,
      warships: 0
    },
    naturalResources: {
      oilProduction: 400,
      oilConsumption: 2514000,
      oilReserves: 0,
      logisticIndex: 3.40
    },
    financials: {
      budget: 46700000000,
      externalDebt: 453900000000,
      reserves: 429510000000,
      purchasingPower: 2340000000000
    }
  },
  "North Korea": {
    rank: 34,
    powerIndex: 0.4621,
    population: 25831360,
    manpower: {
      available: 10681276,
      fit: 8770647,
      reaching: 398506
    },
    military: {
      active: 1190000,
      reserve: 600000,
      paramilitary: 5700000
    },
    airpower: {
      total: 946,
      fighters: 458,
      attackAircraft: 572,
      transports: 102,
      trainers: 169,
      helicopters: 202,
      attackHelicopters: 20
    },
    landForces: {
      tanks: 4200,
      armoredVehicles: 2500,
      selfPropelledArtillery: 0,
      towedArtillery: 8500,
      rocketArtillery: 5500
    },
    navalForces: {
      total: 86,
      aircraft: 0,
      helicopterCarriers: 0,
      destroyers: 0,
      frigates: 0,
      corvettes: 3,
      submarines: 73,
      patrolVessels: 10,
      warships: 0
    },
    naturalResources: {
      oilProduction: 0,
      oilConsumption: 15000,
      oilReserves: 0,
      logisticIndex: 2.54
    },
    financials: {
      budget: 7500000000,
      externalDebt: 5000000000,
      reserves: 5000000000,
      purchasingPower: 40000000000
    }
  },
  "Iran": {
    rank: 14,
    powerIndex: 0.2251,
    population: 86758304,
    manpower: {
      available: 40936281,
      fit: 33364245,
      reaching: 1478396
    },
    military: {
      active: 575000,
      reserve: 350000,
      paramilitary: 40000
    },
    airpower: {
      total: 551,
      fighters: 196,
      attackAircraft: 91,
      transports: 151,
      trainers: 112,
      helicopters: 99,
      attackHelicopters: 12
    },
    landForces: {
      tanks: 1996,
      armoredVehicles: 2040,
      selfPropelledArtillery: 570,
      towedArtillery: 2078,
      rocketArtillery: 1474
    },
    navalForces: {
      total: 101,
      aircraft: 0,
      helicopterCarriers: 0,
      destroyers: 0,
      frigates: 6,
      corvettes: 3,
      submarines: 19,
      patrolVessels: 67,
      warships: 0
    },
    naturalResources: {
      oilProduction: 3444000,
      oilConsumption: 1804000,
      oilReserves: 157800000000,
      logisticIndex: 2.80
    },
    financials: {
      budget: 19600000000,
      externalDebt: 7995000000,
      reserves: 115580000000,
      purchasingPower: 1973000000000
    }
  }
};

// Map for air refueling capability based on real-world capabilities
const airRefuelingCapable = [
  "United States", 
  "Russia", 
  "China", 
  "France", 
  "United Kingdom", 
  "India",
  "Israel",
  "Japan",
  "Saudi Arabia",
  "Canada",
  "Australia",
  "Italy",
  "Germany",
  "Brazil"
];

// Nuclear arsenal data
const nuclearArsenal = {
  "United States": 5800,
  "Russia": 6375,
  "China": 350,
  "France": 290,
  "United Kingdom": 225,
  "Pakistan": 165,
  "India": 160,
  "Israel": 90,
  "North Korea": 45
};

// Function to get military data for a country
function getMilitaryData(countryName) {
  return globalFirepowerData[countryName] || {
    rank: 100,
    powerIndex: 0.9,
    population: 1000000,
    military: {
      active: 50000,
      reserve: 20000
    },
    airpower: {
      total: 100,
      fighters: 20
    },
    landForces: {
      tanks: 100,
      armoredVehicles: 500
    },
    navalForces: {
      total: 20,
      submarines: 0
    }
  };
}

// Function to get nuclear capability
function getNuclearCapability(countryName) {
  return nuclearArsenal[countryName] || 0;
}

// Function to check if country has air refueling capability
function hasAirRefueling(countryName) {
  return airRefuelingCapable.includes(countryName);
}