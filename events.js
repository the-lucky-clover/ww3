// Cold War: Global Brinkmanship - Events System
const historicalEvents = [
  {
    id: "truman_doctrine",
    name: "Truman Doctrine",
    year: 1947,
    month: 3,
    description: "President Truman announces U.S. policy to contain Soviet expansion, pledging support to Greece and Turkey against communist insurgents.",
    effects: {
      usa: { influence: +10, relationWithUssr: -15 },
      ussr: { influence: -5, relationWithUsa: -15 },
      greece: { stability: +20, relationWithUsa: +25 },
      turkey: { stability: +15, relationWithUsa: +20 },
      worldTension: +15
    },
    choices: [
      {
        id: "expand_support",
        text: "Expand support to other threatened nations",
        requires: "usa",
        effects: {
          usa: { money: -100, influence: +15 },
          worldTension: +10
        }
      },
      {
        id: "limited_scope",
        text: "Keep support limited to Greece and Turkey",
        requires: "usa",
        effects: {
          usa: { money: -50, influence: +5 },
          worldTension: +5
        }
      },
      {
        id: "counter_propaganda",
        text: "Launch counter-propaganda campaign",
        requires: "ussr",
        effects: {
          ussr: { influence: +5 },
          greece: { stability: -5 },
          turkey: { stability: -5 }
        }
      }
    ],
    ai: {
      usa: "expand_support",
      ussr: "counter_propaganda"
    }
  },
  {
    id: "marshall_plan",
    name: "Marshall Plan",
    year: 1947,
    month: 6,
    description: "The United States announces a massive economic assistance program to rebuild Western Europe, strengthening resistance to communism.",
    effects: {
      usa: { money: -300, influence: +25 },
      westEurope: { economy: +30, stability: +20, relationWithUsa: +30 },
      ussr: { influence: -10, relationWithUsa: -10 },
      worldTension: +10
    },
    choices: [
      {
        id: "full_funding",
        text: "Provide full funding to all Western European nations",
        requires: "usa",
        effects: {
          usa: { money: -200, influence: +15 },
          worldTension: +5
        }
      },
      {
        id: "reject_plan",
        text: "Force Eastern Bloc to reject the plan",
        requires: "ussr",
        effects: {
          ussr: { influence: +10 },
          easternEurope: { economy: -10, relationWithUsa: -20 }
        }
      }
    ],
    ai: {
      usa: "full_funding",
      ussr: "reject_plan"
    }
  },
  {
    id: "berlin_blockade",
    name: "Berlin Blockade",
    year: 1948,
    month: 6,
    description: "The Soviet Union blocks Western access to Berlin, attempting to force the Allies to abandon their sectors of the city.",
    effects: {
      ussr: { influence: +5, relationWithUsa: -20 },
      usa: { relationWithUssr: -20 },
      westGermany: { stability: -10, relationWithUssr: -25 },
      worldTension: +30,
      defcon: -1
    },
    choices: [
      {
        id: "berlin_airlift",
        text: "Launch the Berlin Airlift",
        requires: "usa",
        effects: {
          usa: { money: -150, influence: +20, militaryReadiness: -5 },
          westGermany: { stability: +15, relationWithUsa: +25 },
          worldTension: +10
        }
      },
      {
        id: "military_response",
        text: "Prepare military response to break the blockade",
        requires: "usa",
        effects: {
          usa: { militaryReadiness: +10 },
          worldTension: +30,
          defcon: -1
        }
      },
      {
        id: "maintain_blockade",
        text: "Maintain the blockade",
        requires: "ussr",
        effects: {
          ussr: { influence: +5 },
          worldTension: +15
        }
      },
      {
        id: "negotiate_end",
        text: "Negotiate an end to the crisis",
        requires: "ussr",
        effects: {
          ussr: { influence: -5 },
          worldTension: -10
        }
      }
    ],
    ai: {
      usa: "berlin_airlift",
      ussr: "maintain_blockade"
    },
    chainEvents: {
      trigger: "berlin_airlift",
      nextEvent: "berlin_airlift_success",
      delay: 3
    }
  },
  {
    id: "nato_formation",
    name: "Formation of NATO",
    year: 1949,
    month: 4,
    description: "The North Atlantic Treaty Organization is formed as a military alliance between North American and Western European nations against the Soviet threat.",
    effects: {
      usa: { influence: +20 },
      westEurope: { militaryReadiness: +15, relationWithUssr: -20 },
      ussr: { influence: -10, relationWithUsa: -15 },
      worldTension: +20
    },
    choices: [
      {
        id: "expand_nato",
        text: "Push for rapid NATO expansion",
        requires: "usa",
        effects: {
          usa: { influence: +10, money: -100 },
          worldTension: +15
        }
      },
      {
        id: "warsaw_pact_prep",
        text: "Begin preparations for a counter-alliance",
        requires: "ussr",
        effects: {
          ussr: { influence: +10 },
          easternEurope: { militaryReadiness: +10 }
        }
      }
    ],
    ai: {
      usa: "expand_nato",
      ussr: "warsaw_pact_prep"
    }
  },
  {
    id: "soviet_nuclear_test",
    name: "First Soviet Nuclear Test",
    year: 1949,
    month: 8,
    description: "The Soviet Union successfully tests its first nuclear device, code-named 'First Lightning,' ending the American nuclear monopoly.",
    effects: {
      ussr: { influence: +25, nuclearArsenal: +1 },
      usa: { influence: -10 },
      worldTension: +25,
      defcon: -1
    },
    choices: [
      {
        id: "accelerate_program",
        text: "Accelerate nuclear weapons program",
        requires: "usa",
        effects: {
          usa: { money: -200, nuclearResearch: +20 },
          worldTension: +10
        }
      },
      {
        id: "hydrogen_bomb",
        text: "Begin hydrogen bomb development",
        requires: "usa",
        effects: {
          usa: { money: -300, nuclearResearch: +30 },
          worldTension: +15
        }
      },
      {
        id: "propaganda_victory",
        text: "Launch global propaganda campaign celebrating Soviet technical prowess",
        requires: "ussr",
        effects: {
          ussr: { influence: +15 },
          worldTension: +5
        }
      }
    ],
    ai: {
      usa: "hydrogen_bomb",
      ussr: "propaganda_victory"
    }
  },
  {
    id: "korean_war_start",
    name: "Korean War Begins",
    year: 1950,
    month: 6,
    description: "North Korean forces invade South Korea, beginning the Korean War. The United Nations, led by the United States, intervenes to defend South Korea.",
    effects: {
      northKorea: { atWar: true },
      southKorea: { atWar: true, stability: -30 },
      usa: { atWarProxy: true, militaryReadiness: -10, money: -100, stability: -10 },
      ussr: { influence: +5 },
      china: { influence: +5 },
      worldTension: +40,
      defcon: -2
    },
    choices: [
      {
        id: "full_intervention",
        text: "Full military intervention to defend South Korea",
        requires: "usa",
        effects: {
          usa: { money: -300, militaryReadiness: -20, influence: +15 },
          southKorea: { stability: +20 },
          worldTension: +20
        }
      },
      {
        id: "limited_support",
        text: "Limited support through UN forces",
        requires: "usa",
        effects: {
          usa: { money: -150, influence: +5 },
          southKorea: { stability: +10 },
          worldTension: +10
        }
      },
      {
        id: "support_north",
        text: "Provide military support to North Korea",
        requires: "ussr",
        effects: {
          ussr: { money: -100, influence: +10 },
          northKorea: { militaryStrength: +15 },
          worldTension: +15
        }
      },
      {
        id: "encourage_china",
        text: "Encourage Chinese intervention",
        requires: "ussr",
        effects: {
          ussr: { relationWithChina: +10 },
          china: { atWarProxy: true },
          worldTension: +30
        }
      }
    ],
    ai: {
      usa: "full_intervention",
      ussr: "encourage_china"
    },
    chainEvents: {
      trigger: "encourage_china",
      nextEvent: "chinese_intervention_korea",
      delay: 2
    }
  },
  {
    id: "chinese_intervention_korea",
    name: "Chinese Intervention in Korea",
    year: 1950,
    month: 10,
    description: "Chinese forces cross the Yalu River into Korea, engaging UN forces and dramatically shifting the course of the Korean War.",
    effects: {
      china: { atWar: true, militaryReadiness: -15 },
      usa: { relationWithChina: -30 },
      worldTension: +30,
      defcon: -1
    },
    choices: [
      {
        id: "nuclear_option",
        text: "Consider nuclear options against Chinese forces",
        requires: "usa",
        effects: {
          usa: { influence: -15 },
          china: { relationWithUsa: -40 },
          worldTension: +50,
          defcon: -2
        }
      },
      {
        id: "conventional_response",
        text: "Maintain conventional military response",
        requires: "usa",
        effects: {
          usa: { money: -200 },
          worldTension: +10
        }
      },
      {
        id: "push_advantage",
        text: "Push military advantage to the Chinese border",
        requires: "china",
        effects: {
          china: { money: -150, influence: +15 },
          worldTension: +20
        }
      }
    ],
    ai: {
      usa: "conventional_response",
      china: "push_advantage"
    }
  },
  {
    id: "cuban_revolution",
    name: "Cuban Revolution",
    year: 1959,
    month: 1,
    description: "Fidel Castro's revolutionary forces overthrow the Batista regime in Cuba, eventually establishing a communist government near American shores.",
    effects: {
      cuba: { governmentChange: "communist", stability: +20, relationWithUsa: -50, relationWithUssr: +30 },
      usa: { influence: -15 },
      ussr: { influence: +15 },
      worldTension: +15
    },
    choices: [
      {
        id: "economic_sanctions",
        text: "Impose economic sanctions on Cuba",
        requires: "usa",
        effects: {
          usa: { influence: +5 },
          cuba: { economy: -20, relationWithUsa: -20 },
          worldTension: +5
        }
      },
      {
        id: "plan_intervention",
        text: "Begin planning for military intervention",
        requires: "usa",
        effects: {
          usa: { militaryReadiness: +10 },
          worldTension: +10
        }
      },
      {
        id: "support_castro",
        text: "Provide economic and military support to Castro's government",
        requires: "ussr",
        effects: {
          ussr: { money: -100, influence: +10 },
          cuba: { economy: +15, militaryStrength: +10, relationWithUssr: +20 },
          worldTension: +15
        }
      }
    ],
    ai: {
      usa: "economic_sanctions",
      ussr: "support_castro"
    },
    chainEvents: {
      trigger: "plan_intervention",
      nextEvent: "bay_of_pigs",
      delay: 4
    }
  },
  {
    id: "berlin_wall",
    name: "Construction of the Berlin Wall",
    year: 1961,
    month: 8,
    description: "East Germany begins construction of the Berlin Wall to prevent mass emigration to West Berlin, physically dividing the city and becoming a symbol of the Iron Curtain.",
    effects: {
      eastGermany: { stability: +15, economy: -5 },
      westGermany: { stability: -5, relationWithUssr: -20 },
      ussr: { influence: +5 },
      worldTension: +20
    },
    choices: [
      {
        id: "diplomatic_protest",
        text: "Issue diplomatic protests",
        requires: "usa",
        effects: {
          usa: { influence: +5 },
          worldTension: +5
        }
      },
      {
        id: "military_presence",
        text: "Increase military presence in West Berlin",
        requires: "usa",
        effects: {
          usa: { money: -50, influence: +10 },
          westGermany: { stability: +10 },
          worldTension: +15
        }
      },
      {
        id: "reinforce_wall",
        text: "Reinforce the wall and border security",
        requires: "ussr",
        effects: {
          ussr: { money: -50 },
          eastGermany: { stability: +10 },
          worldTension: +10
        }
      }
    ],
    ai: {
      usa: "military_presence",
      ussr: "reinforce_wall"
    }
  },
  {
    id: "cuban_missile_crisis",
    name: "Cuban Missile Crisis",
    year: 1962,
    month: 10,
    description: "U.S. reconnaissance discovers Soviet nuclear missiles in Cuba, leading to a 13-day confrontation that brings the world to the brink of nuclear war.",
    effects: {
      usa: { relationWithUssr: -30 },
      ussr: { relationWithUsa: -30 },
      cuba: { militaryStrength: +20 },
      worldTension: +50,
      defcon: -3
    },
    choices: [
      {
        id: "naval_blockade",
        text: "Establish naval quarantine of Cuba",
        requires: "usa",
        effects: {
          usa: { influence: +15, militaryReadiness: -5 },
          worldTension: +25
        }
      },
      {
        id: "air_strikes",
        text: "Launch air strikes against missile sites",
        requires: "usa",
        effects: {
          usa: { influence: +5 },
          cuba: { militaryStrength: -15, stability: -20 },
          worldTension: +40,
          defcon: -2
        }
      },
      {
        id: "maintain_missiles",
        text: "Refuse to remove missiles",
        requires: "ussr",
        effects: {
          ussr: { influence: +10 },
          worldTension: +40,
          defcon: -2,
          nuclearWarChance: +20
        }
      },
      {
        id: "negotiate_removal",
        text: "Negotiate removal of missiles in exchange for U.S. concessions",
        requires: "ussr",
        effects: {
          ussr: { influence: -5 },
          worldTension: -20,
          defcon: +2
        }
      }
    ],
    ai: {
      usa: "naval_blockade",
      ussr: "negotiate_removal"
    },
    chainEvents: {
      trigger: "maintain_missiles",
      nextEvent: "nuclear_war_1962",
      chancePercent: 60
    }
  },
  {
    id: "nuclear_war_1962",
    name: "Nuclear War",
    year: 1962,
    month: 10,
    description: "Diplomatic efforts fail, and the Cuban Missile Crisis escalates to nuclear war between the United States and the Soviet Union.",
    effects: {
      usa: { population: -120000000, economy: -80, cities: -12 },
      ussr: { population: -100000000, economy: -80, cities: -15 },
      worldTension: +100,
      defcon: -5,
      nuclearWinter: true,
      gameOver: true
    },
    isEndgame: true,
    endgameType: "nuclear_apocalypse"
  },
  {
    id: "vietnam_war_escalation",
    name: "Vietnam War Escalation",
    year: 1964,
    month: 8,
    description: "Following the Gulf of Tonkin incident, the United States significantly increases its military involvement in Vietnam.",
    effects: {
      usa: { atWarProxy: true, militaryReadiness: -15, money: -200, stability: -10 },
      northVietnam: { atWar: true },
      southVietnam: { atWar: true, stability: -20 },
      ussr: { influence: +10 },
      china: { influence: +5 },
      worldTension: +25
    },
    choices: [
      {
        id: "ground_troops",
        text: "Deploy large numbers of ground troops",
        requires: "usa",
        effects: {
          usa: { money: -300, militaryReadiness: -25, stability: -15 },
          southVietnam: { stability: +15 },
          worldTension: +15
        }
      },
      {
        id: "limited_support",
        text: "Keep involvement limited to advisors and air support",
        requires: "usa",
        effects: {
          usa: { money: -100, stability: -5 },
          southVietnam: { stability: -10 },
          worldTension: +5
        }
      },
      {
        id: "support_north",
        text: "Increase support to North Vietnam",
        requires: "ussr",
        effects: {
          ussr: { money: -150, influence: +15 },
          northVietnam: { militaryStrength: +20 },
          worldTension: +10
        }
      }
    ],
    ai: {
      usa: "ground_troops",
      ussr: "support_north"
    }
  },
  {
    id: "prague_spring",
    name: "Prague Spring",
    year: 1968,
    month: 1,
    description: "Czechoslovakia attempts political liberalization and reforms, challenging Soviet control over the Eastern Bloc.",
    effects: {
      czechoslovakia: { stability: -15, relationWithUssr: -20 },
      ussr: { influence: -15 },
      worldTension: +15
    },
    choices: [
      {
        id: "support_reforms",
        text: "Provide diplomatic support for reforms",
        requires: "usa",
        effects: {
          usa: { influence: +10 },
          czechoslovakia: { relationWithUsa: +20 },
          worldTension: +10
        }
      },
      {
        id: "military_intervention",
        text: "Send Warsaw Pact forces to intervene",
        requires: "ussr",
        effects: {
          ussr: { influence: +15, stability: -5 },
          czechoslovakia: { stability: -20, relationWithUssr: -40 },
          worldTension: +20
        }
      },
      {
        id: "diplomatic_pressure",
        text: "Apply diplomatic pressure to stop reforms",
        requires: "ussr",
        effects: {
          ussr: { influence: +5 },
          czechoslovakia: { stability: -10 },
          worldTension: +5
        }
      }
    ],
    ai: {
      usa: "support_reforms",
      ussr: "military_intervention"
    }
  },
  {
    id: "moon_landing",
    name: "Apollo 11 Moon Landing",
    year: 1969,
    month: 7,
    description: "The United States wins the Space Race as NASA's Apollo 11 mission successfully lands humans on the Moon and returns them safely to Earth.",
    effects: {
      usa: { influence: +30, technology: +20, stability: +10 },
      ussr: { influence: -15 }
    },
    choices: [
      {
        id: "space_program_expansion",
        text: "Expand space program with additional funding",
        requires: "usa",
        effects: {
          usa: { money: -200, technology: +15, influence: +10 }
        }
      },
      {
        id: "refocus_priorities",
        text: "Refocus Soviet space program on other priorities",
        requires: "ussr",
        effects: {
          ussr: { money: +100, technology: +10 }
        }
      },
      {
        id: "deny_importance",
        text: "Downplay importance and focus on unmanned missions",
        requires: "ussr",
        effects: {
          ussr: { influence: +5 }
        }
      }
    ],
    ai: {
      usa: "space_program_expansion",
      ussr: "refocus_priorities"
    }
  },
  {
    id: "détente_beginning",
    name: "Beginning of Détente",
    year: 1972,
    month: 5,
    description: "The United States and Soviet Union begin a period of détente with the signing of the SALT I treaty and improved diplomatic relations.",
    effects: {
      usa: { relationWithUssr: +20 },
      ussr: { relationWithUsa: +20 },
      worldTension: -20,
      defcon: +1
    },
    choices: [
      {
        id: "embrace_détente",
        text: "Fully embrace the détente process",
        requires: "usa",
        effects: {
          usa: { relationWithUssr: +15, influence: +10 },
          worldTension: -15
        }
      },
      {
        id: "cautious_approach",
        text: "Take a cautious approach to détente",
        requires: "usa",
        effects: {
          usa: { relationWithUssr: +5, militaryReadiness: +5 },
          worldTension: -5
        }
      },
      {
        id: "strategic_détente",
        text: "Use détente strategically while continuing to build strength",
        requires: "ussr",
        effects: {
          ussr: { relationWithUsa: +10, militaryStrength: +5 },
          worldTension: -10
        }
      }
    ],
    ai: {
      usa: "embrace_détente",
      ussr: "strategic_détente"
    }
  },
  {
    id: "soviet_afghanistan",
    name: "Soviet Invasion of Afghanistan",
    year: 1979,
    month: 12,
    description: "The Soviet Union invades Afghanistan to support the communist government against mujahideen insurgents.",
    effects: {
      ussr: { atWarProxy: true, militaryReadiness: -15, money: -200, influence: -10 },
      afghanistan: { atWar: true, stability: -30 },
      usa: { relationWithUssr: -25 },
      worldTension: +30
    },
    choices: [
      {
        id: "arm_mujahideen",
        text: "Provide arms and support to Afghan mujahideen",
        requires: "usa",
        effects: {
          usa: { money: -150, influence: +10 },
          afghanistan: { resistanceStrength: +25 },
          worldTension: +15
        }
      },
      {
        id: "international_condemnation",
        text: "Lead international condemnation and sanctions",
        requires: "usa",
        effects: {
          usa: { influence: +15 },
          ussr: { economy: -10, influence: -15 },
          worldTension: +10
        }
      },
      {
        id: "escalate_war",
        text: "Commit additional forces to Afghanistan",
        requires: "ussr",
        effects: {
          ussr: { money: -200, militaryReadiness: -10, stability: -5 },
          afghanistan: { stability: +5 },
          worldTension: +15
        }
      },
      {
        id: "strategic_withdrawal",
        text: "Plan for strategic withdrawal",
        requires: "ussr",
        effects: {
          ussr: { influence: -5, stability: +5 },
          worldTension: -10
        }
      }
    ],
    ai: {
      usa: "arm_mujahideen",
      ussr: "escalate_war"
    }
  },
  {
    id: "solidarity_movement",
    name: "Solidarity Movement in Poland",
    year: 1980,
    month: 8,
    description: "The Solidarity trade union forms in Poland, beginning a movement that challenges communist rule in the Eastern Bloc.",
    effects: {
      poland: { stability: -15, relationWithUssr: -20 },
      ussr: { influence: -15 },
      worldTension: +15
    },
    choices: [
      {
        id: "support_solidarity",
        text: "Provide covert support to Solidarity",
        requires: "usa",
        effects: {
          usa: { influence: +10, money: -50 },
          poland: { resistanceStrength: +15 },
          worldTension: +10
        }
      },
      {
        id: "public_support",
        text: "Publicly support Polish democratic aspirations",
        requires: "usa",
        effects: {
          usa: { influence: +15 },
          poland: { relationWithUsa: +20 },
          ussr: { relationWithUsa: -15 },
          worldTension: +15
        }
      },
      {
        id: "martial_law",
        text: "Encourage imposition of martial law",
        requires: "ussr",
        effects: {
          ussr: { influence: +10 },
          poland: { stability: -20, resistanceStrength: -15 },
          worldTension: +20
        }
      },
      {
        id: "military_intervention",
        text: "Prepare for military intervention",
        requires: "ussr",
        effects: {
          ussr: { militaryReadiness: -10 },
          poland: { stability: -30 },
          worldTension: +30,
          defcon: -1
        }
      }
    ],
    ai: {
      usa: "support_solidarity",
      ussr: "martial_law"
    }
  },
  {
    id: "reagan_sdi",
    name: "Strategic Defense Initiative",
    year: 1983,
    month: 3,
    description: "President Reagan announces the Strategic Defense Initiative (SDI), a space-based missile defense system nicknamed 'Star Wars.'",
    effects: {
      usa: { technology: +15, money: -300 },
      ussr: { stability: -10, relationWithUsa: -20 },
      worldTension: +25
    },
    choices: [
      {
        id: "full_funding",
        text: "Provide full funding for SDI",
        requires: "usa",
        effects: {
          usa: { money: -250, technology: +20 },
          worldTension: +15
        }
      },
      {
        id: "research_only",
        text: "Focus on research without deployment plans",
        requires: "usa",
        effects: {
          usa: { money: -100, technology: +10 },
          worldTension: +5
        }
      },
      {
        id: "arms_race_response",
        text: "Accelerate nuclear arms development in response",
        requires: "ussr",
        effects: {
          ussr: { money: -200, nuclearArsenal: +10 },
          worldTension: +20,
          defcon: -1
        }
      },
      {
        id: "diplomatic_offensive",
        text: "Launch diplomatic offensive against SDI",
        requires: "ussr",
        effects: {
          ussr: { influence: +10 },
          usa: { influence: -5 },
          worldTension: +5
        }
      }
    ],
    ai: {
      usa: "full_funding",
      ussr: "arms_race_response"
    }
  },
  {
    id: "gorbachev_reforms",
    name: "Gorbachev's Reforms",
    year: 1985,
    month: 3,
    description: "Mikhail Gorbachev becomes leader of the Soviet Union and introduces glasnost (openness) and perestroika (restructuring) reforms.",
    effects: {
      ussr: { stability: +10, economy: +5, influence: +10, relationWithUsa: +15 },
      usa: { relationWithUssr: +15 },
      worldTension: -20
    },
    choices: [
      {
        id: "accelerate_reforms",
        text: "Accelerate reform process",
        requires: "ussr",
        effects: {
          ussr: { economy: +15, stability: -10 },
          worldTension: -15
        }
      },
      {
        id: "cautious_reforms",
        text: "Implement reforms cautiously",
        requires: "ussr",
        effects: {
          ussr: { economy: +5, stability: +5 },
          worldTension: -10
        }
      },
      {
        id: "engage_soviets",
        text: "Engage with Soviet reform efforts",
        requires: "usa",
        effects: {
          usa: { relationWithUssr: +20 },
          ussr: { relationWithUsa: +20 },
          worldTension: -15
        }
      },
      {
        id: "pressure_further",
        text: "Apply pressure for more reforms",
        requires: "usa",
        effects: {
          usa: { influence: +10 },
          ussr: { stability: -5 },
          worldTension: -5
        }
      }
    ],
    ai: {
      usa: "engage_soviets",
      ussr: "accelerate_reforms"
    }
  },
  {
    id: "chernobyl_disaster",
    name: "Chernobyl Nuclear Disaster",
    year: 1986,
    month: 4,
    description: "A catastrophic nuclear accident occurs at the Chernobyl Nuclear Power Plant in Ukraine, causing international concern and highlighting Soviet governance issues.",
    effects: {
      ussr: { stability: -15, economy: -10, influence: -10 },
      ukraine: { environmentalDamage: +50, population: -100000 },
      worldTension: +5
    },
    choices: [
      {
        id: "cover_up",
        text: "Attempt to cover up the extent of the disaster",
        requires: "ussr",
        effects: {
          ussr: { stability: -20, influence: -15 }
        }
      },
      {
        id: "transparent_response",
        text: "Respond transparently and seek international assistance",
        requires: "ussr",
        effects: {
          ussr: { money: -100, relationWithUsa: +10, influence: +5 },
          worldTension: -5
        }
      },
      {
        id: "offer_assistance",
        text: "Offer humanitarian and technical assistance",
        requires: "usa",
        effects: {
          usa: { money: -50, influence: +10 },
          ussr: { relationWithUsa: +15 }
        }
      }
    ],
    ai: {
      usa: "offer_assistance",
      ussr: "transparent_response"
    }
  },
  {
    id: "fall_berlin_wall",
    name: "Fall of the Berlin Wall",
    year: 1989,
    month: 11,
    description: "East German authorities announce that citizens can cross into West Berlin, leading to the fall of the Berlin Wall and symbolizing the end of the Iron Curtain.",
    effects: {
      eastGermany: { stability: -30, relationWithUssr: -40 },
      westGermany: { stability: +10 },
      ussr: { influence: -25 },
      usa: { influence: +20 },
      worldTension: -25
    },
    choices: [
      {
        id: "support_unification",
        text: "Support German reunification",
        requires: "usa",
        effects: {
          usa: { influence: +15 },
          westGermany: { relationWithUsa: +20 },
          worldTension: -15
        }
      },
      {
        id: "cautious_approach",
        text: "Take cautious approach to German changes",
        requires: "usa",
        effects: {
          usa: { influence: +5 },
          worldTension: -5
        }
      },
      {
        id: "accept_changes",
        text: "Accept political changes in East Germany",
        requires: "ussr",
        effects: {
          ussr: { stability: +5, influence: -10 },
          worldTension: -20
        }
      },
      {
        id: "military_option",
        text: "Consider military intervention to maintain control",
        requires: "ussr",
        effects: {
          ussr: { stability: -15, influence: -20 },
          worldTension: +30,
          defcon: -1
        }
      }
    ],
    ai: {
      usa: "support_unification",
      ussr: "accept_changes"
    }
  },
  {
    id: "soviet_dissolution",
    name: "Dissolution of the Soviet Union",
    year: 1991,
    month: 12,
    description: "The Soviet Union officially dissolves, ending the Cold War with the formation of 15 independent republics.",
    effects: {
      ussr: { collapsed: true },
      russia: { stability: -20, economy: -30 },
      usa: { influence: +30 },
      worldTension: -40,
      defcon: +2,
      coldWarEnd: true
    },
    isEndgame: true,
    endgameType: "soviet_collapse",
    choices: [
      {
        id: "support_transition",
        text: "Provide economic support for post-Soviet transition",
        requires: "usa",
        effects: {
          usa: { money: -200, influence: +20 },
          russia: { economy: +10, relationWithUsa: +15 }
        }
      },
      {
        id: "strategic_withdrawal",
        text: "Focus on strategic interests and nuclear security",
        requires: "usa",
        effects: {
          usa: { money: -50, influence: +10 },
          russia: { relationWithUsa: +5 }
        }
      }
    ],
    ai: {
      usa: "support_transition"
    }
  }
];

