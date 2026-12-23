import type { text as en } from '../en/CertificationApply'

export const text: typeof en = {
  label: {
    title: 'Titre de la revue', issn: 'ISSN (imprimé ou électronique)', publisher: 'Éditeur', website: 'Site web de la revue', contact: 'Adresse électronique de contact',
    prefix: 'Préfixe DOI Crossref', board: 'Page du comité éditorial', review: 'Page de la politique d’évaluation par les pairs', fees: 'Page présentant les APC ou autres frais',
    license: 'Page de la politique de libre accès ou de licence', ethics: 'Page de la politique d’éthique éditoriale et de corrections',
  },
  help: {
    title: '', issn: 'Permet de confirmer que la revue est indexée avant le dépôt de la demande.', publisher: '', website: '', contact: 'Adresse à laquelle le rapport d’évaluation sera envoyé.',
    prefix: 'Par exemple, 10.12345.', board: '', review: '', fees: '', license: '', ethics: '',
  },
  optional: ' facultatif', check: 'Contrôler', checking: 'Vérification',
  badIssn: 'Saisissez un ISSN au format 1234-5678.', required: 'Champ obligatoire.',
  badUrl: 'Saisissez une adresse complète commençant par https://', badEmail: 'Saisissez une adresse électronique valide.',
  found: (via, name) => <>Indexée via {via} sous le titre « {name} »</>,
  missing: 'Introuvable dans Crossref et OpenAlex. Enregistrez d’abord des DOI auprès de Crossref ; une revue doit être indexée avant sa certification.',
  prepare: 'Préparer la demande', openMail: 'Ouvrir dans la messagerie',
  ready: 'Votre messagerie s’ouvre avec la demande adressée à {to}. Relisez-la, puis envoyez-la.',
  notSent: 'Rien n’est envoyé tant que vous n’avez pas appuyé sur « Envoyer » dans votre propre messagerie.',
}
