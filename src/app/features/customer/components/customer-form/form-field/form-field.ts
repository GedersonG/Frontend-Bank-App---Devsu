import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-field.html',
  styleUrls: ['./form-field.css']
})
export class FormFieldComponent {
  label = input.required<string>();
  type = input<string>('text');
  placeholder = input<string>('');
  value = input<any>();
  error = input<string>();
  hint = input<string>();
  rows = input<number>(3);
  min = input<number>();
  max = input<number>();
  valueChange = output<any>();

  onChange(value: any): void {
    this.valueChange.emit(value);
  }
}
