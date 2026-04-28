import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Customer } from '../../../../core/models/customer.model';

@Component({
  selector: 'app-customer-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-table.html',
  styleUrls: ['./customer-table.css']
})
export class CustomerTable {
  customers = input.required<Customer[]>();
  edit = output<Customer>();
  delete = output<string>();
}
