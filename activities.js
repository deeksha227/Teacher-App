
window.renderActivities = function () {
    const container = document.createElement('div');
    container.className = 'p-6 pb-24 md:pb-8 bg-gray-50 min-h-screen';
    const store = window.appStore;
    const activities = store.getState().activities;

    // Responsive Container
    const wrapper = document.createElement('div');
    wrapper.className = 'max-w-6xl mx-auto';

    wrapper.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900">Activities & Events</h2>
            <div class="hidden md:flex">
                 <button id="addEventBtnDesktop" class="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-md flex items-center gap-2 hover:bg-indigo-700 transition">
                    <i data-lucide="plus" class="w-4 h-4"></i> Add Event
                </button>
            </div>
        </div>

        <div class="flex p-1 bg-white rounded-xl shadow-sm border border-gray-100 mb-8 max-w-sm">
            <button class="flex-1 bg-indigo-50 text-indigo-700 font-bold py-2 rounded-lg text-sm transition shadow-sm">All</button>
            <button class="flex-1 bg-transparent text-gray-500 font-medium py-2 rounded-lg text-sm hover:bg-gray-50 transition">Academic</button>
            <button class="flex-1 bg-transparent text-gray-500 font-medium py-2 rounded-lg text-sm hover:bg-gray-50 transition">Co-curricular</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="activitiesList">
            <!-- Injected below -->
        </div>

        <button id="addEventBtn" class="md:hidden fixed bottom-24 right-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4 rounded-full shadow-lg shadow-emerald-200 flex items-center gap-2 hover:shadow-xl hover:scale-105 transition z-40">
            <i data-lucide="plus" class="w-6 h-6"></i>
        </button>
    `;
    container.appendChild(wrapper);

    const list = wrapper.querySelector('#activitiesList');

    if (activities.length === 0) {
        list.innerHTML = `
            <div class="flex flex-col items-center justify-center py-12 text-center opacity-40 col-span-full">
                <i data-lucide="calendar-off" class="w-16 h-16 mb-4 text-gray-400"></i>
                <p class="text-gray-500 font-medium">No upcoming events</p>
            </div>
        `;
    }

    activities.forEach((activity, index) => {
        const card = document.createElement('div');
        card.className = 'bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300';
        card.style.animationDelay = `${index * 50}ms`;

        const isAcademic = activity.type === 'academic';
        const colorClass = isAcademic ? 'blue' : 'orange';

        card.innerHTML = `
            <div class="flex gap-4 relative">
                <div class="bg-${colorClass}-50 text-${colorClass}-600 w-14 h-14 rounded-xl flex flex-col items-center justify-center flex-shrink-0 border border-${colorClass}-100">
                    <span class="text-[10px] font-bold tracking-widest uppercase">${activity.date.split(' ')[0]}</span>
                    <span class="text-xl font-bold leading-none">${activity.date.split(' ')[1]}</span>
                </div>
                <div class="flex-1">
                    <div class="flex justify-between items-start">
                        <h4 class="font-bold text-gray-900 text-lg leading-tight mb-1">${activity.title}</h4>
                        <button class="text-gray-300 hover:text-red-500 transition p-1" onclick="if(confirm('Delete this event?')) window.appStore.deleteActivity(${activity.id})">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <i data-lucide="map-pin" class="w-3 h-3"></i> ${activity.location}
                        <span class="text-gray-300">•</span>
                        <i data-lucide="clock" class="w-3 h-3"></i> ${activity.time}
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                        ${activity.tags.map(tag => `
                            <span class="text-[10px] font-bold bg-${colorClass}-50 text-${colorClass}-700 px-2 py-1 rounded-md uppercase tracking-wide">${tag}</span>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        list.appendChild(card);
    });

    const addEvent = () => {
        const title = prompt("Event Title:");
        if (!title) return;
        const dateStr = prompt("Date (e.g., FEB 20):");
        const time = prompt("Time (e.g., 10:00 AM):") || "TBD";
        const location = prompt("Location:") || "School";
        const type = confirm("Is this Academic? OK for Yes, Cancel for Co-curricular") ? "academic" : "co-curricular";

        window.appStore.addActivity({
            title,
            date: dateStr || "TBD",
            time,
            location,
            type,
            tags: [type === 'academic' ? "Academic" : "Co-curricular"]
        });
    };

    wrapper.querySelector('#addEventBtn').onclick = addEvent;

    // Desktop Button Handler
    const desktopBtn = wrapper.querySelector('#addEventBtnDesktop');
    if (desktopBtn) desktopBtn.onclick = addEvent;

    return container;
}
