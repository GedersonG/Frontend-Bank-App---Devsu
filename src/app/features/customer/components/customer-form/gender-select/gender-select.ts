import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-gender-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gender-select.html',
  styleUrls: ['./gender-select.css']
})
export class GenderSelectComponent {
  selectedGender = input<string>('Masculino');
  genderChange = output<string>();

  genderOptions = [
    { value: 'Masculino', label: 'Masculino' },
    { value: 'Femenino', label: 'Femenino' },
    { value: 'Otro', label: 'Otro' }
  ];

  onChange(value: string): void {
    this.genderChange.emit(value);
  }
}
