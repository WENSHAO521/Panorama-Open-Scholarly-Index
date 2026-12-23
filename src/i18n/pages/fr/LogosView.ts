import type { text as en } from '../en/LogosView'

export const text: typeof en = {
  title: 'Logos et labels',
  description: 'Labels officiels de POSI pour les sites web de revues : « Indexed in POSI » pour toutes les revues indexées et le label de la Collection principale pour les revues certifiées. SVG et PNG, avec code d’intégration et règles d’utilisation.',
  lead: 'Les revues indexées dans POSI peuvent afficher le label POSI sur leur site web. Il existe deux labels : l’un pour toutes les revues indexées, l’autre réservé aux revues certifiées de la Collection principale. Tous deux renvoient à la page de la revue dans POSI, où chacun peut vérifier son statut actuel.',
  style: { hl: 'Horizontal, clair', hd: 'Horizontal, sombre', sl: 'Vertical, clair', sd: 'Vertical, sombre', mono: 'Horizontal, noir (impression)', logo: 'Logo', logoWhite: 'Logo, blanc', mark: 'Symbole' },
  which: 'Quel label utiliser', indexed: 'Indexée dans POSI', core: 'Collection principale',
  indexedBody: 'Pour toute revue de l’index POSI, c’est-à-dire toute revue dotée d’un ISSN et enregistrée auprès de Crossref ou décrite par OpenAlex. Le label doit renvoyer au profil de la revue. ',
  findJournal: 'Rechercher la revue', end: '.',
  coreBodyA: 'Uniquement pour les revues actuellement certifiées dans la ', coreLink: 'Collection principale',
  coreBodyB: ', avec un lien vers la notice de la revue dans POSI. Le label doit être retiré si la certification expire. Les autres revues peuvent ', apply: 'demander la certification',
  embed: 'Code d’intégration',
  embedLead: 'Choisissez la revue et un style, puis collez le code dans le pied de page ou la barre latérale du site web de la revue. L’image est servie par POSI et reste donc à jour si le graphisme évolue.',
  rules: 'Règles d’utilisation',
  ruleItems: [
    'Chaque label doit renvoyer à la page de la revue dans POSI, afin que les lecteurs puissent vérifier son statut. Le code d’intégration le prévoit déjà.',
    'Les fichiers doivent être utilisés tels qu’ils sont fournis, sans modification de couleur, redessin, étirement, recadrage ni ajout, et sans être combinés à d’autres logos.',
    'Les labels horizontaux doivent être affichés sur une largeur d’au moins 180 pixels et les labels verticaux sur au moins 120 pixels, avec un espace libre tout autour d’au moins un quart de leur hauteur.',
    'Les versions sombres s’utilisent sur fond sombre, et la version noire lorsqu’une seule couleur peut être imprimée.',
    'Le label de la Collection principale ne peut être affiché que tant que la revue est certifiée. Si la certification expire ou est retirée, il doit être remplacé par le label « Indexed in POSI ».',
    'Les labels indiquent un statut d’indexation et de certification. Ils ne signifient pas que POSI approuve le contenu de la revue et ne doivent pas être présentés comme tels.',
  ],
  reportB: '.', reportA: 'Pour signaler un label utilisé sans le statut correspondant, tel que le label de la Collection principale sur une revue non certifiée, utilisez la ', contact: 'page de contact',
  logo: 'Le logo POSI', logoLead: 'Pour les publications, présentations et actualités concernant POSI. Les revues doivent utiliser les labels ci-dessus.',
}
