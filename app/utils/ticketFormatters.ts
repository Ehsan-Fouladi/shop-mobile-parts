import type { Ticket, TicketStatus, TicketStatusClasses } from "~/models/ticket/TicketData";

export function getTicketStatusLabel(status: number) {
  return TICKET_STATUS_OPTIONS.find((option) => option.value === status)?.label || "نامشخص";
}

export function getTicketStatusClasses(status: number): TicketStatusClasses {
  return TICKET_STATUS_CLASSES[status as TicketStatus] || UNKNOWN_TICKET_STATUS_CLASSES;
}

export function formatTicketDate(value: string) {
  if (!value || value === "-") {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getTicketUpdatedAt(ticket: Ticket) {
  return ticket.persianModifiedDateTime && ticket.persianModifiedDateTime !== "ثبت نشده"
    ? ticket.persianModifiedDateTime
    : ticket.persianCreateDate;
}
