<template>
    <!--Mobile Menu-->
    <div id="mobile-menu" class="fixed inset-0 z-[1100] pointer-events-none">
        <div
            class="absolute inset-0 bg-black/40 dark:bg-black/70 opacity-0 transition-opacity duration-500 backdrop-blur-sm menu-overlay cursor-pointer">
        </div>

        <div
            class="absolute right-0 top-0 h-full w-[320px] bg-white/70 dark:bg-gray-950/80 backdrop-blur-2xl shadow-[-15px_0_50px_rgba(0,0,0,0.2)] transform translate-x-full transition-transform duration-500 pointer-events-auto flex flex-col border-l border-gray-200/50 dark:border-white/10">

            <div
                class="p-5 border-b border-gray-200/50 dark:border-gray-800 flex justify-between items-center bg-white/30 dark:bg-gray-900/30">
                <div class="flex items-center gap-2">
                    <div
                        class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/40">
                        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M4 6h16M4 12h16m-7 6h7" stroke-width="2.5" stroke-linecap="round" />
                        </svg>
                    </div>
                    <span class="font-black text-xl dark:text-white">منوی اصلی</span>
                </div>
                <button
                    class="close-menu p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 rounded-xl transition-all border border-transparent hover:border-red-100">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" stroke-width="2.5" stroke-linecap="round" />
                    </svg>
                </button>
            </div>

            <div class="flex-1 overflow-y-auto custom-scrollbar pt-2">

                <div class="px-4 mb-6">
                    <div onclick="openLoginModal()"
                        class="p-4 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-500/20 flex items-center justify-between cursor-pointer group transition-all active:scale-95">
                        <div class="flex items-center gap-3">
                            <div
                                class="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                        stroke-width="1.5" />
                                </svg>
                            </div>
                            <div>
                                <span class="block font-black text-sm">ورود یا ثبت‌نام</span>
                                <span class="block text-[10px] opacity-70 mt-0.5">مشاهده پنل کاربری</span>
                            </div>
                        </div>
                        <svg class="w-5 h-5 opacity-50 group-hover:translate-x-[-5px] transition-transform" fill="none"
                            stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M15 19l-7-7 7-7" stroke-width="3" />
                        </svg>
                    </div>
                </div>

                <nav class="px-3 pb-20">
                    <!--Product classification-->
                    <div class="flex items-center gap-2 px-3 mb-3">
                        <span class="w-1 h-4 bg-blue-600 rounded-full"></span>
                        <span class="text-[11px] font-black text-gray-400 uppercase tracking-widest">دسته‌بندی
                            کالاها</span>
                    </div>

                    <ul class="space-y-3">
                        <!--Digital goods-->
                        <li class="menu-item">
                            <button
                                class="layer-btn w-full flex items-center justify-between p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-sm transition-all hover:bg-white/60">
                                <div class="flex items-center gap-3 text-gray-800 dark:text-gray-200">
                                    <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                            stroke-width="1.5" />
                                    </svg>
                                    <span class="font-black text-sm">کالای دیجیتال</span>
                                </div>
                                <svg class="w-4 h-4 text-gray-400 arrow-icon transition-transform duration-300"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 9l-7 7-7-7" stroke-width="3" />
                                </svg>
                            </button>

                            <ul
                                class="hidden submenu mt-2 mr-2 space-y-2 border-r-2 border-blue-500/20 pr-2 overflow-hidden transition-all duration-300">
                                <li>
                                    <button
                                        class="layer-btn w-full flex items-center justify-between p-3 rounded-xl bg-white/30 dark:bg-white/5 border border-gray-200/50 hover:bg-blue-50/50">
                                        <span class="font-bold text-xs text-gray-700 dark:text-gray-300">گوشی
                                            موبایل</span>
                                        <svg class="w-3 h-3 text-gray-400 arrow-icon transition-transform" fill="none"
                                            stroke="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 9l-7 7-7-7" stroke-width="3" />
                                        </svg>
                                    </button>

                                    <ul class="hidden submenu mt-2 mr-2 space-y-2 border-r-2 border-gray-400/20 pr-2">
                                        <li>
                                            <button
                                                class="layer-btn w-full flex items-center justify-between p-2 rounded-lg bg-white/20 dark:bg-white/5 text-gray-600 dark:text-gray-400">
                                                <span class="font-bold text-[11px]">گوشی اپل (iPhone)</span>
                                                <svg class="w-3 h-3 text-gray-400 arrow-icon" fill="none"
                                                    stroke="currentColor" viewBox="0 0 24 24">
                                                    <path d="M19 9l-7 7-7-7" stroke-width="3" />
                                                </svg>
                                            </button>

                                            <ul
                                                class="hidden submenu mt-1 mr-2 space-y-1 pr-4 bg-gray-50/50 dark:bg-black/20 rounded-lg">
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        iPhone 15</a></li>
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        iPhone 14</a></li>
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        iPhone 13</a></li>
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        iPhone 12</a></li>
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        iPhone SE</a></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <button
                                                class="layer-btn w-full flex items-center justify-between p-2 rounded-lg bg-white/20 dark:bg-white/5 text-gray-600 dark:text-gray-400">
                                                <span class="font-bold text-[11px]">گوشی سامسونگ</span>
                                                <svg class="w-3 h-3 text-gray-400 arrow-icon" fill="none"
                                                    stroke="currentColor" viewBox="0 0 24 24">
                                                    <path d="M19 9l-7 7-7-7" stroke-width="3" />
                                                </svg>
                                            </button>

                                            <ul
                                                class="hidden submenu mt-1 mr-2 space-y-1 pr-4 bg-gray-50/50 dark:bg-black/20 rounded-lg">
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        Galaxy S</a></li>
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        Galaxy A</a></li>
                                                <li><a href="#"
                                                        class="block p-3 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">سری
                                                        Galaxy Z</a></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <a href="#"
                                                class="block p-2 pl-4 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">گوشی
                                                شیائومی</a>
                                        </li>
                                        <li>
                                            <a href="#"
                                                class="block p-2 pl-4 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">گوشی
                                                هوآوی</a>
                                        </li>
                                        <li>
                                            <a href="#"
                                                class="block p-2 pl-4 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">گوشی
                                                انارد</a>
                                        </li>
                                    </ul>
                                </li>
                                <li>
                                    <button
                                        class="layer-btn w-full flex items-center justify-between p-3 rounded-xl bg-white/30 dark:bg-white/5 border border-gray-200/50 hover:bg-blue-50/50">
                                        <span class="font-bold text-xs text-gray-700 dark:text-gray-300">لپ‌تاپ و
                                            کامپیوتر</span>
                                        <svg class="w-3 h-3 text-gray-400 arrow-icon transition-transform" fill="none"
                                            stroke="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 9l-7 7-7-7" stroke-width="3" />
                                        </svg>
                                    </button>

                                    <ul class="hidden submenu mt-2 mr-2 space-y-2 border-r-2 border-gray-400/20 pr-2">
                                        <li><a href="#"
                                                class="block p-2 pl-4 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">لپ‌تاپ
                                                گیمینگ</a></li>
                                        <li><a href="#"
                                                class="block p-2 pl-4 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">لپ‌تاپ
                                                تجاری</a></li>
                                        <li><a href="#"
                                                class="block p-2 pl-4 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">مک‌بوک
                                                اپل</a></li>
                                        <li><a href="#"
                                                class="block p-2 pl-4 text-[10px] text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">قطعات
                                                کامپیوتر</a></li>
                                    </ul>
                                </li>
                                <li>
                                    <a href="#"
                                        class="flex items-center justify-between p-3 rounded-xl bg-white/30 dark:bg-white/5 border border-gray-200/50 hover:bg-blue-50/50">
                                        <span class="font-bold text-xs text-gray-700 dark:text-gray-300">هدفون و
                                            هندزفری</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#"
                                        class="flex items-center justify-between p-3 rounded-xl bg-white/30 dark:bg-white/5 border border-gray-200/50 hover:bg-blue-50/50">
                                        <span class="font-bold text-xs text-gray-700 dark:text-gray-300">ساعت
                                            هوشمند</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#"
                                        class="flex items-center justify-between p-3 rounded-xl bg-white/30 dark:bg-white/5 border border-gray-200/50 hover:bg-blue-50/50">
                                        <span class="font-bold text-xs text-gray-700 dark:text-gray-300">کنسول
                                            بازی</span>
                                    </a>
                                </li>
                            </ul>
                        </li>

                        <!--Home and kitchen-->
                        <li class="menu-item">
                            <button
                                class="layer-btn w-full flex items-center justify-between p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-sm transition-all hover:bg-white/60">
                                <div class="flex items-center gap-3 text-gray-800 dark:text-gray-200">
                                    <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path
                                            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                            stroke-width="1.5" />
                                    </svg>
                                    <span class="font-black text-sm">خانه و آشپزخانه</span>
                                </div>
                                <svg class="w-4 h-4 text-gray-400 arrow-icon transition-transform duration-300"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 9l-7 7-7-7" stroke-width="3" />
                                </svg>
                            </button>

                            <ul
                                class="hidden submenu mt-2 mr-2 space-y-2 border-r-2 border-green-500/20 pr-2 overflow-hidden transition-all duration-300">
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors">لوازم
                                        آشپزخانه</a></li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors">مبلمان
                                        و دکوراسیون</a></li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors">سرویس
                                        خواب</a></li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors">نور
                                        و روشنایی</a></li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors">نظافت
                                        و بهداشت</a></li>
                            </ul>
                        </li>

                        <!--Fashion and clothing-->
                        <li class="menu-item">
                            <button
                                class="layer-btn w-full flex items-center justify-between p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-sm transition-all hover:bg-white/60">
                                <div class="flex items-center gap-3 text-gray-800 dark:text-gray-200">
                                    <svg class="w-5 h-5 text-pink-500" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            stroke-width="1.5" />
                                    </svg>
                                    <span class="font-black text-sm">مد و پوشاک</span>
                                </div>
                                <svg class="w-4 h-4 text-gray-400 arrow-icon transition-transform duration-300"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 9l-7 7-7-7" stroke-width="3" />
                                </svg>
                            </button>

                            <ul
                                class="hidden submenu mt-2 mr-2 space-y-2 border-r-2 border-pink-500/20 pr-2 overflow-hidden transition-all duration-300">
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-pink-600 transition-colors">لباس
                                        مردانه</a></li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-pink-600 transition-colors">لباس
                                        زنانه</a></li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-pink-600 transition-colors">کفش</a>
                                </li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-pink-600 transition-colors">اکسسوری</a>
                                </li>
                                <li><a href="#"
                                        class="block p-3 text-xs text-gray-600 dark:text-gray-400 hover:text-pink-600 transition-colors">زیورآلات</a>
                                </li>
                            </ul>
                        </li>

                        <!--Beauty and health-->
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-sm text-gray-800 dark:text-gray-200 font-black text-sm">
                                <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                        stroke-width="1.5" />
                                </svg>
                                زیبایی و سلامت
                            </a>
                        </li>

                        <!--Sports and travel-->
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-sm text-gray-800 dark:text-gray-200 font-black text-sm">
                                <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                                        stroke-width="1.5" />
                                </svg>
                                ورزش و سفر
                            </a>
                        </li>

                        <!--Books and stationery-->
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-sm text-gray-800 dark:text-gray-200 font-black text-sm">
                                <svg class="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                        stroke-width="1.5" />
                                </svg>
                                کتاب و لوازم تحریر
                            </a>
                        </li>

                        <!--The amazing-->
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-sm text-gray-800 dark:text-gray-200 font-black text-sm">
                                <svg class="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-width="1.5" />
                                </svg>
                                شگفت‌انگیزها
                            </a>
                        </li>

                        <!--Special sale-->
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-red-500 to-secondary-500 text-white shadow-lg shadow-red-500/20">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                                        stroke-width="1.5" />
                                </svg>
                                <span class="font-black text-sm">فروش ویژه</span>
                            </a>
                        </li>
                    </ul>

                    <!--Customer service-->
                    <div class="flex items-center gap-2 px-3 mt-8 mb-3">
                        <span class="w-1 h-4 bg-blue-600 rounded-full"></span>
                        <span class="text-[11px] font-black text-gray-400 uppercase tracking-widest">خدمات
                            مشتریان</span>
                    </div>

                    <ul class="space-y-3 mb-6">
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 text-gray-700 dark:text-gray-300 text-xs">
                                <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        stroke-width="1.5" />
                                </svg>
                                پشتیبانی 24 ساعته
                            </a>
                        </li>
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 text-gray-700 dark:text-gray-300 text-xs">
                                <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                        stroke-width="1.5" />
                                </svg>
                                سوالات متداول
                            </a>
                        </li>
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 text-gray-700 dark:text-gray-300 text-xs">
                                <svg class="w-4 h-4 text-purple-500" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                        stroke-width="1.5" />
                                </svg>
                                گارانتی و ضمانت
                            </a>
                        </li>
                        <li>
                            <a href="#"
                                class="flex items-center gap-3 p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 text-gray-700 dark:text-gray-300 text-xs">
                                <svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M3 10h11M3 14h7m10-8v8a2 2 0 01-2 2h-4.586l-1.707 1.707a1 1 0 01-1.414 0L7.586 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2z"
                                        stroke-width="1.5" />
                                </svg>
                                بازگرداندن کالا
                            </a>
                        </li>
                    </ul>

                    <!--Contact information-->
                    <div class="mt-8 pt-6 border-t border-gray-200/50 dark:border-gray-800 space-y-6">
                        <div class="flex flex-col gap-3 px-3">
                            <a href="tel:0210000"
                                class="flex items-center gap-3 text-xs font-bold text-gray-500 dark:text-gray-400">
                                <svg class="w-5 h-5 p-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm" fill="none"
                                    stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        stroke-width="1.5" />
                                </svg>
                                پشتیبانی: 123456-021
                            </a>
                            <a href="mailto:info@digikala.com"
                                class="flex items-center gap-3 text-xs font-bold text-gray-500 dark:text-gray-400">
                                <svg class="w-5 h-5 p-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm" fill="none"
                                    stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                        stroke-width="1.5" />
                                </svg>
                                ایمیل: info@digikala.com
                            </a>
                        </div>

                        <!-- شبکه‌های اجتماعی -->
                        <div class="flex gap-4">
                            <a href="#"
                                class="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:border-blue-600 transition-all group">
                                <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z">
                                    </path>
                                </svg>
                            </a>
                            <a href="#"
                                class="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400 transition-all group">
                                <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z">
                                    </path>
                                </svg>
                            </a>
                            <a href="#"
                                class="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400 transition-all group">
                                <svg class="w-5 h-5 group-hover:scale-110 transition-transform"
                                    xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 64 64">
                                    <path fill="currentColor"
                                        d="m62.8 10.8l-9.4 44c-.7 3.1-2.5 3.8-5.1 2.4L34.2 46.8l-6.9 6.6c-.7.7-1.4 1.4-3 1.4l1.1-14.5l26.3-23.9c1.1-1.1-.3-1.5-1.7-.6L17.3 36.4L3.2 32.1c-3.1-1-3.1-3.1.7-4.5L58.7 6.3c2.7-.8 5 .6 4.1 4.5" />
                                </svg>
                            </a>
                            <a href="#"
                                class="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400 transition-all group">
                                <svg class="w-5 h-5 group-hover:scale-110 transition-transform"
                                    xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                                    <!-- Icon from Tabler Icons by Paweł Kuna - https://github.com/tabler/tabler-icons/blob/master/LICENSE -->
                                    <path fill="currentColor"
                                        d="M18 3a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM9 9v6a1 1 0 0 0 1.514.857l5-3a1 1 0 0 0 0-1.714l-5-3A1 1 0 0 0 9 9" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    </div>
    <!--END Mobile Menu-->
</template>