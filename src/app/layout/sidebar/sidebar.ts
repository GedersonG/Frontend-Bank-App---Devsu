import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class Sidebar {
  activeView = input.required<string>();
  viewChange = output<string>();

  menuItems = [
    { id: 'customers', label: 'Clientes', icon: '👥' },
    { id: 'accounts', label: 'Cuentas', icon: '💰' },
    { id: 'movements', label: 'Movimientos', icon: '📊' },
    { id: 'reports', label: 'Reportes', icon: '📈' }
  ];

  onSelectItem(id: string): void {
    this.viewChange.emit(id);
  }
}
