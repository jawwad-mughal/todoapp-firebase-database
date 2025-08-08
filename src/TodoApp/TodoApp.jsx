import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { db } from "../Config/Firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  setDoc
} from "firebase/firestore";

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [refresh, setRefresh] = useState(false);
  
  async function addTask() {
    try {
      if(newTask.trim () !== "") {
      let add = await addDoc(collection(db, "task"),{
        text:newTask,
        id:""
      });
      await setDoc(add, {
      text:newTask,
      id: add.id 
    })
  }
    } catch (err) {
      console.error("Add task error:", err);
    }
    setNewTask("");
    setRefresh(prev => !prev);
    
  }
  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  async function fetchTasks() {
  
    try {
      const snap = await getDocs(collection(db, "task"));
      const tasksData =  snap.docs.map((doc) => {
      return doc.data()
    })
    setTasks(tasksData)
    } catch (err) {
      console.error("Fetch tasks error:", err);
    }
  }


  async function deleteTask(id) {
    try {
      await deleteDoc(doc(db, "task", id)); 
      setRefresh(prev => !prev);
    } catch (err) {
      console.error("Delete task error:", err);
    }
  }

  async function deleteAllTask() {
    try {
      const snapshot = await getDocs(collection(db, 'task'));
      snapshot.docs.map((doc) => deleteDoc(doc.ref));

      
      Swal.fire({
        title: 'Deleted!',
        text: 'All tasks have been deleted.',
        icon: 'success',
        color: 'black',
        confirmButtonColor: '#283243',
        background: '#727682',
      });
      setRefresh(prev => !prev);
    } catch (err) {
      console.error('Delete all tasks error:', err);
      Swal.fire('Error', 'Could not delete all tasks', 'error');
    }
  }


  async function saveEdit(index) {
    const task = tasks[index];
    try {
      await updateDoc(doc(db, "task", task.id), { text: editedText });
      setEditIndex(null);
      setEditedText("");
      fetchTasks();
    } catch (err) {
      console.error("Update task error:", err);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-orange-400 rounded-xl p-6  shadow-lg shadow-black/70">
        <h1 className="text-2xl font-bold text-center text-gray-800">Todo App</h1>

        <div className="flex gap-2">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter task"
            className="flex-grow px-2 my-2 rounded-lg focus: outline-none"
          />
          <button
            onClick={addTask}
            className="bg-[#2B384B] text-white my-2 px-1 text-sm rounded hover:bg-[#3C4555] sm:px-3 sm:py-1 sm:text-base md:px-4 md:py-2 md:text-lg "
          >
            Add
          </button>
        </div>
          <button
            onClick={deleteAllTask}
            className=" my-3 py-1 px-4 rounded-lg bg-red-600 text-white text-[15px] "
          >
            Delete All
          </button>

        <ul className="space-y-2">
          {tasks.map((t, index) => (
            <li key={t.id} className="flex items-center justify-between p-2 bg-gray-50 rounded border  shadow-lg shadow-black/40">
              {editIndex === index ? (
                <>
                  <input
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                    className="flex-grow p-1 border-2 border-black rounded focus: outline-none"
                  />
                  <button
                    onClick={() => saveEdit(index)}
                    className="px-2 mx-2 py-1 bg-green-200 text-white rounded"
                  >
                    💾
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-grow">{t.text}</span>
                  <button
                    onClick={() => {
                      setEditIndex(index);
                      setEditedText(t.text);
                    }}
                    className="px-2 mx-2 py-1 bg-yellow-200 rounded"
                  >
                    ✏️
                  </button>
                </>
              )}
              <button
                onClick={() => deleteTask(t.id)}
                className="px-2 py-1 bg-red-300 text-white rounded"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;
