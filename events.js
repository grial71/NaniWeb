/*
  AGENDA NANY — événements du site

  Pour ajouter un événement, copiez le modèle ci-dessous dans la liste
  window.NANY_EVENTS, puis remplacez les informations.

  {
    date: '2026-10-15',
    time: '18:00',
    title: 'Titre de l’événement',
    location: 'Barcelona',
    description: 'Courte présentation de l’événement.',
    link: 'https://adresse-optionnelle.example'
  }

  - date : obligatoire, au format AAAA-MM-JJ
  - time, location, description et link : facultatifs
  - endDate et closedDates : facultatifs pour les événements sur plusieurs jours
  - link : uniquement une adresse sécurisée commençant par https://
*/

window.NANY_EVENTS = [
  {
    date: '2026-12-18',
    endDate: '2026-12-30',
    closedDates: ['2026-12-25', '2026-12-26'],
    title: 'NANY en la feria de Navidad de Plaça de Catalunya',
    location: 'Plaça de Catalunya, 1 · Barcelona',
    description: '12.ª Fira de Consum Responsable i d’Economia Social i Solidària. Entrada gratuita. Horarios generales de la feria: 11:00–20:30; 18 y 21: 16:00–20:30; 24: 11:00–18:00. Cerrada 25 y 26. Consulta la presencia de Nany en su puesto.',
    link: 'https://ajuntament.barcelona.cat/economia-social-solidaria/ca/actualitat/agenda/12a-fira-de-consum-responsable-i-d-economia-social-i-solidaria-a-la-placa-catalunya-99400469521'
  }
];
