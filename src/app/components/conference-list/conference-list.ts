import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { Conference } from '../../models/conference';
import { SearchPipe } from '../../pipes/search.pipe';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, UpperCasePipe, DatePipe, SearchPipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  searchTerm = '';

  conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular Avancé',
      description: 'Découvrez les dernières fonctionnalités d\'Angular 21.',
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

  // Prosit 2 : conférence sélectionnée pour le composant de détail
  selectedConference = signal<Conference | null>(null);

  getPlacesRestantes(conf: Conference): number {
    return conf.maxParticipants - conf.nbParticipants;
  }

  getButtonColor(conf: Conference): string {
    const restantes = this.getPlacesRestantes(conf);
    if (restantes <= 0) return 'red';
    if (restantes < 10) return 'orange';
    return 'green';
  }

  inscrire(conf: Conference): void {
    if (conf.nbParticipants < conf.maxParticipants) {
      conf.nbParticipants++;
      // Mettre à jour le signal pour déclencher la détection de changement
      this.conferences.set([...this.conferences()]);
    }
  }

  // Prosit 2 : sélectionner une conférence
  selectConference(conf: Conference): void {
    this.selectedConference.set(conf);
  }
}
