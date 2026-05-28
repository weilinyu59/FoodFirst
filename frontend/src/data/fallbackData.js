export const disclaimerText = "Food First provides general wellness information only and is not medical advice. It does not diagnose, treat, cure, or prevent any disease. Talk to a qualified professional for personal guidance.";
export const lifestyleCategories = [
  {
    "id": "students",
    "title": "Students",
    "icon": "🎓",
    "description": "Simple foods that may support focus, steady energy, and busy class schedules.",
    "recommendedConcerns": [
      "low_energy",
      "brain_fog",
      "stress",
      "hydration"
    ],
    "keywords": [
      "student",
      "study",
      "school",
      "exam",
      "college"
    ]
  },
  {
    "id": "gym_people",
    "title": "Gym People",
    "icon": "🏋️",
    "description": "Balanced ideas for protein, carbs, hydration, and recovery routines.",
    "recommendedConcerns": [
      "muscle_recovery",
      "low_energy",
      "hydration",
      "immune_support"
    ],
    "keywords": [
      "gym",
      "workout",
      "muscle",
      "recovery",
      "training"
    ]
  },
  {
    "id": "office_workers",
    "title": "Office Workers",
    "icon": "💼",
    "description": "Desk-friendly foods that may support steady energy and clear routines.",
    "recommendedConcerns": [
      "low_energy",
      "brain_fog",
      "stress",
      "digestion_support"
    ],
    "keywords": [
      "office",
      "desk",
      "computer",
      "work"
    ]
  },
  {
    "id": "blue_collar_workers",
    "title": "Blue Collar Workers",
    "icon": "🛠️",
    "description": "Portable, filling options for active shifts and hydration needs.",
    "recommendedConcerns": [
      "low_energy",
      "muscle_recovery",
      "hydration",
      "digestion_support"
    ],
    "keywords": [
      "shift",
      "construction",
      "warehouse",
      "labor",
      "worker"
    ]
  },
  {
    "id": "elderly",
    "title": "Elderly",
    "icon": "🌿",
    "description": "Gentle, nutrient-dense ideas for general wellness and daily routines.",
    "recommendedConcerns": [
      "digestion_support",
      "hydration",
      "immune_support",
      "hard_to_fall_asleep"
    ],
    "keywords": [
      "elderly",
      "older",
      "senior"
    ]
  },
  {
    "id": "baby_kids",
    "title": "Baby/Kids",
    "icon": "🧸",
    "description": "Family-friendly food ideas with reminders to ask a pediatric professional.",
    "recommendedConcerns": [
      "low_energy",
      "digestion_support",
      "hydration",
      "immune_support"
    ],
    "keywords": [
      "baby",
      "kid",
      "child",
      "children",
      "family"
    ]
  }
];
export const problems = [
  {
    "id": "low_energy",
    "title": "Low Energy",
    "icon": "⚡",
    "description": "Food ideas that may support steadier energy through balanced carbs, protein, fluids, and micronutrients.",
    "keywords": [
      "tired",
      "fatigue",
      "energy",
      "sleepy"
    ]
  },
  {
    "id": "brain_fog",
    "title": "Brain Fog",
    "icon": "🧠",
    "description": "General food ideas that may support focus routines and brain-friendly eating patterns.",
    "keywords": [
      "brain",
      "focus",
      "fog",
      "concentrate"
    ]
  },
  {
    "id": "hard_to_fall_asleep",
    "title": "Hard to Fall Asleep",
    "icon": "🌙",
    "description": "Gentle evening routine ideas and foods or drinks that may support relaxation habits.",
    "keywords": [
      "sleep",
      "insomnia",
      "night"
    ]
  },
  {
    "id": "stress",
    "title": "Stress",
    "icon": "🫶",
    "description": "Simple foods and routines that can help support calm, balanced meals during demanding days.",
    "keywords": [
      "stress",
      "anxiety",
      "overwhelmed",
      "pressure"
    ]
  },
  {
    "id": "digestion_support",
    "title": "Digestion Support",
    "icon": "🥣",
    "description": "Fiber, fermented foods, and hydration ideas that may support everyday digestive comfort.",
    "keywords": [
      "stomach",
      "digestion",
      "fiber",
      "bloating"
    ]
  },
  {
    "id": "muscle_recovery",
    "title": "Muscle Recovery",
    "icon": "💪",
    "description": "Protein, carbs, and hydration ideas that may support post-activity recovery routines.",
    "keywords": [
      "muscle",
      "recovery",
      "sore",
      "workout"
    ]
  },
  {
    "id": "hydration",
    "title": "Hydration",
    "icon": "💧",
    "description": "Fluid-rich foods and simple habits that may support daily hydration.",
    "keywords": [
      "water",
      "hydration",
      "thirsty",
      "dehydrated"
    ]
  },
  {
    "id": "immune_support",
    "title": "Immune Support",
    "icon": "🍊",
    "description": "Nutrient-dense foods that may support general immune wellness as part of a balanced lifestyle.",
    "keywords": [
      "immune",
      "cold",
      "sick",
      "vitamin"
    ]
  }
];
export const foods = [
  {
    "id": "oats",
    "name": "Oats",
    "imageEmoji": "🥣",
    "categoryTags": [
      "students",
      "office_workers",
      "elderly"
    ],
    "concernTags": [
      "low_energy",
      "digestion_support"
    ],
    "description": "A simple whole grain option for breakfast or snacks.",
    "why": "Fiber and steady carbohydrates may support more even energy.",
    "servingIdea": "Make overnight oats with Greek yogurt, berries, and cinnamon.",
    "safetyNote": "Choose certified gluten-free oats if gluten sensitivity is a concern."
  },
  {
    "id": "eggs",
    "name": "Eggs",
    "imageEmoji": "🥚",
    "categoryTags": [
      "students",
      "gym_people",
      "blue_collar_workers"
    ],
    "concernTags": [
      "low_energy",
      "muscle_recovery",
      "brain_fog"
    ],
    "description": "A versatile protein food for meals or snacks.",
    "why": "Protein and choline may support fullness and everyday cognitive wellness.",
    "servingIdea": "Pair boiled eggs with whole-grain toast and fruit.",
    "safetyNote": "Cook fully and follow professional guidance for allergies or cholesterol concerns."
  },
  {
    "id": "salmon",
    "name": "Salmon",
    "imageEmoji": "🐟",
    "categoryTags": [
      "gym_people",
      "office_workers",
      "elderly"
    ],
    "concernTags": [
      "brain_fog",
      "muscle_recovery",
      "immune_support"
    ],
    "description": "A protein-rich fish with omega-3 fats.",
    "why": "Omega-3 fats may support general brain and heart wellness.",
    "servingIdea": "Serve baked salmon with brown rice and spinach.",
    "safetyNote": "Check seafood allergy guidance and local mercury advice when relevant."
  },
  {
    "id": "greek_yogurt",
    "name": "Greek Yogurt",
    "imageEmoji": "🍶",
    "categoryTags": [
      "students",
      "gym_people",
      "elderly",
      "baby_kids"
    ],
    "concernTags": [
      "muscle_recovery",
      "digestion_support",
      "low_energy"
    ],
    "description": "Creamy, high-protein yogurt.",
    "why": "Protein may support fullness and recovery; live cultures may support digestive wellness.",
    "servingIdea": "Top plain yogurt with blueberries, oats, and honey.",
    "safetyNote": "Use dairy-free alternatives if lactose intolerance or allergy is a concern."
  },
  {
    "id": "bananas",
    "name": "Bananas",
    "imageEmoji": "🍌",
    "categoryTags": [
      "students",
      "gym_people",
      "blue_collar_workers",
      "baby_kids"
    ],
    "concernTags": [
      "low_energy",
      "muscle_recovery",
      "digestion_support"
    ],
    "description": "A portable fruit with quick carbohydrates and potassium.",
    "why": "May support quick energy and help replenish potassium after activity.",
    "servingIdea": "Spread peanut butter on banana slices.",
    "safetyNote": "For young kids, serve age-appropriate pieces to reduce choking risk."
  },
  {
    "id": "spinach",
    "name": "Spinach",
    "imageEmoji": "🥬",
    "categoryTags": [
      "office_workers",
      "elderly",
      "gym_people"
    ],
    "concernTags": [
      "low_energy",
      "immune_support",
      "brain_fog"
    ],
    "description": "A leafy green for salads, eggs, soups, and smoothies.",
    "why": "Iron, folate, and magnesium may support general wellness.",
    "servingIdea": "Add spinach to scrambled eggs or lentil soup.",
    "safetyNote": "People on blood thinners should ask about vitamin K consistency."
  },
  {
    "id": "blueberries",
    "name": "Blueberries",
    "imageEmoji": "🫐",
    "categoryTags": [
      "students",
      "office_workers",
      "elderly",
      "baby_kids"
    ],
    "concernTags": [
      "brain_fog",
      "immune_support",
      "stress"
    ],
    "description": "A naturally sweet berry for snacks and breakfasts.",
    "why": "Antioxidants may support general cellular wellness.",
    "servingIdea": "Mix into oatmeal, yogurt, or smoothies.",
    "safetyNote": "For young children, serve safely prepared portions."
  },
  {
    "id": "chamomile_tea",
    "name": "Chamomile Tea",
    "imageEmoji": "🍵",
    "categoryTags": [
      "students",
      "office_workers",
      "elderly"
    ],
    "concernTags": [
      "hard_to_fall_asleep",
      "stress",
      "hydration"
    ],
    "description": "A caffeine-free herbal drink for evening routines.",
    "why": "A warm caffeine-free drink may support a calming bedtime habit.",
    "servingIdea": "Sip unsweetened tea before bed.",
    "safetyNote": "Avoid if allergic to related plants; ask a professional if pregnant or taking medications."
  },
  {
    "id": "brown_rice",
    "name": "Brown Rice",
    "imageEmoji": "🍚",
    "categoryTags": [
      "gym_people",
      "blue_collar_workers",
      "office_workers"
    ],
    "concernTags": [
      "low_energy",
      "muscle_recovery",
      "digestion_support"
    ],
    "description": "A whole-grain side for proteins and vegetables.",
    "why": "Steady carbohydrates and fiber can support balanced meals.",
    "servingIdea": "Build a bowl with brown rice, lentils, spinach, and salsa.",
    "safetyNote": "Vary grains across the week for a balanced pattern."
  },
  {
    "id": "lentils",
    "name": "Lentils",
    "imageEmoji": "🫘",
    "categoryTags": [
      "students",
      "office_workers",
      "blue_collar_workers",
      "elderly"
    ],
    "concernTags": [
      "digestion_support",
      "low_energy",
      "immune_support"
    ],
    "description": "Budget-friendly legumes with plant protein and fiber.",
    "why": "May support fullness, steady energy, and digestive wellness.",
    "servingIdea": "Cook lentil soup with carrots and spinach.",
    "safetyNote": "Increase fiber gradually and drink fluids."
  },
  {
    "id": "sweet_potatoes",
    "name": "Sweet Potatoes",
    "imageEmoji": "🍠",
    "categoryTags": [
      "gym_people",
      "blue_collar_workers",
      "baby_kids"
    ],
    "concernTags": [
      "low_energy",
      "muscle_recovery",
      "immune_support"
    ],
    "description": "A colorful carbohydrate source with beta-carotene.",
    "why": "May support energy needs and add micronutrients to meals.",
    "servingIdea": "Roast cubes and serve with eggs or yogurt sauce.",
    "safetyNote": "For children, serve soft age-appropriate pieces."
  },
  {
    "id": "watermelon",
    "name": "Watermelon",
    "imageEmoji": "🍉",
    "categoryTags": [
      "students",
      "gym_people",
      "blue_collar_workers",
      "baby_kids",
      "elderly"
    ],
    "concernTags": [
      "hydration",
      "low_energy"
    ],
    "description": "A water-rich fruit for warm days and snack plates.",
    "why": "Contributes fluids and carbohydrates for hydration routines.",
    "servingIdea": "Serve chilled with a protein snack.",
    "safetyNote": "Cut into safe shapes for young children."
  },
  {
    "id": "avocado",
    "name": "Avocado",
    "imageEmoji": "🥑",
    "categoryTags": [
      "students",
      "office_workers",
      "elderly"
    ],
    "concernTags": [
      "stress",
      "brain_fog",
      "low_energy"
    ],
    "description": "A creamy fruit with unsaturated fats and fiber.",
    "why": "Healthy fats and fiber may support satisfying meals.",
    "servingIdea": "Add avocado to toast with eggs or beans.",
    "safetyNote": "Portion size matters for people watching calorie intake."
  },
  {
    "id": "pumpkin_seeds",
    "name": "Pumpkin Seeds",
    "imageEmoji": "🎃",
    "categoryTags": [
      "students",
      "gym_people",
      "office_workers"
    ],
    "concernTags": [
      "stress",
      "muscle_recovery",
      "immune_support"
    ],
    "description": "Crunchy seeds that travel well as a topping.",
    "why": "Magnesium, zinc, and protein may support general wellness.",
    "servingIdea": "Sprinkle on yogurt, salads, or oatmeal.",
    "safetyNote": "Avoid if seed allergy is a concern; choose unsalted if limiting sodium."
  }
];
export const wellnessTips = {
  "low_energy": [
    "Pair carbohydrates with protein or healthy fat for steadier meals.",
    "Drink water regularly and notice whether skipped meals are part of the pattern.",
    "Talk with a qualified professional if fatigue is persistent, severe, or unusual."
  ],
  "brain_fog": [
    "Build meals around whole grains, protein, colorful plants, and fluids.",
    "Take screen breaks and keep a consistent sleep routine when possible.",
    "Seek professional guidance for sudden or concerning changes in focus."
  ],
  "hard_to_fall_asleep": [
    "Keep caffeine earlier in the day if it affects your sleep.",
    "Create a wind-down routine with dim lights and a calming beverage if appropriate.",
    "Talk with a professional if sleep problems continue or affect daily functioning."
  ],
  "stress": [
    "Use simple balanced meals when days feel demanding.",
    "Caffeine can increase jitters for some people, so notice your response.",
    "Reach out for mental health support if stress feels unsafe or unmanageable."
  ],
  "digestion_support": [
    "Increase fiber gradually from fruits, vegetables, whole grains, and legumes.",
    "Hydration and gentle movement may support regularity.",
    "Ask a professional about ongoing pain, bleeding, weight loss, or major changes."
  ],
  "muscle_recovery": [
    "Include protein and carbohydrates after hard activity when possible.",
    "Hydration, sleep, and rest days all support recovery routines.",
    "Check with a qualified professional for injuries or severe pain."
  ],
  "hydration": [
    "Keep water visible during school, work, or workouts.",
    "Fluid-rich foods like fruit can contribute to hydration.",
    "Seek urgent help for signs of severe dehydration or heat illness."
  ],
  "immune_support": [
    "Aim for colorful foods, protein, and enough sleep.",
    "Food can support general wellness but does not cure infections.",
    "Follow professional medical advice for illness, vaccines, and medications."
  ],
  "general": [
    "Choose regular meals with protein, fiber-rich carbs, produce, and fluids.",
    "Keep changes small and realistic.",
    "Talk to a qualified professional for personal advice."
  ]
};
export const resources = [
  {
    "id": "merced-food-hub",
    "name": "Merced Community Food Hub",
    "category": "food_assistance",
    "description": "Sample pantry-style food support with weekly grocery boxes.",
    "address": "123 Main Street",
    "city": "Merced",
    "state": "CA",
    "phone": "(209) 555-0148",
    "website": "https://example.org/merced-food-hub",
    "hours": "Tue-Thu 10 AM-3 PM",
    "cost": "Free",
    "eligibility": "Open to local residents; verify current requirements.",
    "latitude": 37.3022,
    "longitude": -120.4829,
    "tags": [
      "food",
      "pantry",
      "groceries",
      "families"
    ]
  },
  {
    "id": "campus-basic-needs",
    "name": "Campus Basic Needs Center",
    "category": "student_support",
    "description": "Sample student support center for food, hygiene items, and referrals.",
    "address": "5200 Lake Road",
    "city": "Merced",
    "state": "CA",
    "phone": "(209) 555-0191",
    "website": "https://example.edu/basic-needs",
    "hours": "Mon-Fri 9 AM-5 PM",
    "cost": "Free for enrolled students",
    "eligibility": "Student status may be required.",
    "latitude": 37.3656,
    "longitude": -120.4246,
    "tags": [
      "student",
      "campus",
      "food",
      "referrals"
    ]
  },
  {
    "id": "merced-family-clinic",
    "name": "Merced Family Clinic",
    "category": "healthcare",
    "description": "Sample low-cost primary care clinic and wellness referrals.",
    "address": "840 R Street",
    "city": "Merced",
    "state": "CA",
    "phone": "(209) 555-0102",
    "website": "https://exampleclinic.org",
    "hours": "Mon-Fri 8 AM-6 PM",
    "cost": "Sliding scale",
    "eligibility": "Call to verify insurance and appointment availability.",
    "latitude": 37.3105,
    "longitude": -120.4761,
    "tags": [
      "clinic",
      "doctor",
      "healthcare"
    ]
  },
  {
    "id": "valley-wellness-line",
    "name": "Valley Wellness Counseling",
    "category": "mental_health",
    "description": "Sample counseling and crisis referral organization.",
    "address": "210 Canal Street",
    "city": "Merced",
    "state": "CA",
    "phone": "(209) 555-0188",
    "website": "https://example.org/wellness",
    "hours": "Mon-Sat 10 AM-7 PM",
    "cost": "Low cost options",
    "eligibility": "Call for intake and crisis options.",
    "latitude": 37.3051,
    "longitude": -120.4892,
    "tags": [
      "mental health",
      "therapy",
      "stress",
      "crisis"
    ]
  },
  {
    "id": "bay-area-mobile-pantry",
    "name": "Bay Area Mobile Pantry",
    "category": "food_assistance",
    "description": "Sample mobile grocery distribution serving rotating neighborhoods.",
    "address": "700 Mission Street",
    "city": "San Francisco",
    "state": "CA",
    "phone": "(415) 555-0114",
    "website": "https://example.org/mobile-pantry",
    "hours": "Rotating schedule",
    "cost": "Free",
    "eligibility": "Schedule and locations change; verify before visiting.",
    "latitude": 37.7858,
    "longitude": -122.401,
    "tags": [
      "food",
      "grocery",
      "mobile"
    ]
  },
  {
    "id": "safe-start-housing",
    "name": "Safe Start Housing Desk",
    "category": "housing",
    "description": "Sample housing navigation and shelter referral desk.",
    "address": "455 7th Street",
    "city": "Oakland",
    "state": "CA",
    "phone": "(510) 555-0129",
    "website": "https://example.org/housing-help",
    "hours": "Mon-Fri 9 AM-4 PM",
    "cost": "Free",
    "eligibility": "Call to verify shelter availability and intake steps.",
    "latitude": 37.8003,
    "longitude": -122.2742,
    "tags": [
      "housing",
      "shelter",
      "homeless"
    ]
  },
  {
    "id": "county-transit-help",
    "name": "County Transit Help Desk",
    "category": "transportation",
    "description": "Sample transit support for bus passes and route planning.",
    "address": "1500 K Street",
    "city": "Merced",
    "state": "CA",
    "phone": "(209) 555-0173",
    "website": "https://example.org/transit-help",
    "hours": "Mon-Fri 8 AM-5 PM",
    "cost": "Varies",
    "eligibility": "Discount programs may require documentation.",
    "latitude": 37.3008,
    "longitude": -120.4845,
    "tags": [
      "bus",
      "ride",
      "transportation"
    ]
  },
  {
    "id": "community-resource-center",
    "name": "Community Resource Center",
    "category": "general",
    "description": "Sample walk-in resource navigation for food, benefits, and local referrals.",
    "address": "980 13th Street",
    "city": "Merced",
    "state": "CA",
    "phone": "(209) 555-0166",
    "website": "https://example.org/resource-center",
    "hours": "Mon-Thu 9 AM-4 PM",
    "cost": "Free",
    "eligibility": "Services vary by program.",
    "latitude": 37.3029,
    "longitude": -120.4872,
    "tags": [
      "general",
      "benefits",
      "referrals"
    ]
  },
  {
    "id": "east-bay-clinic",
    "name": "East Bay Community Clinic",
    "category": "healthcare",
    "description": "Sample clinic for basic healthcare navigation and referrals.",
    "address": "3100 Telegraph Avenue",
    "city": "Berkeley",
    "state": "CA",
    "phone": "(510) 555-0150",
    "website": "https://example.org/east-bay-clinic",
    "hours": "Daily 9 AM-8 PM",
    "cost": "Sliding scale",
    "eligibility": "Call to verify services, cost, and insurance.",
    "latitude": 37.8528,
    "longitude": -122.26,
    "tags": [
      "clinic",
      "health",
      "low cost"
    ]
  },
  {
    "id": "national-211",
    "name": "211 United Way Local Help Finder",
    "category": "general",
    "description": "Nationwide information and referral service for local food, housing, transportation, health care, utility, and other basic-needs support.",
    "address": "Search by ZIP code or call 211",
    "city": "United States",
    "state": "US",
    "phone": "211",
    "website": "https://www.211.org/",
    "hours": "Many local 211 centers are available 24/7; local hours may vary.",
    "cost": "Free",
    "eligibility": "Open to people looking for local community resources; services vary by area.",
    "latitude": 39.8283,
    "longitude": -98.5795,
    "tags": [
      "national",
      "usa",
      "all states",
      "general",
      "food",
      "housing",
      "healthcare",
      "transportation",
      "utilities",
      "referrals",
      "san leandro"
    ]
  },
  {
    "id": "feeding-america-locator",
    "name": "Feeding America Food Bank Locator",
    "category": "food_assistance",
    "description": "Official locator for finding a nearby Feeding America partner food bank by ZIP code.",
    "address": "Search by ZIP code",
    "city": "United States",
    "state": "US",
    "phone": "Contact local food bank from search results",
    "website": "https://www.feedingamerica.org/need-help-find-food/",
    "hours": "Online locator available anytime; local food bank hours vary.",
    "cost": "Free or low cost depending on local program",
    "eligibility": "Varies by local food bank or pantry; verify before visiting.",
    "latitude": 41.8781,
    "longitude": -87.6298,
    "tags": [
      "national",
      "usa",
      "all states",
      "food",
      "food bank",
      "pantry",
      "grocery",
      "hungry",
      "zip code",
      "free food"
    ]
  },
  {
    "id": "usda-snap-directory",
    "name": "USDA SNAP State Directory",
    "category": "food_assistance",
    "description": "Official USDA directory for finding each state SNAP office and application information.",
    "address": "State-by-state online directory",
    "city": "United States",
    "state": "US",
    "phone": "Contact state SNAP office from directory",
    "website": "https://www.fns.usda.gov/snap/state-directory",
    "hours": "Online directory available anytime; state office hours vary.",
    "cost": "Free to apply",
    "eligibility": "Eligibility is determined by each state SNAP agency.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "snap",
      "food stamps",
      "groceries",
      "food",
      "benefits",
      "low cost groceries"
    ]
  },
  {
    "id": "usda-hunger-hotline",
    "name": "USDA National Hunger Hotline",
    "category": "food_assistance",
    "description": "National hotline that can help people find nearby meal sites, food banks, and social service programs.",
    "address": "Phone-based nationwide support",
    "city": "United States",
    "state": "US",
    "phone": "1-866-348-6479; Spanish: 1-877-842-6273",
    "website": "https://www.211.org/food",
    "hours": "Mon-Fri 7 AM-10 PM Eastern Time, according to 211 food resource guidance.",
    "cost": "Free",
    "eligibility": "Open to people looking for food assistance; local program eligibility varies.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "food",
      "hungry",
      "meal",
      "pantry",
      "hotline",
      "spanish"
    ]
  },
  {
    "id": "wic-program-contacts",
    "name": "USDA WIC Program Contacts",
    "category": "food_assistance",
    "description": "Official WIC contact directory for state, territory, tribal, and local agencies supporting pregnant/postpartum people, infants, and young children.",
    "address": "State and local agency directory",
    "city": "United States",
    "state": "US",
    "phone": "Contact local WIC agency from directory",
    "website": "https://www.fns.usda.gov/wic/program-contacts",
    "hours": "Online directory available anytime; agency hours vary.",
    "cost": "Free to apply",
    "eligibility": "Eligibility is determined by local WIC agencies.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "wic",
      "baby",
      "kids",
      "children",
      "food",
      "nutrition",
      "family"
    ]
  },
  {
    "id": "hrsa-health-center-locator",
    "name": "HRSA Find a Health Center",
    "category": "healthcare",
    "description": "Official locator for HRSA-funded health centers that provide care across all U.S. states, territories, and D.C.",
    "address": "Search by city, state, or ZIP code",
    "city": "United States",
    "state": "US",
    "phone": "Contact health center from search results",
    "website": "https://findahealthcenter.hrsa.gov/",
    "hours": "Online locator available anytime; clinic hours vary.",
    "cost": "Sliding fee options may be available",
    "eligibility": "Health centers serve people with or without insurance; verify services and fees directly.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "clinic",
      "doctor",
      "health",
      "healthcare",
      "low cost",
      "sliding scale"
    ]
  },
  {
    "id": "medicaid-state-help",
    "name": "Medicaid and CHIP State Contacts",
    "category": "healthcare",
    "description": "Official Medicaid.gov page for contacting state Medicaid and CHIP agencies.",
    "address": "State-by-state online directory",
    "city": "United States",
    "state": "US",
    "phone": "Contact state Medicaid agency from directory",
    "website": "https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip",
    "hours": "Online directory available anytime; agency hours vary.",
    "cost": "Free to apply",
    "eligibility": "Eligibility is determined by your state Medicaid or CHIP agency.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "medicaid",
      "chip",
      "insurance",
      "healthcare",
      "clinic",
      "doctor"
    ]
  },
  {
    "id": "samhsa-findtreatment",
    "name": "SAMHSA FindTreatment.gov",
    "category": "mental_health",
    "description": "Official confidential and anonymous locator for mental health and substance use treatment services in the United States and territories.",
    "address": "Search by location online",
    "city": "United States",
    "state": "US",
    "phone": "Use locator for provider contact details",
    "website": "https://findtreatment.gov/locator",
    "hours": "Online locator available anytime; provider hours vary.",
    "cost": "Costs vary; filter options may include payment assistance or sliding fee scale.",
    "eligibility": "Verify services, payment, insurance, and availability with each provider.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "mental",
      "therapy",
      "counseling",
      "substance use",
      "treatment",
      "stress"
    ]
  },
  {
    "id": "988-lifeline",
    "name": "988 Suicide & Crisis Lifeline",
    "category": "emergency",
    "description": "Call, text, or chat 988 for crisis support. If there is immediate danger or a life-threatening emergency, call 911.",
    "address": "Call/text 988 or chat online",
    "city": "United States",
    "state": "US",
    "phone": "988",
    "website": "https://988lifeline.org/",
    "hours": "24/7",
    "cost": "Free",
    "eligibility": "Available for people in suicidal crisis, emotional distress, or concerned about someone else.",
    "latitude": 39.8283,
    "longitude": -98.5795,
    "tags": [
      "national",
      "usa",
      "all states",
      "988",
      "crisis",
      "mental",
      "emergency",
      "suicide",
      "chat",
      "text"
    ]
  },
  {
    "id": "hud-find-shelter",
    "name": "HUD Find Shelter",
    "category": "housing",
    "description": "Official HUD tool for finding shelter, food pantry, health clinic, and clothing resources by location.",
    "address": "Search by location online",
    "city": "United States",
    "state": "US",
    "phone": "Use search results for local provider contacts",
    "website": "https://www.hud.gov/FindShelter",
    "hours": "Online tool available anytime; local provider hours vary.",
    "cost": "Varies by provider",
    "eligibility": "Verify intake steps, availability, and eligibility with each provider.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "housing",
      "shelter",
      "homeless",
      "food pantry",
      "health clinic",
      "clothing"
    ]
  },
  {
    "id": "nche-homeless-education",
    "name": "National Center for Homeless Education Contacts",
    "category": "student_support",
    "description": "National directory for state and local homeless education contacts, including support for children and youth experiencing homelessness.",
    "address": "State and local education contact directory",
    "city": "United States",
    "state": "US",
    "phone": "800-308-2145",
    "website": "https://nche.ed.gov/contact/",
    "hours": "Online directory available anytime; helpline and agency hours may vary.",
    "cost": "Free information and referral support",
    "eligibility": "Focused on educational rights and school support for children and youth experiencing homelessness.",
    "latitude": 35.7796,
    "longitude": -78.6382,
    "tags": [
      "national",
      "usa",
      "all states",
      "student",
      "school",
      "homeless youth",
      "children",
      "education",
      "campus"
    ]
  },
  {
    "id": "easterseals-transportation",
    "name": "National Aging and Disability Transportation Center",
    "category": "transportation",
    "description": "National information center with transportation resources for older adults, people with disabilities, and caregivers.",
    "address": "Nationwide information center",
    "city": "United States",
    "state": "US",
    "phone": "866-983-3222",
    "website": "https://www.nadtc.org/",
    "hours": "Online resources available anytime; phone hours may vary.",
    "cost": "Free information; local transportation costs vary.",
    "eligibility": "Information support for transportation access; local program eligibility varies.",
    "latitude": 38.9072,
    "longitude": -77.0369,
    "tags": [
      "national",
      "usa",
      "all states",
      "transportation",
      "ride",
      "bus",
      "older adults",
      "disability",
      "caregiver"
    ]
  }
];
