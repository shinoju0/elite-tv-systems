/**
 * ==============================================================================
 * ELITE SYSTEMS - „HEUTE NICHT DA“: GERICHTE UND IHRE STELLEN AUF DEN KARTEN
 * ==============================================================================
 * Die Speisekarten sind fertige Videos. Damit ein Gericht durchgestrichen werden
 * kann, steht hier, wo es in welchem Video zu sehen ist. Alle Angaben sind
 * Pixel in einem 1920×1080-Bild, ausgemessen an den Videos in MENU_VIDEOS.
 *
 * Wird für einen TV ein neues Video hochgeladen, passen die Stellen nicht mehr.
 * Dann zeigt dieser TV keine Striche (lieber keiner als ein falscher), bis die
 * Stellen hier neu ausgemessen und MENU_VIDEOS angepasst sind.
 *
 * Eine Stelle (mark):
 *   tv     welcher Bildschirm
 *   box    [x1, y1, x2, y2] wird abgedunkelt
 *   lines  [[x1, x2, y], …] rote Striche (y = Mitte des Strichs)
 *   thick  Strichstärke in Pixeln (Standard 5)
 * ==============================================================================
 */

// Dateinamen der Videos, an denen ausgemessen wurde. Nur die Listen-Karten: TV 1 (Küche),
// TV 2 (Google/Social) und TV 3 (große Menü-Anzeigen) bekommen bewusst keine Striche.
export const MENU_VIDEOS = {
  4: 'screen_4_1793020875824',
  5: 'screen_5_1795619594893',
  6: 'screen_6_1795619505063'
};

// TV 6 „Burger“: Name links, Preise (Single + Menü) rechts eine Spur tiefer
const burger = (nameTop, nameEnd, priceTop, boxTop, boxBottom) => ({
  tv: 6,
  box: [630, boxTop, 1858, boxBottom],
  lines: [[634, nameEnd + 8, nameTop + 13], [1530, 1852, priceTop + 13]]
});

// TV 5 „Fries & Dips“: Name und Preis in einer Zeile, darunter Zutaten/Allergene
const fries = (col, nameTop, nameEnd, priceStart, priceTop, boxTop, boxBottom) => {
  const [x1, x2] = col === 'links' ? [700, 1246] : [1321, 1871];
  return {
    tv: 5,
    box: [x1 - 6, boxTop, x2 + 6, boxBottom],
    lines: [[x1 + 1, nameEnd + 7, nameTop + 11], [priceStart - 7, x2, priceTop + 11]]
  };
};

// TV 4 „Drinks & Extras“: Getränke und Extrazutaten, Name und Preis auf einer Linie
const drink = (top) => ({ tv: 4, box: [694, top - 12, 1252, top + 32], lines: [[700, 1246, top + 10]] });
const extra = (top) => ({ tv: 4, box: [1314, top - 14, 1876, top + 34], lines: [[1320, 1871, top + 10]] });
const veggie = (top, end) => ({ tv: 4, box: [1314, top - 5, end + 16, top + 25], lines: [[1320, end + 8, top + 9]] });

