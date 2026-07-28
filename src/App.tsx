import { useState, useEffect } from "react";
import Header from "./components/Header";
import ProgressBar from "./components/ProgressBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import type { Task } from "./types/task";
import { saveTasks, loadTasks } from "./utils/storage";

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks());

  const addTask = (title: string, subject: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      subject,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;

  return (
    <div className="container">
      <Header />

      <ProgressBar
        total={totalTasks}
        completed={completedTasks}
      />

      <TaskForm onAddTask={addTask} />

      <h2>Today's Tasks</h2>

      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
      />
    </div>
  );
}

export default App;