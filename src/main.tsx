import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { MainLayout } from "./layouts/mainlayout";
import { HomePage } from "./pages/home";
import { TasksPage } from "./pages/tasks";
import { NewtaskPage } from "./pages/newTask";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/newtask" element={<NewtaskPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
