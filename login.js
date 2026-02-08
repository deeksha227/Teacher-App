
window.renderLogin = function () {
    const section = document.createElement('section');
    section.className = 'flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-indigo-50 to-white';

    const container = document.createElement('div');
    container.className = 'w-full max-w-sm text-center';

    container.innerHTML = `
        <div class="mb-10 relative">
            <div class="absolute -top-10 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
            <div class="relative w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-100 border border-indigo-50">
                <i data-lucide="graduation-cap" class="w-12 h-12 text-indigo-600"></i>
            </div>
            <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Welcome Back</h1>
            <p class="text-gray-500 mt-2 font-medium">Teacher Activity Portal</p>
        </div>
        
        <form class="space-y-5 bg-white p-8 rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-50" id="loginForm">
            <div class="text-left">
                <label class="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
                <input type="email" value="sarah@school.edu" class="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-gray-50 focus:bg-white" placeholder="Enter your email">
            </div>
            <div class="text-left mb-2">
                <label class="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
                <input type="password" value="password" class="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-gray-50 focus:bg-white" placeholder="••••••••">
            </div>
            <button type="submit" class="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-200 shadow-indigo-200">
                Sign In
            </button>
        </form>
    `;

    section.appendChild(container);

    section.querySelector('#loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        window.appStore.login('sarah@school.edu');
    });

    if (window.lucide) window.lucide.createIcons({ root: section });

    return section;
}
