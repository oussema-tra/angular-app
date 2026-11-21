import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-notifications',
  styleUrl: './notifications.css',
  templateUrl: './notifications.html',
})

export class Notifications
 {
  titre = 'Zone de notifications';

  notifications= signal([
    {message :'Une nouvelle conférence est disponible.'},
    {message : 'Sami vous a envoyé une invitation.'},
    {message : 'vous avez 2 nouvelles notifications non lues.'}
  ]);

  show=signal(false);
  bntTxt='afficher les notifications';
  showNotifications(){
    this.show.set(!this.show());
    this.bntTxt = this.show() ? 'Masquer les notifications' 
    : 'afficher les notifications';
  }
}
