import { Component, input, output, signal, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Account } from '../../../../core/models/account.model';
import { Customer } from '../../../../core/models/customer.model';
import { CustomerSearchComponent } from "./customer-search/customer-search";
import { AccountTypeSelectComponent } from "./account-type-select/account-type-select";
import { BalanceInputComponent } from "./balance-input/balance-input";

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSearchComponent, AccountTypeSelectComponent, BalanceInputComponent],
  templateUrl: './account-form.html',
  styleUrls: ['./account-form.css']
})
export class AccountForm {
  accountToEdit = input<Account | null>(null);
  close = output<void>();
  save = output<any>();

  formData = signal<{
    accountNumber: string;
    accountType: string;
    balance: number;
    status: number;
    dailyLimit: number;
    clientId: string;
  }>({
    accountNumber: '',
    accountType: 'Ahorro',
    balance: 0,
    status: 1,
    dailyLimit: 0,
    clientId: ''
  });

  selectedCustomer = signal<Customer | null>(null);
  errors = signal<{ [key: string]: string }>({});

  isFormValid = computed(() => {
    const currentErrors = this.errors();
    const hasErrors = Object.values(currentErrors).some(error => error !== undefined && error !== '');
    if (hasErrors) return false;

    const data = this.formData();
    const isEdit = this.accountToEdit() !== null;

    // Para edición, no es necesario clientId porque no se puede cambiar
    if (isEdit) {
      return data.accountType !== '' && data.balance >= 0;
    }

    // Para creación, clientId es requerido
    return data.accountType !== '' && data.balance >= 0 && data.clientId !== '';
  });

  constructor() {
    effect(() => {
      const account = this.accountToEdit();
      if (account) {
        // Cargar datos del account para edición
        this.formData.set({
          accountNumber: account.accountNumber,
          accountType: account.accountType,
          balance: account.balance,
          status: account.status,
          dailyLimit: (account as any).dailyLimit || 0,
          clientId: account.customerIdentification || ''
        });

        // Buscar y mostrar el cliente seleccionado (opcional)
        // Podrías buscar el cliente por identificación si lo necesitas
      } else {
        this.resetForm();
      }
    });
  }

  resetForm(): void {
    this.formData.set({
      accountNumber: '',
      accountType: 'Ahorro',
      balance: 0,
      status: 1,
      dailyLimit: 0,
      clientId: ''
    });
    this.selectedCustomer.set(null);
    this.errors.set({});
  }

  onCustomerSelected(customer: Customer | null): void {
    this.selectedCustomer.set(customer);
    this.formData.update(data => ({
      ...data,
      clientId: customer?.clientId || ''
    }));

    if (customer) {
      this.errors.update(errors => {
        const newErrors = { ...errors };
        delete newErrors['clientId'];
        return newErrors;
      });
    } else if (!customer && !this.accountToEdit()) {
      this.errors.update(errors => ({ ...errors, clientId: 'Debes seleccionar un cliente' }));
    }
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }

  onTypeChange(type: string): void {
    this.formData.update(data => ({ ...data, accountType: type }));
  }

  onBalanceChange(balance: number): void {
    this.formData.update(data => ({ ...data, balance }));

    if (balance < 0) {
      this.errors.update(errors => ({ ...errors, balance: 'El saldo no puede ser negativo' }));
    } else {
      this.errors.update(errors => {
        const newErrors = { ...errors };
        delete newErrors['balance'];
        return newErrors;
      });
    }
  }

  updateField(field: string, value: any): void {
    this.formData.update(data => ({ ...data, [field]: value }));
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      const dataToSend = { ...this.formData() };
      if (this.accountToEdit()) {
        const { clientId, ...dataWithoutClientId } = dataToSend;
        this.save.emit(dataWithoutClientId);
      } else {
        this.save.emit(dataToSend);
      }
    }
  }
}
