import React from "react";
import { createRoot } from "react-dom/client";
import MusicLibrary from "./MusicLibrary";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <div className="w-full ">
      <MusicLibrary role={null} />
    </div>
  </React.StrictMode>
);
