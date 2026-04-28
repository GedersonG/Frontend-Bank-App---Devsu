import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { CustomerForm } from './customer-form';
import { By } from '@angular/platform-browser';

describe('CustomerForm', () => {
  let component: CustomerForm;
  let fixture: ComponentFixture<CustomerForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, CustomerForm]
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate name as required', () => {
    component.updateField('name', '');
    expect(component.errors()['name']).toBe('El nombre es requerido');
  });

  it('should validate identification as required', () => {
    component.updateField('identification', '');
    expect(component.errors()['identification']).toBe('La identificación es requerida');
  });

  it('should validate identification as only numbers', () => {
    component.updateField('identification', 'abc123');
    expect(component.errors()['identification']).toBe('Solo números');
  });

  it('should validate age minimum', () => {
    component.updateField('age', 10);
    expect(component.errors()['age']).toBe('Debes tener al menos 14 años');
  });

  it('should validate phone as required', () => {
    component.updateField('phone', '');
    expect(component.errors()['phone']).toBe('El teléfono es requerido');
  });

  it('should validate address as required', () => {
    component.updateField('address', '');
    expect(component.errors()['address']).toBe('La dirección es requerida');
  });

  it('should validate password length', () => {
    component.updateField('password', '123');
    expect(component.errors()['password']).toBe('Mínimo 8 caracteres');

    component.updateField('password', 'password123');
    expect(component.errors()['password']).toBeUndefined();
  });

  it('should emit save when form is valid', () => {
    const emitSpy = spyOn(component.save, 'emit');

    component.updateField('name', 'John Doe');
    component.updateField('identification', '123456789');
    component.updateField('age', 25);
    component.updateField('phone', '3136303782');
    component.updateField('address', 'Calle 123');
    component.updateField('password', 'password123');

    component.onSubmit();

    expect(emitSpy).toHaveBeenCalled();
  });
});
