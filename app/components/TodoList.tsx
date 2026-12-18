"use client";

import { useState } from "react";
import {
  addTodo,
  deleteTodo,
  toggleTodo,
} from "../actions/todo";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  dueDate: string;
};

function toDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function TodoList({ todos }: { todos: Todo[] }) {
  const today = new Date();

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState(toDateString(today));
  const [page, setPage] = useState("overview");
  const [month, setMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(today);

  const completed = todos.filter(t => t.completed).length;
  const remaining = todos.length - completed;

  const progress = todos.length
    ? Math.round((completed / todos.length) * 100)
    : 0;

  async function handleAdd() {
    if (!title.trim() || !dueDate) return;

    await addTodo(title, dueDate);

    setTitle("");
  }

  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;

  const days = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const monthName = month.toLocaleDateString("ru-RU", {
    month: "long",
    year: "numeric",
  });

  const selectedDateString = toDateString(selectedDate);

  const selectedTasks = todos.filter(
    todo => todo.dueDate === selectedDateString
  );

  const navItems = [
    { id: "overview", name: "Обзор", icon: "◈" },
    { id: "tasks", name: "Мои задачи", icon: "▣" },
    { id: "calendar", name: "Календарь", icon: "▦" },
  ];

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="logo">✦ TaskFlow</div>

        <p className="welcome">Добро пожаловать!</p>
        <h3>МОЙ ПРОФИЛЬ</h3>

        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${page === item.id ? "active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            {item.icon} {item.name}
          </button>
        ))}

        <h3>ПЛАНИРОВАНИЕ</h3>
        <p className="welcome">
          Планируй свой день.
          Маленькие шаги ведут к большим целям.
        </p>
      </aside>

      <main className="content">

        <header className="topbar">
          <div>
            <p className="welcome">Сегодня твой день!</p>

            <h2>
              {page === "overview" && "Мой обзор"}
              {page === "tasks" && "Мои задачи"}
              {page === "calendar" && "Мой календарь"}
            </h2>

            <p className="welcome">
              {today.toLocaleDateString("ru-RU", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          <div className="avatar">👤</div>
        </header>

        {/* ОБЗОР */}

        {page === "overview" && (
          <>
            <h3 className="section-title">Обзор задач</h3>

            <section className="stats">

              <div className="stat-card purple">
                <p>📋 Всего задач</p>
                <h2>{todos.length}</h2>
                <p>Все твои задачи</p>
              </div>

              <div className="stat-card orange">
                <p>⏳ Осталось</p>
                <h2>{remaining}</h2>
                <p>Нужно выполнить</p>
              </div>

              <div className="stat-card blue">
                <p>✓ Выполнено</p>
                <h2>{completed}</h2>
                <p>Отличная работа!</p>
              </div>

              <div className="stat-card green">
                <p>🏆 Прогресс</p>
                <h2>{progress}%</h2>
                <p>Твой результат</p>
              </div>

            </section>

            <section className="tasks-panel">
              <h3 className="section-title">Последние задачи</h3>

              {todos.slice(0, 5).map(todo => (
                <div className="task-item" key={todo.id}>

                  <button
                    className={`custom-checkbox ${todo.completed ? "checked" : ""}`}
                    onClick={() => toggleTodo(todo.id)}
                    aria-label="Изменить статус задачи"
                  >
                    {todo.completed && "✓"}
                  </button>

                  <span className={`task-name ${todo.completed ? "completed" : ""}`}>
                    {todo.title}
                  </span>

                </div>
              ))}

              <button
                className="add-btn"
                onClick={() => setPage("tasks")}
              >
                Перейти к задачам →
              </button>
            </section>
          </>
        )}

        {/* МОИ ЗАДАЧИ */}

        {page === "tasks" && (
          <section className="tasks-panel">

            <h3 className="section-title">Управление задачами</h3>

            <p className="welcome">
              Добавляй, выполняй и удаляй свои задачи.
            </p>

            <div className="task-form">

              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") handleAdd();
                }}
                placeholder="Введите новую задачу..."
              />

              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />

              <button className="add-btn" onClick={handleAdd}>
                + Добавить
              </button>

            </div>

            <h3 className="section-title">
              Все задачи ({todos.length})
            </h3>

            {todos.length === 0 && (
              <p className="welcome">У тебя пока нет задач.</p>
            )}

            {todos.map(todo => (
              <div className="task-item" key={todo.id}>

                <button
                  className={`custom-checkbox ${todo.completed ? "checked" : ""}`}
                  onClick={() => toggleTodo(todo.id)}
                  aria-label="Изменить статус задачи"
                >
                  {todo.completed && "✓"}
                </button>

                <div className="task-info">
                  <span className={`task-name ${todo.completed ? "completed" : ""}`}>
                    {todo.title}
                  </span>

                  <small>
                    📅 {todo.dueDate || "Дата не указана"}
                  </small>
                </div>

                <div className="task-actions">
                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Удалить
                  </button>
                </div>

              </div>
            ))}

          </section>
        )}

        {/* КАЛЕНДАРЬ */}

        {page === "calendar" && (
          <section className="tasks-panel">

            <h3 className="section-title">Календарь</h3>

            <div className="calendar-header">

              <button
                className="add-btn"
                onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
              >
                ←
              </button>

              <h2>{monthName}</h2>

              <button
                className="add-btn"
                onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
              >
                →
              </button>

            </div>

            <div className="calendar-grid">

              {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map(day => (
                <div className="calendar-weekday" key={day}>
                  {day}
                </div>
              ))}

              {days.map((day, index) => {
                const date = day
                  ? toDateString(new Date(year, monthIndex, day))
                  : "";

                const hasTasks = todos.some(
                  todo => todo.dueDate === date
                );

                return (
                  <button
                    key={index}
                    disabled={!day}
                    className={`calendar-day ${
                      date === selectedDateString ? "selected" : ""
                    } ${hasTasks ? "has-tasks" : ""}`}
                    onClick={() => {
                      if (day) {
                        const newDate = new Date(year, monthIndex, day);
                        setSelectedDate(newDate);
                        setDueDate(toDateString(newDate));
                      }
                    }}
                  >
                    {day}
                    {hasTasks && <span className="calendar-dot" />}
                  </button>
                );
              })}

            </div>

            <div className="selected-date">

              <h3>Задачи на выбранную дату</h3>

              <p>
                {selectedDate.toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>

              {selectedTasks.length === 0 && (
                <p className="welcome">
                  На этот день задач пока нет.
                </p>
              )}

              {selectedTasks.map(todo => (
                <div className="task-item" key={todo.id}>

                  <button
                    className={`custom-checkbox ${todo.completed ? "checked" : ""}`}
                    onClick={() => toggleTodo(todo.id)}
                    aria-label="Изменить статус задачи"
                  >
                    {todo.completed && "✓"}
                  </button>

                  <span className={`task-name ${todo.completed ? "completed" : ""}`}>
                    {todo.title}
                  </span>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Удалить
                  </button>

                </div>
              ))}

              <h3>Добавить задачу на этот день</h3>

              <div className="task-form">

                <input
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter") handleAdd();
                  }}
                  placeholder="Введите задачу..."
                />

                <button className="add-btn" onClick={handleAdd}>
                  + Добавить
                </button>

              </div>

            </div>

          </section>
        )}

      </main>
    </div>
  );
}