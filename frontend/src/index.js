import React from "react";
import ReactDOM from "react-dom/client"; // 'client' 모듈 임포트
import "./output.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
