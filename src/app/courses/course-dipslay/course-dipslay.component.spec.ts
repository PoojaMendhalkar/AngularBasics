import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseDipslayComponent } from './course-dipslay.component';

describe('CourseDipslayComponent', () => {
  let component: CourseDipslayComponent;
  let fixture: ComponentFixture<CourseDipslayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CourseDipslayComponent]
    });
    fixture = TestBed.createComponent(CourseDipslayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
