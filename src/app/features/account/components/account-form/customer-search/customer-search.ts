import { Component, input, output, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerSearchService } from '../../../../../core/services/customer-search.service';
import { Customer } from '../../../../../core/models/customer.model';

@Component({
  selector: 'app-customer-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-search.html',
  styleUrls: ['./customer-search.css']
})
export class CustomerSearchComponent {
  private searchService = inject(CustomerSearchService);

  selectedCustomer = input<Customer | null>(null);
  customerSelect = output<Customer | null>();

  searchTerm = signal<string>('');
  showDropdown = signal<boolean>(false);
  private debounceTimer: any;

  searchResults = computed(() => this.searchService.customers());
  isLoading = computed(() => this.searchService.loading());

  onSearchChange(term: string): void {
    this.searchTerm.set(term);

    if (this.debounceTimer) clearTimeout(this.debounceTimer);

    if (term.length >= 3) {
      this.debounceTimer = setTimeout(async () => {
        await this.searchService.searchCustomers(term);
        this.showDropdown.set(true);
      }, 400);
    } else {
      this.searchService.clearResults();
      this.showDropdown.set(false);
    }
  }

  selectCustomer(customer: Customer): void {
    this.searchTerm.set(customer.identification);
    this.customerSelect.emit(customer);
    this.showDropdown.set(false);
    this.searchService.clearResults();
  }

  clearSelection(): void {
    this.searchTerm.set('');
    this.customerSelect.emit(null);
    this.searchService.clearResults();
  }

  onBlur(): void {
    setTimeout(() => {
      this.showDropdown.set(false);
    }, 200);
  }

  onFocus(): void {
    if (this.searchTerm().length >= 3 && this.searchResults().length > 0) {
      this.showDropdown.set(true);
    }
  }
}