export const SOLD_OUT_GROUPS = [
  {
    title: 'Burger',
    items: [
      { id: 'cheeseburger', name: 'Cheeseburger', marks: [burger(182, 844, 200, 175, 262)] },
      { id: 'double-cheeseburger', name: 'Double Cheeseburger', marks: [burger(270, 954, 286, 264, 350)] },
      { id: 'chili-cheeseburger', name: 'Chili Cheeseburger', marks: [burger(363, 916, 376, 356, 442)] },
      { id: 'double-chili-cheeseburger', name: 'Double Chili Cheeseburger', marks: [burger(455, 1025, 466, 448, 535)] },
      { id: 'big-wac', name: 'Big Wac', marks: [burger(546, 754, 556, 540, 645)] },
      { id: 'elite-burger', name: 'Elite Burger', marks: [burger(656, 804, 666, 648, 746)] },
      { id: 'chickenburger', name: 'Chickenburger', marks: [burger(749, 853, 750, 747, 810)] },
      { id: 'chili-chickenburger', name: 'Chili Chickenburger', marks: [burger(815, 924, 824, 811, 887)] },
      { id: 'vegetarischer-burger', name: 'Vegetarischer Burger', marks: [burger(894, 947, 904, 887, 972)] }
    ]
  },
  {
    title: 'Pommes & Fingerfood',
    items: [
      { id: 'pommes', name: 'Pommes rot/weiß', marks: [fries('links', 338, 957, 1174, 346, 328, 420)] },
      {
        id: 'chili-cheesepommes', name: 'Chili-Cheesepommes', marks: [
          fries('links', 450, 1016, 1178, 450, 441, 535),
          // Hinweis unter den Burgern: „Chili-Cheesepommes statt Pommes im Menü + 2,00“
          { tv: 6, box: [632, 988, 1168, 1015], lines: [[636, 1163, 1002]] }
        ]
      },
      { id: '9er-nuggets', name: '9er Nuggets', marks: [fries('links', 714, 881, 1178, 714, 704, 770)] },
      { id: 'kinder-menue', name: 'Kinder Menü', marks: [fries('links', 790, 887, 1160, 800, 781, 858)] },
      { id: '6er-wings', name: '6er Wings', marks: [fries('links', 887, 850, 1178, 887, 877, 945)] }
    ]
  },
  {
    title: 'Dips',
    items: [
      { id: 'ketchup', name: 'Ketchup', marks: [fries('rechts', 346, 1445, 1806, 348, 336, 402)] },
      { id: 'mayonnaise', name: 'Mayonnaise', marks: [fries('rechts', 446, 1500, 1806, 448, 436, 502)] },
      { id: 'bbq', name: 'BBQ', marks: [fries('rechts', 547, 1385, 1806, 548, 537, 602)] },
      { id: 'joppie', name: 'Joppie', marks: [fries('rechts', 647, 1422, 1806, 648, 637, 702)] },
      { id: 'kaesedip', name: 'Käsedip', marks: [fries('rechts', 746, 1442, 1800, 748, 736, 802)] },
      { id: 'sour-cream', name: 'Sour Cream', marks: [fries('rechts', 847, 1494, 1806, 848, 837, 902)] }
    ]
  },
  {
    title: 'Getränke',
    items: [
      { id: 'coca-cola', name: 'Coca-Cola', marks: [drink(376)] },
      { id: 'coca-cola-zero', name: 'Coca-Cola Zero', marks: [drink(425)] },
      { id: 'coca-cola-cherry', name: 'Coca-Cola Cherry', marks: [drink(475)] },
      { id: 'fanta', name: 'Fanta', marks: [drink(526)] },
      { id: 'sprite', name: 'Sprite', marks: [drink(575)] },
      { id: 'mezzo-mix', name: 'Mezzo Mix', marks: [drink(625)] },
      { id: 'fanta-exotic', name: 'Fanta Exotic', marks: [drink(675)] },
      { id: 'fuze-tea-pfirsich', name: 'Fuze Tea Pfirsich', marks: [drink(725)] },
      { id: 'fuze-tea-zitrone', name: 'Fuze Tea Zitrone', marks: [drink(775)] },
      { id: 'fritz-kola', name: 'Fritz-Kola', marks: [drink(826)] },
      { id: 'wasser-still', name: 'Wasser Still', marks: [drink(875)] }
    ]
  },
  {
    title: 'Extras',
    items: [
      { id: 'smashed-beef', name: 'Smashed Beef (extra)', marks: [extra(362)] },
      { id: 'halal-bacon', name: 'Halal Bacon', marks: [extra(451)] },
      { id: 'kaese-extra', name: 'Käse (extra)', marks: [extra(541)] },
      { id: 'salat', name: 'Salat', marks: [veggie(712, 1381)] },
      { id: 'gurke', name: 'Gurke', marks: [veggie(746, 1393)] },
      { id: 'jalapenos', name: 'Jalapeños', marks: [veggie(777, 1443)] },
      { id: 'karamellisierte-zwiebeln', name: 'Karamellisierte Zwiebeln', marks: [veggie(811, 1613)] },
      { id: 'zwiebeln', name: 'Zwiebeln', marks: [veggie(843, 1430)] },
      { id: 'tomate', name: 'Tomate', marks: [veggie(876, 1410)] },
      { id: 'eisbergsalat', name: 'Eisbergsalat', marks: [veggie(908, 1467)] }
    ]
  }
];
