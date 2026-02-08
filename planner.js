
window.renderPlanner = function () {
    const container = document.createElement('div');
    container.className = 'bg-gray-50 min-h-screen p-6 pb-24 md:pb-8'; // Desktop adjustment
    const store = window.appStore;
    const tasks = store.getState().tasks;
    const completedCount = tasks.filter(t => t.completed).length;
    const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

    const wrapper = document.createElement('div');
    wrapper.className = 'max-w-4xl mx-auto'; // Center content on desktop

    wrapper.innerHTML = `
        <div class="mb-8">
            <h2 class="text-3xl font-bold text-gray-900">Lesson Planner</h2>
            <p class="text-gray-500">Plan your day, own your classroom.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Weekly Goal Card (Left Column on Desktop) -->
            <div class="md:col-span-1">
                <div class="bg-gradient-to-br from-indigo-500 to-violet-600 p-6 rounded-2xl shadow-lg relative overflow-hidden text-white sticky top-24">
                    <div class="absolute top-0 right-0 p-4 opacity-10">
                        <i data-lucide="target" class="w-24 h-24"></i>
                    </div>
                    <div class="relative z-10">
                        <h3 class="font-bold text-lg mb-1 opacity-90">Weekly Goal</h3>
                        <p class="text-sm opacity-80 mb-6 font-medium">Complete all planned lessons for Grade 10.</p>
                        
                        <div class="flex justify-between items-end mb-2">
                            <span class="text-2xl font-bold">${progress}%</span>
                            <span class="text-xs font-medium opacity-75">Progress</span>
                        </div>
                        <div class="w-full bg-black/20 rounded-full h-2">
                            <div class="bg-white h-2 rounded-full transition-all duration-1000 ease-out" style="width: ${progress}%"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tasks Section (Right Column on Desktop) -->
            <div class="md:col-span-2">
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div class="flex justify-between items-center mb-6">
                        <div>
                            <h3 class="font-bold text-xl text-gray-900">Tomorrow's Prep</h3>
                            <p class="text-sm text-gray-500 font-medium">${tasks.length} tasks scheduled</p>
                        </div>
                        <button id="addTaskBtn" class="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2">
                            <i data-lucide="plus-circle" class="w-4 h-4"></i> Add Task
                        </button>
                    </div>

                    <div class="space-y-4" id="taskList">
                        ${tasks.length === 0 ? `
                            <div class="text-center py-8 opacity-50">
                                <i data-lucide="coffee" class="w-12 h-12 mx-auto mb-2 text-gray-300"></i>
                                <p class="text-sm text-gray-400">All caught up!</p>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
    container.appendChild(wrapper);

    // Render Tasks
    const taskList = wrapper.querySelector('#taskList');
    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = `flex gap-4 items-start p-3 rounded-xl transition-all ${task.completed ? 'bg-gray-50 opacity-60' : 'hover:bg-indigo-50'}`;
        div.innerHTML = `
            <div class="pt-1">
                <input type="checkbox" ${task.completed ? 'checked' : ''} class="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
            </div>
            <div class="flex-1">
                <p class="text-sm font-semibold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}">${task.title}</p>
                <p class="text-xs text-gray-500 mt-0.5 font-medium">${task.subtitle}</p>
            </div>
            <button class="text-gray-300 hover:text-red-500 transition px-2" onclick="window.appStore.deleteTask(${task.id})">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
        `;

        const checkbox = div.querySelector('input');
        checkbox.addEventListener('change', () => {
            window.appStore.toggleTask(task.id);
        });

        taskList.appendChild(div);
    });

    // Add Task Handler
    wrapper.querySelector('#addTaskBtn').onclick = () => {
        const title = prompt("Enter task title:");
        if (title) {
            const subtitle = prompt("Enter details (e.g., '15 mins'):") || "";
            window.appStore.addTask(title, subtitle);
        }
    };

    return container;
}
