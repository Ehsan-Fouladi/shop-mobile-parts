<template>
    <!--LOGIN MODAL-->
    <div id="login-modal"
        class="fixed inset-0 bg-gray-900/60 dark:bg-black/90 flex items-center justify-center z-[1000] opacity-0 pointer-events-none transition-all duration-500 backdrop-blur-md p-4">

        <div
            class="relative w-[92%] max-w-[430px] transform scale-95 translate-y-10 transition-all duration-500 my-auto h-fit">

            <div class="absolute -inset-4 bg-blue-500/20 blur-[50px] rounded-[4rem] -z-10"></div>

            <div
                class="relative bg-white/80 dark:bg-gray-950/85 backdrop-blur-3xl rounded-[3.5rem] border border-white dark:border-white/10 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.2)] overflow-y-auto max-h-[92vh] scroll-smooth scrollbar-hide">

                <button onclick="closeLoginModal()"
                    class="close-login absolute top-6 left-6 w-11 h-11 flex items-center justify-center rounded-2xl bg-white/50 dark:bg-white/5 text-gray-400 hover:text-blue-600 hover:scale-110 transition-all border border-white/80 dark:border-white/5 shadow-sm z-50">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                            d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div class="p-8 lg:p-12">
                    <div id="auth-steps">

                        <div id="step-1" class="auth-step transition-all duration-300">
                            <div class="text-center mb-10">
                                <div class="relative w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-8">
                                    <div
                                        class="absolute inset-0 bg-blue-500/20 rounded-[2.5rem] rotate-12 animate-pulse">
                                    </div>
                                    <div
                                        class="relative w-full h-full bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-[2.5rem] flex items-center justify-center text-blue-600 shadow-2xl border border-white dark:border-gray-700">
                                        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <h3
                                    class="text-2xl lg:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                                    خوش آمدید
                                </h3>
                                <div class="flex items-center justify-center gap-2 mt-3">
                                    <span class="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
                                    <p class="text-sm text-gray-500 dark:text-gray-400 font-bold">ورود یا ثبت‌نام در
                                        سایت</p>
                                </div>
                            </div>

                            <div class="space-y-6">
                                <div class="space-y-2 text-right">
                                    <label
                                        class="text-[12px] font-black text-gray-400 dark:text-gray-500 mr-2 uppercase">شماره
                                        موبایل</label>
                                    <div class="relative group">
                                        <div
                                            class="absolute inset-y-0 right-5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <input type="tel" id="phoneInput" dir="ltr" maxlength="11"
                                            placeholder="09123456789"
                                            class="w-full bg-gray-100/50 dark:bg-white/5 border-2 border-transparent focus:border-blue-500/30 focus:bg-white dark:focus:bg-gray-900 rounded-[2rem] p-5 pr-14 outline-none font-black text-xl sm:text-2xl tracking-[0.1em] text-gray-900 dark:text-white transition-all shadow-inner">
                                    </div>
                                </div>

                                <button onclick="goToStep(2)"
                                    class="group relative w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[2rem] transition-all active:scale-[0.97] overflow-hidden shadow-xl shadow-blue-500/25">
                                    <div
                                        class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]">
                                    </div>
                                    <span class="relative flex items-center justify-center gap-3 text-lg">تایید و دریافت
                                        کد</span>
                                </button>

                                <div class="relative flex items-center justify-center py-2">
                                    <div class="flex-grow border-t border-gray-200 dark:border-white/10"></div>
                                    <span
                                        class="relative z-10 px-4 text-[11px] font-black text-gray-400 bg-transparent uppercase">یا
                                        از
                                        طریق</span>
                                    <div class="flex-grow border-t border-gray-200 dark:border-white/10"></div>
                                </div>

                                <button
                                    class="w-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-700 dark:text-gray-200 py-4 rounded-3xl flex items-center justify-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all font-bold shadow-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16">
                                        <g fill="none" fill-rule="evenodd" clip-rule="evenodd">
                                            <path fill="#F44336"
                                                d="M7.209 1.061c.725-.081 1.154-.081 1.933 0a6.57 6.57 0 0 1 3.65 1.82a100 100 0 0 0-1.986 1.93q-1.876-1.59-4.188-.734q-1.696.78-2.362 2.528a78 78 0 0 1-2.148-1.658a.26.26 0 0 0-.16-.027q1.683-3.245 5.26-3.86"
                                                opacity=".987"></path>
                                            <path fill="#FFC107"
                                                d="M1.946 4.92q.085-.013.161.027a78 78 0 0 0 2.148 1.658A7.6 7.6 0 0 0 4.04 7.99q.037.678.215 1.331L2 11.116Q.527 8.038 1.946 4.92"
                                                opacity=".997"></path>
                                            <path fill="#448AFF"
                                                d="M12.685 13.29a26 26 0 0 0-2.202-1.74q1.15-.812 1.396-2.228H8.122V6.713q3.25-.027 6.497.055q.616 3.345-1.423 6.032a7 7 0 0 1-.51.49"
                                                opacity=".999"></path>
                                            <path fill="#43A047"
                                                d="M4.255 9.322q1.23 3.057 4.51 2.854a3.94 3.94 0 0 0 1.718-.626q1.148.812 2.202 1.74a6.62 6.62 0 0 1-4.027 1.684a6.4 6.4 0 0 1-1.02 0Q3.82 14.524 2 11.116z"
                                                opacity=".993"></path>
                                        </g>
                                    </svg>
                                    <span>ادامه با حساب گوگل</span>
                                </button>
                            </div>
                        </div>

                        <div id="step-2" class="auth-step hidden opacity-0 scale-95 transition-all duration-300">
                            <div class="text-center mb-10">
                                <div class="relative w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-6">
                                    <div
                                        class="absolute inset-0 bg-secondary-500/20 rounded-[2rem] rotate-12 animate-pulse">
                                    </div>
                                    <div
                                        class="relative w-full h-full bg-white dark:bg-gray-800 rounded-[2rem] flex items-center justify-center text-secondary-500 border border-secondary-100 dark:border-gray-700 shadow-xl">
                                        <svg class="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                </div>
                                <h3 class="text-2xl font-black text-gray-900 dark:text-white">تایید شماره</h3>
                                <p class="text-sm text-gray-500 dark:text-gray-400 mt-3 font-bold">کد ۵ رقمی به شماره
                                    <span class="text-blue-600 dark:text-blue-400" dir="ltr"
                                        id="displayPhone">0912***45</span> ارسال شد
                                </p>
                            </div>

                            <div class="space-y-8">
                                <div id="otp-container" class="flex flex-row justify-center gap-2 lg:gap-3" dir="ltr">
                                    <input type="text" inputmode="numeric" maxlength="1"
                                        class="otp-field w-11 lg:w-12 h-16 bg-gray-100/50 dark:bg-white/5 border-2 border-transparent focus:border-blue-500/40 focus:bg-white dark:focus:bg-gray-900 rounded-2xl text-center font-black text-2xl outline-none text-gray-900 dark:text-white transition-all shadow-inner">
                                    <input type="text" inputmode="numeric" maxlength="1"
                                        class="otp-field w-11 lg:w-12 h-16 bg-gray-100/50 dark:bg-white/5 border-2 border-transparent focus:border-blue-500/40 focus:bg-white dark:focus:bg-gray-900 rounded-2xl text-center font-black text-2xl outline-none text-gray-900 dark:text-white transition-all shadow-inner">
                                    <input type="text" inputmode="numeric" maxlength="1"
                                        class="otp-field w-11 lg:w-12 h-16 bg-gray-100/50 dark:bg-white/5 border-2 border-transparent focus:border-blue-500/40 focus:bg-white dark:focus:bg-gray-900 rounded-2xl text-center font-black text-2xl outline-none text-gray-900 dark:text-white transition-all shadow-inner">
                                    <input type="text" inputmode="numeric" maxlength="1"
                                        class="otp-field w-11 lg:w-12 h-16 bg-gray-100/50 dark:bg-white/5 border-2 border-transparent focus:border-blue-500/40 focus:bg-white dark:focus:bg-gray-900 rounded-2xl text-center font-black text-2xl outline-none text-gray-900 dark:text-white transition-all shadow-inner">
                                    <input type="text" inputmode="numeric" maxlength="1"
                                        class="otp-field w-11 lg:w-12 h-16 bg-gray-100/50 dark:bg-white/5 border-2 border-transparent focus:border-blue-500/40 focus:bg-white dark:focus:bg-gray-900 rounded-2xl text-center font-black text-2xl outline-none text-gray-900 dark:text-white transition-all shadow-inner">
                                </div>

                                <div class="space-y-4">
                                    <button
                                        class="group relative w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[2rem] transition-all active:scale-[0.97] overflow-hidden shadow-xl shadow-blue-500/25">
                                        <div
                                            class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]">
                                        </div>
                                        <span class="relative text-lg">ورود به حساب کاربری</span>
                                    </button>
                                    <div class="flex flex-col items-center gap-4 pt-2">
                                        <button id="resend-btn" disabled
                                            class="text-xs font-black text-gray-400 transition-colors flex items-center gap-2">
                                            <span id="timer-text">ارسال مجدد کد (۵۹ ثانیه)</span>
                                        </button>
                                        <button onclick="goToStep(1)"
                                            class="text-xs font-black text-gray-400 hover:text-red-500 transition-colors">اصلاح
                                            شماره
                                            موبایل</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div class="mt-10 text-center">
                        <p class="text-[11px] text-gray-400 font-bold">با ورود به سایت، تمامی <a href="#"
                                class="text-blue-500 font-black border-b border-blue-500/20 pb-0.5">شرایط و قوانین</a>
                            مانا را
                            می‌پذیرم.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!--END LOGIN MODAL-->
</template>