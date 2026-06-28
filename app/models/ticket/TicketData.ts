import type { ApiResponse } from "~/models/ApiResponse";

export enum TicketStatus {
  AwaitingReply = 9,
  InReview = 10,
  Answered = 11,
  Closed = 12,
}

export type TicketStatusFilter = TicketStatus | "";

export interface Ticket {
  id: number;
  title: string;
  description: string;
  fkDepartmentId: number;
  departmentTitle: string;
  fkOrderId: number;
  fkPriorityId: number;
  fkRegisterPersonId: number;
  fkStatusId: TicketStatus | number;
  statusTitle: string;
  isActive: boolean;
  isTrashed: boolean;
  messages: unknown[];
  createDateTime: string;
  modifiedDateTime: string;
  persianCreateDate: string;
  persianModifiedDateTime: string;
}

export interface TicketLoadOption {
  Page: number;
  PerPage: number;
  Search?: string;
  Id?: number;
  Status?: TicketStatus | number;
}

export interface TicketListResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  items: Ticket[];
}

export type UserTicketsResponse = ApiResponse<TicketListResponse>;

export interface TicketStatusOption {
  label: string;
  value: TicketStatusFilter;
}

export interface TicketStatusClasses {
  dot: string;
  text: string;
}
