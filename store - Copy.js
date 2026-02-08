
const initialState = {
    user: null,
    currentDate: new Date().toISOString().split('T')[0],
    notifications: [
        { id: 1, title: 'Staff Meeting', time: '10:00 AM', type: 'meeting' },
        { id: 2, title: 'Submit Grades', time: 'Due Today', type: 'urgent' }
    ],
    timetable: {
        'Mon': [
            { id: 1, time: '09:00 - 09:45', subject: 'Mathematics', class: '10-A', color: 'indigo', icon: 'calculator' },
            { id: 2, time: '10:00 - 10:45', subject: 'Mathematics', class: '9-B', color: 'indigo', icon: 'calculator' },
            { id: 3, time: '11:30 - 12:15', subject: 'Physics', class: '11-C', color: 'violet', icon: 'atom' },
            { id: 4, time: '13:00 - 13:45', subject: 'Mathematics', class: '10-B', color: 'indigo', icon: 'calculator' }
        ],
        'Tue': [
            { id: 5, time: '09:00 - 09:45', subject: 'Physics', class: '11-C', color: 'violet', icon: 'atom' },
            { id: 6, time: '10:00 - 10:45', subject: 'Mathematics', class: '10-A', color: 'indigo', icon: 'calculator' },
            { id: 7, time: '11:30 - 12:15', subject: 'Co-curricular', class: 'Hall', color: 'emerald', icon: 'trophy' }
        ],
        'Wed': [
            { id: 8, time: '09:00 - 09:45', subject: 'Mathematics', class: '10-B', color: 'indigo', icon: 'calculator' },
            { id: 9, time: '10:00 - 10:45', subject: 'Mathematics', class: '9-B', color: 'indigo', icon: 'calculator' },
            { id: 10, time: '14:00 - 15:00', subject: 'Staff Meeting', class: 'Staff Room', color: 'rose', icon: 'users' }
        ],
        'Thu': [
            { id: 11, time: '09:00 - 09:45', subject: 'Physics', class: '11-C', color: 'violet', icon: 'atom' },
            { id: 12, time: '10:00 - 10:45', subject: 'Mathematics', class: '10-A', color: 'indigo', icon: 'calculator' }
        ],
        'Fri': [
            { id: 13, time: '09:00 - 09:45', subject: 'Test/Quiz', class: '10-A', color: 'amber', icon: 'file-text' },
            { id: 14, time: '10:00 - 10:45', subject: 'Mathematics', class: '9-B', color: 'indigo', icon: 'calculator' },
            { id: 15, time: '14:00 - 14:45', subject: 'Physics', class: '11-C', color: 'violet', icon: 'atom' }
        ],
        'Sat': [
            { id: 16, time: '10:00 - 12:00', subject: 'Special Class', class: '10-A', color: 'blue', icon: 'book-open' }
        ]
    },
    // Derived from today's day, but kept simple for now
    schedule: [
        { id: 1, class: '10-A', subject: 'Math', time: '09:00 - 09:45', status: 'upcoming' },
        { id: 2, class: '9-B', subject: 'Math', time: '10:00 - 10:45', status: 'upcoming' },
        { id: 3, class: '11-C', subject: 'Physics', time: '11:30 - 12:15', status: 'upcoming' },
        { id: 4, class: '10-B', subject: 'Math', time: '13:00 - 13:45', status: 'upcoming' }
    ],
    students: [
        { id: 1, name: "Alice Johnson", class: "10-A", status: 'present' },
        { id: 2, name: "Bob Smith", class: "10-A", status: 'present' },
        { id: 3, name: "Charlie Brown", class: "9-B", status: 'absent' },
        { id: 4, name: "Diana Prince", class: "11-C", status: 'present' },
        { id: 5, name: "Evan Wright", class: "10-A", status: 'late' },
        { id: 6, name: "Fiona Gallagher", class: "9-B", status: 'present' },
        { id: 7, name: "George Miller", class: "11-C", status: 'present' }
    ],
    activities: [
        { id: 1, title: 'Science Fair Planning', date: 'FEB 20', time: '14:00 PM', location: 'Hall A', type: 'academic', tags: ['Academic'] },
        { id: 2, title: 'Football Match', date: 'FEB 22', time: '16:00 PM', location: 'Field', type: 'co-curricular', tags: ['Co-curricular'] }
    ],
    tasks: [
        { id: 1, title: 'Prepare Grade 10 Quiz', subtitle: 'Algebra Chapter 5', completed: false },
        { id: 2, title: 'Email Parents', subtitle: 'Regarding erratic attendance', completed: true },
        { id: 3, title: 'Update Gradebook', subtitle: 'Week 4 Assessments', completed: false }
    ]
};

class Store extends EventTarget {
    constructor() {
        super();
        this.state = new Proxy(initialState, {
            set: (target, property, value) => {
                target[property] = value;
                this.dispatchEvent(new CustomEvent('statechange', { detail: { property, value } }));
                this.persist();
                return true;
            }
        });
    }

    getState() {
        return this.state;
    }

    persist() {
        if (this.state.user) {
            localStorage.setItem('teacherApp_state', JSON.stringify(this.state));
        }
    }

    init() {
        // Load from local storage
        const saved = localStorage.getItem('teacherApp_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.assign(this.state, parsed);
        }
    }

    login(email) {
        this.state.user = {
            name: 'Kanmani',
            email: email,
            avatar: 'https://cdn-icons-png.flaticon.com/512/6858/6858504.png'
        };
        this.persist();
    }

    logout() {
        this.state.user = null;
        localStorage.removeItem('teacherApp_state');
        window.location.reload();
    }

    // Attendance Methods
    updateAttendance(studentId, status) {
        const students = [...this.state.students];
        const student = students.find(s => s.id === studentId);
        if (student) {
            student.status = status;
            this.state.students = students; // Trigger update
        }
    }

    // Activity Methods
    addActivity(activity) {
        const newActivity = { ...activity, id: Date.now() };
        this.state.activities = [...this.state.activities, newActivity];
    }

    // Task Methods
    addTask(title, subtitle) {
        const newTask = {
            id: Date.now(),
            title,
            subtitle,
            completed: false
        };
        this.state.tasks = [...this.state.tasks, newTask];
    }

    toggleTask(id) {
        const tasks = this.state.tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.state.tasks = tasks;
    }

    deleteTask(id) {
        this.state.tasks = this.state.tasks.filter(t => t.id !== id);
    }

    deleteActivity(id) {
        this.state.activities = this.state.activities.filter(a => a.id !== id);
    }
    importStudents(csvText) {
        const lines = csvText.split('\n');
        const newStudents = [];
        // Skip header if present (heuristic: check if first line has 'name' or 'class' case-insensitive)
        let startIndex = 0;
        if (lines[0].toLowerCase().includes('name') && lines[0].toLowerCase().includes('class')) {
            startIndex = 1;
        }

        for (let i = startIndex; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            // Simple comma separation, assuming no commas in names for now
            const parts = line.split(',');
            if (parts.length >= 2) {
                newStudents.push({
                    id: Date.now() + i, // Unique ID
                    name: parts[0].trim(),
                    class: parts[1].trim(),
                    status: 'present' // Default status
                });
            }
        }

        if (newStudents.length > 0) {
            this.state.students = newStudents;
            // Also notify listeners that class list might have changed
            this.dispatchEvent(new CustomEvent('statechange', { detail: { property: 'students', value: newStudents } }));
            alert(`Successfully imported ${newStudents.length} students!`);
        } else {
            alert("No valid student data found in CSV. Format should be: Name, Class");
        }
    }
}

// Expose to window
window.appStore = new Store();
