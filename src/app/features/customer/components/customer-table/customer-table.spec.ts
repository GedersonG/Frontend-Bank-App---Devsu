import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerTable } from './customer-table';
import { Customer } from '../../../../core/models/customer.model';
import { By } from '@angular/platform-browser';
import { DatePipe } from '@angular/common';

describe('CustomerTable', () => {
  let component: CustomerTable;
  let fixture: ComponentFixture<CustomerTable>;

  const mockCustomers: Customer[] = [
    {
      clientId: '1',
      name: 'Juan Pérez',
      identification: '123456789',
      phone: '3136303782',
      address: 'Calle 123',
      status: 1,
      gender: 'Masculino',
      age: 30
    },
    {
      clientId: '2',
      name: 'María Gómez',
      identification: '987654321',
      phone: '3136303783',
      address: 'Carrera 45',
      status: 0,
      gender: 'Femenino',
      age: 25
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerTable, DatePipe]
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerTable);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display customers when data is provided', () => {
    fixture.componentRef.setInput('customers', mockCustomers);
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(2);
    expect(rows[0].nativeElement.textContent).toContain('Juan Pérez');
    expect(rows[1].nativeElement.textContent).toContain('María Gómez');
  });

  it('should show empty state when no customers', () => {
    fixture.componentRef.setInput('customers', []);
    fixture.detectChanges();

    const emptyState = fixture.debugElement.query(By.css('.empty-state'));
    expect(emptyState).toBeTruthy();
    expect(emptyState.nativeElement.textContent).toContain('No hay clientes registrados');
  });

  it('should emit edit event when edit button is clicked', () => {
    const emitSpy = spyOn(component.edit, 'emit');
    fixture.componentRef.setInput('customers', mockCustomers);
    fixture.detectChanges();

    const editButtons = fixture.debugElement.queryAll(By.css('.btn-edit'));
    editButtons[0].triggerEventHandler('click', null);

    expect(emitSpy).toHaveBeenCalledWith(mockCustomers[0]);
  });

  it('should emit delete event when delete button is clicked', () => {
    const emitSpy = spyOn(component.delete, 'emit');
    fixture.componentRef.setInput('customers', mockCustomers);
    fixture.detectChanges();

    const deleteButtons = fixture.debugElement.queryAll(By.css('.btn-delete'));
    deleteButtons[0].triggerEventHandler('click', null);

    expect(emitSpy).toHaveBeenCalledWith(mockCustomers[0].clientId);
  });

  it('should display status badge correctly', () => {
    fixture.componentRef.setInput('customers', mockCustomers);
    fixture.detectChanges();

    const statusBadges = fixture.debugElement.queryAll(By.css('.status-badge'));
    expect(statusBadges[0].nativeElement.textContent).toContain('Activo');
    expect(statusBadges[0].classes['status-active']).toBeTrue();
    expect(statusBadges[1].nativeElement.textContent).toContain('Inactivo');
    expect(statusBadges[1].classes['status-inactive']).toBeTrue();
  });
});
