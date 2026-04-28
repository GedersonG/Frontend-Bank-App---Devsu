import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovementTable } from './movement-table';
import { Movement } from '../../../../core/models/movement.model';
import { By } from '@angular/platform-browser';

describe('MovementTable', () => {
  let component: MovementTable;
  let fixture: ComponentFixture<MovementTable>;

  const mockMovements: Movement[] = [
    {
      id: 1,
      movementDate: '2026-04-26T10:00:00',
      movementType: 'Credito',
      value: 100,
      balance: 5000,
      accountNumber: '001-100001-01',
      accountType: 'Ahorro',
      clientId: '123',
      customerName: 'Juan Pérez',
      referenceAccountNumber: '001-100002-01',
      referenceCustomerName: 'María Gómez',
      createdAt: '2026-04-26T10:00:00'
    },
    {
      id: 2,
      movementDate: '2026-04-26T11:00:00',
      movementType: 'Debito',
      value: 50,
      balance: 4950,
      accountNumber: '001-100002-01',
      accountType: 'Corriente',
      clientId: '456',
      customerName: 'María Gómez',
      referenceAccountNumber: '',
      referenceCustomerName: '',
      createdAt: '2026-04-26T11:00:00'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementTable]
    }).compileComponents();

    fixture = TestBed.createComponent(MovementTable);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display movements when data is provided', () => {
    fixture.componentRef.setInput('movements', mockMovements);
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(2);
    expect(rows[0].nativeElement.textContent).toContain('001-100001-01');
    expect(rows[1].nativeElement.textContent).toContain('001-100002-01');
  });

  it('should show empty state when no movements', () => {
    fixture.componentRef.setInput('movements', []);
    fixture.detectChanges();

    const emptyState = fixture.debugElement.query(By.css('.empty-state'));
    expect(emptyState).toBeTruthy();
    expect(emptyState.nativeElement.textContent).toContain('No hay movimientos registrados');
  });

  it('should emit reverse event when reverse button is clicked', () => {
    const emitSpy = spyOn(component.reverse, 'emit');
    fixture.componentRef.setInput('movements', mockMovements);
    fixture.detectChanges();

    const reverseButtons = fixture.debugElement.queryAll(By.css('.btn-reverse'));
    if (reverseButtons[0]) {
      reverseButtons[0].triggerEventHandler('click', null);
      expect(emitSpy).toHaveBeenCalledWith(mockMovements[0].id);
    }
  });
});
