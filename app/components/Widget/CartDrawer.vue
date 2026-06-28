<template>
    <!--CART DRAWER-->
    <div id="cart-drawer" class="fixed inset-0 z-[1100] pointer-events-none">
        <div
            class="absolute inset-0 bg-black/60 dark:bg-black/80 opacity-0 transition-opacity duration-500 backdrop-blur-sm drawer-overlay cursor-pointer">
        </div>

        <div
            class="absolute left-0 top-0 h-full w-full max-w-[420px] bg-white/70 dark:bg-gray-950/80 backdrop-blur-2xl shadow-2xl transform -translate-x-full transition-transform duration-500 pointer-events-auto flex flex-col border-r border-white/20 dark:border-white/5">

            <div
                class="p-6 border-b border-gray-200/50 dark:border-white/5 flex justify-between items-center bg-white/30 dark:bg-white/5">
                <h3 class="font-black text-lg dark:text-white flex items-center gap-2">
                    <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    سبد خرید <span id="cart-header-count"
                        class="text-xs font-normal text-gray-400 dark:text-gray-500">(۰
                        کالا)</span>
                </h3>
                <button
                    class="close-cart p-2 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all dark:text-white">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div id="cart-items-container" class="flex-1 overflow-y-auto p-5 flex flex-col">

                <div id="empty-cart-msg"
                    class="hidden flex-1 flex-col items-center justify-center text-center animate-fadeIn">
                    <div
                        class="w-24 h-24 bg-gray-100/50 dark:bg-white/5 rounded-full flex items-center justify-center mb-6 border border-dashed border-gray-300 dark:border-white/10 shadow-inner">
                        <svg class="w-10 h-10 text-gray-400 opacity-50" fill="none" stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                        </svg>
                    </div>
                    <h4 class="text-gray-800 dark:text-gray-200 font-black text-lg mb-2">سبد خرید شما خالی است!</h4>
                    <p class="text-sm text-gray-500 dark:text-gray-400 max-w-[250px] leading-6 mb-8">به‌نظر می‌رسد هنوز
                        هیچ
                        محصولی را به سبد خرید خود اضافه نکرده‌اید.</p>
                    <button onclick="document.querySelector('.close-cart').click()"
                        class="px-6 py-2.5 rounded-xl border border-blue-500/30 text-blue-600 dark:text-blue-400 font-bold text-sm hover:bg-blue-500 hover:text-white transition-all duration-300">شروع
                        خرید از فروشگاه</button>
                </div>

                <div id="actual-items-list" class="space-y-4">
                    <div
                        class="product-row group relative flex gap-4 p-3 rounded-[1.8rem] bg-white/50 dark:bg-white/[0.03] border border-white/60 dark:border-white/5 shadow-sm transition-all duration-500 hover:bg-white dark:hover:bg-white/[0.08]">
                        <div
                            class="relative w-24 h-24 bg-white dark:bg-gray-800 rounded-[1.4rem] flex-shrink-0 p-3 shadow-inner border border-gray-100 dark:border-white/5">
                            <img src="assets/images/product/laptop-3.png" class="w-full h-full object-contain">
                        </div>
                        <div class="flex flex-col justify-between flex-1 py-1">
                            <div class="flex justify-between items-start">
                                <h4 class="text-[13px] font-black text-gray-800 dark:text-gray-100 line-clamp-2">لپ‌تاپ
                                    ایسوس ROG
                                    Zephyrus G14</h4>
                                <button class="remove-item-btn text-gray-400 hover:text-red-500 transition-colors p-1">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                            stroke-width="2" />
                                    </svg>
                                </button>
                            </div>
                            <div class="flex justify-between items-end mt-2">
                                <span class="unit-price text-blue-600 dark:text-blue-400 font-black text-sm"
                                    data-price="38500000">۳۸,۵۰۰,۰۰۰ <span class="text-[10px]">تومان</span></span>
                                <div
                                    class="flex items-center gap-2 bg-gray-100/80 dark:bg-black/40 backdrop-blur-md rounded-xl p-1 border border-gray-200/50 dark:border-white/5">
                                    <button
                                        class="cart-counter-btn w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-sm"
                                        data-action="increase">+</button>
                                    <span class="item-count w-6 text-center text-xs font-black dark:text-white">1</span>
                                    <button
                                        class="cart-counter-btn w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-sm"
                                        data-action="decrease">-</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        class="product-row group relative flex gap-4 p-3 rounded-[1.8rem] bg-white/50 dark:bg-white/[0.03] border border-white/60 dark:border-white/5 shadow-sm transition-all duration-500 hover:bg-white dark:hover:bg-white/[0.08]">
                        <div
                            class="relative w-24 h-24 bg-white dark:bg-gray-800 rounded-[1.4rem] flex-shrink-0 p-3 shadow-inner border border-gray-100 dark:border-white/5">
                            <img src="assets/images/product/mobile-4.png" class="w-full h-full object-contain">
                        </div>
                        <div class="flex flex-col justify-between flex-1 py-1">
                            <div class="flex justify-between items-start">
                                <h4 class="text-[13px] font-black text-gray-800 dark:text-gray-100 line-clamp-2">گوشی
                                    موبایل iPhone 15
                                    Pro</h4>
                                <button class="remove-item-btn text-gray-400 hover:text-red-500 transition-colors p-1">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                            stroke-width="2" />
                                    </svg>
                                </button>
                            </div>
                            <div class="flex justify-between items-end mt-2">
                                <span class="unit-price text-blue-600 dark:text-blue-400 font-black text-sm"
                                    data-price="62000000">۶۲,۰۰۰,۰۰۰ <span class="text-[10px]">تومان</span></span>
                                <div
                                    class="flex items-center gap-2 bg-gray-100/80 dark:bg-black/40 backdrop-blur-md rounded-xl p-1 border border-gray-200/50 dark:border-white/5">
                                    <button
                                        class="cart-counter-btn w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-sm"
                                        data-action="increase">+</button>
                                    <span class="item-count w-6 text-center text-xs font-black dark:text-white">1</span>
                                    <button
                                        class="cart-counter-btn w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-sm"
                                        data-action="decrease">-</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="cart-footer"
                class="p-8 border-t border-gray-200/50 dark:border-white/5 space-y-5 bg-white/40 dark:bg-gray-950/40 backdrop-blur-md">
                <div class="flex justify-between items-center text-sm">
                    <span class="text-gray-500 dark:text-gray-400 font-bold">مجموع سبد خرید:</span>
                    <span id="total-price-display"
                        class="font-black text-xl dark:text-white text-blue-600 dark:text-blue-400">۰
                        <span class="text-[10px]">تومان</span></span>
                </div>
                <button
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center gap-3 group relative overflow-hidden">
                    <div
                        class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]">
                    </div>
                    ثبت سفارش نهایی
                    <svg class="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" fill="none"
                        stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                            d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </button>
            </div>
        </div>
    </div>
    <!--END CART DRAWER-->
</template>