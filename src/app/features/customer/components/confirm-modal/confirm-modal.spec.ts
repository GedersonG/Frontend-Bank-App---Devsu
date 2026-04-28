import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmModalComponent } from './confirm-modal';
import { By } from '@angular/platform-browser';

describe('ConfirmModal', () => {
  let component: ConfirmModalComponent;
  let fixture: ComponentFixture<ConfirmModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmModalComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display title and message', () => {
    fixture.componentRef.setInput('title', 'Eliminar Cliente');
    fixture.componentRef.setInput('message', '¿Estás seguro de eliminar este cliente?');
    fixture.detectChanges();

    const titleEl = fixture.debugElement.query(By.css('.modal-body h3'));
    const messageEl = fixture.debugElement.query(By.css('.modal-body p'));

    expect(titleEl.nativeElement.textContent).toBe('Eliminar Cliente');
    expect(messageEl.nativeElement.textContent).toBe('¿Estás seguro de eliminar este cliente?');
  });

  it('should emit confirm when confirm button is clicked', () => {
    const emitSpy = spyOn(component.confirm, 'emit');
    fixture.detectChanges();

    const confirmBtn = fixture.debugElement.query(By.css('.btn-primary'));
    confirmBtn.triggerEventHandler('click', null);

    expect(emitSpy).toHaveBeenCalled();
  });

  it('should emit cancel when cancel button is clicked', () => {
    const emitSpy = spyOn(component.cancel, 'emit');
    fixture.detectChanges();

    const cancelBtn = fixture.debugElement.query(By.css('.btn-secondary'));
    cancelBtn.triggerEventHandler('click', null);

    expect(emitSpy).toHaveBeenCalled();
  });

  it('should emit cancel when close button is clicked', () => {
    const emitSpy = spyOn(component.cancel, 'emit');
    fixture.detectChanges();

    const closeBtn = fixture.debugElement.query(By.css('.close-btn'));
    closeBtn.triggerEventHandler('click', null);

    expect(emitSpy).toHaveBeenCalled();
  });

  it('should show warning icon for danger type', () => {
    fixture.componentRef.setInput('type', 'danger');
    fixture.detectChanges();

    const warningIcon = fixture.debugElement.query(By.css('.icon.warning'));
    expect(warningIcon).toBeTruthy();
  });

  it('should show info icon for info type', () => {
    fixture.componentRef.setInput('type', 'info');
    fixture.detectChanges();

    const infoIcon = fixture.debugElement.query(By.css('.icon:not(.warning)'));
    expect(infoIcon).toBeTruthy();
  });
});
