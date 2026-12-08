import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceList } from './conference-list';
import { BookingService } from '../../services/booking.service';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;
  let bookingService: BookingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    bookingService = TestBed.inject(BookingService);
    await fixture.whenStable();
  });

  it('should create and display conferences from ConferenceService', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.conference-card').length).toBe(4);
  });

  it('should update BookingService when toggling inscription', () => {
    const firstConf = component['conferenceService'].conferences()[0];
    component.toggleInscription(firstConf);
    expect(bookingService.reservedCount()).toBe(1);
    expect(bookingService.isReserved(firstConf.id)).toBe(true);
  });
});
