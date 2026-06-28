import { TicketStatus, type TicketStatusClasses, type TicketStatusOption } from "~/models/ticket/TicketData";

export const DEFAULT_TICKET_PAGE = 1;
export const DEFAULT_TICKET_PER_PAGE = 20;
export const TICKET_SEARCH_DEBOUNCE_MS = 500;
export const TICKET_PER_PAGE_OPTIONS = [10, 20, 50, 100] as const;

export const TICKET_STATUS_OPTIONS: TicketStatusOption[] = [
  { label: "همه", value: "" },
  { label: "در انتظار پاسخ", value: TicketStatus.AwaitingReply },
  { label: "در حال بررسی", value: TicketStatus.InReview },
  { label: "پاسخ داده شده", value: TicketStatus.Answered },
  { label: "بسته شده", value: TicketStatus.Closed },
];

export const TICKET_STATUS_CLASSES: Record<TicketStatus, TicketStatusClasses> = {
  [TicketStatus.AwaitingReply]: {
    dot: "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]",
    text: "text-amber-600 dark:text-amber-400",
  },
  [TicketStatus.InReview]: {
    dot: "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]",
    text: "text-blue-600 dark:text-blue-400",
  },
  [TicketStatus.Answered]: {
    dot: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  [TicketStatus.Closed]: {
    dot: "bg-gray-400 shadow-[0_0_8px_rgba(156,163,175,0.5)]",
    text: "text-gray-500 dark:text-gray-400",
  },
};

export const UNKNOWN_TICKET_STATUS_CLASSES: TicketStatusClasses = {
  dot: "bg-gray-300 shadow-[0_0_8px_rgba(209,213,219,0.5)]",
  text: "text-gray-500 dark:text-gray-400",
};
