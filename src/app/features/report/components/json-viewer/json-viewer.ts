import { Component, input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-json-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './json-viewer.html',
  styleUrls: ['./json-viewer.css']
})
export class JsonViewerComponent {
  data = input.required<any>();
  expanded = signal<boolean>(true);

  formattedJson = computed(() => {
    return JSON.stringify(this.data(), null, 2);
  });

  highlightedJson = computed(() => {
    const json = this.formattedJson();
    return this.syntaxHighlight(json);
  });

  private syntaxHighlight(json: string): string {
    return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|\b\d+\b)/g, (match) => {
      let cls = 'json-number';
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = 'json-key';
        } else {
          cls = 'json-string';
        }
      } else if (/true|false/.test(match)) {
        cls = 'json-boolean';
      } else if (/null/.test(match)) {
        cls = 'json-null';
      }
      return `<span class="${cls}">${match}</span>`;
    });
  }

  download(): void {
    const blob = new Blob([this.formattedJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'reporte.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  copyToClipboard(): void {
    navigator.clipboard.writeText(this.formattedJson());
    alert('JSON copiado al portapapeles');
  }

  toggleExpand(): void {
    this.expanded.set(!this.expanded());
  }
}
