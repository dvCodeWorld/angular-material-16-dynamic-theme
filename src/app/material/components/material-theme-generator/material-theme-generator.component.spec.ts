import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialThemeGeneratorComponent } from './material-theme-generator.component';

describe('MaterialThemeGeneratorComponent', () => {
  let component: MaterialThemeGeneratorComponent;
  let fixture: ComponentFixture<MaterialThemeGeneratorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaterialThemeGeneratorComponent]
    });
    fixture = TestBed.createComponent(MaterialThemeGeneratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
