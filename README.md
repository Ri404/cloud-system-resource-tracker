# Cloud & System Resource Tracker

A multi-page web dashboard built with **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript** (`localStorage`) to monitor cloud and system resources, track active warnings and audit events, and manage backup snapshots.
https://ri404.github.io/cloud-system-resource-tracker/

🔗 **Live Demo:**https://ri404.github.io/cloud-system-resource-tracker/

## Key Features

- **Overview Dashboard (`index.html`)**: Displays real-time resource counts (`Total`, `Running`, `Warnings`, `Stopped`), open warning alerts, and recent activity events.
- **Resources Management (`resources.html`)**: Supports live search, multi-criteria filtering (status, type, environment), and full CRUD operations (create, edit, delete) via a modal form.
- **Resource Details (`details.html`)**: Inspect resource specifications (`CPU`, `Memory`, `Storage`, `Region`, `Environment`, operational notes), trigger quick status updates, and review resource-specific logs.
- **Alerts & Logs (`logs.html`)**: Filter system and resource events by severity or state, mark open warnings as resolved, or clear logs.
- **Settings & Data Management (`settings.html`)**: View storage counts, export/import JSON backups, and reset the environment back to default demo data.

## How to Run Locally

1. Clone or download the repository to your local machine.
2. Open the project folder in **Visual Studio Code**.
3. Launch `index.html` using **Live Server** (or any static local web server).

## Notes

- All data is persisted client-side in `localStorage` for demonstration purposes without requiring a backend server.

## Screenshots

### Overview Dashboard
![Overview Dashboard](assets/screenshots/overview.png)

### Resources Management
![Resources Management](assets/screenshots/resources.png)

### Resource Details
![Resource Details](assets/screenshots/details.png)

### Settings & Data Management
![Resource Details](assets/screenshots/settings.png)



## Project Structure

```text
RESOURCE TRACKER/
├── assets/
│   └── screenshots/
├── css/
│   └── custom.css
├── js/
│   ├── data.js
│   ├── storage.js
│   ├── ui.js
│   ├── overview.js
│   ├── resources.js
│   ├── details.js
│   ├── logs.js
│   └── settings.js
├── index.html
├── resources.html
├── details.html
├── logs.html
├── settings.html
└── README.md
