import { Component, output, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CreateMovementDTO } from '../../../../core/models/movement.model';
import { AccountService } from '../../../../core/services/account.service';

@Component({
  selector: 'app-movement-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movement-form.html',
  styleUrls: ['./movement-form.css']
})
export class MovementForm {
  accountService = inject(AccountService);

  close = output<void>();
  save = output<CreateMovementDTO>();

  formData = signal<CreateMovementDTO>({
    accountNumber: '',
    movementType: 'Debito',
    value: 0,
    referenceAccountNumber: ''
  });

  errors = signal<{ [key: string]: string }>({});

  // Tipos de movimiento disponibles
  movementTypes = [
    { value: 'Debito', label: 'Débito (Retiro)' },
    { value: 'Credito', label: 'Crédito (Depósito)' }
  ];

  // Computed para validar formulario
  isFormValid = computed(() => {
    const data = this.formData();
    const currentErrors = this.errors();
    const hasErrors = Object.values(currentErrors).some(error => error !== undefined && error !== '');
    if (hasErrors) return false;

    return data.accountNumber.trim() !== '' &&
           data.value > 0;
  });

  // Validar cuenta origen
  validateAccountNumber(): void {
    const value = this.formData().accountNumber;
    if (!value || value.trim() === '') {
      this.errors.update(err => ({ ...err, accountNumber: 'Debes seleccionar una cuenta origen' }));
    } else {
      this.errors.update(err => {
        const newErrors = { ...err };
        delete newErrors['accountNumber'];
        return newErrors;
      });
    }
  }

  // Validar valor
  validateValue(): void {
    const value = this.formData().value;
    if (!value || value <= 0) {
      this.errors.update(err => ({ ...err, value: 'El valor debe ser mayor a 0' }));
    } else if (value < 0.01) {
      this.errors.update(err => ({ ...err, value: 'El valor mínimo es 0.01' }));
    } else {
      this.errors.update(err => {
        const newErrors = { ...err };
        delete newErrors['value'];
        return newErrors;
      });
    }
  }

  // Validar cuenta destino (solo para transferencias)
  validateReferenceAccount(): void {
    const type = this.formData().movementType;
    const reference = this.formData().referenceAccountNumber;

    // Si es transferencia (Crédito con referencia), validar que no sea la misma cuenta
    if (type === 'Credito' && reference) {
      if (reference === this.formData().accountNumber) {
        this.errors.update(err => ({ ...err, referenceAccountNumber: 'La cuenta destino no puede ser la misma que la cuenta origen' }));
      } else {
        this.errors.update(err => {
          const newErrors = { ...err };
          delete newErrors['referenceAccountNumber'];
          return newErrors;
        });
      }
    } else {
      this.errors.update(err => {
        const newErrors = { ...err };
        delete newErrors['referenceAccountNumber'];
        return newErrors;
      });
    }
  }

  updateField(field: string, value: any): void {
    this.formData.update(data => ({ ...data, [field]: value }));

    switch(field) {
      case 'accountNumber': this.validateAccountNumber(); break;
      case 'value': this.validateValue(); break;
      case 'referenceAccountNumber': this.validateReferenceAccount(); break;
      case 'movementType':
        // Si cambia el tipo, re-validar la cuenta destino
        this.validateReferenceAccount();
        break;
    }
  }

  onSubmit(): void {
    this.validateAccountNumber();
    this.validateValue();
    this.validateReferenceAccount();

    if (this.isFormValid()) {
      const data = this.formData();
      // Limpiar referencia si está vacía
      if (!data.referenceAccountNumber) {
        const { referenceAccountNumber, ...cleanData } = data;
        this.save.emit(cleanData as CreateMovementDTO);
      } else {
        this.save.emit(data);
      }
    }
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
