<script setup lang="ts">
import { getTicketStatusClasses, getTicketStatusLabel } from "~/utils/ticketFormatters";

const props = defineProps<{
  status: number;
}>();

const statusClasses = computed(() => getTicketStatusClasses(props.status));
</script>

<template>
  <div class="flex items-center gap-2">
    <span class="w-2 h-2 rounded-full" :class="statusClasses.dot" aria-hidden="true"></span>
    <span class="text-[11px] font-black" :class="statusClasses.text">
      {{ getTicketStatusLabel(status) }}
    </span>
  </div>
</template>
