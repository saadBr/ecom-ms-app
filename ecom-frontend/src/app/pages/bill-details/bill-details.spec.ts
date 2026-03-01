import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillDetailsComponent } from './bill-details';

describe('BillDetails', () => {
  let component: BillDetailsComponent;
  let fixture: ComponentFixture<BillDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillDetailsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BillDetailsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
