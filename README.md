<div align="center">

<br />

# ☕ Todo App

### _A calm to-do list with four moods_

<br />

![React](https://img.shields.io/badge/React-19-C4A484?style=flat-square&logo=react&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-C4A484?style=flat-square)
![Styled Components](https://img.shields.io/badge/Styled%20Components-6-4A3728?style=flat-square&logo=styledcomponents&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-4A3728?style=flat-square&logo=vite&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-Deployed-C4A484?style=flat-square&logo=netlify&logoColor=white)

<br />

> A simple and friendly task list. Add a task, tick it off,
> and **change the theme to match your day**.

<br />

🌐 **Live demo →** [todo-zustand.netlify.app](https://todo-zustand.netlify.app/)

<br />

🎓 _Built during the **Technigo JavaScript Development Bootcamp**._

<br />

![Todo App, coffee theme](docs/images/todo.jpg)

<br />

</div>

---

## ✨ Features

- **✅ Tasks** — add, complete and delete
- **🎨 Four themes** — Coffee, Dark, Banana and Sky
- **🔍 Filters** — all, active or completed
- **✔️ Complete all** — finish the list with one click
- **⏰ Timestamps** — see when a task was added
- **💾 Saved list** — your tasks stay after a refresh
- **📱 Responsive** — desktop, tablet and mobile

---

## 🧰 Tools & Tech Stack

| Layer        | Tools                  |
| ------------ | ---------------------- |
| **Frontend** | React 19               |
| **State**    | Zustand with `persist` |
| **Styling**  | styled-components 6    |
| **Dates**    | `date-fns`             |
| **Build**    | Vite 6                 |
| **Hosting**  | Netlify                |

---

## 📁 Project Structure

```
technigo-todo-app/
└── src/
    ├── components/          # Tasks, filters, header, theme switch
    ├── stores/
    │   └── useTaskStore.js  # All tasks and actions
    ├── GlobalStyles.js      # Themes
    └── App.jsx
```

---

## 🚀 Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/KausarShangareeva/technigo-todo-app.git
cd technigo-todo-app
```

**2. Install dependencies**

```bash
npm install
```

**3. Run the dev server**

```bash
npm run dev
```

Open **http://localhost:5173**

---

## 🎨 Themes

| Theme  | Icon | Mood                      |
| ------ | ---- | ------------------------- |
| Coffee | ☕    | Warm and light            |
| Dark   | 🌙    | Easy on the eyes at night |
| Banana | 🍌    | Bright and cheerful       |
| Sky    | 🪐    | A dreamy sunset           |

---

<div align="center">

<br />

One task, one sip ☕

</div>
