import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { BookingService } from '../../services/booking.service';

@Component({
  imports: [DatePipe],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  protected readonly bookingService = inject(BookingService);
}
