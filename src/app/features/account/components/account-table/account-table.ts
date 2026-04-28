import { Component, input, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Account } from '../../../../core/models/account.model';
import { AccountService } from '../../../../core/services/account.service';

@Component({
  selector: 'app-account-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './account-table.html',
  styleUrls: ['./account-table.css']
})
export class AccountTable {
  accountService = inject(AccountService);
  accounts = input.required<Account[]>();
  edit = output<Account>();
  delete = output<string>();
}
