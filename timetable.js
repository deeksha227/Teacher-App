
window.renderTimetable = function () {
    const container = document.createElement('div');
    container.className = 'p-6 pb-24 md:pb-8 bg-gray-50 min-h-screen';

    const wrapper = document.createElement('div');
    wrapper.className = 'max-w-4xl mx-auto';
    const store = window.appStore;
    const timetableData = store.getState().timetable;

    // Determine active day (default to Mon or current day if matched)
    let activeDay = 'Mon';
    const dayMap = { 1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat' };
    const today = new Date().getDay();
    if (dayMap[today] && timetableData[dayMap[today]]) {
        activeDay = dayMap[today];
    }

    // State for local re-rendering
    let currentDay = activeDay;

    function renderContent() {
        wrapper.innerHTML = '';
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const slots = timetableData[currentDay] || [];

        wrapper.innerHTML = `
            <div class="flex justify-between items-center mb-6">
                 <h2 class="text-2xl font-bold text-gray-900">Weekly Timetable</h2>
                 <span class="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">${currentDay}</span>
            </div>
            
            <!-- Days Header -->
            <div class="flex overflow-x-auto gap-3 mb-8 pb-2 no-scrollbar md:flex-wrap" id="daySelector">
                ${days.map(day => `
                    <button data-day="${day}" class="px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${day === currentDay ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 transform scale-105' : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'}">
                        ${day}
                    </button>
                `).join('')}
            </div>

            <div class="space-y-4 relative min-h-[300px]">
                 <!-- Timeline Line -->
                <div class="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-200 md:left-24"></div>

                ${slots.length > 0 ? slots.map(slot => `
                    <div class="flex gap-4 relative z-10 md:items-center">
                        <div class="w-16 md:w-20 text-[10px] md:text-xs text-gray-400 text-right pt-3 md:pt-0 font-bold uppercase tracking-wider bg-gray-50">
                            ${slot.time.split(' - ')[0]}
                        </div>
                        <div class="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group md:grid md:grid-cols-3 md:items-center md:gap-4 flex flex-col">
                            <div class="flex justify-between items-start md:items-center mb-2 md:mb-0">
                                 <div class="p-2 rounded-lg bg-${slot.color}-50 text-${slot.color}-600 md:mr-3">
                                    <i data-lucide="${slot.icon}" class="w-5 h-5"></i>
                                 </div>
                                 <span class="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-100 md:hidden">45m</span>
                            </div>
                            <h4 class="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors md:col-span-1">${slot.subject}</h4>
                            <p class="text-xs text-gray-500 font-medium badge mt-1 md:mt-0 md:text-right">Class ${slot.class}</p>
                        </div>
                    </div>
                `).join('') : `
                    <div class="flex flex-col items-center justify-center pt-12 opacity-50">
                        <i data-lucide="coffee" class="w-12 h-12 text-gray-300 mb-2"></i>
                        <p class="text-gray-400 font-medium">No classes scheduled</p>
                    </div>
                `}
            </div>
        `;

        // Attach listeners
        wrapper.querySelectorAll('#daySelector button').forEach(btn => {
            btn.onclick = () => {
                currentDay = btn.dataset.day;
                renderContent();
                if (window.lucide) window.lucide.createIcons();
            };
        });
    }

    renderContent();
    container.appendChild(wrapper);

    return container;
}
