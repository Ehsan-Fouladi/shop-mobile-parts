<template>
    <!--QUICK MODAL-->
    <div id="quick-view-modal"
        class="fixed inset-0 bg-blue-900/20 dark:bg-black/70 backdrop-blur-md flex items-center justify-center z-[999] opacity-0 pointer-events-none transition-all duration-500">

        <div
            class="bg-white/80 dark:bg-gray-900/85 backdrop-blur-2xl rounded-[3.5rem] p-6 md:p-10 w-11/12 lg:w-3/4 max-w-5xl max-h-[92vh] overflow-y-auto transform scale-95 opacity-0 transition-all duration-500 relative border border-white dark:border-gray-700/50 shadow-2xl">

            <button
                class="close-modal-btn absolute top-6 left-6 p-3 bg-white/50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 rounded-2xl hover:bg-red-500 hover:text-white transition-all z-10">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">

                <div class="flex flex-col gap-6">

                    <!-- Gallery -->

                    <div class="relative group">
                        <div
                            class="swiper mainGallerySwiper rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-inner bg-gray-50 dark:bg-gray-800/20">
                            <div class="swiper-wrapper">
                                <div class="swiper-slide">
                                    <div class="swiper-zoom-container">
                                        <img src="assets/images/product/mobile-1.png" class="w-full object-cover"
                                            alt="" />
                                    </div>
                                </div>
                                <div class="swiper-slide">
                                    <div class="swiper-zoom-container">
                                        <img src="assets/images/product/mobile-2.png" class="w-full object-cover"
                                            alt="" />
                                    </div>
                                </div>
                                <div class="swiper-slide">
                                    <div class="swiper-zoom-container">
                                        <img src="assets/images/product/mobile-3.png" class="w-full object-cover"
                                            alt="" />
                                    </div>
                                </div>
                                <div class="swiper-slide">
                                    <div class="swiper-zoom-container">
                                        <img src="assets/images/product/mobile-4.png" class="w-full object-cover"
                                            alt="" />
                                    </div>
                                </div>
                                <div class="swiper-slide">
                                    <div class="swiper-zoom-container">
                                        <img src="assets/images/product/mobile-5.png" class="w-full object-cover"
                                            alt="" />
                                    </div>
                                </div>
                            </div>
                            <div
                                class="custom-next absolute top-1/2 -translate-y-1/2 left-4 z-20 w-12 h-12 flex items-center justify-center bg-white/40 dark:bg-gray-900/40 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-2xl text-gray-800 dark:text-white cursor-pointer opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 hover:bg-primary-600 hover:text-white hover:shadow-xl hover:shadow-primary-500/30">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                                        d="M15 19l-7-7 7-7" />
                                </svg>
                            </div>

                            <div
                                class="custom-prev absolute top-1/2 -translate-y-1/2 right-4 z-20 w-12 h-12 flex items-center justify-center bg-white/40 dark:bg-gray-900/40 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-2xl text-gray-800 dark:text-white cursor-pointer opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500 hover:bg-primary-600 hover:text-white hover:shadow-xl hover:shadow-primary-500/30">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                                        d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>

                        <div class="swiper thumbSwiper mt-4 px-1">
                            <div class="swiper-wrapper">
                                <div class="swiper-slide cursor-pointer opacity-40 transition-all duration-300">
                                    <img src="assets/images/product/mobile-1.png"
                                        class="rounded-2xl border-2 border-transparent object-cover w-full aspect-square"
                                        alt="" />
                                </div>
                                <div class="swiper-slide cursor-pointer opacity-40 transition-all duration-300">
                                    <img src="assets/images/product/mobile-2.png"
                                        class="rounded-2xl border-2 border-transparent object-cover w-full aspect-square"
                                        alt="" />
                                </div>
                                <div class="swiper-slide cursor-pointer opacity-40 transition-all duration-300">
                                    <img src="assets/images/product/mobile-3.png"
                                        class="rounded-2xl border-2 border-transparent object-cover w-full aspect-square"
                                        alt="" />
                                </div>
                                <div class="swiper-slide cursor-pointer opacity-40 transition-all duration-300">
                                    <img src="assets/images/product/mobile-4.png"
                                        class="rounded-2xl border-2 border-transparent object-cover w-full aspect-square"
                                        alt="" />
                                </div>
                                <div class="swiper-slide cursor-pointer opacity-40 transition-all duration-300">
                                    <img src="assets/images/product/mobile-5.png"
                                        class="rounded-2xl border-2 border-transparent object-cover w-full aspect-square"
                                        alt="" />
                                </div>
                            </div>
                        </div>

                    </div>


                    <div class="grid grid-cols-3 gap-3 mt-2">
                        <div
                            class="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-[1.5rem] text-center border border-blue-100/50 dark:border-blue-500/10">
                            <span
                                class="block text-[10px] text-blue-500 dark:text-blue-400 font-black mb-1">پردازنده</span>
                            <span class="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase">Core i9</span>
                        </div>
                        <div
                            class="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-[1.5rem] text-center border border-blue-100/50 dark:border-blue-500/10">
                            <span class="block text-[10px] text-blue-500 dark:text-blue-400 font-black mb-1">رم</span>
                            <span class="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase">32GB DDR5</span>
                        </div>
                        <div
                            class="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-[1.5rem] text-center border border-blue-100/50 dark:border-blue-500/10">
                            <span
                                class="block text-[10px] text-blue-500 dark:text-blue-400 font-black mb-1">حافظه</span>
                            <span class="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase">1TB SSD</span>
                        </div>

                    </div>
                </div>

                <div class="flex flex-col">
                    <div class="mb-6">
                        <h3 class="text-3xl font-black text-gray-900 dark:text-white mb-3 leading-tight tracking-tight">
                            لپ‌تاپ ۱۶
                            اینچی ایسوس مدل ROG Zephyrus M16</h3>
                        <div class="flex items-center gap-4 text-xs">
                            <span class="text-gray-400">شناسه کالا: <span
                                    class="text-blue-600 font-bold">DKP-88231</span></span>
                            <div
                                class="flex items-center gap-1 text-secondary-500 bg-secondary-500/10 px-3 py-1 rounded-full font-black">
                                <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span>۴.۸</span>
                            </div>
                        </div>
                    </div>

                    <div
                        class="mb-6 p-1 rounded-3xl bg-gray-50/50 dark:bg-gray-800/40 border border-white/50 dark:border-gray-700/50">
                        <select
                            class="w-full bg-transparent border-none rounded-2xl text-sm p-4 outline-none text-gray-700 dark:text-gray-200 font-bold cursor-pointer">
                            <option>۱۸ ماه گارانتی اصلی یکتا سرویس (رایگان)</option>
                            <option>۲۴ ماه گارانتی طلایی پارس (۱,۲۰۰,۰۰۰ تومان)</option>
                        </select>
                    </div>

                    <div class="mb-8">
                        <span class="text-sm font-black text-gray-800 dark:text-gray-200 block mb-4">انتخاب رنگ:</span>
                        <div class="flex gap-3">
                            <button
                                class="color-option active w-10 h-10 rounded-2xl flex items-center justify-center border-2 border-transparent transition-all bg-black shadow-xl ring-4 ring-blue-500/20 group"
                                data-color="مشکی">
                                <svg class="w-5 h-5 text-white opacity-0 group-[.active]:opacity-100 transition-opacity"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                        d="M5 13l4 4L19 7"></path>
                                </svg>
                            </button>
                            <button
                                class="color-option w-10 h-10 rounded-2xl flex items-center justify-center border-2 border-transparent transition-all bg-gray-400 group opacity-50"
                                data-color="طوسی">
                                <svg class="w-5 h-5 text-white opacity-0 group-[.active]:opacity-100 transition-opacity"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                        d="M5 13l4 4L19 7"></path>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div class="mb-8">
                        <div class="flex justify-between text-[10px] mb-2 font-bold">
                            <span class="text-red-500">فقط ۳ عدد در انبار باقیست!</span>
                            <span class="text-gray-400 tracking-tighter">۸۰٪ فروخته شده</span>
                        </div>
                        <div
                            class="w-full h-2 bg-gray-100 dark:bg-gray-800/60 rounded-full overflow-hidden border border-white dark:border-gray-700/30">
                            <div class="w-[80%] h-full bg-gradient-to-l from-red-500 to-rose-400 rounded-full"></div>
                        </div>
                    </div>

                    <div
                        class="mt-auto p-6 lg:p-8 rounded-[2.5rem] bg-blue-50/30 dark:bg-blue-500/5 border border-blue-200/50 dark:border-blue-500/20 relative overflow-hidden backdrop-blur-sm">

                        <div class="flex justify-between items-center relative z-10">
                            <div class="flex flex-col">
                                <span
                                    class="text-gray-400 dark:text-gray-500 line-through text-xs font-bold mb-1">۴۵,۰۰۰,۰۰۰</span>
                                <div class="flex items-center gap-2">
                                    <span
                                        class="text-4xl font-black text-blue-600 dark:text-blue-400 tracking-tight">۳۸,۵۰۰,۰۰۰</span>
                                    <span class="text-[10px] font-bold text-gray-500 dark:text-gray-400">تومان</span>
                                </div>
                            </div>

                            <div
                                class="flex items-center bg-white dark:bg-gray-800/80 rounded-2xl p-1 shadow-sm border border-gray-100 dark:border-gray-700">
                                <button onclick="changeQty(1)"
                                    class="w-9 h-9 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all font-black text-xl">+</button>
                                <input type="number" id="modalQty" value="1" readonly
                                    class="w-10 bg-transparent text-center font-black text-gray-800 dark:text-white outline-none border-none text-sm" />
                                <button onclick="changeQty(-1)"
                                    class="w-9 h-9 flex items-center justify-center text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all font-black text-xl">-</button>
                            </div>
                        </div>

                        <button
                            class="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[1.8rem] shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-3 active:scale-95 group">
                            <svg class="w-6 h-6 group-hover:animate-bounce" fill="none" stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            افزودن به سبد خرید
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!--END QUICK MODAL-->
</template>