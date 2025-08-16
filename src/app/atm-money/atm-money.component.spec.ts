import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtmMoneyComponent } from './atm-money.component';

describe('AtmMoneyComponent', () => {
  let component: AtmMoneyComponent;
  let fixture: ComponentFixture<AtmMoneyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AtmMoneyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AtmMoneyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
