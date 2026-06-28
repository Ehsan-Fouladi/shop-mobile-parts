<script setup lang="ts">
import { getTicketUpdatedAt } from "~/utils/ticketFormatters";
import TicketStatusBadge from "~/components/tickets/TicketStatusBadge.vue";
import type { Ticket } from "~/models/ticket/TicketData";

defineProps<{
  ticket: Ticket;
}>();
</script>

<template>
  <article
    class="rounded-2xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] p-4 space-y-4">
    <div class="flex items-start justify-between gap-4">
      <div class="space-y-1">
        <span class="text-[10px] font-bold text-primary-500 tabular-nums">#{{ ticket.id }}</span>
        <h4 class="text-xs font-black text-gray-800 dark:text-white leading-6">{{ ticket.title }}</h4>
      </div>
      <TicketStatusBadge :status="Number(ticket.fkStatusId)" />
    </div>

    <div class="grid grid-cols-2 gap-3 text-[11px]">
      <div>
        <span class="block text-[10px] font-bold text-gray-400 mb-1">دپارتمان</span>
        <span class="font-bold text-gray-600 dark:text-gray-300">{{ ticket.departmentTitle }}</span>
      </div>
      <div>
        <span class="block text-[10px] font-bold text-gray-400 mb-1">آخرین بروزرسانی</span>
        <span class="font-bold text-gray-500 tabular-nums">{{ getTicketUpdatedAt(ticket) }}</span>
      </div>
    </div>
  </article>
</template>
