// Fiches relevées le 30/11/2026 sur les sites officiels des marques (pages Côte d'Ivoire quand elles existent).
// Positions des points : mètres, repère du modèle 3D (y vers le haut, écran vers +z).
export const TELEPHONES = [
  {
    id: 'tecno-camon-40', marque: 'TECNO', logo: 'assets/logos/tecno.svg', nom: 'CAMON 40',
    accroche: 'Le cliché parfait à tout moment',
    dims: { H: 0.16416, W: 0.07464, T: 0.00734 },
    couleurs: [
      { id: 'noir-galaxie', nom: 'Noir galaxie', hex: '#2b2c2e' },
      { id: 'vert-emeraude-lumineux', nom: 'Vert émeraude lumineux', hex: '#36a39d' },
      { id: 'blanc-glacier', nom: 'Blanc glacier', hex: '#d6e8f5' },
      { id: 'vert-lac-emeraude', nom: 'Vert lac émeraude', hex: '#2f8583' },
      { id: 'titane-sable', nom: 'Titane sable', hex: '#aaa49f' },
    ],
    objectif: [0.2165, 0.2218],
    source: { lib: 'tecno.com/ci, fiche CAMON 40', url: 'https://www.tecno.com/ci/telephones/product-detail/product/camon-40/' },
    points: [
      { id: 'photo', titre: 'Appareil photo', chiffre: '50 MP', texte: 'Capteur principal Sony LYT-700C de 50 MP 1/1,56" stabilisé (OIS), grand angle de 8 MP, double flash. Caméra avant de 32 MP.' },
      { id: 'ecran', titre: 'Écran', chiffre: '6,78"', texte: 'AMOLED de 6,78 pouces, 120 Hz, résolution 1 080 × 2 436.' },
      { id: 'batterie', titre: 'Batterie', chiffre: '5 200 mAh', texte: 'Batterie de 5 200 mAh.' },
      { id: 'charge', titre: 'Charge', chiffre: '45 W', texte: 'Super Charge de 45 W par le port Type-C.' },
      { id: 'memoire', titre: 'Mémoire', chiffre: '256 Go', texte: '256 Go de stockage et 16 Go de RAM* (8 Go + 8 Go étendus). Processeur MediaTek Helio G100. Résistance IP66.' },
    ],
    fine: '* RAM étendue : une partie du stockage sert de mémoire vive.',
  },
  {
    id: 'infinix-note-50-pro', marque: 'Infinix', logo: 'assets/logos/infinix.svg', nom: 'NOTE 50 Pro',
    accroche: 'Cadre métal ArmorAlloy, charge 90 W',
    dims: { H: 0.16326, W: 0.07443, T: 0.00732 },
    couleurs: [
      { id: 'violet-enchante', nom: 'Enchanted Purple', hex: '#5b3d7d' },
    ],
    objectif: [0.2436, 0.1650],
    source: { lib: 'ci.infinixmobility.com, fiche NOTE 50 Pro', url: 'https://ci.infinixmobility.com/specs/note-50-pro' },
    points: [
      { id: 'photo', titre: 'Appareil photo', chiffre: '50 MP', texte: 'Capteur principal de 50 MP stabilisé (OIS), ultra grand angle de 8 MP (112°), capteur anti-scintillement, double flash. Caméra avant de 32 MP.' },
      { id: 'ecran', titre: 'Écran', chiffre: '144 Hz', texte: 'AMOLED de 6,78 pouces, 144 Hz, FHD+ 1 080 × 2 436, jusqu\u2019à 1 300 nits en pointe, lecteur d\u2019empreinte sous l\u2019écran.' },
      { id: 'batterie', titre: 'Batterie', chiffre: '5 200 mAh', texte: 'Batterie de 5 200 mAh, recharge inversée jusqu\u2019à 10 W.' },
      { id: 'charge', titre: 'Charge', chiffre: '90 W', texte: 'Charge rapide jusqu\u2019à 90 W par câble Type-C et 30 W sans fil (MagCharge).' },
      { id: 'memoire', titre: 'Mémoire', chiffre: '256 Go', texte: '256 Go de stockage, 8 ou 12 Go de RAM (+ autant en RAM étendue*). Processeur MediaTek Helio G100 Ultimate. Résistance IP64.' },
    ],
    fine: '* RAM étendue : une partie du stockage sert de mémoire vive.',
  },
  {
    id: 'itel-city-100', marque: 'itel', logo: 'assets/logos/itel.svg', nom: 'CITY 100',
    accroche: 'Amusant, mais puissant',
    dims: { H: 0.16769, W: 0.07747, T: 0.00765 },
    couleurs: [
      { id: 'bleu-marine', nom: 'Bleu marine', hex: '#1c2031' },
      { id: 'pourpre-feerique', nom: 'Pourpre féérique', hex: '#ae9dc8' },
      { id: 'titane-pur', nom: 'Titane pur', hex: '#98958e' },
    ],
    objectif: [0.2238, 0.2098],
    source: { lib: 'itel-life.com, fiche CITY 100', url: 'https://www.itel-life.com/fr/products/phone/city-series/city-100/spec' },
    points: [
      { id: 'photo', titre: 'Appareil photo', chiffre: '13 MP', texte: 'Appareil photo arrière de 13 MP, caméra avant de 8 MP.' },
      { id: 'ecran', titre: 'Écran', chiffre: '6,75"', texte: 'Écran haute luminosité de 6,75 pouces, 90 Hz, 720 × 1 600, jusqu\u2019à 700 nits.' },
      { id: 'batterie', titre: 'Batterie', chiffre: '5 200 mAh', texte: 'Batterie de 5 200 mAh, garantie de 4 ans sur la santé de la batterie selon itel.' },
      { id: 'charge', titre: 'Charge', chiffre: '18 W', texte: 'Chargeur rapide de 18 W (Type-C).' },
      { id: 'memoire', titre: 'Mémoire', chiffre: '256 Go', texte: 'Jusqu\u2019à 256 Go de stockage (UFS 2.2) et 12 Go de RAM* (4 + 8). Processeur Unisoc T7250. Résistance IP64, monocoque de 7,65 mm.' },
    ],
    fine: '* RAM étendue : une partie du stockage sert de mémoire vive.',
  },
];
