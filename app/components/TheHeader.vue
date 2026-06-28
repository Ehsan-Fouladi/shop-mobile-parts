<template>
    <!-- HEADER -->
    <header
        class="glass-header sticky top-0 z-50 border-b drop-shadow border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl transition-all duration-300">

        <WidgetBannerHeader />

        <div class="container">
            <div class="flex items-center justify-between h-20 gap-8">

                <div class="flex items-center gap-4">
                    <button id="resMenu"
                        class="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                        <svg class="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>
                    <button id="mobile-search-toggle"
                        class="md:hidden p-2.5 rounded-xl border border-gray-200/50 dark:border-white/10 bg-white/40 dark:bg-white/5 text-gray-600 dark:text-gray-400 transition-all shadow-sm">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                    <a href="index.html" class="flex items-center gap-2 group">
                        <img src="assets/images/logo.png" class="w-30" alt="">
                    </a>
                </div>

                <!-- Search -->
                <div id="search-wrapper" class="hidden md:flex flex-1 max-w-4xl relative group/search mx-auto">

                    <div class="relative w-full z-[10000]">
                        <input type="text" id="main-search-input"
                            class="w-full bg-gray-200/60 dark:bg-[var(--color-primary-950)]/60 backdrop-blur-md border border-gray-300/30 dark:border-white/5 rounded-2xl py-4 pr-12 pl-40 text-sm font-bold text-right outline-none focus:bg-white dark:focus:bg-[var(--color-primary-950)] focus:ring-4 ring-[var(--color-primary-500)]/40 transition-all placeholder:text-gray-500 shadow-sm"
                            placeholder="جستجوی سراسری در محصولات ...">

                        <div class="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-500">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-width="2.5" />
                            </svg>
                        </div>

                        <div class="absolute left-2 top-1/2 -translate-y-1/2 flex items-center h-[75%] gap-2">
                            <div class="h-full w-px bg-gray-300/40 dark:bg-white/10 ml-1"></div>
                            <button
                                class="h-full px-4 flex items-center gap-3 rounded-xl transition-all duration-300 group/archive
                           bg-white border border-gray-200 text-gray-700 shadow-sm hover:border-[var(--color-primary-500)]
                           dark:bg-[var(--color-primary-800)]/60 dark:border-white/10 dark:text-gray-200 dark:hover:bg-[var(--color-primary-500)]/10">
                                <div
                                    class="flex items-center justify-center w-6 h-6 rounded-lg bg-gray-100 dark:bg-white/10 group-hover/archive:bg-[var(--color-primary-500)] group-hover/archive:text-white transition-all duration-300">
                                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                            d="M15 19l-7-7 7-7" />
                                    </svg>
                                </div>
                                <span class="text-[11px] font-black whitespace-nowrap">آرشیو محصولات</span>
                            </button>
                        </div>
                    </div>

                    <div id="mega-search-panel"
                        class="absolute top-[30px] left-[-15px] right-[-15px] pt-[65px] bg-white/90 dark:bg-[var(--color-primary-950)]/90 backdrop-blur-2xl border border-gray-200/50 dark:border-white/10 rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] opacity-0 invisible translate-y-4 group-focus-within/search:opacity-100 group-focus-within/search:visible group-focus-within/search:translate-y-0 transition-all duration-500 z-[9999]">

                        <div class="p-8">
                            <div class="flex items-center justify-start gap-3 mb-6">
                                <div
                                    class="p-1.5 bg-[var(--color-primary-500)]/10 rounded-lg text-[var(--color-primary-500)]">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke-width="2" />
                                        <path
                                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                            stroke-width="2" />
                                    </svg>
                                </div>
                                <span
                                    class="text-[13px] font-black text-gray-800 dark:text-gray-100 uppercase tracking-tighter">محصولات
                                    پربازدید هفته</span>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
                                <div
                                    class="group/card relative flex items-center p-2 bg-white/40 dark:bg-white/[0.03] border border-gray-200/50 dark:border-white/5 rounded-[1.8rem] hover:bg-white dark:hover:bg-[var(--color-primary-900)] transition-all duration-500 cursor-pointer shadow-sm">
                                    <div
                                        class="relative w-20 h-20 bg-gray-100 dark:bg-[var(--color-primary-800)] rounded-[1.5rem] p-2 flex-shrink-0">
                                        <img src="assets/images/product/mobile-3.png"
                                            class="w-full h-full object-contain group-hover/card:scale-110 transition-transform duration-500">
                                    </div>
                                    <div class="flex-1 pr-4">
                                        <h4
                                            class="text-[12px] font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover/card:text-[var(--color-primary-500)] transition-colors line-clamp-1">
                                            ساعت هوشمند مدل Watch Ultra 2 بند تیتانیوم
                                        </h4>
                                        <div class="flex items-center justify-between">
                                            <div
                                                class="px-3 py-1 bg-gray-100 dark:bg-white/5 rounded-xl text-[14px] font-black text-gray-900 dark:text-white">
                                                ۳,۳۲۰,۰۰۰ <span
                                                    class="text-[9px] text-gray-400 mr-1 font-bold">تومان</span></div>
                                            <svg class="w-4 h-4 ml-2 text-[var(--color-primary-500)] opacity-0 -translate-x-2 group-hover/card:opacity-100 group-hover/card:translate-x-0 transition-all"
                                                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path d="M15 19l-7-7 7-7" stroke-width="3" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    class="group/card relative flex items-center p-2 bg-white/40 dark:bg-white/[0.03] border border-gray-200/50 dark:border-white/5 rounded-[1.8rem] hover:bg-white dark:hover:bg-[var(--color-primary-900)] transition-all duration-500 cursor-pointer shadow-sm">
                                    <div
                                        class="relative w-20 h-20 bg-gray-100 dark:bg-[var(--color-primary-800)] rounded-[1.5rem] p-2 flex-shrink-0">
                                        <img src="assets/images/product/mobile-4.png"
                                            class="w-full h-full object-contain group-hover/card:scale-110 transition-transform duration-500">
                                    </div>
                                    <div class="flex-1 pr-4">
                                        <h4
                                            class="text-[12px] font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover/card:text-[var(--color-primary-500)] transition-colors line-clamp-1">
                                            ساعت هوشمند مدل Watch Ultra 2 بند تیتانیوم
                                        </h4>
                                        <div class="flex items-center justify-between">
                                            <div
                                                class="px-3 py-1 bg-gray-100 dark:bg-white/5 rounded-xl text-[14px] font-black text-gray-900 dark:text-white">
                                                ۳,۳۲۰,۰۰۰ <span
                                                    class="text-[9px] text-gray-400 mr-1 font-bold">تومان</span></div>
                                            <svg class="w-4 h-4 ml-2 text-[var(--color-primary-500)] opacity-0 -translate-x-2 group-hover/card:opacity-100 group-hover/card:translate-x-0 transition-all"
                                                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path d="M15 19l-7-7 7-7" stroke-width="3" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            <div
                                class="border-t border-dashed border-gray-200 dark:border-white/10 pt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div class="space-y-4">
                                    <div class="flex items-center gap-2 text-secondary-500">
                                        <span class="animate-pulse">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                viewBox="0 0 128 128">
                                                <path fill="#ed6c30"
                                                    d="M98.59 51.16c-4.23.92-7.88 3.28-9.59 7.35c-1.03 2.47-2.47 8.85-6.42 7.2c-1.89-.78-1.86-3.49-1.64-5.18c.47-3.47 2.03-6.64 3.1-9.94c1.1-3.42 2.05-6.86 2.73-10.4c2.28-11.72 1.65-25.22-6.64-34.59C78.73 4 75.2.3 72.87.22c-1.44-.04-.02 1.66.38 2.23c.81 1.17 1.49 2.44 2.01 3.77c6.13 15.64-8.98 27.55-18.91 36.82c-4.76 4.45-8.56 9.17-11.98 14.68c-.34.53-1.09 2.31-2.06 1.94c-1.15-.44-1.27-3.07-1.63-4.05c-.68-1.88-1.73-3.93-3.08-5.4c-2.61-2.86-6.26-4.79-10.21-4.53c-.15.01-.58.08-1.11.2c-.83.18-3.05.47-2.45 1.81c.31.69 1.22.63 1.87.82c8.34 2.56 8.15 11.3 6.8 18.32c-2.44 12.78-9.2 24.86-4.4 38c5.66 15.49 23.38 25.16 39.46 22.5c4.39-.72 9.45-2.14 13.39-4.26c4.19-2.26 8.78-5.35 12.05-8.83c4.21-4.47 6.89-10.2 7.68-16.27c.93-7.02-1.31-13.64-3.35-20.27c-2.46-8-5.29-21.06 4.93-24.97c.5-.2 1.5-.35 1.85-.88c1.3-1.94-4.94-.81-5.52-.69" />
                                                <path fill="#fcc21b"
                                                    d="M68.13 106.07c2.12 1.78 5.09.91 7.09-.61c1.07-.81 1.99-1.85 2.59-3.06c.25-.52.54-1.18.54-1.77c0-.79-.47-1.57-.27-2.38c1.68-.33 3.76 4.5 3.97 5.62c1.68 8.83-6.64 16.11-14.67 17.52c-13.55 2.37-21.34-9.5-19.78-20.04c.97-6.56 5.37-11.07 9.85-15.57c3.71-3.73 7.15-6.93 8.35-11.78c.21-.86.16-2.18-.09-3.03c-.21-.73-.61-1.4-.63-2.19c-.06-1.66 1.55.51 1.92.93c4.46 5.03 5.73 12.46 4.54 18.96c-.77 4.2-3.77 7.2-4.82 11.22c-.61 2.29-.55 4.52 1.41 6.18" />
                                            </svg>
                                        </span>
                                        <span
                                            class="text-[13px] font-black text-gray-800 dark:text-gray-200 uppercase tracking-tighter">جستجوهای
                                            ترند</span>
                                    </div>
                                    <div class="flex flex-wrap gap-2">
                                        <a href="#"
                                            class="px-4 py-2 bg-gray-100 dark:bg-white/5 text-[11px] font-bold text-gray-500 dark:text-gray-400 rounded-full hover:border-[var(--color-primary-500)] hover:text-[var(--color-primary-500)] border border-transparent transition-all">گوشی
                                            iphone 17</a>
                                        <a href="#"
                                            class="px-4 py-2 bg-gray-100 dark:bg-white/5 text-[11px] font-bold text-gray-500 dark:text-gray-400 rounded-full hover:border-[var(--color-primary-500)] hover:text-[var(--color-primary-500)] border border-transparent transition-all">گوشی
                                            iphone 16</a>
                                        <a href="#"
                                            class="px-4 py-2 bg-gray-100 dark:bg-white/5 text-[11px] font-bold text-gray-500 dark:text-gray-400 rounded-full hover:border-[var(--color-primary-500)] hover:text-[var(--color-primary-500)] border border-transparent transition-all">گوشی
                                            S25</a>

                                        <a href="#"
                                            class="px-4 py-2 bg-gray-100 dark:bg-white/5 text-[11px] font-bold text-gray-500 dark:text-gray-400 rounded-full hover:border-[var(--color-primary-500)] hover:text-[var(--color-primary-500)] border border-transparent transition-all">گوشی
                                            iphone 17</a>
                                        <a href="#"
                                            class="px-4 py-2 bg-gray-100 dark:bg-white/5 text-[11px] font-bold text-gray-500 dark:text-gray-400 rounded-full hover:border-[var(--color-primary-500)] hover:text-[var(--color-primary-500)] border border-transparent transition-all">گوشی
                                            iphone 16</a>
                                        <a href="#"
                                            class="px-4 py-2 bg-gray-100 dark:bg-white/5 text-[11px] font-bold text-gray-500 dark:text-gray-400 rounded-full hover:border-[var(--color-primary-500)] hover:text-[var(--color-primary-500)] border border-transparent transition-all">گوشی
                                            S25</a>
                                    </div>
                                </div>
                                <div class="space-y-4 border-r border-gray-100 dark:border-white/5 pr-8">
                                    <div class="flex items-center gap-2 text-gray-800 dark:text-gray-200">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke-width="2.5" />
                                        </svg>
                                        <span class="text-[12px] font-black">جستجوهای اخیر شما</span>
                                    </div>
                                    <ul class="space-y-2">
                                        <li
                                            class="flex items-center justify-between group/h cursor-pointer text-[12px] font-bold text-gray-600 dark:text-gray-400 hover:text-[var(--color-primary-500)]">
                                            <span>مک بوک</span>
                                            <button class="opacity-0 group-hover/h:opacity-100 text-red-400">×</button>
                                        </li>
                                        <li
                                            class="flex items-center justify-between group/h cursor-pointer text-[12px] font-bold text-gray-600 dark:text-gray-400 hover:text-[var(--color-primary-500)]">
                                            <span>گوشی شیائومی</span>
                                            <button class="opacity-0 group-hover/h:opacity-100 text-red-400">×</button>
                                        </li>
                                        <li
                                            class="flex items-center justify-between group/h cursor-pointer text-[12px] font-bold text-gray-600 dark:text-gray-400 hover:text-[var(--color-primary-500)]">
                                            <span>گوشی سامسونگ</span>
                                            <button class="opacity-0 group-hover/h:opacity-100 text-red-400">×</button>
                                        </li>

                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Register and action button-->
                <div class="flex items-center gap-3">

                    <button id="dark-mode-toggle"
                        class="p-2.5 rounded-xl border border-gray-200/50 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-md hover:border-primary-500/50 hover:bg-white/80 dark:hover:bg-white/10 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-all duration-300 shadow-sm">
                        <svg class="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                        </svg>
                        <svg class="w-5 h-5 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                    </button>

                    <div class="relative group">
                        <button id="login-btn"
                            class="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200/50 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-md hover:border-primary-500/50 hover:bg-primary-50/50 dark:hover:bg-primary-500/10 transition-all duration-300 group shadow-sm">
                            <svg class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-primary-600 transition-colors"
                                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span
                                class="text-xs font-black text-gray-700 dark:text-gray-200 hidden lg:block uppercase tracking-tighter">ورود
                                یا ثبت‌نام</span>
                        </button>
                    </div>

                    <button id="cart-btn"
                        class="relative p-2.5 rounded-xl border border-secondary-500/20 bg-secondary-500/10 dark:bg-secondary-500/20 backdrop-blur-md hover:bg-secondary-500 hover:text-white transition-all duration-300 group shadow-lg shadow-secondary-500/10">
                        <svg class="w-6 h-6 text-secondary-600 group-hover:text-white transition-colors" fill="none"
                            stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"
                                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>

                        <span
                            class="absolute -top-1.5 -right-1.5 bg-primary-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-lg border-2 border-white dark:border-gray-950 shadow-sm">
                            2
                        </span>
                    </button>
                </div>

            </div>
        </div>

        <nav class="hidden lg:block bg-white/50 dark:bg-gray-950/50 border-t border-gray-100 dark:border-gray-800">
            <div class="container mx-auto px-8">
                <ul class="flex items-center gap-8 py-3">

                    <li class="group/main static">
                        <a href="#"
                            class="flex items-center gap-2 py-4 text-[13px] font-bold text-gray-800 dark:text-gray-200 group-hover/main:text-[var(--color-primary-500)] transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor" class="size-5">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            </svg>
                            مگاتب منو
                        </a>

                        <div
                            class="absolute top-full right-0 left-0 w-full bg-white dark:bg-[var(--color-primary-950)] border-t border-gray-100 dark:border-[var(--color-primary-900)] shadow-2xl opacity-0 invisible group-hover/main:opacity-100 group-hover/main:visible transition-all duration-200 z-50 flex h-[580px]">
                            <div class="container mx-auto flex h-full">

                                <div
                                    class="w-64 border-l border-gray-100 dark:border-[var(--color-primary-900)] py-2 overflow-y-auto bg-gray-50/80 dark:bg-[var(--color-primary-900)]/30">
                                    <ul class="flex flex-col">
                                        <!--Digital goods-->
                                        <li class="mega-tab-item active group/tab" data-target="dk-digital">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] dark:group-[.active]/tab:text-[var(--color-primary-400)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z">
                                                    </path>
                                                </svg>
                                                کالای دیجیتال
                                            </a>
                                        </li>

                                        <!--Home and kitchen-->
                                        <li class="mega-tab-item group/tab" data-target="dk-home">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6">
                                                    </path>
                                                </svg>
                                                خانه و آشپزخانه
                                            </a>
                                        </li>

                                        <!--Fashion and clothing-->
                                        <li class="mega-tab-item group/tab" data-target="dk-fashion">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z">
                                                    </path>
                                                </svg>
                                                مد و پوشاک
                                            </a>
                                        </li>

                                        <!--Beauty and health-->
                                        <li class="mega-tab-item group/tab" data-target="dk-beauty">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
                                                    </path>
                                                </svg>
                                                زیبایی و سلامت
                                            </a>
                                        </li>

                                        <!--Toys and children-->
                                        <li class="mega-tab-item group/tab" data-target="dk-toys">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z">
                                                    </path>
                                                </svg>
                                                اسباب بازی و کودک
                                            </a>
                                        </li>

                                        <!--Sports and travel-->
                                        <li class="mega-tab-item group/tab" data-target="dk-sports">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z">
                                                    </path>
                                                </svg>
                                                ورزش و سفر
                                            </a>
                                        </li>

                                        <!--Books and stationery-->
                                        <li class="mega-tab-item group/tab" data-target="dk-books">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253">
                                                    </path>
                                                </svg>
                                                کتاب و لوازم تحریر
                                            </a>
                                        </li>

                                        <!--Cars and motorcycles-->
                                        <li class="mega-tab-item group/tab" data-target="dk-auto">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
                                                </svg>
                                                خودرو و موتورسیکلت
                                            </a>
                                        </li>

                                        <!--Industrial and tools-->
                                        <li class="mega-tab-item group/tab" data-target="dk-tools">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z">
                                                    </path>
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                </svg>
                                                صنعتی و ابزار
                                            </a>
                                        </li>

                                        <!--Agriculture and horticulture-->
                                        <li class="mega-tab-item group/tab" data-target="dk-garden">
                                            <a href="#"
                                                class="flex items-center gap-3 px-6 py-4 text-[13px] font-bold text-gray-600 dark:text-gray-400 group-[.active]/tab:bg-white dark:group-[.active]/tab:bg-[var(--color-primary-950)] group-[.active]/tab:text-[var(--color-primary-600)] transition-all">
                                                <svg class="w-5 h-5" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11">
                                                    </path>
                                                </svg>
                                                کشاورزی و باغبانی
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                                <div
                                    class="flex-1 p-8 overflow-y-auto custom-scrollbar bg-white dark:bg-[var(--color-primary-950)]">

                                    <!--Digital goods-->
                                    <div id="dk-digital" class="mega-tab-content">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-[var(--color-primary-500)]">
                                                مشاهده تمام محصولات کالای دیجیتال
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z">
                                                        </path>
                                                    </svg>
                                                    موبایل
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)] transition-colors">گوشی‌های
                                                            هوشمند</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)] transition-colors">برند
                                                            اپل
                                                            (iPhone)</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)] transition-colors">برند
                                                            سامسونگ</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)] transition-colors">برند
                                                            شیائومی</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)] transition-colors">گوشی‌های
                                                            میان‌رده</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)] transition-colors">گوشی‌های
                                                            اقتصادی</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)] transition-colors">گوشی‌های
                                                            گیمینگ</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
                                                        </path>
                                                    </svg>
                                                    لپ‌تاپ
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">لپ‌تاپ‌های
                                                            گیمینگ</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">مک‌بوک‌های
                                                            اپل</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">لپ‌تاپ‌های
                                                            تجاری</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">لپ‌تاپ‌های
                                                            دانشجویی</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">لپ‌تاپ‌های فوق
                                                            سبک</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9">
                                                        </path>
                                                    </svg>
                                                    هدفون و ساعت
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">هندزفری
                                                            بی‌سیم</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">ساعت‌های
                                                            هوشمند</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">هدفون‌های
                                                            گیمینگ</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">اسپیکر
                                                            و سیستم صوتی</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">مچ‌بند
                                                            سلامت</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">هدفون‌های
                                                            نویزکنسلینگ</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z">
                                                        </path>
                                                    </svg>
                                                    لوازم جانبی
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">کابل و
                                                            شارژر</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">پاوربانک
                                                            (شارژر همراه)</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">کیف و
                                                            کاور</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">پایه
                                                            موبایل و لپ‌تاپ</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">محافظ
                                                            صفحه نمایش</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4">
                                                        </path>
                                                    </svg>
                                                    ذخیره‌سازی
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">هارد
                                                            اکسترنال</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">فلش
                                                            مموری</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">کارت
                                                            حافظه</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">هارد
                                                            SSD</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">درایوهای
                                                            NAS</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z">
                                                        </path>
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z">
                                                        </path>
                                                    </svg>
                                                    دوربین
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">دوربین
                                                            عکاسی</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">لنز و
                                                            لوازم حرفه‌ای</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">دوربین
                                                            فیلمبرداری</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">دوربین‌های
                                                            اکشن</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">دوربین‌های
                                                            مداربسته</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z">
                                                        </path>
                                                    </svg>
                                                    کامپیوتر و قطعات
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">کارت
                                                            گرافیک</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">پردازنده
                                                            (CPU)</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">مادربورد</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">رم
                                                            (RAM)</a></li>
                                                    <li><a href="#"
                                                            class="hover:text-[var(--color-primary-500)]">مانیتور و
                                                            نمایشگر</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">کیبورد
                                                            و موس</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-[var(--color-primary-500)] pr-3">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                        viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round"
                                                            stroke-width="2"
                                                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z">
                                                        </path>
                                                    </svg>
                                                    گیمینگ
                                                </a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">کنسول
                                                            بازی</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">دسته
                                                            بازی</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">صندلی
                                                            گیمینگ</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">میز
                                                            گیمینگ</a></li>
                                                    <li><a href="#" class="hover:text-[var(--color-primary-500)]">کارت
                                                            گرافیک گیمینگ</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Home and kitchen-->
                                    <div id="dk-home" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-green-500">
                                                مشاهده تمام محصولات خانه و آشپزخانه
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">لوازم
                                                    آشپزخانه</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">یخچال و فریزر</a></li>
                                                    <li><a href="#" class="hover:text-green-500">اجاق گاز و هود</a></li>
                                                    <li><a href="#" class="hover:text-green-500">ماشین ظرفشویی</a></li>
                                                    <li><a href="#" class="hover:text-green-500">مایکروویو و فر</a></li>
                                                    <li><a href="#" class="hover:text-green-500">چای‌ساز و قهوه‌ساز</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-green-500">آب‌سردکن و تصفیه آب</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">مبلمان</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">مبل و کاناپه</a></li>
                                                    <li><a href="#" class="hover:text-green-500">صندلی و میز
                                                            ناهارخوری</a></li>
                                                    <li><a href="#" class="hover:text-green-500">تخت خواب</a></li>
                                                    <li><a href="#" class="hover:text-green-500">کمد و قفسه</a></li>
                                                    <li><a href="#" class="hover:text-green-500">میز تحریر و
                                                            کتابخانه</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">دکوراسیون</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">پرده و رومیزی</a></li>
                                                    <li><a href="#" class="hover:text-green-500">فرش و گلیم</a></li>
                                                    <li><a href="#" class="hover:text-green-500">تابلو و ساعت دیواری</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-green-500">گلدان و تزئینات</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-green-500">آینه و شمعدان</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">نور
                                                    و روشنایی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">لوستر و چراغ</a></li>
                                                    <li><a href="#" class="hover:text-green-500">لامپ و هالوژن</a></li>
                                                    <li><a href="#" class="hover:text-green-500">چراغ خواب</a></li>
                                                    <li><a href="#" class="hover:text-green-500">چراغ مطالعه</a></li>
                                                    <li><a href="#" class="hover:text-green-500">چراغ اضطراری</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">سرویس
                                                    خواب</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">ملحفه و روتختی</a></li>
                                                    <li><a href="#" class="hover:text-green-500">بالش و تشک</a></li>
                                                    <li><a href="#" class="hover:text-green-500">پتو و لحاف</a></li>
                                                    <li><a href="#" class="hover:text-green-500">روبالشی و روتشکی</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">نظافت</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">جاروبرقی</a></li>
                                                    <li><a href="#" class="hover:text-green-500">ماشین لباسشویی</a></li>
                                                    <li><a href="#" class="hover:text-green-500">اتو و میز اتو</a></li>
                                                    <li><a href="#" class="hover:text-green-500">شوینده و پاک کننده</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-green-500">سطل زباله</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">حمام
                                                    و سرویس بهداشتی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">دوش و شیرآلات</a></li>
                                                    <li><a href="#" class="hover:text-green-500">توالت و روشویی</a></li>
                                                    <li><a href="#" class="hover:text-green-500">موکت و حصیر</a></li>
                                                    <li><a href="#" class="hover:text-green-500">آینه و کابینت</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-green-500 pr-3">حیاط
                                                    و تراس</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-green-500">میز و صندلی باغچه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-green-500">چتر و سایبان</a></li>
                                                    <li><a href="#" class="hover:text-green-500">باربیکیو و منقل</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-green-500">گلدان و گیاه مصنوعی</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Fashion and clothing-->
                                    <div id="dk-fashion" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-pink-500">
                                                مشاهده تمام محصولات مد و پوشاک
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">لباس
                                                    مردانه</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">پیراهن و شلوار</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">تی‌شرت و پولوشرت</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-pink-500">کت و شلوار</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس ورزشی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس مجلسی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس زیر</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">لباس
                                                    زنانه</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">مانتو و شلوار</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">بلوز و دامن</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس مجلسی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس ورزشی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس خواب</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس زیر</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">بچه‌گانه</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">پسرانه</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">دخترانه</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">نوزادی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس مدرسه</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس عروسک</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">کفش</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">کفش مردانه</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">کفش زنانه</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">کفش ورزشی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">کفش مجلسی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">کفش بچه‌گانه</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">اکسسوری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">کیف و کوله پشتی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">کلاه و شال</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">کمربند و بند ساعت</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-pink-500">عینک آفتابی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">دستکش و جوراب</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">ساعت
                                                    و زیورآلات</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">ساعت مچی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">گردنبند و دستبند</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-pink-500">انگشتر و النگو</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">گوشواره و پابند</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">ساعت دیواری</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">لباس
                                                    عروس و داماد</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">لباس عروس</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس داماد</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">تزئینات عروسی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">کفش عروس</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-pink-500 pr-3">مزون
                                                    و اختصاصی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-pink-500">طراحی اختصاصی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">دوخت سفارشی</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">برندهای لوکس</a></li>
                                                    <li><a href="#" class="hover:text-pink-500">لباس سنتی</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Beauty and health-->
                                    <div id="dk-beauty" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-purple-500">
                                                مشاهده تمام محصولات زیبایی و سلامت
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">آرایشی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">رژ لب و برق لب</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">فونداسیون و پودر</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">سایه و خط چشم</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">ریمل و مژه</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">رژگونه و هایلایتر</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">بهداشتی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">شامپو و نرم کننده</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">صابون و ژل شستشو</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">خمیردندان و مسواک</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">ضد تعریق و
                                                            خوشبوکننده</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">تونر و مرطوب کننده</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">عطر</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">عطر مردانه</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">عطر زنانه</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">ادکلن</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">اسپری بدن</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">عطرهای اختصاصی</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">لوازم
                                                    شخصی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">تیغ و اپیلیدی</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">ماشین اصلاح مو</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">سشوار و اتوی مو</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">برس و شانه</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">ناخنگیر و قیچی</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">سلامت
                                                    و درمان</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">ویتامین و مکمل</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">لوازم پزشکی</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">داروهای بدون نسخه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">محصولات ماساژ</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">ترازو و فشارسنج</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">مراقبت
                                                    پوست</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">کرم ضد آفتاب</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">لوسیون بدن</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">ماسک صورت</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">اسکراب و پیلینگ</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">محصولات آکنه</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">مراقبت
                                                    مو</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">رنگ مو</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">محصولات ابرو و مژه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">محصولات ریش و سبیل</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">محصولات ضد ریزش</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-purple-500 pr-3">آرایشگاه
                                                    و سالن</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-purple-500">لوازم حرفه‌ای</a></li>
                                                    <li><a href="#" class="hover:text-purple-500">صندلی آرایشگاه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">آینه و میز آرایش</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-purple-500">لوازم استریل</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Toys and children-->
                                    <div id="dk-toys" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-yellow-500">
                                                مشاهده تمام محصولات اسباب بازی و کودک
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">اسباب
                                                    بازی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">ماشین و موتور</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">عروسک و پولیش</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">لگو و ساختنی</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">فکری و آموزشی</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">بازی‌های تخته‌ای</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">پوشاک
                                                    کودک</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">لباس نوزاد</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">لباس پسرانه</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">لباس دخترانه</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">کفش کودک</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">کلاه و جوراب</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">غذای
                                                    کودک</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">شیر خشک</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">پوره و غذای آماده</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">بیسکویت و تنقلات</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">مکمل و ویتامین</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">لوازم تغذیه</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">وسایل
                                                    نوزاد</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">کریر و کالسکه</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">صندلی ماشین</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">تخت و روروئک</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">پوشک و مرطوب کننده</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">شیشه شیر و پستانک</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">سرگرمی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">دوچرخه و اسکوتر</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">استخر بادی</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">تاب و سرسره</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">لوازم نقاشی</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">کتاب و قصه</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">آموزشی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">کامپیوتر کودک</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">تبلت آموزشی</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">پازل و معما</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">موسیقی کودک</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">زبان آموزی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">ایمنی
                                                    و بهداشت</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">محافظ گوشه‌ها</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">گیت و نرده محافظ</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">دماسنج و مراقبت</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">ضد عفونی کننده</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-yellow-500 pr-3">جشن
                                                    و تولد</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-yellow-500">تزئینات جشن</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">کیک و شیرینی</a></li>
                                                    <li><a href="#" class="hover:text-yellow-500">هدیه و سوپرایز</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-yellow-500">کارت دعوت</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Sports and travel-->
                                    <div id="dk-sports" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-blue-500">
                                                مشاهده تمام محصولات ورزش و سفر
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">لوازم
                                                    ورزشی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">توپ و راکت</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">دمبل و هالتر</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">طناب و کش ورزشی</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">لباس ورزشی</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">کفش ورزشی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">باشگاه
                                                    خانگی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">تردمیل و دوچرخه ثابت</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-blue-500">الپتیکال و استپر</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-blue-500">نیمکت بدنسازی</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">موسیقی ورزشی</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">لوازم جانبی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">کوهنوردی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">کفش و کتانی</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">کوله پشتی</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">چادر و کیسه خواب</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-blue-500">طناب و کارابین</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">وسایل ایمنی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">سفر</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">چمدان و ساک</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">کیف لوازم بهداشتی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-blue-500">پاوربانک مسافرتی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-blue-500">عینک و کلاه</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">نقشه و راهنما</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">کمپینگ</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">اجاق و باربیکیو</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">چراغ قوه و چراغ</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">ظروف سفری</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">تشک و زیرانداز</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">وسایل آشپزی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">دوچرخه</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">دوچرخه کوهستان</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">دوچرخه شهری</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">لوازم جانبی دوچرخه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-blue-500">کلاه ایمنی</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">پمپ و تعمیرات</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">شنا
                                                    و آبی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">مایو و عینک شنا</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">تشک و اسباب بازی آبی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-blue-500">کفش و دماغی شنا</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">لوازم غواصی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-blue-500 pr-3">ورزش‌های
                                                    تخصصی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-blue-500">گلف و تنیس</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">اسکی و اسنوبرد</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">اسب‌سواری</a></li>
                                                    <li><a href="#" class="hover:text-blue-500">پینت بال</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Books and stationery-->
                                    <div id="dk-books" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-indigo-500">
                                                مشاهده تمام محصولات کتاب و لوازم تحریر
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">کتاب</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">رمان و داستان</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">کتاب دانشگاهی</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">کودک و نوجوان</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">تاریخ و سیاست</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">مذهبی و عرفانی</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">لوازم
                                                    التحریر</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">خودکار و روان‌نویس</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">مداد و پاک‌کن</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">دفتر و کاغذ</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">جامدادی و کیف</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">خط کش و گونیا</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">هنری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">رنگ و قلمو</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">بوم و کاغذ طراحی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">مداد شمعی و پاستل</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">مجسمه سازی</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">کالیگرافی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">اداری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">پرونده و زونکن</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">مهر و تاریخ‌زن</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">منگنه و سوزن منگنه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">تمبر و پاکت نامه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">کاغذ کپی و پرینتر</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">کاغذ
                                                    و بسته‌بندی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">کاغذ کادو</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">ربان و تزئینات</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">جعبه و کارتن</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">نوار چسب و چسب</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">کارت و برچسب</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">نوشت‌افزار
                                                    دیجیتال</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">تبلت طراحی</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">قلم نوری</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">نرم‌افزار طراحی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">اسکنر و پرینتر</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">آموزشی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">فلش کارت</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">پازل آموزشی</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">نقشه و اطلس</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">کیت علمی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-indigo-500 pr-3">کتاب‌های
                                                    الکترونیکی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-indigo-500">ایبوک ریدر</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">کتاب‌های صوتی</a></li>
                                                    <li><a href="#" class="hover:text-indigo-500">اشتراک کتابخانه</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-indigo-500">اپلیکیشن‌های
                                                            مطالعه</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Cars and motorcycles-->
                                    <div id="dk-auto" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-red-500">
                                                مشاهده تمام محصولات خودرو و موتورسیکلت
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">لوازم
                                                    خودرو</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">روغن و ضد یخ</a></li>
                                                    <li><a href="#" class="hover:text-red-500">لاستیک و رینگ</a></li>
                                                    <li><a href="#" class="hover:text-red-500">باتری و استارت</a></li>
                                                    <li><a href="#" class="hover:text-red-500">فیلتر هوا و روغن</a></li>
                                                    <li><a href="#" class="hover:text-red-500">تیغه برف پاک کن</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">موتورسیکلت</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">کلاه ایمنی</a></li>
                                                    <li><a href="#" class="hover:text-red-500">لوازم یدکی موتور</a></li>
                                                    <li><a href="#" class="hover:text-red-500">پوشاک موتورسوار</a></li>
                                                    <li><a href="#" class="hover:text-red-500">زین و باربند</a></li>
                                                    <li><a href="#" class="hover:text-red-500">آینه و روشنایی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">صوتی
                                                    و تصویری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">ضبط و پخش خودرو</a></li>
                                                    <li><a href="#" class="hover:text-red-500">اسپیکر و آمپلی فایر</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-red-500">دوربین دنده عقب</a></li>
                                                    <li><a href="#" class="hover:text-red-500">هدآپ دیسپلی</a></li>
                                                    <li><a href="#" class="hover:text-red-500">کابل و اتصالات</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">ابزار</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">جعبه ابزار</a></li>
                                                    <li><a href="#" class="hover:text-red-500">آچار و پیچ گوشتی</a></li>
                                                    <li><a href="#" class="hover:text-red-500">جک و گاز آچار</a></li>
                                                    <li><a href="#" class="hover:text-red-500">فنر و کمک فنر</a></li>
                                                    <li><a href="#" class="hover:text-red-500">لوازم برقی خودرو</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">کارواش</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">شامپو و واکس</a></li>
                                                    <li><a href="#" class="hover:text-red-500">برس و اسفنج</a></li>
                                                    <li><a href="#" class="hover:text-red-500">جاذب رطوبت</a></li>
                                                    <li><a href="#" class="hover:text-red-500">دستگاه کارواش</a></li>
                                                    <li><a href="#" class="hover:text-red-500">پولیش و درخشان کننده</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">یدکی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">سیستم تعلیق</a></li>
                                                    <li><a href="#" class="hover:text-red-500">تسمه و پولی</a></li>
                                                    <li><a href="#" class="hover:text-red-500">شمع و کوئل</a></li>
                                                    <li><a href="#" class="hover:text-red-500">ترمز و کاسه چرخ</a></li>
                                                    <li><a href="#" class="hover:text-red-500">رادیاتور و شلنگ</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">ایمنی
                                                    و نگهداری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">کپسول آتش‌نشانی</a></li>
                                                    <li><a href="#" class="hover:text-red-500">جکسه و مثلث خطر</a></li>
                                                    <li><a href="#" class="hover:text-red-500">ضد سرقت و آلارم</a></li>
                                                    <li><a href="#" class="hover:text-red-500">کاور و پارکینگی</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-red-500 pr-3">لوازم
                                                    داخلی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-red-500">روکش صندلی</a></li>
                                                    <li><a href="#" class="hover:text-red-500">فرش و زیرپایی</a></li>
                                                    <li><a href="#" class="hover:text-red-500">آینه و شیشه</a></li>
                                                    <li><a href="#" class="hover:text-red-500">جاکلیدی و نگهدارنده</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Industrial and tools-->
                                    <div id="dk-tools" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-secondary-500">
                                                مشاهده تمام محصولات صنعتی و ابزار
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">ابزار
                                                    دستی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">آچار و پیچ
                                                            گوشتی</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">انبر و پliers</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">چکش و پتک</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">اره و اره مویی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">متر و خط کش</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">ابزار
                                                    برقی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">دریل و پیچ گوشتی
                                                            برقی</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">اره برقی و فرز</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">سمباده و پولیشر</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">هویه و لحیم
                                                            کاری</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">شارژر و باتری</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">ایمنی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">کلاه و عینک
                                                            ایمنی</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">دستکش و کفش
                                                            ایمنی</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">ماسک و محافظ
                                                            گوش</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">جلیقه و لباس
                                                            کار</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">کپسول آتش‌نشانی</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">اندازه‌گیری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">متر لیزری</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">کولیس و
                                                            میکرومتر</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">تراز و شاغول</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">دماسنج و رطوبت
                                                            سنج</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">آمپرمتر و مولتی
                                                            متر</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">جوشکاری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">دستگاه جوش</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">ماسک جوشکاری</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">الکترود و سیم
                                                            جوش</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">انبر و چکش
                                                            جوشکاری</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">گاز و اکسیژن</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">باغبانی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">قیچی باغبانی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">اره و تبر</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">بیل و شن کش</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">چمن زن و هرس
                                                            برقی</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">آبپاش و شلنگ</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">نگهداری
                                                    و تعمیر</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">روغن و گریس</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">چسب و درزگیر</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">سیم و کابل</a></li>
                                                    <li><a href="#" class="hover:text-secondary-500">پیچ و مهره</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-secondary-500 pr-3">ماشین‌آلات</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-secondary-500">کمپرسور باد</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">پمپ آب و شناور</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">ژنراتور و موتور</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-secondary-500">جرثقیل و بالابر</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <!--Agriculture and horticulture-->
                                    <div id="dk-garden" class="mega-tab-content hidden">
                                        <div class="flex items-center justify-between mb-8">
                                            <a href="#"
                                                class="flex items-center gap-1 text-[14px] font-black text-gray-900 dark:text-white hover:text-emerald-500">
                                                مشاهده تمام محصولات کشاورزی و باغبانی
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path d="M9 5l7 7-7 7" stroke-width="3" />
                                                </svg>
                                            </a>
                                        </div>

                                        <div class="grid grid-cols-4 gap-x-6 gap-y-10">
                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">بذر
                                                    و نهال</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">بذر سبزیجات</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">بذر گل و گیاهان
                                                            زینتی</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">نهال میوه</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">قلمه و پیاز</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">بذر صیفی جات</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">کود
                                                    و سم</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">کود حیوانی</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">کود شیمیایی</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">کود مایع و تقویتی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">سموم دفع آفات</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">قارچ کش و علف کش</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">آبیاری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">شلنگ و اتصالات</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">پمپ آب و قطره
                                                            چکان</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">آبپاش و مه پاش</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">تایمر و سیستم
                                                            اتوماتیک</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">منبع و مخزن آب</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">ابزار
                                                    باغبانی</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">بیل و بیلچه</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">چنگک و شن کش</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">قیچی باغبانی</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">اره و تبر</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">فرغون و سطل</a></li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">گل
                                                    و گیاه</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">گلدان و زیرگلدانی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">خاک و بستر کاشت</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">گیاهان آپارتمانی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">گیاهان فضای باز</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">کاکتوس و ساکولنت</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">ماشین‌آلات</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">تراکتور و تیلر</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">دروگر و کمباین</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">سمپاش و کودپاش</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">چمن زن و علف تراش</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">پمپ و موتور آب</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">پرورش
                                                    و دامداری</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">خوراک دام و طیور</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">تجهیزات مرغداری</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">لوازم زنبورداری</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">آبخوری و دانخوری</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">قرص و مکمل دامی</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div class="space-y-4">
                                                <a href="#"
                                                    class="flex items-center gap-2 text-[14px] font-black text-gray-900 dark:text-white border-r-2 border-emerald-500 pr-3">تجهیزات
                                                    گلخانه</a>
                                                <ul
                                                    class="space-y-3 pr-4 text-[12.5px] text-gray-500 dark:text-gray-400">
                                                    <li><a href="#" class="hover:text-emerald-500">پوشش گلخانه</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">سیستم گرمایشی</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">سیستم تهویه</a></li>
                                                    <li><a href="#" class="hover:text-emerald-500">قفسه و گروباکس</a>
                                                    </li>
                                                    <li><a href="#" class="hover:text-emerald-500">کنترل رطوبت و دما</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </li>

                    <li class="group/megalist static">
                        <a href="#"
                            class="flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors py-4">
                            مگالیست منو
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M19 9l-7 7-7-7" />
                            </svg>
                        </a>

                        <div
                            class="absolute top-full right-0 left-0 w-full bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-2xl opacity-0 invisible group-hover/megalist:opacity-100 group-hover/megalist:visible transition-all duration-300 z-40 transform translate-y-2 group-hover/megalist:translate-y-0">
                            <div class="container mx-auto px-8 py-10">
                                <div class="grid grid-cols-5 gap-8">
                                    <!--Column 1: Most popular brands-->
                                    <div class="col-span-3 grid grid-cols-3 gap-6">
                                        <!--Electronics brands-->
                                        <div class="space-y-4">
                                            <h4 class="font-black text-sm mb-4 dark:text-white flex items-center gap-2">
                                                <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                                </svg>
                                                لوازم الکترونیکی
                                            </h4>
                                            <ul class="space-y-3">
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        اپل (Apple)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-400 rounded-full"></span>
                                                        سامسونگ (Samsung)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-300 rounded-full"></span>
                                                        سونی (Sony)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        هواوی (Huawei)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        ال‌جی (LG)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        شیائومی (Xiaomi)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-400 rounded-full"></span>
                                                        دِل (Dell)
                                                    </a></li>
                                            </ul>
                                        </div>

                                        <!--Clothing and fashion brands-->
                                        <div class="space-y-4">
                                            <h4 class="font-black text-sm mb-4 dark:text-white flex items-center gap-2">
                                                <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                پوشاک و مد
                                            </h4>
                                            <ul class="space-y-3">
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        زارا (Zara)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-400 rounded-full"></span>
                                                        اچ‌اند‌ام (H&M)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-300 rounded-full"></span>
                                                        گپ (Gap)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        نایک (Nike)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-700 rounded-full"></span>
                                                        آدیداس (Adidas)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-800 rounded-full"></span>
                                                        پوما (Puma)
                                                    </a></li>
                                            </ul>
                                        </div>

                                        <!--Home appliance brands-->
                                        <div class="space-y-4">
                                            <h4 class="font-black text-sm mb-4 dark:text-white flex items-center gap-2">
                                                <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                                </svg>
                                                لوازم خانگی
                                            </h4>
                                            <ul class="space-y-3">
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        بوش (Bosch)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-400 rounded-full"></span>
                                                        سامسونگ خانگی
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-300 rounded-full"></span>
                                                        ال‌جی خانگی
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        پاناسونیک (Panasonic)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-700 rounded-full"></span>
                                                        فیلیپس (Philips)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-800 rounded-full"></span>
                                                        کنوود (Kenwood)
                                                    </a></li>
                                            </ul>
                                        </div>

                                        <!--Beauty and health brands-->
                                        <div class="space-y-4">
                                            <h4 class="font-black text-sm mb-4 dark:text-white flex items-center gap-2">
                                                <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                زیبایی و سلامت
                                            </h4>
                                            <ul class="space-y-3">
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        لورآل (L'Oréal)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-400 rounded-full"></span>
                                                        شنل (Chanel)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-300 rounded-full"></span>
                                                        دیور (Dior)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        نیوآ (Nivea)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        گرن (Garnier)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-400 rounded-full"></span>
                                                        وازلین (Vaseline)
                                                    </a></li>
                                            </ul>
                                        </div>

                                        <!--Sports brands-->
                                        <div class="space-y-4">
                                            <h4 class="font-black text-sm mb-4 dark:text-white flex items-center gap-2">
                                                <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                                </svg>
                                                ورزشی
                                            </h4>
                                            <ul class="space-y-3">
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        نایک (Nike)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-700 rounded-full"></span>
                                                        آدیداس (Adidas)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-800 rounded-full"></span>
                                                        پوما (Puma)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        ریبوک (Reebok)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        آندر آرمور (Under Armour)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-700 rounded-full"></span>
                                                        اسکچرز (Skechers)
                                                    </a></li>
                                            </ul>
                                        </div>

                                        <!--Iranian brands-->
                                        <div class="space-y-4">
                                            <h4 class="font-black text-sm mb-4 dark:text-white flex items-center gap-2">
                                                <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                برندهای ایرانی
                                            </h4>
                                            <ul class="space-y-3">
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        ایران خودرو
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-400 rounded-full"></span>
                                                        سایپا
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-300 rounded-full"></span>
                                                        پارس خودرو
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        شاتل
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-500 rounded-full"></span>
                                                        صانع (موبایل)
                                                    </a></li>
                                                <li><a href="#"
                                                        class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-2">
                                                        <span class="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                        مارال (لوازم خانگی)
                                                    </a></li>
                                            </ul>
                                        </div>
                                    </div>

                                    <!--Second column: Brand images-->
                                    <div class="col-span-2">
                                        <div class="grid grid-cols-2 gap-4 mb-6">
                                            <!--Luxury brands-->
                                            <div class="relative overflow-hidden rounded-2xl h-40 group/img">
                                                <a href="">
                                                    <img src="assets/images/banner/banner-four-3.jpg"
                                                        class="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110">
                                                </a>
                                            </div>

                                            <!--Advanced technology-->
                                            <div class="relative overflow-hidden rounded-2xl h-40 group/img">
                                                <a href="">
                                                    <img src="assets/images/banner/banner-11.jpg"
                                                        class="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110">
                                                </a>
                                            </div>
                                        </div>

                                        <!--Special brands-->
                                        <div class="space-y-4">
                                            <h4 class="font-black text-sm mb-4 dark:text-white">برندهای ویژه امروز</h4>
                                            <div class="grid grid-cols-2 gap-3">
                                                <a href="#"
                                                    class="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all group/item">
                                                    <div
                                                        class="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                                                        <span
                                                            class="text-primary-600 dark:text-primary-400 font-bold text-sm">AP</span>
                                                    </div>
                                                    <div>
                                                        <span
                                                            class="text-xs font-semibold dark:text-white group-hover/item:text-primary-500">اپل</span>
                                                        <p class="text-xs text-gray-500">تا ۳۰٪ تخفیف</p>
                                                    </div>
                                                </a>

                                                <a href="#"
                                                    class="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all group/item">
                                                    <div
                                                        class="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                                                        <span
                                                            class="text-primary-600 dark:text-primary-400 font-bold text-sm">SA</span>
                                                    </div>
                                                    <div>
                                                        <span
                                                            class="text-xs font-semibold dark:text-white group-hover/item:text-primary-500">سامسونگ</span>
                                                        <p class="text-xs text-gray-500">هدیه خرید</p>
                                                    </div>
                                                </a>

                                                <a href="#"
                                                    class="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all group/item">
                                                    <div
                                                        class="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                                                        <span
                                                            class="text-primary-600 dark:text-primary-400 font-bold text-sm">NI</span>
                                                    </div>
                                                    <div>
                                                        <span
                                                            class="text-xs font-semibold dark:text-white group-hover/item:text-primary-500">نایک</span>
                                                        <p class="text-xs text-gray-500">حراج ویژه</p>
                                                    </div>
                                                </a>

                                                <a href="#"
                                                    class="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all group/item">
                                                    <div
                                                        class="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                                                        <span
                                                            class="text-primary-600 dark:text-primary-400 font-bold text-sm">LO</span>
                                                    </div>
                                                    <div>
                                                        <span
                                                            class="text-xs font-semibold dark:text-white group-hover/item:text-primary-500">لورآل</span>
                                                        <p class="text-xs text-gray-500">کادو رایگان</p>
                                                    </div>
                                                </a>
                                            </div>
                                        </div>

                                        <!--Top category-->
                                        <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                                            <h4 class="font-black text-sm mb-4 dark:text-white">دسته‌بندی‌های برتر</h4>
                                            <div class="flex flex-wrap gap-2">
                                                <a href="#"
                                                    class="px-3 py-1.5 text-xs rounded-full border border-gray-300 dark:text-white dark:border-gray-700 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-500 transition-all">
                                                    گوشی‌های هوشمند
                                                </a>
                                                <a href="#"
                                                    class="px-3 py-1.5 text-xs rounded-full border border-gray-300 dark:text-white dark:border-gray-700 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-500 transition-all">
                                                    لپ‌تاپ‌های گیمینگ
                                                </a>
                                                <a href="#"
                                                    class="px-3 py-1.5 text-xs rounded-full border border-gray-300 dark:text-white dark:border-gray-700 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-500 transition-all">
                                                    لباس ورزشی
                                                </a>
                                                <a href="#"
                                                    class="px-3 py-1.5 text-xs rounded-full border border-gray-300 dark:text-white dark:border-gray-700 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-500 transition-all">
                                                    لوازم آرایشی
                                                </a>
                                                <a href="#"
                                                    class="px-3 py-1.5 text-xs rounded-full border border-gray-300 dark:text-white dark:border-gray-700 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-500 transition-all">
                                                    اسباب‌بازی
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!--Bottom line with quick links-->
                                <div class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                                    <div class="flex items-center justify-between">
                                        <div class="flex items-center gap-6">
                                            <a href="#"
                                                class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-1">
                                                <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                </svg>
                                                پرطرفدارترین‌ها
                                            </a>
                                            <a href="#"
                                                class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-1">
                                                <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                جدیدترین برندها
                                            </a>
                                            <a href="#"
                                                class="text-xs text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors flex items-center gap-1">
                                                <svg class="w-4 h-4" fill="none" stroke="currentColor"
                                                    viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                </svg>
                                                پرفروش‌ترین‌ها
                                            </a>
                                        </div>
                                        <a href="#"
                                            class="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors flex items-center gap-1">
                                            مشاهده همه برندها
                                            <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor"
                                                viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>

                    <li class="relative group/drop">
                        <button
                            class="flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors py-4 w-full lg:w-auto">
                            منوی آبشاری
                            <svg class="w-4 h-4 transition-transform group-hover/drop:rotate-180" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        <ul
                            class="lg:absolute lg:top-full lg:right-0 w-full lg:w-64 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl lg:rounded-2xl py-2 opacity-0 invisible group-hover/drop:opacity-100 group-hover/drop:visible lg:transform lg:translate-y-2 lg:group-hover/drop:translate-y-0 transition-all duration-300 z-50 hidden lg:block mobile-menu-content">
                            <li class="relative p-2 group/subdrop">
                                <a href="#"
                                    class="flex rounded items-center justify-between px-4 py-3 text-xs text-gray-600 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 transition-colors">
                                    <span class="flex items-center gap-3">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"
                                                stroke-width="2" />
                                        </svg>
                                        واحد پشتیبانی
                                    </span>
                                    <svg class="w-3 h-3 lg:block hidden" xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M15.75 19.5 8.25 12l7.5-7.5" />
                                    </svg>
                                </a>

                                <ul
                                    class="lg:absolute lg:right-full lg:top-0 w-full lg:w-56 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl lg:rounded-2xl py-2 opacity-0 invisible group-hover/subdrop:opacity-100 group-hover/subdrop:visible lg:transform lg:translate-x-2 lg:group-hover/subdrop:translate-x-0 transition-all duration-300 hidden lg:block">
                                    <li><a href="#"
                                            class="block px-4 py-2 text-[11px] hover:text-primary-500 dark:text-gray-400">تماس
                                            با اپراتور</a></li>
                                    <li><a href="#"
                                            class="block px-4 py-2 text-[11px] hover:text-primary-500 dark:text-gray-400">ارسال
                                            تیکت</a></li>
                                    <li><a href="#"
                                            class="block px-4 py-2 text-[11px] hover:text-primary-500 dark:text-gray-400">چت
                                            آنلاین</a></li>
                                </ul>
                            </li>
                            <li class="p-2">
                                <a href="#"
                                    class="flex rounded items-center gap-3 px-4 py-3 text-xs text-gray-600 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 transition-colors">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                            stroke-width="2" />
                                    </svg>
                                    سوالات متداول
                                </a>
                            </li>
                        </ul>
                    </li>

                    <li>
                        <a href="#"
                            class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 flex items-center gap-1 transition-colors group">
                            <span
                                class="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse group-hover:scale-125 transition-transform"></span>
                            شگفت‌انگیزها
                        </a>
                    </li>

                    <li>
                        <a href="#"
                            class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">پرفروش‌ترین‌ها</a>
                    </li>

                    <li>
                        <a href="#"
                            class="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">وبلاگ</a>
                    </li>

                    <li class="mr-auto flex items-center gap-4">
                        <div class="h-4 w-[1px] bg-gray-200 dark:bg-gray-800"></div>

                        <a href="#"
                            class="flex items-center gap-1.5 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                            <svg class="w-4 h-4 text-secondary-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd"
                                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                    clip-rule="evenodd"></path>
                            </svg>
                            ارسال به: <span class="text-gray-800 dark:text-gray-200">تهران، سعادت‌آباد</span>
                        </a>
                    </li>
                </ul>
            </div>
        </nav>

    </header>
    <!-- END HEADER -->
</template>