/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ReimpresionTrabzabilidadComponent } from './reimpresion-trabzabilidad.component';

describe('ReimpresionTrabzabilidadComponent', () => {
  let component: ReimpresionTrabzabilidadComponent;
  let fixture: ComponentFixture<ReimpresionTrabzabilidadComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReimpresionTrabzabilidadComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReimpresionTrabzabilidadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
