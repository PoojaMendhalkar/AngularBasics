import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignaldemoComponent } from './signaldemo.component';

describe('SignaldemoComponent', () => {
  let component: SignaldemoComponent;
  let fixture: ComponentFixture<SignaldemoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SignaldemoComponent]
    });
    fixture = TestBed.createComponent(SignaldemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