// Crisis events that can trigger randomly or through player actions
const crisisEvents = [
  {
    id: "nuclear_accident",
    name: "Nuclear Accident",
    description: "A serious accident at a nuclear facility raises international tensions and causes environmental damage.",
    triggerConditions: {
      minDefcon: 3,
      randomChance: 0.05, // 5% chance per turn if conditions met
      minNuclearTech: 30
    },
    effects: {
      targetCountry: { stability: -10, environment: -20, population: -10000 },
      worldTension: +10,
      defcon: -1
    },
    choices: [
      {
        id: "cover_up",
        text: "Cover up the extent of the accident",
        effects: {
          stability: -5,
          influence: -10,
          environmentDamage: +10
        }
      },
      {
        id: "international_assistance",
        text: "Request international assistance",
        effects: {
          stability: +5,
          influence: -5,
          money: +100,
          environmentDamage: -10
        }
      },
      {
        id: "transparent_response",
        text: "Respond transparently with full resources",
        effects: {
          stability: +10,
          influence: +5,
          money: -150,
          environmentDamage: -20
        }
      }
    ]
  },
  {
    id: "military_coup",
    name: "Military Coup",
    description: "A military coup threatens to overthrow the government of a strategically important nation.",
    triggerConditions: {
      targetStabilityBelow: 30,
      randomChance: 0.1,
      notMajorPower: true
    },
    effects: {
      targetCountry: { stability: -25, government: "military_junta" },
      worldTension: +15
    },
    choices: [
      {
        id: "support_government",
        text: "Support legitimate government",
        requires: "alliance_with_target",
        effects: {
          stability: +15,
          influence: +10,
          money: -100,
          militaryReadiness: -5
        }
      },
      {
        id: "support_coup",
        text: "Covertly support the coup",
        requires: "hostile_to_target",
        effects: {
          targetGovernment: "military_junta",
          targetRelationWithPlayer: +30,
          influence: +15,
          worldTension: +10
        }
      },
      {
        id: "non_interference",
        text: "Maintain non-interference policy",
        effects: {
          influence: -5,
          worldTension: -5
        }
      }
    ]
  },
  {
    id: "proxy_war_escalation",
    name: "Proxy War Escalation",
    description: "A regional conflict between client states threatens to draw in superpower involvement.",
    triggerConditions: {
      existingProxyWar: true,
      randomChance: 0.15,
      worldTensionAbove: 50
    },
    effects: {
      proxyState1: { stability: -15, militaryStrength: -10 },
      proxyState2: { stability: -15, militaryStrength: -10 },
      worldTension: +20
    },
    choices: [
      {
        id: "increase_support",
        text: "Significantly increase military support",
        effects: {
          proxyState: { militaryStrength: +20 },
          money: -200,
          influence: +10,
          worldTension: +15
        }
      },
      {
        id: "diplomatic_solution",
        text: "Push for diplomatic solution",
        effects: {
          proxyState: { stability: +10, militaryStrength: -5 },
          influence: +5,
          worldTension: -10
        }
      },
      {
        id: "withdraw_support",
        text: "Gradually withdraw support",
        effects: {
          proxyState: { militaryStrength: -15, stability: -10 },
          money: +100,
          influence: -15,
          worldTension: -15
        }
      }
    ]
  },
  {
    id: "nuclear_false_alarm",
    name: "Nuclear False Alarm",
    description: "Early warning systems falsely detect a nuclear attack, leading to a dangerous situation where retaliation must be considered.",
    triggerConditions: {
      defconBelow: 3,
      randomChance: 0.05,
      coldWarTension: true
    },
    effects: {
      worldTension: +25,
      defcon: -1
    },
    choices: [
      {
        id: "launch_retaliation",
        text: "Launch immediate retaliation",
        effects: {
          nuclearWar: true,
          gameOver: true
        }
      },
      {
        id: "verify_attack",
        text: "Wait to verify attack",
        effects: {
          worldTension: -10,
          defcon: +1
        }
      },
      {
        id: "improve_systems",
        text: "Invest in improved early warning systems",
        effects: {
          money: -150,
          technology: +10,
          falseAlarmRisk: -50
        }
      }
    ]
  },
  {
    id: "spy_scandal",
    name: "Major Espionage Scandal",
    description: "A high-profile spy case threatens diplomatic relations between major powers.",
    triggerConditions: {
      espionageActivityHigh: true,
      randomChance: 0.1
    },
    effects: {
      relationWithTarget: -20,
      espionageNetwork: -15,
      worldTension: +10
    },
    choices: [
      {
        id: "expel_diplomats",
        text: "Expel suspected diplomats",
        effects: {
          relationWithTarget: -10,
          counterintelligence: +10,
          worldTension: +5
        }
      },
      {
        id: "quiet_resolution",
        text: "Resolve the matter quietly",
        effects: {
          relationWithTarget: -5,
          influence: -5
        }
      },
      {
        id: "counter_operation",
        text: "Launch counter-intelligence operation",
        effects: {
          espionageCapability: +15,
          money: -50,
          worldTension: +10
        }
      }
    ]
  },
  {
    id: "economic_crisis",
    name: "Global Economic Crisis",
    description: "An economic crisis threatens stability across multiple nations and alliances.",
    triggerConditions: {
      globalEconomyWeak: true,
      randomChance: 0.1
    },
    effects: {
      globalEconomy: -15,
      majorPowers: { economy: -10, stability: -5 },
      minorPowers: { economy: -20, stability: -15 }
    },
    choices: [
      {
        id: "stimulus_package",
        text: "Implement major economic stimulus",
        effects: {
          economy: +15,
          money: -300,
          stability: +10
        }
      },
      {
        id: "austerity_measures",
        text: "Implement austerity measures",
        effects: {
          economy: +5,
          money: +100,
          stability: -10
        }
      },
      {
        id: "international_cooperation",
        text: "Lead international cooperative response",
        effects: {
          globalEconomy: +10,
          influence: +15,
          money: -150
        }
      }
    ]
  }
];

