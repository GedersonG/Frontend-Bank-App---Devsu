import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-balance-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './balance-input.html',
  styleUrls: ['./balance-input.css']
})
export class BalanceInputComponent {
  balance = input<number>(0);
  balanceChange = output<number>();

  onChange(value: number): void {
    this.balanceChange.emit(value || 0);
  }
}
