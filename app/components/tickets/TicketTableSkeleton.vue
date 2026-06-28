<template>
  <tr v-for="item in 4" :key="item" class="animate-pulse">
    <td class="p-6">
      <div class="space-y-2">
        <div class="h-3 w-16 rounded bg-gray-200/70 dark:bg-white/10"></div>
        <div class="h-4 w-44 rounded bg-gray-200/70 dark:bg-white/10"></div>
      </div>
    </td>
    <td class="p-6">
      <div class="h-4 w-20 rounded bg-gray-200/70 dark:bg-white/10"></div>
    </td>
    <td class="p-6">
      <div class="h-4 w-24 rounded bg-gray-200/70 dark:bg-white/10"></div>
    </td>
    <td class="p-6">
      <div class="mr-auto h-4 w-28 rounded bg-gray-200/70 dark:bg-white/10"></div>
    </td>
  </tr>
</template>
