const notes = {
  maths: {
    "Real Numbers": [
      "Euclid’s Division Lemma: a = bq + r",
      "Fundamental Theorem of Arithmetic",
      "HCF × LCM = product of two numbers",
      "Decimal expansion of rational numbers"
    ],
    "Polynomials": [
      "Degree of polynomial",
      "Zeros of polynomial",
      "Relationship between zeros and coefficients"
    ],
    "Pair of Linear Equations": [
      "Graphical and algebraic methods",
      "Consistent and inconsistent equations"
    ],
    "Quadratic Equations": [
      "Standard form ax² + bx + c = 0",
      "Discriminant and nature of roots"
    ],
    "Arithmetic Progressions": [
      "nth term and sum formulas",
      "Real-life applications"
    ],
    "Triangles": [
      "Similarity of triangles",
      "Basic Proportionality Theorem"
    ],
    "Coordinate Geometry": [
      "Distance and section formula",
      "Area of triangle"
    ],
    "Introduction to Trigonometry": [
      "Six trigonometric ratios",
      "Standard values"
    ],
    "Applications of Trigonometry": [
      "Heights and distances"
    ],
    "Circles": [
      "Tangent properties",
      "Theorems"
    ],
    "Constructions": [
      "Division of line segment",
      "Similar triangles"
    ],
    "Areas Related to Circles": [
      "Area of sector and segment"
    ],
    "Surface Areas and Volumes": [
      "CSA, TSA and volume formulas"
    ],
    "Statistics": [
      "Mean, median, mode",
      "Ogive"
    ],
    "Probability": [
      "Simple probability experiments"
    ]
  },

  science: {
    "Chemical Reactions and Equations": [
      "Law of conservation of mass",
      "Types of chemical reactions",
      "Oxidation and reduction",
      "Corrosion and rancidity"
    ],
    "Acids, Bases and Salts": [
      "pH scale",
      "Uses of common salts",
      "Plaster of Paris"
    ],
    "Metals and Non-metals": [
      "Properties and uses",
      "Reactivity series",
      "Extraction of metals"
    ],
    "Carbon and its Compounds": [
      "Covalent bonding",
      "Ethanol and ethanoic acid",
      "Soaps and detergents"
    ],
    "Life Processes": [
      "Nutrition, respiration",
      "Transportation and excretion"
    ],
    "Control and Coordination": [
      "Hormones and nervous system"
    ],
    "How do Organisms Reproduce": [
      "Asexual and sexual reproduction"
    ],
    "Heredity and Evolution": [
      "Mendel’s laws",
      "Evolution concepts"
    ],
    "Light – Reflection and Refraction": [
      "Mirror and lens formulas"
    ],
    "Human Eye and Colourful World": [
      "Defects of vision",
      "Dispersion of light"
    ],
    "Electricity": [
      "Ohm’s Law",
      "Electric power"
    ],
    "Magnetic Effects of Electric Current": [
      "Fleming’s rules",
      "Electric motor"
    ],
    "Sources of Energy": [
      "Renewable and non-renewable sources"
    ],
    "Our Environment": [
      "Food chains",
      "Energy flow"
    ],
    "Management of Natural Resources": [
      "Conservation and sustainability"
    ]
  },

  social: {
    "Rise of Nationalism in Europe": [
      "French Revolution spread nationalism",
      "Unification of Germany and Italy"
    ],
    "Nationalism in India": [
      "Gandhiji and mass movements",
      "Civil Disobedience Movement"
    ],
    "Resources and Development": [
      "Types of resources",
      "Sustainable development"
    ],
    "Agriculture": [
      "Types of farming",
      "Major crops"
    ],
    "Power Sharing": [
      "Forms of power sharing",
      "Importance in democracy"
    ],
    "Federalism": [
      "Features of federal system",
      "Centre-state relations"
    ],
    "Development": [
      "Income and non-income indicators"
    ],
    "Globalisation": [
      "Role of MNCs",
      "Impact on Indian economy"
    ]
  },

  english: {
    // PROSE
    "A Letter to God": [
      "Author: G. L. Fuentes",
      "Theme: Faith and hope",
      "Lencho believes God will help him",
      "Irony: Post office employees help him",
      "Moral: Faith should be accompanied by understanding"
    ],
    "Nelson Mandela: Long Walk to Freedom": [
      "Autobiographical extract",
      "Meaning of freedom",
      "Struggle against apartheid",
      "Courage and sacrifice",
      "True freedom includes others’ freedom"
    ],
    "Two Stories About Flying": [
      "Fear is psychological",
      "Young seagull learns to fly",
      "Black aeroplane mystery",
      "Courage overcomes fear"
    ],
    "From the Diary of Anne Frank": [
      "Life of Anne Frank",
      "Diary as a friend",
      "Impact of war on children",
      "Human emotions during crisis"
    ],
    "The Hundred Dresses": [
      "Theme: Bullying and discrimination",
      "Wanda Petronski",
      "Regret and realisation",
      "Message of kindness"
    ],

    // POEMS
    "Dust of Snow": [
      "Poet: Robert Frost",
      "Small moment brings big change",
      "Nature’s healing power"
    ],
    "Fire and Ice": [
      "Poet: Robert Frost",
      "Human emotions destroy world",
      "Desire and hatred"
    ],
    "A Tiger in the Zoo": [
      "Poet: Leslie Norris",
      "Loss of freedom",
      "Wild vs captive life"
    ],
    "How to Tell Wild Animals": [
      "Humorous poem",
      "Identification of wild animals"
    ],
    "The Ball Poem": [
      "Loss teaches responsibility",
      "Growing up"
    ],
    "Amanda!": [
      "Child’s desire for freedom",
      "Parental control"
    ]
  }
};

// ========= SUBJECT OPEN =========
function openSubject(subject) {
  const content = document.getElementById("content");
  let html = `<h2>${subject.toUpperCase()} – Class 10</h2><ol>`;

  for (let chapter in notes[subject]) {
    html += `<li><button onclick="openLesson('${subject}','${chapter}')">${chapter}</button></li>`;
  }

  html += "</ol>";
  content.innerHTML = html;
}

// ========= LESSON OPEN =========
function openLesson(subject, chapter) {
  const content = document.getElementById("content");
  let lessonNotes = notes[subject][chapter];

  let html = `<h2>${chapter}</h2><ul>`;
  lessonNotes.forEach(point => {
    html += `<li>${point}</li>`;
  });
  html += "</ul>";

  content.innerHTML = html;
}
