import type { TicketListResponse, TicketLoadOption } from "~/models/ticket/TicketData";
import { FetchApi } from "~/utils/FetchApi";

export const getUserTickets = (options: TicketLoadOption) => {
  return FetchApi<TicketListResponse>("/Ticket/user-tickets", {
    query: {
      Page: options.Page,
      PerPage: options.PerPage,
      ...(options.Id ? { Id: options.Id } : {}),
      ...(options.Status ? { Status: options.Status } : {}),
    },
  });
};

export const searchUserTickets = (options: TicketLoadOption) => {
  return FetchApi<TicketListResponse>("/Ticket/user-tickets", {
    query: {
      Page: options.Page,
      PerPage: options.PerPage,
      ...(options.Search ? { Search: options.Search } : {}),
      ...(options.Id ? { Id: options.Id } : {}),
      ...(options.Status ? { Status: options.Status } : {}),
    },
  });
};
