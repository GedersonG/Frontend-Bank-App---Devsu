import { Component, input, output, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Customer, CustomerRequestDTO } from '../../../../core/models/customer.model';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-form.html',
  styleUrls: ['./customer-form.css']
})
export class CustomerForm {
  customerToEdit = input<Customer | null>(null);
  close = output<void>();
  save = output<CustomerRequestDTO | any>();

  formData = signal<CustomerRequestDTO & { status?: number }>({
    name: '',
    identification: '',
    gender: 'Masculino',
    age: 0,
    password: '',
    phone: '',
    address: '',
    status: 1
  });

  errors = signal<{ [key: string]: string }>({});

  genders = [
    { value: 'Masculino', label: 'Masculino' },
    { value: 'Femenino', label: 'Femenino' },
    { value: 'Otro', label: 'Otro' }
  ];

  isFormValid = computed(() => {
    const currentErrors = this.errors();
    const currentData = this.formData();
    const isEdit = this.customerToEdit() !== null;

    const hasErrors = Object.values(currentErrors).some(error => error !== undefined && error !== '');
    if (hasErrors) return false;

    // Validar campos requeridos
    const isValid =
      currentData.name.trim() !== '' &&
      currentData.identification.trim() !== '' &&
      currentData.age >= 14 &&
      currentData.phone.trim() !== '' &&
      currentData.address.trim() !== '';

    if (!isValid) return false;

    // Validar contraseña solo si es nuevo o si se ingresó algo en edición
    if (!isEdit) {
      return currentData.password.length >= 8;
    }

    // En edición, si se ingresó contraseña, validar longitud
    if (currentData.password && currentData.password.length < 8) {
      return false;
    }

    return true;
  });

  constructor() {
    effect(() => {
      const customer = this.customerToEdit();
      if (customer) {
        this.formData.set({
          name: customer.name,
          identification: customer.identification,
          gender: customer.gender,
          age: customer.age,
          password: '',
          phone: customer.phone,
          address: customer.address,
          status: customer.status
        });
        this.errors.set({});
      } else {
        this.resetForm();
      }
    });
  }

  resetForm(): void {
    this.formData.set({
      name: '',
      identification: '',
      gender: 'Masculino',
      age: 0,
      password: '',
      phone: '',
      address: '',
      status: 1
    });
    this.errors.set({});
  }

  validateField(field: string, value: any): void {
    const isEdit = this.customerToEdit() !== null;
    let error: string | undefined;

    switch (field) {
      case 'name':
        if (!value?.trim()) error = 'El nombre es requerido';
        else if (value.length < 3) error = 'Mínimo 3 caracteres';
        else if (value.length > 100) error = 'Máximo 100 caracteres';
        break;

      case 'identification':
        if (!value?.trim()) error = 'La identificación es requerida';
        else if (!/^\d+$/.test(value)) error = 'Solo números';
        else if (value.length > 50) error = 'Máximo 50 caracteres';
        break;

      case 'age':
        if (!value || value < 14) error = 'Debes tener al menos 14 años';
        else if (value > 150) error = 'Edad no válida';
        break;

      case 'password':
        if (!isEdit && !value) error = 'La contraseña es requerida';
        else if (value && value.length < 8) error = 'Mínimo 8 caracteres';
        break;

      case 'phone':
        if (!value?.trim()) error = 'El teléfono es requerido';
        else if (!/^[0-9+\-\s]{7,20}$/.test(value)) error = 'Formato inválido';
        break;

      case 'address':
        if (!value?.trim()) error = 'La dirección es requerida';
        else if (value.length > 255) error = 'Máximo 255 caracteres';
        break;
    }

    if (error) {
      this.errors.update(errors => ({ ...errors, [field]: error }));
    } else {
      this.errors.update(errors => {
        const newErrors = { ...errors };
        delete newErrors[field];
        return newErrors;
      });
    }
  }

  updateField(field: string, value: any): void {
    this.formData.update(data => ({ ...data, [field]: value }));
    this.validateField(field, value);
  }

  onSubmit(): void {

    const currentData = this.formData();
    const isEdit = this.customerToEdit() !== null;

    if (isEdit) {
      const changes: any = {};
      const original = this.customerToEdit()!;

      if (currentData.name !== original.name) changes.name = currentData.name;
      if (currentData.identification !== original.identification) changes.identification = currentData.identification;
      if (currentData.gender !== original.gender) changes.gender = currentData.gender;
      if (currentData.age !== original.age) changes.age = currentData.age;
      if (currentData.phone !== original.phone) changes.phone = currentData.phone;
      if (currentData.address !== original.address) changes.address = currentData.address;
      if (currentData.password && currentData.password !== '') changes.password = currentData.password;
      if (currentData.status !== undefined && currentData.status !== original.status) changes.status = currentData.status;

      if (Object.keys(changes).length > 0) {
        this.save.emit({ ...changes, clientId: original.clientId, isEdit: true, original });
      } else {
        this.errors.update(errors => ({ ...errors, submit: 'No se detectaron cambios' }));
        setTimeout(() => {
          this.errors.update(errors => {
            const newErrors = { ...errors };
            delete newErrors['submit'];
            return newErrors;
          });
        }, 3000);
      }
    } else {
      this.save.emit(currentData);
    }
  }

  // Manejar cierre del modal - solo si el click es directamente en el overlay
  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
