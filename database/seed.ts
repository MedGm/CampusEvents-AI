import { getDb } from './db';
import { createEvent } from './events';
import { CampusEvent } from '@/types/event';

const SEED_EVENTS: Omit<CampusEvent, 'registeredCount' | 'createdAt'>[] = [
  {
    id: 'seed-evt-001',
    title: 'Introduction à l\'Intelligence Artificielle',
    description: 'Une conférence accessible pour découvrir les fondements du machine learning, des réseaux de neurones et leurs applications dans l\'industrie. Présentée par un chercheur en IA de l\'université.',
    category: 'Talk',
    startDateTime: '2026-05-10T14:00:00',
    endDateTime: '2026-05-10T16:00:00',
    locationName: 'Amphithéâtre A',
    locationAddress: 'Bâtiment principal, campus central',
    organizerName: 'Département Informatique',
    capacity: 200,
    tags: ['IA', 'machine learning', 'conférence'],
  },
  {
    id: 'seed-evt-002',
    title: 'Atelier Python pour la Data Science',
    description: 'Atelier pratique de 3h sur pandas, numpy et matplotlib. Apportez votre ordinateur. Niveau intermédiaire requis.',
    category: 'Workshop',
    startDateTime: '2026-05-15T09:00:00',
    endDateTime: '2026-05-15T12:00:00',
    locationName: 'Salle informatique 204',
    locationAddress: 'Bâtiment B',
    organizerName: 'Club Data Science',
    capacity: 30,
    tags: ['python', 'data science', 'atelier'],
  },
  {
    id: 'seed-evt-003',
    title: 'Hackathon IA Santé',
    description: 'Construisez en 24h une solution basée sur l\'IA pour résoudre un problème dans le domaine de la santé. Équipes de 3 à 5 personnes. Prix à la clé.',
    category: 'Workshop',
    startDateTime: '2026-05-22T08:00:00',
    endDateTime: '2026-05-23T08:00:00',
    locationName: 'FabLab Campus',
    locationAddress: 'Bâtiment Innovation',
    organizerName: 'Association Étudiante Tech',
    capacity: 80,
    tags: ['hackathon', 'IA', 'santé', 'compétition'],
  },
  {
    id: 'seed-evt-004',
    title: 'Soirée Cinéma & Débat : IA et Éthique',
    description: 'Projection du documentaire "iHuman" suivie d\'un débat animé par des professeurs de philosophie et d\'informatique. Entrée libre.',
    category: 'Club',
    startDateTime: '2026-05-18T19:00:00',
    endDateTime: '2026-05-18T22:00:00',
    locationName: 'Salle polyvalente',
    locationAddress: 'Maison des étudiants',
    organizerName: 'Ciné-Club Campus',
    capacity: 60,
    tags: ['cinéma', 'éthique', 'IA', 'débat'],
  },
  {
    id: 'seed-evt-005',
    title: 'Examen final — Algorithmes et Complexité',
    description: 'Examen de fin de semestre pour l\'UE INF301. Documents non autorisés. Durée 3h.',
    category: 'Exam',
    startDateTime: '2026-06-05T08:00:00',
    endDateTime: '2026-06-05T11:00:00',
    locationName: 'Salle des examens 1',
    locationAddress: 'Bâtiment administratif',
    organizerName: 'Service des examens',
    capacity: 150,
    tags: ['examen', 'INF301', 'algorithmes'],
  },
  {
    id: 'seed-evt-006',
    title: 'Workshop NLP : Traitement du Langage Naturel',
    description: 'Découvrez les techniques modernes de NLP avec Hugging Face Transformers. Exercices pratiques sur la classification de texte et la génération.',
    category: 'Workshop',
    startDateTime: '2026-05-28T14:00:00',
    endDateTime: '2026-05-28T17:00:00',
    locationName: 'Labo IA',
    locationAddress: 'Bâtiment Recherche, 3e étage',
    organizerName: 'Équipe Recherche NLP',
    capacity: 25,
    tags: ['NLP', 'transformers', 'HuggingFace', 'atelier'],
  },
  {
    id: 'seed-evt-007',
    title: 'Conférence Carrières : Métiers de la Data',
    description: 'Des professionnels de chez Capgemini, OCP et CDG Capital partagent leur parcours dans les métiers de data analyst, data engineer et ML engineer.',
    category: 'Talk',
    startDateTime: '2026-06-12T10:00:00',
    endDateTime: '2026-06-12T13:00:00',
    locationName: 'Grand Amphi',
    organizerName: 'Bureau des Carrières',
    tags: ['carrières', 'data', 'recrutement'],
  },
  {
    id: 'seed-evt-008',
    title: 'Atelier Git & CI/CD pour débutants',
    description: 'Maîtrisez les bases de Git, GitHub Actions et les pipelines CI/CD. Apportez votre ordinateur. Aucune expérience requise.',
    category: 'Workshop',
    startDateTime: '2025-11-20T10:00:00',
    endDateTime: '2025-11-20T12:30:00',
    locationName: 'Salle informatique 101',
    organizerName: 'Club DevOps',
    capacity: 20,
    tags: ['git', 'CI/CD', 'DevOps', 'débutant'],
  },
  {
    id: 'seed-evt-009',
    title: 'Journée Portes Ouvertes — Club Robotique',
    description: 'Venez découvrir les projets du club : bras robotique, drone autonome et voiture auto-pilotée. Démonstrations toutes les 30 minutes.',
    category: 'Club',
    startDateTime: '2025-12-10T09:00:00',
    endDateTime: '2025-12-10T17:00:00',
    locationName: 'Hall B',
    organizerName: 'Club Robotique',
    tags: ['robotique', 'portes ouvertes', 'club'],
  },
];

export async function seedDatabase(): Promise<void> {
  const db = getDb();
  const existing = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM events'
  );
  if (existing && existing.count > 0) return; // already seeded

  for (const evt of SEED_EVENTS) {
    await createEvent(evt.id, {
      title: evt.title,
      description: evt.description,
      category: evt.category,
      startDateTime: evt.startDateTime,
      endDateTime: evt.endDateTime,
      locationName: evt.locationName,
      locationAddress: evt.locationAddress,
      organizerName: evt.organizerName,
      capacity: evt.capacity,
      imageUrl: evt.imageUrl,
      tags: evt.tags,
    });
  }
}
