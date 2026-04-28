import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../core/services/customer.service';
import { CustomerTable } from './components/customer-table/customer-table';
import { CustomerForm } from './components/customer-form/customer-form';
import { Pagination } from './components/pagination/pagination';
import { ConfirmModalComponent } from './components/confirm-modal/confirm-modal';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    CustomerTable, CustomerForm, Pagination,
    ConfirmModalComponent
  ],
  templateUrl: './customer.html',
  styleUrls: ['./customer.css']
})
export class Customer {
  customerService = inject(CustomerService);

  showForm = signal<boolean>(false);
  showDeleteModal = signal<boolean>(false);
  customerToEdit = signal<any>(null);
  customerToDelete = signal<string | null>(null);

  identificationFilter = signal<string>('');
  nameFilter = signal<string>('');
  private debounceTimer: any;

  onIdentificationSearch(identification: string): void {
    this.identificationFilter.set(identification || '');
    this.triggerDebouncedSearch();
  }

  onNameSearch(name: string): void {
    this.nameFilter.set(name || '');
    this.triggerDebouncedSearch();
  }

  private triggerDebouncedSearch(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(async () => {
      await this.customerService.updateFilters(
        this.identificationFilter() || '',
        this.nameFilter() || ''
      );
    }, 500);
  }

  async onSearchEnter(): Promise<void> {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    await this.customerService.updateFilters(
      this.identificationFilter() || '',
      this.nameFilter() || ''
    );
  }

  async clearFilters(): Promise<void> {
    this.identificationFilter.set('');
    this.nameFilter.set('');
    await this.customerService.updateFilters('', '');
  }

  openForm(): void {
    this.customerToEdit.set(null);
    this.showForm.set(true);
  }

  editCustomer(customer: any): void {
    this.customerToEdit.set(customer);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.customerToEdit.set(null);
  }

  saveCustomer(customerData: any): void {
    if (customerData.clientId) {
      // Edición
      const { clientId, isEdit, original, ...changes } = customerData;
      this.customerService.updateCustomer(clientId, changes).subscribe({
        next: () => this.closeForm(),
        error: (error) => console.error('Error:', error)
      });
    } else {
      // Creación
      this.customerService.createCustomer(customerData).subscribe({
        next: () => this.closeForm(),
        error: (error) => console.error('Error:', error)
      });
    }
  }

  confirmDelete(clientId: string): void {
    this.customerToDelete.set(clientId);
    this.showDeleteModal.set(true);
  }

  async deleteCustomer(): Promise<void> {
    const clientId = this.customerToDelete();
    if (clientId) {
      try {
        await this.customerService.deleteCustomer(clientId);
        this.showDeleteModal.set(false);
        this.customerToDelete.set(null);
      } catch (error) {
        console.error('Error deleting customer:', error);
      }
    }
  }

  cancelDelete(): void {
    this.showDeleteModal.set(false);
    this.customerToDelete.set(null);
  }

  async changePage(page: number): Promise<void> {
    await this.customerService.changePage(page);
  }
}
