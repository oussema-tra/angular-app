import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Notications } from './notifications';

describe('Notications', () => {
  let component: Notications;
  let fixture: ComponentFixture<Notications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Notications],
    }).compileComponents();

    fixture = TestBed.createComponent(Notications);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