// Random events that can occur during gameplay
const randomEvents = [
  {
    id: "technological_breakthrough",
    name: "Technological Breakthrough",
    description: "Scientists make a significant breakthrough in a key technology area.",
    probability: 0.08,
    effects: {
      technology: +15,
      targetResearchProgress: +25
    }
  },
  {
    id: "domestic_unrest",
    name: "Domestic Unrest",
    description: "Civil unrest breaks out due to economic or political grievances.",
    probability: 0.1,
    effects: {
      stability: -10,
      economy: -5
    }
  },
  {
    id: "resource_discovery",
    name: "Resource Discovery",
    description: "Valuable natural resources are discovered within your territory.",
    probability: 0.05,
    effects: {
      economy: +10,
      resource: +50
    }
  },
  {
    id: "nuclear_test",
    name: "Nuclear Test",
    description: "A foreign power conducts a nuclear test, demonstrating their capabilities.",
    probability: 0.07,
    effects: {
      worldTension: +10,
      defcon: -1,
      targetCountryPrestige: +10
    }
  },
  {
    id: "population_boom",
    name: "Population Boom",
    description: "A significant increase in population provides economic and military advantages.",
    probability: 0.04,
    effects: {
      population: +5,
      economy: +5,
      manpower: +10
    }
  },
  {
    id: "defector",
    name: "High-Profile Defector",
    description: "A high-ranking official from an enemy nation defects, bringing valuable intelligence.",
    probability: 0.06,
    effects: {
      intelligence: +20,
      counterintelligence: +10,
      enemyIntelligenceCapability: -10
    }
  },
  {
    id: "space_achievement",
    name: "Space Program Achievement",
    description: "Your space program achieves a significant milestone, boosting national prestige.",
    probability: 0.05,
    effects: {
      influence: +15,
      technology: +10,
      stability: +5
    }
  },
  {
    id: "natural_disaster",
    name: "Natural Disaster",
    description: "A major natural disaster strikes, causing significant damage and humanitarian crisis.",
    probability: 0.07,
    effects: {
      economy: -10,
      stability: -5,
      population: -0.5
    }
  }
];

// Export functions
function getHistoricalEvent(eventId) {
  return historicalEvents.find(event => event.id === eventId) || null;
}

function getCrisisEvent(eventId) {
  return crisisEvents.find(event => event.id === eventId) || null;
}

function getRandomEvent(eventId) {
  return randomEvents.find(event => event.id === eventId) || null;
}

function getHistoricalEventsByYear(year) {
  return historicalEvents.filter(event => event.year === year);
}

function getRandomCrisisEvent() {
  // Implementation would check trigger conditions in the game state
  const eligibleEvents = crisisEvents.filter(event => {
    // Logic to check if event trigger conditions are met
    return true; // Simplified for this example
  });
  
  if (eligibleEvents.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * eligibleEvents.length);
  return eligibleEvents[randomIndex];
}

function triggerRandomEvent() {
  // Implementation would check probabilities against random number
  const totalProbability = randomEvents.reduce((sum, event) => sum + event.probability, 0);
  const randomValue = Math.random() * totalProbability;
  
  let cumulativeProbability = 0;
  for (const event of randomEvents) {
    cumulativeProbability += event.probability;
    if (randomValue <= cumulativeProbability) {
      return event;
    }
  }
  
  return null;
}