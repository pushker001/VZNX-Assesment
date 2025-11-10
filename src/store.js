import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { percent, statusFromProgress } from "./utils/calc";

const seed = () => {
  const p1 = nanoid(), p2 = nanoid();
  const u1 = nanoid(), u2 = nanoid(), u3 = nanoid();
  const tasks = [
    { id: nanoid(), projectId: p1, name: "Concept sketches", completed: true,  assignedTo: u1 },
    { id: nanoid(), projectId: p1, name: "Floor plan v1",   completed: false, assignedTo: u2 },
    { id: nanoid(), projectId: p1, name: "Client review",   completed: false, assignedTo: u3 },
    { id: nanoid(), projectId: p2, name: "Site survey",     completed: true,  assignedTo: u1 },
    { id: nanoid(), projectId: p2, name: "3D massing",      completed: true,  assignedTo: u2 },
  ];
  const projectProgress = (pid) => {
    const t = tasks.filter(t => t.projectId === pid);
    const done = t.filter(t => t.completed).length;
    const p = percent(done, t.length);
    return { progress: p, status: statusFromProgress(p) };
  };
  const projects = [
    { id: p1, name: "Modern Villa", ...projectProgress(p1) },
    { id: p2, name: "Community Center", ...projectProgress(p2) },
  ];
  const team = [
    { id: u1, name: "Sarah Lee" },
    { id: u2, name: "Arjun Mehta" },
    { id: u3, name: "Lucia Gomez" },
  ];
  return { projects, tasks, team };
};

export const useStore = create(
  persist(
    (set, get) => ({
      ...seed(),

      // Helpers
      recalcProject(pid) {
        const tasks = get().tasks.filter(t => t.projectId === pid);
        const done = tasks.filter(t => t.completed).length;
        const progress = percent(done, tasks.length);
        const status = statusFromProgress(progress);
        set(state => ({
          projects: state.projects.map(p => p.id === pid ? { ...p, progress, status } : p)
        }));
      },

      // Projects
      addProject(name) {
        const id = nanoid();
        set(state => ({
          projects: [{ id, name, progress: 0, status: "Not Started" }, ...state.projects]
        }));
        return id;
      },
      updateProject({ id, name, progress, status }) {
        set(state => ({
          projects: state.projects.map(p => p.id === id ? {
            ...p,
            name: name ?? p.name,
            progress: typeof progress === "number" ? progress : p.progress,
            status: status ?? statusFromProgress(typeof progress === "number" ? progress : p.progress)
          } : p)
        }));
      },
      deleteProject(id) {
        set(state => ({
          projects: state.projects.filter(p => p.id !== id),
          tasks: state.tasks.filter(t => t.projectId !== id)
        }));
      },

      // Tasks
      addTask(projectId, name, assignedTo) {
        set(state => ({
          tasks: [{ id: nanoid(), projectId, name, completed: false, assignedTo }, ...state.tasks]
        }));
        get().recalcProject(projectId);
      },
      toggleTask(taskId) {
        const t = get().tasks.find(t => t.id === taskId);
        if (!t) return;
        set(state => ({
          tasks: state.tasks.map(x => x.id === taskId ? { ...x, completed: !x.completed } : x)
        }));
        get().recalcProject(t.projectId);
      },
      deleteTask(taskId) {
        const t = get().tasks.find(t => t.id === taskId);
        if (!t) return;
        set(state => ({ tasks: state.tasks.filter(x => x.id !== taskId) }));
        get().recalcProject(t.projectId);
      },
      reassignTask(taskId, userId) {
        set(state => ({
          tasks: state.tasks.map(x => x.id === taskId ? { ...x, assignedTo: userId } : x)
        }));
      },

      // Team
      addMember(name) {
        set(state => ({ team: [...state.team, { id: nanoid(), name }] }));
      },
      removeMember(id) {
        set(state => ({ team: state.team.filter(u => u.id !== id) }));
      },
    }),
    { name: "arch-workspace" }
  )
);
