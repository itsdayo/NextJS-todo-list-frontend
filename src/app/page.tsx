"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getTasks, deleteTask, toggleCompleted } from "@/services/taskService";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  color: string;
}


export default function Main() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const router = useRouter();

  const handleCreateTask = () => {
    router.push("/form");
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTasks();
  }, []);

  // Function to delete a task.
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task?.id !== id));
    deleteTask(id);
  };

  const getColorCode = (color: string) => {
    switch (color) {
      case "red":
        return "border-red-500";
      case "orange":
        return "border-orange-500";
      case "yellow":
        return "border-yellow-500";
      case "green":
        return "border-green-500";
      case "blue":
        return "border-blue-500";
      case "indigo":
        return "border-indigo-500";
      case "fuchsia":
        return "border-fuchsia-600";
      case "dark-red":
        return "border-red-600";
      case "dark-yellow":
        return "border-yellow-600";
      default:
        return "border-orange-500";
    }
  };

  const handleToggleComplete = (task: Task) => {
    const updatedTasks = tasks.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);

    toggleCompleted(task.id, !task.completed);
  };

  // Calculate the number of completed tasks.
  const completedTasksCount = tasks.filter((task) => task?.completed).length;

  const navigateToEditTask = (task?: Task) => {
    router.push(`/editForm/${task?.id}`);
  };

  return (
    <div className="bg-neutral-900 min-h-screen text-gray-300 font-inter antialiased flex flex-col items-center">
      <div className="bg-black w-screen h-52 relative">
        <div className="flex justify-center items-center h-full align-middle space-x-2">
          <div className="flex flex-row">
            <Image
              src="/rocket.png"
              alt="My image"
              className="object-contain rounded-lg"
              height={13}
              width={13}
            />
            <Image
              src="/todoapp.png"
              alt="My image"
              height={140}
              width={140}
              className="object-contain ml-3"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={handleCreateTask}
          className="absolute top-40 h-14 mt-5 left-1/2 -translate-x-1/2 px-4 py-2 p-4  rounded-lg bg-[#1E6F9F] w-1/2 transition-all duration-200 font-bold text-gray-100 flex items-center justify-center"
        >
          <span>Create Task</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
      <div className="w-full max-w-2xl mt-16 sm:mt-20">
        <div className="flex justify-between items-center mb-6 text-sm sm:text-base font-bold">
          <div className="flex items-center space-x-2 text-[#1E6F9F]">
            <span>Tasks</span>
            <span className="bg-gray-700 text-gray-200 rounded-full px-2 py-1 text-xs">
              {tasks.length}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-purple-500">
            <span>Completed</span>
            <span className="bg-gray-700 text-gray-200 rounded-full px-2 py-1 text-xs">
              {completedTasksCount} of {tasks.length}
            </span>
          </div>
        </div>
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500 border-t-2 border-gray-700 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-16 h-16 sm:w-20 sm:h-20 text-gray-600 mb-4"
            >
              <path
                fillRule="evenodd"
                d="M3.75 6a.75.75 0 0 1 .75-.75h14.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75H4.5a.75.75 0 0 1-.75-.75V6Zm2.25-.75a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75v-1.5Zm0 4.5h12a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5ZM6 12.75h9a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5Zm0 3.75h6a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5Z"
                clipRule="evenodd"
              />
            </svg>
            <p className="font-bold">
              You dont have any tasks registered yet.
            </p>
            <p>Create tasks and organize your to-do items.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 bg-[#262626] rounded-lg shadow-md transition-transform duration-200"
              >
                <div className="flex items-center space-x-3">
                  {!task.completed ? (
                    <button
                      onClick={() => handleToggleComplete(task)}
                      className={`${getColorCode(
                        task.color
                      )} border-2 w-3 h-3 sm:w-4 sm:h-4 rounded-full`}
                    />
                  ) : (
                    <button onClick={() => handleToggleComplete(task)}>
                      <Image
                        src="/completedcheck.png"
                        alt="My image"
                        className="object-contain rounded-lg z-10"
                        height={17}
                        width={17}
                      />
                    </button>
                  )}
                  <span
                    className={`text-gray-200 transition-all duration-200 text-sm sm:text-base ${
                      task.completed ? "line-through text-gray-500" : ""
                    }`}
                  >
                    {task.title}
                  </span>
                </div>
                <div className="flex flex-row">
                  <button
                    onClick={() => navigateToEditTask(task)}
                    className="p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-gray-700 transition-colors duration-200"
                  >
                    <p className="text-sm">Edit Task</p>
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-gray-700 transition-colors duration-200 z-40"
                  >
                    <Image
                      src="/trash.png"
                      alt="My image"
                      className="object-contain rounded-lg z-10"
                      height={13}
                      width={13}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
