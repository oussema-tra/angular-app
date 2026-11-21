import { Component, signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {

  links=signal([
    {name :'Acceuil', path: '/home'},
    {name :'Profil', path: '/profile'},
    {name :'conferences', path: '/conferences'},
    {name :'Friends', path: '/friends'},
    {name :'Notifications', path: '/notifications'},
    {name :'Admin', path: '/admin'},
  ]);
}
