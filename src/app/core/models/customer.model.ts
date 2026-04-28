export interface Customer {
  clientId: string;
  identification: string;
  name: string;
  address: string;
  phone: string;
  status: number;
  gender: 'Masculino' | 'Femenino' | 'Otro';
  age: number;
  password?: string;
}

export interface CustomerRequestDTO {
  name: string;
  identification: string;
  gender: 'Masculino' | 'Femenino' | 'Otro';
  age: number;
  password: string;
  phone: string;
  address: string;
}

export interface PageResponse<T> {
  content: T[];
  hasNext: boolean;
  hasPrevious: boolean;
  page: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
}

export type UpdateCustomerDTO = Partial<CustomerRequestDTO> & { clientId: string };
