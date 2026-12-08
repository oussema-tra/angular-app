import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';
import { BookingService } from '../../services/booking.service';
import { ConferenceService } from '../../services/conference.service';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;
  let bookingService: BookingService;
  let conferenceService: ConferenceService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    bookingService = TestBed.inject(BookingService);
    conferenceService = TestBed.inject(ConferenceService);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update reserved count badge reactively via BookingService', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.count-badge')?.textContent?.trim()).toBe('0');

    bookingService.reserve(conferenceService.conferences()[0]);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.count-badge')?.textContent?.trim()).toBe('1');
  });
});
