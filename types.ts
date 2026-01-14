
export enum ProductType {
  GENERAL = 'GENERAL',
  PACKAGE = 'PACKAGE',
  TICKET = 'TICKET',
  VIRTUAL = 'VIRTUAL'
}

export enum RegistrationStep {
  TYPE_SELECT = 'TYPE_SELECT',
  BASIC_INFO = 'BASIC_INFO',
  TICKET_PRICE = 'TICKET_PRICE',
  OTHER_OPTIONS = 'OTHER_OPTIONS'
}

export type PeriodSubType = 'UNLIMITED' | 'LIMITED';
export type DateTimeSubType = 'DATETIME_LIMIT' | 'TICKET_LIMIT';

export interface ProductFormData {
  type: ProductType;
  pgUsage: boolean;
  dateType: 'DATE' | 'PERIOD';
  maxQuantityType: 'UNLIMITED' | 'LIMITED';
  ticketPrintType: 'PAPER' | 'RECEIPT' | 'WRISTBAND';
  securityCodeUsage: boolean;
}

export type MenuCategory = 'BASIC' | 'ADMIN' | 'MEMBER' | 'TRAVEL' | 'PRODUCT' | 'RESERVATION' | 'DISCOUNT' | 'ADDITIONAL' | 'EXHIBITION' | 'BOOKING' | 'COUPON' | 'INSPECTION' | 'REPORT' | 'SYSTEM';
