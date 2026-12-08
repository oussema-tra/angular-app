import { TestBed } from '@angular/core/testing';
import { BookingService } from './booking.service';
import { ConferenceService } from './conference.service';

describe('BookingService', () => {
  let bookingService: BookingService;
  let conferenceService: ConferenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    bookingService = TestBed.inject(BookingService);
    conferenceService = TestBed.inject(ConferenceService);
  });

  it('should be created with 0 reservations initially', () => {
    expect(bookingService).toBeTruthy();
    expect(bookingService.reservedCount()).toBe(0);
  });

  it('should reserve a conference and synchronize participant count', () => {
    const conf = conferenceService.conferences()[0];
    const initialParticipants = conf.nbParticipants;

    const reserved = bookingService.reserve(conf);

    expect(reserved).toBe(true);
    expect(bookingService.reservedCount()).toBe(1);
    expect(bookingService.isReserved(conf.id)).toBe(true);
    expect(conferenceService.conferences()[0].nbParticipants).toBe(initialParticipants + 1);
  });

  it('should cancel a reservation and decrement participant count', () => {
    const conf = conferenceService.conferences()[0];
    const initialParticipants = conf.nbParticipants;

    bookingService.reserve(conf);
    const cancelled = bookingService.cancelReservation(conf.id);

    expect(cancelled).toBe(true);
    expect(bookingService.reservedCount()).toBe(0);
    expect(bookingService.isReserved(conf.id)).toBe(false);
    expect(conferenceService.conferences()[0].nbParticipants).toBe(initialParticipants);
  });
});
