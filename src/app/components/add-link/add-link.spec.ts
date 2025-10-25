import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLink } from './add-link';

describe('AddLink', () => {
  let component: AddLink;
  let fixture: ComponentFixture<AddLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddLink]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddLink);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
