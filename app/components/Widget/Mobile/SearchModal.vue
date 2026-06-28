<template>
    <!-- SEARCH MODAL -->
    <div id="search-modal"
      class="fixed inset-0 z-[2000] invisible opacity-0 transition-all duration-300 md:hidden flex flex-col">
      <div class="absolute inset-0 bg-gray-900/60 dark:bg-black/90 backdrop-blur-2xl"></div>

      <div class="relative flex-1 flex flex-col bg-white/10 dark:bg-black/20 overflow-hidden">

        <div class="flex items-center justify-between p-5 border-b border-white/10">
          <span class="text-xl font-black text-gray-800 dark:text-white">جستجو در <span
              class="text-primary-500">مانا</span></span>
          <button id="close-search-modal" class="p-2 bg-white/10 rounded-full text-gray-500 dark:text-gray-400">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="p-5">
          <div class="relative w-full">
            <input type="text" id="modal-search-input"
              class="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl py-4 pr-12 pl-4 text-sm font-bold dark:text-white outline-none focus:ring-2 ring-primary-500 transition-all shadow-xl"
              placeholder="نام محصول، برند یا دسته...">
            <div class="absolute inset-y-0 right-4 flex items-center text-primary-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-width="2.5" />
              </svg>
            </div>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto px-5 pb-10 custom-scrollbar">

          <div class="mb-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="p-1.5 bg-primary-500/10 rounded-lg text-primary-500">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke-width="2" />
                  <path
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    stroke-width="2" />
                </svg>
              </div>
              <span class="text-[13px] font-black text-gray-800 dark:text-gray-100 uppercase tracking-tighter">محصولات
                پربازدید هفته</span>
            </div>

            <div class="grid grid-cols-1 gap-4">
              <a href="">
                <div
                  class="flex items-center p-2 bg-white/40 dark:bg-white/[0.03] border border-gray-200/50 dark:border-white/5 rounded-[1.8rem] shadow-sm">
                  <div class="w-16 h-16 bg-gray-100 dark:bg-primary-800/20 rounded-[1.2rem] p-2 flex-shrink-0">
                    <img src="assets/images/product/mobile-3.png" class="w-full h-full object-contain">
                  </div>
                  <div class="flex-1 pr-3">
                    <h4 class="text-[11px] font-bold text-gray-800 dark:text-gray-100 line-clamp-1">ساعت هوشمند مدل
                      Watch Ultra 2</h4>
                    <div class="text-[13px] font-black text-primary-500 mt-1">۳,۳۲۰,۰۰۰ <span
                        class="text-[9px] text-gray-400">تومان</span></div>
                  </div>
                </div>
              </a>
              <a href="">
                <div
                  class="flex items-center p-2 bg-white/40 dark:bg-white/[0.03] border border-gray-200/50 dark:border-white/5 rounded-[1.8rem] shadow-sm">
                  <div class="w-16 h-16 bg-gray-100 dark:bg-primary-800/20 rounded-[1.2rem] p-2 flex-shrink-0">
                    <img src="assets/images/product/mobile-4.png" class="w-full h-full object-contain">
                  </div>
                  <div class="flex-1 pr-3">
                    <h4 class="text-[11px] font-bold text-gray-800 dark:text-gray-100 line-clamp-1">هدفون بی سیم مدل Pro
                      2</h4>
                    <div class="text-[13px] font-black text-primary-500 mt-1">۱,۸۵۰,۰۰۰ <span
                        class="text-[9px] text-gray-400">تومان</span></div>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div class="mb-8 p-5 bg-primary-500/5 rounded-3xl border border-primary-500/10">
            <div class="flex items-center gap-2 mb-4">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span class="text-[13px] font-black uppercase">جستجوهای ترند</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="#"
                class="px-4 py-2 bg-white dark:bg-white/5 text-[10px] font-bold text-gray-500 dark:text-gray-400 rounded-full border border-gray-100 dark:border-white/5">گوشی
                iphone 17</a>
              <a href="#"
                class="px-4 py-2 bg-white dark:bg-white/5 text-[10px] font-bold text-gray-500 dark:text-gray-400 rounded-full border border-gray-100 dark:border-white/5">سامسونگ
                S25</a>
              <a href="#"
                class="px-4 py-2 bg-white dark:bg-white/5 text-[10px] font-bold text-gray-500 dark:text-gray-400 rounded-full border border-gray-100 dark:border-white/5">مک
                بوک M3</a>
            </div>
          </div>

          <div class="mb-5">
            <div class="flex items-center gap-2 text-gray-800 dark:text-gray-200 mb-4">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke-width="2.5" />
              </svg>
              <span class="text-[12px] font-black">جستجوهای اخیر</span>
            </div>
            <ul class="space-y-3">
              <li class="flex items-center justify-between text-[12px] font-bold text-gray-600 dark:text-gray-400">
                <span>مک بوک پرو ۲۰۲۴</span>
                <button class="text-red-400 text-lg">×</button>
              </li>
              <li class="flex items-center justify-between text-[12px] font-bold text-gray-600 dark:text-gray-400">
                <span>گوشی شیائومی</span>
                <button class="text-red-400 text-lg">×</button>
              </li>
            </ul>
          </div>

          <button
            class="w-full py-4 mt-4 bg-primary-500 text-white rounded-2xl font-black text-sm shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            مشاهده آرشیو کامل محصولات
          </button>

        </div>
      </div>
    </div>
    <!-- END SEARCH MODAL -->
</template>