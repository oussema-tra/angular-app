import { Component, input } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // Prosit 2 : Communication parent → enfant via input()
  conference = input.required<Conference>();

  getPlacesRestantes(): number {
    return this.conference().maxParticipants - this.conference().nbParticipants;
  }

  getStatusColor(): string {
    const restantes = this.getPlacesRestantes();
    if (restantes <= 0) return '#e53e3e';
    if (restantes < 10) return '#f59e0b';
    return '#26a269';
  }

  getStatusText(): string {
    const restantes = this.getPlacesRestantes();
    if (restantes <= 0) return 'Complet';
    if (restantes < 10) return 'Places limitées';
    return 'Disponible';
  }
}
