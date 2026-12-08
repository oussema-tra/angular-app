import { TestBed } from '@angular/core/testing';
import { ConferenceService } from './conference.service';

describe('ConferenceService', () => {
  let service: ConferenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConferenceService);
  });

  it('should be created as a singleton', () => {
    const secondRef = TestBed.inject(ConferenceService);
    expect(service).toBeTruthy();
    expect(service).toBe(secondRef);
  });

  it('should filter conferences reactively using searchTerm', () => {
    expect(service.filteredConferences().length).toBe(4);
    service.setSearchTerm('angular');
    expect(service.filteredConferences().length).toBe(1);
    expect(service.filteredConferences()[0].title).toBe('Angular Avancé');
  });

  it('should increment participants when places remain', () => {
    const first = service.conferences()[0];
    const initial = first.nbParticipants;
    const result = service.incrementParticipants(first.id);
    expect(result).toBe(true);
    expect(service.conferences()[0].nbParticipants).toBe(initial + 1);
  });

  it('should not increment participants when conference is full', () => {
    const fullConf = service.conferences().find((c) => c.nbParticipants === c.maxParticipants)!;
    const result = service.incrementParticipants(fullConf.id);
    expect(result).toBe(false);
  });
});
