import type { Ticket, TicketStatus, TicketStatusFilter } from "~/models/ticket/TicketData";
import { getUserTickets, searchUserTickets } from "~/services/ticketService";

function readPositiveNumber(value: unknown, fallback: number) {
  const normalizedValue = Array.isArray(value) ? value[0] : value;
  const numberValue = Number(normalizedValue);

  return Number.isFinite(numberValue) && numberValue > 0 ? numberValue : fallback;
}

function readStringQuery(value: unknown) {
  return String(Array.isArray(value) ? value[0] || "" : value || "");
}

function readStatusQuery(value: TicketStatus): TicketStatusFilter {
  const status = Number(Array.isArray(value) ? value[0] : value);

  return [9, 10, 11, 12].includes(status) ? (status as TicketStatus) : "";
}

export function useUserTickets() {
  const route = useRoute();
  const router = useRouter();

  const page = ref(readPositiveNumber(route.query.page, DEFAULT_TICKET_PAGE));
  const perPage = ref(readPositiveNumber(route.query.perPage, DEFAULT_TICKET_PER_PAGE));
  const search = ref(readStringQuery(route.query.search));
  const debouncedSearch = ref(search.value.trim());
  const selectedStatus = ref<TicketStatusFilter>(readStatusQuery(Number(route.query.status)));
  const tickets = ref<Ticket[]>([]);
  const totalItems: Ref<number> = ref(0);
  const totalPages: Ref<number> = ref(1);
  const isLoading: Ref<boolean> = ref(true);
  const errorMessage: Ref<string> = ref("");
  let searchDebounceTimer: ReturnType<typeof setTimeout> | undefined;

  const hasPreviousPage = computed(() => page.value > 1);
  const hasNextPage = computed(() => page.value < totalPages.value);

  watch(search, (value) => {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      debouncedSearch.value = value.trim();
      page.value = DEFAULT_TICKET_PAGE;
    }, TICKET_SEARCH_DEBOUNCE_MS);
  });

  watch(perPage, () => {
    page.value = DEFAULT_TICKET_PAGE;
  });

  watch([page, perPage, debouncedSearch, selectedStatus], async () => {
    await syncQueryString();
    await loadTickets();
  });

  onMounted(loadTickets);

  onBeforeUnmount(() => {
    clearTimeout(searchDebounceTimer);
  });

  async function syncQueryString() {
    await router.replace({
      query: {
        ...route.query,
        page: page.value === DEFAULT_TICKET_PAGE ? undefined : String(page.value),
        perPage: perPage.value === DEFAULT_TICKET_PER_PAGE ? undefined : String(perPage.value),
        search: debouncedSearch.value || undefined,
        status: selectedStatus.value === "" ? undefined : String(selectedStatus.value),
      },
    });
  }

  async function loadTickets() {
    isLoading.value = true;
    errorMessage.value = "";

    try {
      const options = {
        Page: page.value,
        PerPage: perPage.value,
        Search: debouncedSearch.value || undefined,
        Status: selectedStatus.value || undefined,
      };

      const response = debouncedSearch.value
        ? await searchUserTickets(options)
        : await getUserTickets(options);

      if (!response.data) {
        throw new Error(response.message);
      }

      tickets.value = response.data.items;
      totalItems.value = response.data.total;
      totalPages.value = response.data.totalPages;

      if (page.value > response.data.totalPages) {
        page.value = response.data.totalPages;
      }
    } catch {
      tickets.value = [];
      totalItems.value = 0;
      totalPages.value = 1;
      errorMessage.value = "دریافت لیست تیکت‌ها با خطا مواجه شد.";
    } finally {
      isLoading.value = false;
    }
  }

  function setStatusFilter(status: TicketStatusFilter) {
    selectedStatus.value = status;
    page.value = DEFAULT_TICKET_PAGE;
  }

  function goToPage(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages.value || nextPage === page.value || isLoading.value) {
      return;
    }

    page.value = nextPage;
  }

  return {
    page,
    perPage,
    search,
    selectedStatus,
    tickets,
    totalItems,
    totalPages,
    isLoading,
    errorMessage,
    hasPreviousPage,
    hasNextPage,
    setStatusFilter,
    goToPage,
  };
}
