import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountTable } from './account-table';
import { Account } from '../../../../core/models/account.model';
import { By } from '@angular/platform-browser';

describe('AccountTable', () => {
  let component: AccountTable;
  let fixture: ComponentFixture<AccountTable>;

  const mockAccounts: Account[] = [
    {
      accountId: '1',
      accountNumber: '001-100001-01',
      accountType: 'Ahorros',
      customerIdentification: '123456',
      balance: 5000,
      status: 1,
      createdAt: new Date('2026-04-26')
    },
    {
      accountId: '2',
      accountNumber: '001-100002-01',
      accountType: 'Corriente',
      customerIdentification: '789012',
      balance: 10000,
      status: 0,
      createdAt: new Date('2026-04-25')
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountTable]
    }).compileComponents();

    fixture = TestBed.createComponent(AccountTable);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display accounts when data is provided', () => {
    fixture.componentRef.setInput('accounts', mockAccounts);
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(2);
    expect(rows[0].nativeElement.textContent).toContain('001-100001-01');
    expect(rows[1].nativeElement.textContent).toContain('001-100002-01');
  });

  it('should show empty state when no accounts', () => {
    fixture.componentRef.setInput('accounts', []);
    fixture.detectChanges();

    const emptyState = fixture.debugElement.query(By.css('.empty-state'));
    expect(emptyState).toBeTruthy();
    expect(emptyState.nativeElement.textContent).toContain('No hay cuentas registradas');
  });

  it('should emit edit event when edit button is clicked', () => {
    const emitSpy = spyOn(component.edit, 'emit');
    fixture.componentRef.setInput('accounts', mockAccounts);
    fixture.detectChanges();

    const editButtons = fixture.debugElement.queryAll(By.css('.btn-edit'));
    editButtons[0].triggerEventHandler('click', null);

    expect(emitSpy).toHaveBeenCalledWith(mockAccounts[0]);
  });

  it('should emit delete event when delete button is clicked', () => {
    const emitSpy = spyOn(component.delete, 'emit');
    fixture.componentRef.setInput('accounts', mockAccounts);
    fixture.detectChanges();

    const deleteButtons = fixture.debugElement.queryAll(By.css('.btn-delete'));
    deleteButtons[0].triggerEventHandler('click', null);

    // ✅ El evento DELETE emite el accountNumber, NO el accountId
    expect(emitSpy).toHaveBeenCalledWith(mockAccounts[0].accountNumber);
  });
});
