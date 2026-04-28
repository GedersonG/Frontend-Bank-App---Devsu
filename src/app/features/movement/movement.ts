import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovementService } from '../../core/services/movement.service';
import { MovementTable } from './components/movement-table/movement-table';
import { MovementForm } from './components/movement-form/movement-form';
import { Pagination } from '../customer/components/pagination/pagination';

@Component({
  selector: 'app-movement',
  standalone: true,
  imports: [CommonModule, FormsModule, MovementTable, MovementForm, Pagination],
  templateUrl: './movement.html',
  styleUrls: ['./movement.css']
})
export class Movement {
  movementService = inject(MovementService);

  showForm = signal<boolean>(false);
  accountNumberFilter = signal<string>('');
  startDateDisplay = signal<string>('');
  endDateDisplay = signal<string>('');
  dateError = signal<string>('');

  private startDateFilter = signal<string>('');
  private endDateFilter = signal<string>('');
  private debounceTimer: any;

  onStartDateChange(date: string): void {
    this.startDateDisplay.set(date);
    this.startDateFilter.set(date ? `${date}T00:00:00` : '');
    this.validateDates();
    this.triggerFilterChange();
  }

  onEndDateChange(date: string): void {
    this.endDateDisplay.set(date);
    this.endDateFilter.set(date ? `${date}T23:59:59` : '');
    this.validateDates();
    this.triggerFilterChange();
  }

  validateDates(): void {
    const start = this.startDateFilter();
    const end = this.endDateFilter();
    this.dateError.set(start && end && new Date(end) < new Date(start)
      ? 'La fecha final no puede ser menor a la fecha inicial'
      : '');
  }

  private triggerFilterChange(): void {
    if (this.dateError()) return;
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.movementService.updateFilters(
        this.accountNumberFilter(),
        this.startDateFilter(),
        this.endDateFilter()
      );
    }, 500);
  }

  onAccountNumberChange(): void {
    this.triggerFilterChange();
  }

  clearFilters(): void {
    this.accountNumberFilter.set('');
    this.startDateDisplay.set('');
    this.endDateDisplay.set('');
    this.startDateFilter.set('');
    this.endDateFilter.set('');
    this.dateError.set('');
    this.movementService.clearFilters();
  }

  openForm(): void {
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
  }

  saveMovement(movementData: any): void {
    this.movementService.createMovement(movementData).subscribe({
      next: () => this.closeForm(),
      error: (error) => console.error('Error:', error)
    });
  }

  reverseMovement(movementId: number): void {
    this.movementService.reverseMovement(movementId).subscribe({
      error: (error) => console.error('Error:', error)
    });
  }

  changePage(page: number): void {
    this.movementService.changePage(page);
  }
}
