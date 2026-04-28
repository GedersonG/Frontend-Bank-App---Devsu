import { CommonModule } from '@angular/common';
import { Component, input, signal, afterNextRender } from '@angular/core';
import { SafeUrlPipe } from '../../../../shared/pipes/safe-url.pipe';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule, SafeUrlPipe],
  templateUrl: './pdf-viewer.html',
  styleUrls: ['./pdf-viewer.css']
})
export class PdfViewerComponent {
  pdfData = input.required<string>();
  filename = input<string>('documento.pdf');

  showFullscreen = signal<boolean>(false);
  pdfUrl = signal<string>('');

  constructor() {
    afterNextRender(() => {
      this.generatePdfUrl();
    });
  }

  private generatePdfUrl(): void {
    const base64Data = this.pdfData();
    if (base64Data) {
      const blob = this.base64ToBlob(base64Data, 'application/pdf');
      this.pdfUrl.set(URL.createObjectURL(blob));
    }
  }

  private base64ToBlob(base64: string, contentType: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: contentType });
  }

  download(): void {
    const url = this.pdfUrl();
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.download = this.filename();
      link.click();
    }
  }

  toggleFullscreen(): void {
    this.showFullscreen.set(!this.showFullscreen());
  }

  closeFullscreen(): void {
    this.showFullscreen.set(false);
  }
}
