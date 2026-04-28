import { Component, inject, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { TopMenu } from './layout/top-menu/top-menu';
import { Sidebar } from './layout/sidebar/sidebar';
import { Customer } from './features/customer/customer';
import { Account } from './features/account/account';
import { Movement } from './features/movement/movement';
import { Report } from './features/report/report';
import { NotificationComponent } from './shared/components/notification/notification';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TopMenu, Sidebar, Customer, Account, Movement, Report, NotificationComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  private router = inject(Router);
  activeView = signal<string>('customers');

  constructor() {
  // Forzar customers al inicio
  this.activeView.set('customers');
  this.router.navigate(['/clientes']);

  // Leer la ruta actual al iniciar
  this.updateActiveViewFromUrl(this.router.url);

  // Escuchar cambios de ruta
  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd)
  ).subscribe((event: NavigationEnd) => {
    this.updateActiveViewFromUrl(event.url);
  });
}

  private updateActiveViewFromUrl(url: string): void {
    if (url.includes('/clientes')) {
      this.activeView.set('customers');
    } else if (url.includes('/cuentas')) {
      this.activeView.set('accounts');
    } else if (url.includes('/movimientos')) {
      this.activeView.set('movements');
    } else if (url.includes('/reportes')) {
      this.activeView.set('reports');
    } else {
      this.activeView.set('customers');
    }
  }

  changeView(view: string): void {
    this.activeView.set(view);
    switch (view) {
      case 'customers':
        this.router.navigate(['/clientes']);
        break;
      case 'accounts':
        this.router.navigate(['/cuentas']);
        break;
      case 'movements':
        this.router.navigate(['/movimientos']);
        break;
      case 'reports':
        this.router.navigate(['/reportes']);
        break;
    }
  }
}
