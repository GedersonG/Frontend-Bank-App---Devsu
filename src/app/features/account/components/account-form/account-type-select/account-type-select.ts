import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-account-type-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './account-type-select.html',
  styleUrls: ['./account-type-select.css']
})
export class AccountTypeSelectComponent {
  selectedType = input<string>('Ahorro');
  typeChange = output<string>();

  accountTypes = [
    { value: 'Ahorro', label: 'Ahorro' },
    { value: 'Corriente', label: 'Corriente' }
  ];

  onChange(value: string): void {
    this.typeChange.emit(value);
  }
}
