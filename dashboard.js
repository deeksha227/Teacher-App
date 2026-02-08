
window.renderDashboard = function () {
    const state = window.appStore.getState();
    const user = state.user;
    const date = new Date(state.currentDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    const container = document.createElement('div');
    container.className = 'bg-gray-50 min-h-screen pb-24 md:pb-8'; // Desktop: less bottom padding

    // Colorful Header
    const header = document.createElement('div');
    header.className = 'bg-gradient-to-r from-violet-600 to-indigo-600 p-6 pt-8 pb-12 md:pb-16 rounded-b-[2rem] shadow-lg mb-[-2rem] md:mb-[-3rem] transition-all';
    header.innerHTML = `
        <div class="max-w-6xl mx-auto flex justify-between items-center text-white">
            <div>
                <p class="text-indigo-100 text-sm font-medium mb-1">${date}</p>
                <h2 class="text-2xl md:text-3xl font-bold tracking-tight">Hi, ${user ? user.name.split(' ')[0] : 'Teacher'}! 👋</h2>
            </div>
            <img src="${user ? user.avatar : ''}" alt="Profile" class="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-white/30 shadow-md object-cover">
        </div>
    `;
    container.appendChild(header);

    // Main Content Area
    const wrapper = document.createElement('div');
    wrapper.className = 'px-6 max-w-6xl mx-auto space-y-6 md:space-y-8';

    // Stats / Quick Actions
    const stats = document.createElement('div');
    stats.className = 'grid grid-cols-2 md:grid-cols-4 gap-4';
    stats.innerHTML = `
        <div class="bg-white p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 group" onclick="window.location.hash='#attendance'">
            <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <i data-lucide="clipboard-list" class="w-6 h-6"></i>
            </div>
            <span class="font-semibold text-gray-800 text-sm">Attendance</span>
        </div>
        <div class="bg-white p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 group" onclick="window.location.hash='#activities'">
            <div class="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                <i data-lucide="calendar-plus" class="w-6 h-6"></i>
            </div>
            <span class="font-semibold text-gray-800 text-sm">Add Event</span>
        </div>
        <div class="bg-white p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 group" onclick="window.location.hash='#planner'">
            <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <i data-lucide="notebook-pen" class="w-6 h-6"></i>
            </div>
            <span class="font-semibold text-gray-800 text-sm">Planner</span>
        </div>
        <div class="bg-white p-4 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 group" onclick="window.location.hash='#timetable'">
            <div class="w-12 h-12 bg-violet-50 text-violet-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                <i data-lucide="calendar-clock" class="w-6 h-6"></i>
            </div>
            <span class="font-semibold text-gray-800 text-sm">Schedule</span>
        </div>
    `;
    wrapper.appendChild(stats);

    // Desktop: Grid for Timeline + Notifications
    const bottomGrid = document.createElement('div');
    bottomGrid.className = 'grid grid-cols-1 lg:grid-cols-3 gap-6';

    // Timeline Column (Span 2)
    const scheduleSection = document.createElement('div');
    scheduleSection.className = 'lg:col-span-2 space-y-4';
    scheduleSection.innerHTML = `
        <div class="flex justify-between items-end">
            <h3 class="text-lg font-bold text-gray-800">Today's Schedule</h3>
            <a href="#timetable" class="text-xs font-semibold text-indigo-600 hover:text-indigo-700">See All</a>
        </div>
    `;

    state.schedule.forEach((item, index) => {
        const isNext = index === 0;
        const cardStyle = isNext
            ? 'bg-gradient-to-l from-indigo-50 to-white border-l-4 border-indigo-500 shadow-md transform scale-[1.02]'
            : 'bg-white border-l-4 border-gray-200 opacity-90';

        const card = document.createElement('div');
        card.className = `p-4 rounded-r-xl ${cardStyle} flex justify-between items-center transition hover:shadow-lg cursor-pointer`;

        // Ensure text is explicitly visible
        card.innerHTML = `
            <div class="flex-1">
                <div class="flex items-center gap-2 mb-1">
                    <span class="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full ${isNext ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}">
                        ${item.time}
                    </span>
                </div>
                <h4 class="font-bold text-gray-900 leading-tight text-base">${item.subject}</h4>
                <p class="text-xs text-gray-500 mt-1 font-medium">Class ${item.class} • Room 302</p>
            </div>
            ${isNext ? '<div class="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center ml-4"><i data-lucide="play" class="w-4 h-4 fill-current"></i></div>' : ''}
        `;
        scheduleSection.appendChild(card);
    });
    bottomGrid.appendChild(scheduleSection);

    // Notifications Column (Span 1)
    if (state.notifications.length > 0) {
        const notifSection = document.createElement('div');
        notifSection.className = 'space-y-4';
        notifSection.innerHTML = '<h3 class="text-lg font-bold text-gray-800">Reminders</h3>';

        state.notifications.forEach(notif => {
            const item = document.createElement('div');
            item.className = 'flex items-center gap-4 p-4 bg-white rounded-xl border border-red-100 shadow-sm relative overflow-hidden transition hover:shadow-md';

            const accent = document.createElement('div');
            accent.className = 'absolute left-0 top-0 bottom-0 w-1 bg-red-500';

            item.innerHTML = `
                <div class="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500 flex-shrink-0">
                    <i data-lucide="bell" class="w-5 h-5"></i>
                </div>
                <div class="flex-1">
                    <p class="text-sm font-bold text-gray-900">${notif.title}</p>
                    <p class="text-xs text-red-500 font-medium">${notif.time}</p>
                </div>
            `;
            item.appendChild(accent);
            notifSection.appendChild(item);
        });
        bottomGrid.appendChild(notifSection);
    }

    wrapper.appendChild(bottomGrid);
    container.appendChild(wrapper);

    return container;
}
