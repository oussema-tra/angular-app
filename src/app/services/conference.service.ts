import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference';

/**
 * Service responsable de la gestion du catalogue des conférences,
 * du filtrage par titre/sujet et de la sélection active.
 *
 * Portée 'root' : singleton partagé dans toute l'application.
 */
@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular Avancé',
      description: "Découvrez les dernières fonctionnalités d'Angular 21.",
      date: new Date('2027-02-15'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 30,
    },
    {
      id: 2,
      title: 'DevOps & CI/CD',
      description: 'Automatisez vos déploiements avec les pipelines CI/CD.',
      date: new Date('2027-03-10'),
      place: 'Sfax',
      maxParticipants: 30,
      nbParticipants: 25,
    },
    {
      id: 3,
      title: 'Intelligence Artificielle',
      description: 'Introduction au machine learning et deep learning.',
      date: new Date('2027-04-05'),
      place: 'Sousse',
      maxParticipants: 40,
      nbParticipants: 40,
    },
    {
      id: 4,
      title: 'Cybersécurité',
      description: 'Protégez vos applications web contre les failles courantes.',
      date: new Date('2027-05-20'),
      place: 'Tunis',
      maxParticipants: 25,
      nbParticipants: 10,
    },
  ]);

  private readonly _searchTerm = signal<string>('');
  private readonly _selectedConferenceId = signal<number | null>(null);

  /** Liste complète en lecture seule */
  readonly conferences = this._conferences.asReadonly();

  /** Terme de recherche actuel */
  readonly searchTerm = this._searchTerm.asReadonly();

  /** Conférences filtrées de manière réactive selon searchTerm */
  readonly filteredConferences = computed(() => {
    const term = this._searchTerm().trim().toLowerCase();
    if (!term) {
      return this._conferences();
    }
    return this._conferences().filter(
      (conf) =>
        conf.title.toLowerCase().includes(term) ||
        conf.description.toLowerCase().includes(term)
    );
  });

  /** Conférence sélectionnée (synchronisée automatiquement avec _conferences) */
  readonly selectedConference = computed(() => {
    const id = this._selectedConferenceId();
    if (id === null) return null;
    return this._conferences().find((conf) => conf.id === id) ?? null;
  });

  setSearchTerm(term: string): void {
    this._searchTerm.set(term);
  }

  selectConference(conference: Conference | null): void {
    this._selectedConferenceId.set(conference ? conference.id : null);
  }

  getPlacesRestantes(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  incrementParticipants(conferenceId: number): boolean {
    let updated = false;
    this._conferences.update((list) =>
      list.map((conf) => {
        if (conf.id === conferenceId && conf.nbParticipants < conf.maxParticipants) {
          updated = true;
          return { ...conf, nbParticipants: conf.nbParticipants + 1 };
        }
        return conf;
      })
    );
    return updated;
  }

  decrementParticipants(conferenceId: number): boolean {
    let updated = false;
    this._conferences.update((list) =>
      list.map((conf) => {
        if (conf.id === conferenceId && conf.nbParticipants > 0) {
          updated = true;
          return { ...conf, nbParticipants: conf.nbParticipants - 1 };
        }
        return conf;
      })
    );
    return updated;
  }
}
