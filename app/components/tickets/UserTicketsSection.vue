<script setup lang="ts">
import { useUserTickets } from "~/composables/useUserTickets";
import { getTicketUpdatedAt } from "~/utils/ticketFormatters";
import TicketMobileCard from "~/components/tickets/TicketMobileCard.vue";
import TicketStatusBadge from "~/components/tickets/TicketStatusBadge.vue";
import TicketTableSkeleton from "~/components/tickets/TicketTableSkeleton.vue";

const {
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
} = useUserTickets();
</script>

<template>
  <div class="space-y-6">
    <div
      class="relative overflow-hidden bg-white/40 dark:bg-gray-950/60 backdrop-blur-3xl border border-white/60 dark:border-white/10 rounded-[2.5rem] p-8 shadow-sm">
      <div class="absolute -top-24 -left-24 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl"></div>

      <div class="relative flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="flex items-center gap-5">
          <div
            class="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0 border border-primary-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
              stroke="currentColor" class="size-7" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
            </svg>
          </div>
          <div>
            <h3 class="text-base font-black text-gray-900 dark:text-white">تیکت‌های پشتیبانی</h3>
            <p class="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">
              Support Tickets & Inquiry History
            </p>
          </div>
        </div>

        <button type="button"
          class="px-8 py-4 bg-primary-500 text-white text-[11px] font-black rounded-2xl shadow-xl shadow-primary-500/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
          </svg>
          ثبت تیکت جدید
        </button>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-4 px-2">
      <div
        class="flex max-w-full items-center gap-2 overflow-x-auto bg-white/30 dark:bg-white/5 p-1.5 rounded-2xl border border-white/60 dark:border-white/10"
        role="tablist" aria-label="فیلتر وضعیت تیکت‌ها">
        <button v-for="option in TICKET_STATUS_OPTIONS" :key="option.value || 'all'" type="button"
          class="shrink-0 px-5 py-2 text-[10px] font-black rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary-500/40"
          :class="selectedStatus === option.value ? 'bg-white dark:bg-white/10 text-primary-500 shadow-sm' : 'text-gray-500 hover:text-primary-500'"
          role="tab" :aria-selected="selectedStatus === option.value" @click="setStatusFilter(option.value)">
          {{ option.label }}
        </button>
      </div>

      <div class="flex w-full md:w-auto items-center gap-3">
        <div class="relative w-full md:w-64">
          <input type="text" v-model="search" placeholder="جستجو در تیکت‌ها..."
            class="w-full bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 rounded-2xl px-5 py-3 text-[11px] font-bold outline-none focus:border-primary-500/50 transition-all">
          <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor"
            viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>


        <label>
          <span class="sr-only">تعداد تیکت در هر صفحه</span>
          <select v-model.number="perPage"
            class="bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 rounded-2xl px-4 py-3 text-[11px] font-bold outline-none focus:border-primary-500/50 transition-all">
            <option v-for="option in TICKET_PER_PAGE_OPTIONS" :key="option" :value="option">
              {{ option }} تایی
            </option>
          </select>
        </label>
      </div>
    </div>

    <div v-if="errorMessage" role="alert"
      class="px-6 py-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-[12px] font-bold text-rose-600 dark:text-rose-400">
      {{ errorMessage }}
    </div>

    <div
      class="overflow-hidden bg-white/40 dark:bg-gray-950/60 backdrop-blur-3xl border border-white/60 dark:border-white/10 rounded-[2.5rem] shadow-sm">
      <div class="hidden md:block overflow-x-auto">
        <table class="w-full text-right border-collapse">
          <thead>
            <tr class="border-b border-gray-100 dark:border-white/5 text-[10px] font-black text-gray-400 uppercase">
              <th scope="col" class="p-6">شناسه / موضوع تیکت</th>
              <th scope="col" class="p-6">دپارتمان</th>
              <th scope="col" class="p-6">وضعیت</th>
              <th scope="col" class="p-6 text-left">آخرین بروزرسانی</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50 dark:divide-white/5">
            <TicketTableSkeleton v-if="isLoading" />

            <tr v-else-if="!tickets.length">
              <td colspan="4" class="p-10 text-center text-[12px] font-bold text-gray-400">
                تیکتی برای نمایش وجود ندارد.
              </td>
            </tr>

            <tr v-for="ticket in tickets" v-else :key="ticket.id"
              class="group hover:bg-primary-500/[0.02] transition-colors cursor-pointer">
              <td class="p-6">
                <div class="flex flex-col gap-1">
                  <span class="text-[10px] font-bold text-primary-500 tabular-nums">#{{ ticket.id }}</span>
                  <span
                    class="text-xs font-black text-gray-800 dark:text-white group-hover:text-primary-500 transition-colors">
                    {{ ticket.title }}
                  </span>
                </div>
              </td>
              <td class="p-6">
                <span class="text-[11px] font-bold text-gray-500 dark:text-gray-400">{{ ticket.departmentTitle }}</span>
              </td>
              <td class="p-6">
                <TicketStatusBadge :status="Number(ticket.fkStatusId)" />
              </td>
              <td class="p-6 text-left">
                <div class="flex flex-col items-end gap-1">
                  <span class="text-[10px] font-bold text-gray-400 tabular-nums">
                    {{ getTicketUpdatedAt(ticket) }}
                  </span>
                  <button type="button"
                    class="text-[9px] font-black text-primary-500 bg-primary-500/10 px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                    مشاهده گفتگو
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="md:hidden p-4 space-y-3">
        <div v-if="isLoading" class="space-y-3">
          <div v-for="item in 3" :key="item" class="h-32 animate-pulse rounded-2xl bg-gray-200/70 dark:bg-white/10">
          </div>
        </div>
        <div v-else-if="!tickets.length" class="p-8 text-center text-[12px] font-bold text-gray-400">
          تیکتی برای نمایش وجود ندارد.
        </div>
        <TicketMobileCard v-for="ticket in tickets" v-else :key="ticket.id" :ticket="ticket" />
      </div>

      <div class="p-6 border-t border-gray-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-4">
        <div class="text-[10px] font-bold text-gray-400" aria-live="polite">
          صفحه {{ page }} از {{ totalPages }} | {{ totalItems }} تیکت
        </div>
        <div class="flex items-center justify-center gap-2">
          <button type="button" :disabled="!hasPreviousPage || isLoading" aria-label="صفحه قبل"
            @click="goToPage(page - 1)"
            class="w-8 h-8 rounded-xl flex items-center justify-center border border-gray-200 dark:border-white/10 text-gray-400 hover:bg-primary-500 hover:text-white transition-all disabled:opacity-40 disabled:pointer-events-none">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <span
            class="min-w-8 h-8 px-4 rounded-xl bg-primary-500 text-white text-[10px] font-black shadow-lg shadow-primary-500/20 flex items-center justify-center">
            {{ page }}
          </span>
          <button :disabled="!hasNextPage || isLoading" aria-label="صفحه بعد" @click="goToPage(page + 1)"
            class="w-8 h-8 rounded-xl flex items-center justify-center border border-gray-200 dark:border-white/10 text-gray-400 hover:bg-primary-500 hover:text-white transition-all disabled:opacity-40 disabled:pointer-events-none">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
