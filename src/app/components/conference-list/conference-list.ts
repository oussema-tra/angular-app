import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, UpperCasePipe, DatePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  protected readonly conferenceService = inject(ConferenceService);
  protected readonly bookingService = inject(BookingService);

  get searchTerm(): string {
    return this.conferenceService.searchTerm();
  }

  set searchTerm(value: string) {
    this.conferenceService.setSearchTerm(value);
  }

  getPlacesRestantes(conf: Conference): number {
    return this.conferenceService.getPlacesRestantes(conf);
  }

  getButtonColor(conf: Conference): string {
    if (this.bookingService.isReserved(conf.id)) return '#173b67';
    const restantes = this.getPlacesRestantes(conf);
    if (restantes <= 0) return 'red';
    if (restantes < 10) return 'orange';
    return 'green';
  }

  toggleInscription(conf: Conference): void {
    this.bookingService.toggleReservation(conf);
  }

  selectConference(conf: Conference): void {
    this.conferenceService.selectConference(conf);
  }
}
