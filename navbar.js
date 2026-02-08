
window.renderNavbar = function (activeTab) {
    const nav = document.createElement('nav');
    // Mobile: Fixed Bottom, Row. Desktop: Fixed Left, Column, Sidebar style.
    nav.className = `
        fixed z-50 bg-white border-gray-200 transition-all duration-300
        bottom-0 left-0 w-full border-t flex flex-row justify-between items-center px-6 py-3
        md:top-0 md:h-full md:w-64 md:border-r md:border-t-0 md:flex-col md:justify-start md:px-4 md:py-8 md:space-y-6
    `;

    // Logo / Title for Desktop Sidebar
    const desktopHeader = `
        <div class="hidden md:flex flex-col items-center mb-6 w-full">
            <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-3">
                <i data-lucide="graduation-cap" class="w-7 h-7 text-indigo-600"></i>
            </div>
            <h1 class="font-bold text-gray-800 text-lg tracking-tight">Teacher App</h1>
        </div>
    `;

    const tabs = [
        { id: 'dashboard', icon: 'layout-dashboard', label: 'Home' },
        { id: 'timetable', icon: 'calendar-clock', label: 'Schedule' },
        { id: 'attendance', icon: 'clipboard-check', label: 'Attendance' },
        { id: 'activities', icon: 'trophy', label: 'Events' },
        { id: 'planner', icon: 'notebook-pen', label: 'Plan' }
    ];

    const linksObj = tabs.map(tab => {
        const isActive = activeTab === tab.id;
        // Mobile styles vs Desktop styles
        const baseClass = "flex flex-col items-center gap-1 no-underline flex-1 transition-all duration-200 group md:flex-row md:w-full md:px-4 md:py-3 md:rounded-xl md:gap-3";
        const activeClass = isActive
            ? "text-indigo-600 md:bg-indigo-50 md:text-indigo-700"
            : "text-gray-400 hover:text-indigo-500 md:text-gray-500 md:hover:bg-gray-50";

        return `
            <a href="#${tab.id}" class="${baseClass} ${activeClass}">
                <i data-lucide="${tab.icon}" class="w-5 h-5 md:w-5 md:h-5 transition-transform group-hover:scale-110 md:group-hover:scale-100"></i>
                <span class="text-[10px] font-medium md:text-sm">${tab.label}</span>
            </a>
        `;
    }).join('');

    nav.innerHTML = desktopHeader + `
        <div class="flex flex-row w-full justify-between md:flex-col md:w-full md:space-y-2">
            ${linksObj}
        </div>
    `;

    return nav;
}
