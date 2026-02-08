
// Main app logic - runs after all scripts are loaded
const app = document.getElementById('app');
const store = window.appStore;

function router() {
    const user = store.getState().user;
    const view = window.location.hash.slice(1) || 'dashboard';
    const renderFunc = {
        'dashboard': window.renderDashboard,
        'attendance': window.renderAttendance,
        'timetable': window.renderTimetable,
        'activities': window.renderActivities,
        'planner': window.renderPlanner
    }[view] || window.renderDashboard;

    try {
        app.innerHTML = ''; // Clear app

        if (!user) {
            app.appendChild(window.renderLogin());
            return;
        }

        // Main layout
        const main = document.createElement('main');
        // Mobile: pb-24 (bottom nav). Desktop: pl-64 (sidebar), pb-0.
        main.className = 'flex-1 overflow-auto bg-gray-50 pb-24 md:pb-0 md:pl-64 transition-all duration-300';

        main.appendChild(renderFunc());
        app.appendChild(main);

        // Only render navbar if user is logged in
        app.appendChild(window.renderNavbar(view));

        // Re-initialize icons
        if (window.lucide) {
            window.lucide.createIcons();
        }
    } catch (error) {
        console.error("Rendering Error:", error);
        app.innerHTML = `
            <div class="flex flex-col items-center justify-center min-h-screen p-6 text-center">
                <h2 class="text-xl font-bold text-red-600 mb-2">Something went wrong</h2>
                <p class="text-gray-500 max-w-xs mb-4">${error.message}</p>
                <button onclick="window.location.reload()" class="bg-indigo-600 text-white px-4 py-2 rounded-lg">
                    Reload App
                </button>
            </div>
        `;
    }
}

// Initialize
store.init();
window.addEventListener('hashchange', router);
store.addEventListener('statechange', router);

// Correctly handle initial load
if (!store.getState().user) {
    router();
} else {
    if (!window.location.hash) window.location.hash = '#dashboard';
    router();
}
