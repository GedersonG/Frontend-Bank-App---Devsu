import { Component, input, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movement } from '../../../../core/models/movement.model';
import { MovementService } from '../../../../core/services/movement.service';

@Component({
  selector: 'app-movement-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movement-table.html',
  styleUrls: ['./movement-table.css']
})
export class MovementTable {
  private movementService = inject(MovementService);
  movements = input.required<Movement[]>();
  reverse = output<number>();

  canReverse(movement: Movement): boolean {
    return this.movementService.canReverse(movement);
  }

  getReverseTooltip(movement: Movement): string {
    return this.movementService.getReverseTooltip(movement);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString('es-CO');
  }

  formatMoney(value: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  }
}
