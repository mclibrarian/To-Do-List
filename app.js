// program creates a to-do list where items can be added, edited, checked off, and deleted
// tasks are stored in the cloud so they remain when the page is reloaded

import { collection, addDoc, getDocs, query, orderBy, serverTimestamp, doc, updateDoc, deleteDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
import { db } from "./firebaseConfig.js";

console.log("Firebase App.js is loaded and running!");

document.addEventListener('DOMContentLoaded', () => {
    const taskList = document.getElementById('task-list');
    const addBtn = document.getElementById('add-btn');

    const addNewTask = async (taskText) => {
        try {
            const docRef = await addDoc(collection(db, "tasks"), {
                text: taskText,
                completed: false,
                createdAt: serverTimestamp()
            });

            console.log("task added with id:", docRef.id);
        } catch (error) {
            console.error("error adding task:", error);
        } finally {
            console.log("The addNewTask function has finished running.");
        }
    };

    const startLiveUpdates = () => {
        const q = query(collection(db, "tasks"), orderBy("createdAt", "desc"));

        onSnapshot(q, (snapshot) => {
            taskList.innerHTML = "";
            snapshot.forEach((doc) => {
                const data = doc.data();
                const li = document.createElement("li");
                li.innerHTML = `
                <input type="checkbox" class="toggle-check" data-id="${doc.id}" ${data.completed ? 'checked' : ''}>
                <span class="task-text ${data.completed ? 'completed' : ''}" data-id="${doc.id}">${data.text}</span>
                <button class="edit-btn" data-id="${doc.id}">Edit</button>
                <button class="delete-btn" data-id="${doc.id}">Delete</button>
            `;
                taskList.appendChild(li);
            });
        });
    };

    const updateTaskText = async (taskId, newText) => {
        try {
            const taskRef = doc(db, "tasks", taskId);
            await updateDoc(taskRef, {
                text: newText
            });
            console.log("Task edited.");
        } catch (error) {
            console.error("Error updating text:", error);
        }
    };

    const deleteTask = async (taskId) => {
        const taskRef = doc(db, "tasks", taskId);

        await deleteDoc(taskRef);
        console.log("Task deleted!");
    };

    const toggleTaskComplete = async (taskId, currentStatus) => {
        try {
            const taskRef = doc(db, "tasks", taskId);
            await updateDoc(taskRef, {
                completed: !currentStatus
            });
            console.log("Task status updated!");
        } catch (error) {
            console.error("Error updating task:", error);
        }
    };

    addBtn.addEventListener('click', () => {
        console.log("button clicked here")
        const taskInput = document.getElementById('task-input');
        if (taskInput.value.trim() !== "") {
            addNewTask(taskInput.value);
            taskInput.value = "";
        }
    });

    taskList.addEventListener('click', (event) => {
        const taskId = event.target.getAttribute('data-id');

        if (event.target.classList.contains('delete-btn')) {
            const taskId = event.target.getAttribute('data-id');
            deleteTask(taskId);
        }

        if (event.target.classList.contains('toggle-check')) {
            const isCurrentlyCompleted = event.target.checked;
            toggleTaskComplete(taskId, !isCurrentlyCompleted);
        }
        if (event.target.classList.contains('edit-btn')) {
            const taskId = event.target.getAttribute('data-id');
            const currentText = event.target.parentElement.querySelector('.task-text').innerText;

            const newText = prompt("Edit task:", currentText);

            if (newText !== null && newText.trim() !== "") {
                updateTaskText(taskId, newText.trim());
            }
        }
    });

    startLiveUpdates();
});