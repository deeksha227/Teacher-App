
window.renderAttendance = function () {
    const container = document.createElement('div');
    container.className = 'bg-gray-50 min-h-screen pb-24 md:pb-8'; // Check naming
    const store = window.appStore;
    const allStudents = store.getState().students;

    // Get unique classes
    const classes = [...new Set(allStudents.map(s => s.class))].sort();

    // Default to first class if available, or 'All', or localStorage saved
    let selectedClass = localStorage.getItem('lastSelectedClass') || (classes.length > 0 ? classes[0] : '');
    if (!classes.includes(selectedClass) && classes.length > 0) selectedClass = classes[0];

    const wrapper = document.createElement('div');
    wrapper.className = 'max-w-4xl mx-auto md:pt-6'; // Centered on desktop

    // Colorful Header & Controls
    const header = document.createElement('div');
    header.className = 'bg-white p-6 pb-4 border-b border-gray-100 sticky top-0 md:top-6 z-30 shadow-sm md:rounded-xl md:mx-6 md:mb-6';
    header.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <h2 class="text-2xl font-bold text-gray-900">Attendance</h2>
            <label for="csvUpload" class="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-indigo-100 transition flex items-center gap-1">
                <i data-lucide="upload" class="w-3 h-3"></i> Upload CSV
            </label>
            <input type="file" id="csvUpload" accept=".csv" class="hidden">
        </div>
        
        <div class="relative">
            <select id="classSelect" class="w-full appearance-none bg-indigo-50 border border-indigo-100 text-indigo-900 py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-indigo-500 font-semibold transition-all cursor-pointer">
                ${classes.length === 0 ? '<option>No classes found</option>' : classes.map(c => `<option value="${c}" ${c === selectedClass ? 'selected' : ''}>Class ${c}</option>`).join('')}
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-indigo-600">
                <i data-lucide="chevron-down" class="w-5 h-5"></i>
            </div>
        </div>
    `;
    wrapper.appendChild(header);

    // CSV Upload Handler
    const fileInput = header.querySelector('#csvUpload');
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                store.importStudents(event.target.result);
                window.location.reload(); // Simple reload to refresh view with new data
            };
            reader.readAsText(file);
        }
    };

    // Class Select Handler
    const classSelect = header.querySelector('#classSelect');
    classSelect.onchange = (e) => {
        selectedClass = e.target.value;
        localStorage.setItem('lastSelectedClass', selectedClass);
        renderList(); // Re-render list
    };

    // Stats & List Container
    const contentArea = document.createElement('div');
    wrapper.appendChild(contentArea);

    function renderList() {
        contentArea.innerHTML = ''; // Clear previous

        const filteredStudents = allStudents.filter(s => s.class === selectedClass);

        // Stats Row
        const presenceCount = filteredStudents.filter(s => s.status === 'present').length;
        const statsContainer = document.createElement('div');
        statsContainer.className = 'px-6 py-4 flex gap-3 md:grid md:grid-cols-2';
        statsContainer.innerHTML = `
            <div class="flex-1 bg-green-50 border border-green-100 p-3 rounded-lg flex flex-col items-center">
                <span class="text-2xl font-bold text-green-600">${presenceCount}</span>
                <span class="text-xs text-green-700 font-medium uppercase tracking-wide">Present</span>
            </div>
            <div class="flex-1 bg-red-50 border border-red-100 p-3 rounded-lg flex flex-col items-center">
                <span class="text-2xl font-bold text-red-600">${filteredStudents.length - presenceCount}</span>
                <span class="text-xs text-red-700 font-medium uppercase tracking-wide">Absent</span>
            </div>
        `;
        contentArea.appendChild(statsContainer);

        // Student List
        const list = document.createElement('div');
        list.className = 'space-y-3 px-6 md:grid md:grid-cols-2 md:gap-4 md:space-y-0';

        if (filteredStudents.length === 0) {
            list.innerHTML = `
                <div class="col-span-full text-center py-8 opacity-50">
                    <p>No students in this class.</p>
                </div>
            `;
        } else {
            filteredStudents.forEach(student => {
                const item = document.createElement('div');
                item.className = 'flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md';

                const getStatusColor = (s) => {
                    if (s === 'present') return 'bg-green-100 text-green-700';
                    if (s === 'absent') return 'bg-red-100 text-red-700';
                    return 'bg-yellow-100 text-yellow-700';
                };

                item.innerHTML = `
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 rounded-full ${getStatusColor(student.status)} flex items-center justify-center text-sm font-bold border-2 border-white shadow-sm">
                            ${student.name.charAt(0)}
                        </div>
                        <span class="font-medium text-gray-900 hover:text-indigo-600 transition-colors cursor-pointer">${student.name}</span>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="window.appStore.updateAttendance(${student.id}, 'present')" class="p-2 rounded-lg ${student.status === 'present' ? 'bg-green-500 text-white shadow-green-200 shadow-md transform scale-105' : 'bg-gray-100 text-gray-400 hover:bg-green-100 hover:text-green-600'} transition-all duration-200">
                            <i data-lucide="check" class="w-4 h-4"></i>
                        </button>
                        <button onclick="window.appStore.updateAttendance(${student.id}, 'absent')" class="p-2 rounded-lg ${student.status === 'absent' ? 'bg-red-500 text-white shadow-red-200 shadow-md transform scale-105' : 'bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-600'} transition-all duration-200">
                            <i data-lucide="x" class="w-4 h-4"></i>
                        </button>
                        <button onclick="window.appStore.updateAttendance(${student.id}, 'late')" class="p-2 rounded-lg ${student.status === 'late' ? 'bg-yellow-500 text-white shadow-yellow-200 shadow-md transform scale-105' : 'bg-gray-100 text-gray-400 hover:bg-yellow-100 hover:text-yellow-600'} transition-all duration-200">
                            <i data-lucide="clock" class="w-4 h-4"></i>
                        </button>
                    </div>
                `;
                list.appendChild(item);
            });
        }
        contentArea.appendChild(list);
    }

    renderList();

    // Save Button
    const fab = document.createElement('button');
    fab.className = 'fixed bottom-24 right-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-4 rounded-full shadow-lg shadow-indigo-300 flex items-center gap-2 hover:shadow-xl hover:scale-105 transition-all z-40 md:bottom-8 md:right-8';
    fab.innerHTML = `
        <i data-lucide="save" class="w-5 h-5"></i>
        <span class="font-bold pr-1">Save</span>
    `;
    fab.onclick = () => {
        fab.innerHTML = `<i data-lucide="check" class="w-5 h-5"></i><span class="font-bold pr-1">Saved</span>`;
        fab.classList.add('bg-green-500');
        setTimeout(() => {
            fab.innerHTML = `<i data-lucide="save" class="w-5 h-5"></i><span class="font-bold pr-1">Save</span>`;
            fab.classList.remove('bg-green-500');
            if (window.lucide) window.lucide.createIcons();
        }, 1500);
    };
    container.appendChild(fab);

    container.appendChild(wrapper);
    return container;
}
