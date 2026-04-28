import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account.service';
import { Pagination } from '../customer/components/pagination/pagination';
import { ConfirmModalComponent } from '../customer/components/confirm-modal/confirm-modal';
import { AccountTable } from './components/account-table/account-table';
import { AccountForm } from "./components/account-form/account-form";

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, FormsModule, AccountTable, Pagination, ConfirmModalComponent, AccountForm],
  templateUrl: './account.html',
  styleUrls: ['./account.css']
})
export class Account {
  accountService = inject(AccountService);

  showForm = signal<boolean>(false);
  showDeleteModal = signal<boolean>(false);
  accountToEdit = signal<any>(null);
  accountToDelete = signal<string | null>(null);

  accountNumberFilter = signal<string>('');
  accountTypeFilter = signal<string>('');
  customerIdentificationFilter = signal<string>('');

  private debounceTimer: any;

  onFilterChange(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(async () => {
      await this.accountService.updateFilters(
        this.accountNumberFilter(),
        this.accountTypeFilter(),
        this.customerIdentificationFilter()
      );
    }, 500);
  }

  async clearFilters(): Promise<void> {
    this.accountNumberFilter.set('');
    this.accountTypeFilter.set('');
    this.customerIdentificationFilter.set('');
    await this.accountService.clearFilters();
  }

  openForm(): void {
    this.accountToEdit.set(null);
    this.showForm.set(true);
  }

  editAccount(account: any): void {
    this.accountToEdit.set(account);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.accountToEdit.set(null);
  }

  async saveAccount(accountData: any): Promise<void> {
    try {
      if (accountData.accountNumber) {
        // Es edición - obtener cuenta original
        const originalAccount = this.accountService.accounts().find(
          a => a.accountNumber === accountData.accountNumber
        );
        if (originalAccount) {
          this.accountService.updateAccount(
            accountData.accountNumber,
            originalAccount,
            accountData
          ).subscribe();
        }
      } else {
        // Es creación
        this.accountService.createAccount(accountData).subscribe();
      }
      this.closeForm();
    } catch (error) {
      console.error('Error saving account:', error);
    }
  }

  confirmDelete(accountNumber: string): void {
    this.accountToDelete.set(accountNumber);
    this.showDeleteModal.set(true);
  }

  deleteAccount(): void {
    const accountNumber = this.accountToDelete();
    if (accountNumber) {
      this.accountService.deleteAccount(accountNumber).subscribe({
        next: () => {
          this.showDeleteModal.set(false);
          this.accountToDelete.set(null);
        },
        error: (error) => {
          console.error('Error deleting account:', error);
        }
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteModal.set(false);
    this.accountToDelete.set(null);
  }

  async changePage(page: number): Promise<void> {
    await this.accountService.changePage(page);
  }
}
