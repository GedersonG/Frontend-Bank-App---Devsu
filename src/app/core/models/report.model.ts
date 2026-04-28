export interface MovementReport {
  id: number;
  movementDate: string;
  movementType: 'Credito' | 'Debito';
  value: number;
  balance: number;
  accountNumber: string;
  accountType: string;
  clientId: string;
  customerName: string;
  referenceAccountNumber: string | null;
  referenceCustomerName: string | null;
  createdAt: string;
}

export interface AccountReport {
  accountNumber: string;
  accountType: string;
  currentBalance: number;
  totalDebits: number;
  totalCredits: number;
  totalMovements: number;
  movements: MovementReport[];
}

export interface ReportResponse {
  clientId: string;
  customerName: string;
  customerIdentification: string;
  startDate: string;
  endDate: string;
  accounts: AccountReport[];
  grandTotalDebits: number;
  grandTotalCredits: number;
}

export interface PdfResponse {
  filename: string;
  data: string;
  contentType: string;
}

export interface ReportRequest {
  clientId: string;
  startDate: string;
  endDate: string;
}
