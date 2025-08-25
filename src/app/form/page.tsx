"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createTask, getTask } from "../../services/taskService";
import { colors } from "./../../utils/constants";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  color: string;
}
type Props = {
  readonly params: {
    readonly id: string;
  };
};

// The main App component that contains all the logic and UI.
export default function Form({ params }: Props) {
  const [newTask, setNewTask] = useState("");
  const [editedTask, setEditedTask] = useState<Task | null>(null);
  const router = useRouter();
  const { id } = params;

  useEffect(() => {
    if (id) {
      const fetchTask = async () => {
        try {
          const data = await getTask(id);
          setEditedTask(data);
          setNewTask(data.title);
        } catch (error) {
          console.error(error);
        }
      };
      fetchTask();
    }
  }, [id]);

  const defaultIndex =
    colors.findIndex((color) => color.color === editedTask?.color) || -1;
  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);

  const setSelectedColor = (index: number) => {
    setSelectedIndex(index);
  };

  // Function to handle adding a new task.
  const handleCreateTask = () => {
    createTask(newTask, colors[selectedIndex]?.color || "blue");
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
      </div>
      <div className="text-white p-6 rounded-lg w-xl mt-14">
        <div className="flex items-center mb-4">
          <button
            onClick={() => router.push("/")}
            className="text-white hover:text-white transition-colors duration-200"
          >
            <Image
              src="/leftarrow.png"
              alt="My image"
              className="object-contain rounded-lg"
              height={13}
              width={13}
            />
          </button>
        </div>
        <div className="mt-10">
          <label
            htmlFor="title"
            className="block text-[#1E6F9F] font-semibold mb-2 text-sm"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            defaultValue={editedTask?.title || ""}
            placeholder="Ex. Brush you teeth"
            className="w-full px-4 py-2 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
            onChange={(e) => setNewTask(e.target.value)}
          />
        </div>
        <div className="mt-8">
          <label
            htmlFor="color"
            className="block text-[#1E6F9F] font-semibold mb-2 text-sm"
          >
            Color
          </label>
          <div className="flex space-x-2">
            {colors.map((color, index) => (
              <input
                id="color"
                type="button"
                key={`index-${index}+${color.color}`}
                onClick={() => setSelectedColor(index)}
                className={`
            w-10 h-10 rounded-full border-2 cursor-pointer transition-colors
            ${color["background"]} 
            ${selectedIndex === index ? "border-white" : "border-transparent"} 
            hover:border-white
          `}
              />
            ))}
          </div>
        </div>
        <button
          onClick={handleCreateTask}
          className="mt-8 w-full py-3 bg-[#1E6F9F] text-white font-bold rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {selectedIndex > -1 && newTask ? (
            <span className="text-sm">Save</span>
          ) : (
            <span className="text-sm">Add Task</span>
          )}
          {selectedIndex > -1 && newTask ? (
            <Image
              src="/checkmark.png"
              alt="My image"
              className="object-contain rounded-lg"
              height={13}
              width={13}
            />
          ) : (
            <Image
              src="/plussign.png"
              alt="My image"
              className="object-contain rounded-lg"
              height={13}
              width={13}
            />
          )}
        </button>
      </div>
    </div>
  );
}
