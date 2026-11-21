import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {

  title1 = signal('GESTION DES CONFÉRENCES')
  title2 = signal('Conference App')
  msg = signal('Bienvenue sur votre espace utilisateur')
}
