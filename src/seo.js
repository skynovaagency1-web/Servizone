// Pages locales « métier + ville » pour le référencement. Zone pilote : Paris et petite couronne.
const TRADES = {
  plombier: {
    category: 'plomberie', label: 'Plombier', plural: 'plombiers', jobs: 'fuite, débouchage, chauffe-eau, robinetterie, sanitaires',
    intro: 'Une fuite, un évier bouché, un chauffe-eau qui ne chauffe plus ou une salle de bains à rénover : décrivez le problème avec quelques photos et recevez les devis détaillés de plombiers vérifiés.',
    tasks: ['Recherche et réparation de fuite', 'Débouchage d’évier, de WC ou de canalisation', 'Remplacement ou entretien de chauffe-eau', 'Pose de robinet, mitigeur ou WC', 'Installation de douche, baignoire ou lavabo', 'Remplacement de joints, siphons et flexibles'],
    tips: ['Coupez l’arrivée d’eau en cas de fuite et photographiez la zone concernée.', 'Indiquez la marque et la capacité de votre chauffe-eau si vous les connaissez.', 'Précisez l’étage et l’accès : cela aide l’artisan à chiffrer juste.'],
  },
  electricien: {
    category: 'electricite', label: 'Électricien', plural: 'électriciens', jobs: 'prises, tableau électrique, éclairage, mise aux normes',
    intro: 'Disjoncteur qui saute, prise à ajouter, luminaire à poser ou tableau à remettre aux normes : confiez vos travaux électriques à des électriciens dont le SIRET et l’assurance décennale ont été contrôlés.',
    tasks: ['Recherche de panne et disjoncteur qui saute', 'Ajout ou remplacement de prises et interrupteurs', 'Pose de luminaires et spots', 'Remplacement ou mise aux normes du tableau électrique', 'Installation de radiateurs électriques', 'Diagnostic avant vente ou location'],
    tips: ['Photographiez votre tableau électrique, porte ouverte.', 'Notez ce qui ne fonctionne plus et depuis quand.', 'Ne touchez pas à une installation endommagée : coupez le disjoncteur général.'],
  },
  peintre: {
    category: 'peinture', label: 'Peintre', plural: 'peintres', jobs: 'murs, plafonds, boiseries, enduits, papier peint',
    intro: 'Une pièce à rafraîchir, un plafond taché, des boiseries à reprendre ou du papier peint à poser : comparez les devis de peintres vérifiés, avec chaque poste chiffré ligne par ligne.',
    tasks: ['Peinture de murs et plafonds', 'Préparation des supports : rebouchage, enduit, ponçage', 'Peinture de portes, fenêtres et boiseries', 'Pose et dépose de papier peint', 'Traitement des taches d’humidité avant peinture', 'Rafraîchissement avant location ou vente'],
    tips: ['Indiquez la surface approximative de chaque pièce.', 'Prenez une photo d’ensemble et une de près de l’état des murs.', 'Dites si vous fournissez la peinture ou si l’artisan s’en charge.'],
  },
  'petits-travaux': {
    category: 'petits-travaux', label: 'Artisan petits travaux', plural: 'artisans pour petits travaux', jobs: 'montage de meubles, pose d’étagères, réparations',
    intro: 'Un meuble à monter, des étagères à fixer, une porte qui frotte ou une tringle à poser : trouvez un professionnel vérifié pour toutes les petites réparations de la maison.',
    tasks: ['Montage de meubles en kit', 'Pose d’étagères, tringles et cadres', 'Réglage de portes et de placards', 'Petites réparations de menuiserie', 'Pose de crédence ou de plinthes', 'Fixation de TV murale'],
    tips: ['Listez toutes les petites tâches en une seule demande.', 'Précisez le type de mur (plâtre, béton, brique) si vous le connaissez.', 'Joignez la référence ou la notice du meuble à monter.'],
  },
};
const CITIES = {
  paris: { name: 'Paris', department: '75' },
  'boulogne-billancourt': { name: 'Boulogne-Billancourt', department: '92' },
  nanterre: { name: 'Nanterre', department: '92' },
  montreuil: { name: 'Montreuil', department: '93' },
  'saint-denis': { name: 'Saint-Denis', department: '93' },
  vincennes: { name: 'Vincennes', department: '94' },
  creteil: { name: 'Créteil', department: '94' },
};
module.exports = { TRADES, CITIES };
