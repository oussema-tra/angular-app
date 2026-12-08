import { Injectable, computed, inject, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { ConferenceService } from './conference.service';

/**
 * Service responsable de la gestion des réservations de l'utilisateur
 * et de son programme personnalisé.
 *
 * Portée 'root' : garantit que l'état des réservations est synchronisé
 * entre ConferenceList, Navbar, Profile et ConferenceDetails.
 */
@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);

  /** Identifiants des conférences réservées par l'utilisateur */
  private readonly _reservedIds = signal<number[]>([]);

  /** Liste réactive des conférences réservées (programme personnalisé) */
  readonly reservedConferences = computed(() => {
    const ids = this._reservedIds();
    return this.conferenceService
      .conferences()
      .filter((conf) => ids.includes(conf.id));
  });

  /** Nombre total de conférences réservées (utilisé notamment par Navbar) */
  readonly reservedCount = computed(() => this._reservedIds().length);

  isReserved(conferenceId: number): boolean {
    return this._reservedIds().includes(conferenceId);
  }

  reserve(conference: Conference): boolean {
    if (this.isReserved(conference.id)) {
      return false;
    }
    const incremented = this.conferenceService.incrementParticipants(conference.id);
    if (!incremented) {
      return false;
    }
    this._reservedIds.update((ids) => [...ids, conference.id]);
    return true;
  }

  cancelReservation(conferenceId: number): boolean {
    if (!this.isReserved(conferenceId)) {
      return false;
    }
    this.conferenceService.decrementParticipants(conferenceId);
    this._reservedIds.update((ids) => ids.filter((id) => id !== conferenceId));
    return true;
  }

  toggleReservation(conference: Conference): boolean {
    if (this.isReserved(conference.id)) {
      return this.cancelReservation(conference.id);
    }
    return this.reserve(conference);
  }
}
