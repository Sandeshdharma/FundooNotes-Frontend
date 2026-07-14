import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditLabelsDialog } from './edit-labels-dialog';

describe('EditLabelsDialog', () => {
  let component: EditLabelsDialog;
  let fixture: ComponentFixture<EditLabelsDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditLabelsDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(EditLabelsDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
