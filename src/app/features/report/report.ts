import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../core/services/report.service';
import { CustomerSearchService } from '../../core/services/customer-search.service';
import { PdfViewerComponent } from './components/pdf-viewer/pdf-viewer';
import { JsonViewerComponent } from './components/json-viewer/json-viewer';
import { ReportResponse } from '../../core/models/report.model';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule, FormsModule, PdfViewerComponent, JsonViewerComponent],
  templateUrl: './report.html',
  styleUrls: ['./report.css']
})
export class Report {
  private reportService = inject(ReportService);
  private customerSearchService = inject(CustomerSearchService);

  // Filtros
  clientId = signal<string>('');
  clientName = signal<string>('');
  startDate = signal<string>('');
  endDate = signal<string>('');

  // Estado
  loadingPdf = signal<boolean>(false);
  loadingJson = signal<boolean>(false);
  pdfData = signal<string | null>(null);
  jsonData = signal<ReportResponse | null>(null);
  pdfFilename = signal<string>('');

  // Errores
  clientError = signal<string>('');
  dateError = signal<string>('');

  // Búsqueda de clientes
  searchTerm = signal<string>('');
  searchResults = signal<any[]>([]);
  showDropdown = signal<boolean>(false);
  private debounceTimer: any;

  onClientSearch(term: string): void {
    this.searchTerm.set(term);

    if (this.debounceTimer) clearTimeout(this.debounceTimer);

    if (term.length >= 3) {
      this.debounceTimer = setTimeout(async () => {
        const results = await this.customerSearchService.searchCustomers(term);
        this.searchResults.set(results);
        this.showDropdown.set(true);
      }, 400);
    } else {
      this.searchResults.set([]);
      this.showDropdown.set(false);
    }
  }

  selectClient(client: any): void {
    this.clientId.set(client.clientId);
    this.clientName.set(client.name);
    this.searchTerm.set(client.name);
    this.showDropdown.set(false);
    this.clientError.set('');
  }

  validateDates(): void {
    const start = this.startDate();
    const end = this.endDate();

    if (start && end && new Date(end) < new Date(start)) {
      this.dateError.set('La fecha final no puede ser menor a la fecha inicial');
    } else {
      this.dateError.set('');
    }
  }

  canGenerate(): boolean {
    return this.clientId() !== '' &&
      this.startDate() !== '' &&
      this.endDate() !== '' &&
      !this.dateError();
  }

  generatePdf(): void {
    if (!this.canGenerate()) return;

    this.loadingPdf.set(true);
    this.pdfData.set(null);

    const request = {
      clientId: this.clientId(),
      startDate: `${this.startDate()}T00:00:00`,
      endDate: `${this.endDate()}T23:59:59`
    };

    this.reportService.getPdfReport(request).subscribe({
      next: (response) => {
        console.log('Respuesta PDF:', response);
        this.pdfData.set(response.data);
        this.pdfFilename.set(response.filename);
        this.loadingPdf.set(false);  // ← Debe estar aquí
      },
      error: (error) => {
        console.error('Error PDF:', error);
        this.loadingPdf.set(false);
      }
    });
  }

  generateJson(): void {
    if (!this.canGenerate()) return;

    this.loadingJson.set(true);
    this.jsonData.set(null);

    const request = {
      clientId: this.clientId(),
      startDate: `${this.startDate()}T00:00:00`,
      endDate: `${this.endDate()}T23:59:59`
    };

    this.reportService.getJsonReport(request).subscribe({
      next: (response) => {
        this.jsonData.set(response);
        this.loadingJson.set(false);
      },
      error: () => {
        this.loadingJson.set(false);
      }
    });
  }

  clearResults(): void {
    this.pdfData.set(null);
    this.jsonData.set(null);
  }

  onBlur(): void {
    setTimeout(() => {
      this.showDropdown.set(false);
    }, 200);
  }
}
