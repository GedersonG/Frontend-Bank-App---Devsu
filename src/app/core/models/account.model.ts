export interface Account {
  accountId: string;
  accountNumber: string;
  accountType: 'Ahorros' | 'Corriente';
  customerIdentification: string;
  customerName?: string;
  balance: number;
  status: number;
  createdAt: Date;
}

export interface AccountRequest {
  page: number;
  pageSize: number;
  accountNumber?: string;
  accountType?: string;
  customerIdentification?: string;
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

export interface CreateAccountDTO {
  accountNumber: string;
  accountType: 'Ahorros' | 'Corriente';
  customerIdentification: string;
  initialBalance: number;
}

export interface UpdateAccountDTO {
  accountNumber?: string;
  accountType?: 'Ahorros' | 'Corriente';
  customerIdentification?: string;
  balance?: number;
  status?: number;
}
