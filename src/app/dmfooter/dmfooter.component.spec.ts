import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { DmfooterComponent } from './dmfooter.component';

describe('DmfooterComponent', () => {
  let component: DmfooterComponent;
  let fixture: ComponentFixture<DmfooterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DmfooterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DmfooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
