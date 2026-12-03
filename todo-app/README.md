# To-Do Application
A to-do app (HTML, CSS, plain JavaScript) that loads 10 tasks from the API `https://jsonplaceholder.typicode.com/todos?_limit=10` and lets you add, complete and delete tasks; changes stay in memory only.
- `js/api.js` fetches the tasks and turns failures into readable errors (no DOM code).
- `js/ui.js` builds and updates the HTML: task cards, counter, loading/error/empty messages (no fetch).
- `js/main.js` imports both, keeps the tasks array, handles add/complete/delete and calls render again.
- Run: open the `todo-app` folder in VS Code, right-click `index.html`, choose **Open with Live Server** (address starts with `http://127.0.0.1`).
