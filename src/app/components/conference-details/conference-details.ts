import { Component, inject, input } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from '../../models/conference';
import { BookingService } from '../../services/booking.service';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  protected readonly conferenceService = inject(ConferenceService);
  protected readonly bookingService = inject(BookingService);

  // Prosit 2 : Communication parent → enfant via input()
  conference = input.required<Conference>();

  getPlacesRestantes(): number {
    return this.conferenceService.getPlacesRestantes(this.conference());
  }

  getStatusColor(): string {
    const restantes = this.getPlacesRestantes();
    if (restantes <= 0) return '#e53e3e';
    if (restantes < 10) return '#f59e0b';
    return '#26a269';
  }

  getStatusText(): string {
    if (this.bookingService.isReserved(this.conference().id)) return 'Inscrit ✓';
    const restantes = this.getPlacesRestantes();
    if (restantes <= 0) return 'Complet';
    if (restantes < 10) return 'Places limitées';
    return 'Disponible';
  }
}
