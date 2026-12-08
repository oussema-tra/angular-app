import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly bookingService = inject(BookingService);

  links = signal([
    { name: 'Conférences', path: '/conflist' },
    { name: 'Profil', path: '/profile' },
    { name: 'Amis', path: '/friends' },
    { name: 'Notifications', path: '/notif' },
  ]);
}
