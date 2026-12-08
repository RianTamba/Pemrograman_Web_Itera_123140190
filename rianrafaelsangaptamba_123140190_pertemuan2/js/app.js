
class TaskItem {
    constructor({ id = Date.now(), title, completed = false }) {
        this.id = id;
        this.title = title;
        this.completed = completed;
    }
}

class DashboardApp {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem("student_tasks")) || [];
        this.notes = JSON.parse(localStorage.getItem("student_notes")) || [];

        this.taskForm = document.getElementById("taskForm");
        this.taskInput = document.getElementById("taskInput");
        this.taskList = document.getElementById("taskList");

        this.noteForm = document.getElementById("noteForm");
        this.noteInput = document.getElementById("noteInput");
        this.noteList = document.getElementById("noteList");

        this.init();
    }

    init() {
        this.taskForm.addEventListener("submit", (event) => {
            event.preventDefault();
            this.addTask();
        });

        this.noteForm.addEventListener("submit", (event) => {
            event.preventDefault();
            this.addNote();
        });

        this.taskList.addEventListener("click", (event) => {
            this.handleTaskAction(event);
        });

        this.noteList.addEventListener("click", (event) => {
            this.handleNoteAction(event);
        });

        this.renderTasks();
        this.renderNotes();
        this.updateDate();
        this.getWeather();
    }

    addTask() {
        const title = this.taskInput.value.trim();

        if (title.length < 3) {
            alert("Nama tugas minimal 3 karakter!");
            return;
        }

        const task = new TaskItem({ title });

        this.tasks = [...this.tasks, task];

        this.saveData();
        this.renderTasks();
        this.taskForm.reset();
    }

    editTask(id) {
        const task = this.tasks.find((item) => item.id === id);

        if (!task) return;

        const newTitle = prompt("Edit nama tugas:", task.title);

        if (newTitle === null) return;

        if (newTitle.trim().length < 3) {
            alert("Nama tugas minimal 3 karakter!");
            return;
        }

        this.tasks = this.tasks.map((item) =>
            item.id === id
                ? { ...item, title: newTitle.trim() }
                : item
        );

        this.saveData();
        this.renderTasks();
    }

    toggleTask(id) {
        this.tasks = this.tasks.map((item) =>
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        );

        this.saveData();
        this.renderTasks();
    }

    deleteTask(id) {
        const confirmation = confirm("Yakin ingin menghapus tugas ini?");

        if (!confirmation) return;

        this.tasks = this.tasks.filter((item) => item.id !== id);

        this.saveData();
        this.renderTasks();
    }

    handleTaskAction(event) {
        const button = event.target.closest("button");

        if (!button) return;

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        if (action === "complete") this.toggleTask(id);
        if (action === "edit") this.editTask(id);
        if (action === "delete") this.deleteTask(id);
    }

    renderTasks() {
        this.taskList.innerHTML = this.tasks.map((task) => `
            <li class="task-item">
                <span class="${task.completed ? "completed" : ""}">
                    ${this.escapeHTML(task.title)}
                </span>

                <div class="task-actions">
                    <button data-action="complete" data-id="${task.id}">
                        ${task.completed ? "Batal" : "Selesai"}
                    </button>

                    <button class="edit-btn" data-action="edit" data-id="${task.id}">
                        Edit
                    </button>

                    <button class="delete-btn" data-action="delete" data-id="${task.id}">
                        Hapus
                    </button>
                </div>
            </li>
        `).join("");

        const total = this.tasks.length;
        const completed = this.tasks.filter((task) => task.completed).length;
        const pending = total - completed;

        document.getElementById("totalTasks").textContent = total;
        document.getElementById("completedTasks").textContent = completed;
        document.getElementById("pendingTasks").textContent = pending;
    }

    addNote() {
        const content = this.noteInput.value.trim();

        if (!content) {
            alert("Catatan tidak boleh kosong!");
            return;
        }

        const note = {
            id: Date.now(),
            content
        };

        this.notes = [...this.notes, note];

        this.saveData();
        this.renderNotes();
        this.noteForm.reset();
    }

    editNote(id) {
        const note = this.notes.find((item) => item.id === id);

        if (!note) return;

        const newContent = prompt("Edit catatan:", note.content);

        if (newContent === null) return;

        if (!newContent.trim()) {
            alert("Catatan tidak boleh kosong!");
            return;
        }

        this.notes = this.notes.map((item) =>
            item.id === id
                ? { ...item, content: newContent.trim() }
                : item
        );

        this.saveData();
        this.renderNotes();
    }

    deleteNote(id) {
        const confirmation = confirm("Yakin ingin menghapus catatan?");

        if (!confirmation) return;

        this.notes = this.notes.filter((item) => item.id !== id);

        this.saveData();
        this.renderNotes();
    }

    handleNoteAction(event) {
        const button = event.target.closest("button");

        if (!button) return;

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        if (action === "edit") this.editNote(id);
        if (action === "delete") this.deleteNote(id);
    }

    renderNotes() {
        this.noteList.innerHTML = this.notes.map((note) => `
            <div class="note-item">
                <p>${this.escapeHTML(note.content)}</p>

                <div class="note-actions">
                    <button class="edit-btn" data-action="edit" data-id="${note.id}">
                        Edit
                    </button>

                    <button class="delete-btn" data-action="delete" data-id="${note.id}">
                        Hapus
                    </button>
                </div>
            </div>
        `).join("");
    }

    saveData() {
        localStorage.setItem("student_tasks", JSON.stringify(this.tasks));
        localStorage.setItem("student_notes", JSON.stringify(this.notes));
    }

    escapeHTML(text) {
        return String(text).replace(/[&<>"']/g, (character) => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    updateDate() {
        const today = new Date();

        document.getElementById("currentDate").textContent =
            today.toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });
    }

    async getWeather() {
        const weatherInfo = document.getElementById("weatherInfo");

        try {
            const response = await fetch(
                "https://api.open-meteo.com/v1/forecast?latitude=-5.36&longitude=105.31&current_weather=true"
            );

            if (!response.ok) {
                throw new Error("Gagal mengambil data cuaca.");
            }

            const data = await response.json();

            const {
                temperature,
                windspeed,
                weathercode
            } = data.current_weather;

            const weatherDescriptions = {
                0: "Cerah",
                1: "Cerah berawan",
                2: "Berawan sebagian",
                3: "Mendung",
                45: "Berkabut",
                48: "Kabut tebal",
                51: "Gerimis ringan",
                53: "Gerimis sedang",
                55: "Gerimis lebat",
                61: "Hujan ringan",
                63: "Hujan sedang",
                65: "Hujan lebat",
                80: "Hujan lokal",
                81: "Hujan lokal sedang",
                82: "Hujan lokal lebat",
                95: "Badai petir"
            };

            const description =
                weatherDescriptions[weathercode] || "Kondisi cuaca lainnya";

            weatherInfo.innerHTML = `
                <p>📍 Lokasi: Bandar Lampung</p>
                <p>🌡️ Suhu: ${temperature} °C</p>
                <p>☁️ Kondisi: ${description}</p>
                <p>💨 Kecepatan angin: ${windspeed} km/jam</p>
            `;
        } catch (error) {
            weatherInfo.textContent =
                "Informasi cuaca tidak dapat dimuat. Periksa koneksi internet.";
            console.error(error);
        }
    }
}

const dashboard = new DashboardApp();