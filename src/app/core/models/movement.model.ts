export interface Movement {
  id: number;
  movementDate: string;
  movementType: 'Credito' | 'Debito';
  value: number;
  balance: number;
  accountNumber: string;
  accountType: string;
  clientId: string;
  customerName: string;
  referenceAccountNumber: string;
  referenceCustomerName: string;
  createdAt: string;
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

export interface MovementRequest {
  page: number;
  pageSize: number;
  accountNumber?: string;
  startDate?: string;
  endDate?: string;
}

export interface CreateMovementDTO {
  accountNumber: string;
  movementType: 'Credito' | 'Debito';
  value: number;
  referenceAccountNumber?: string;
}
