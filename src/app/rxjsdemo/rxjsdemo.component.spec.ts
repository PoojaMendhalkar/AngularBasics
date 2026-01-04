import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsdemoComponent } from './rxjsdemo.component';

describe('RxjsdemoComponent', () => {
  let component: RxjsdemoComponent;
  let fixture: ComponentFixture<RxjsdemoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RxjsdemoComponent]
    });
    fixture = TestBed.createComponent(RxjsdemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
