import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import IPOListPage from "./pages/IPOListPage";
import IPODetailsPage from "./pages/IPODetailsPage";
import "./App.css";
function App() {
  useEffect(() => {
    try {
      const link = document.createElement("link");
      link.href =
        "https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap";
      link.rel = "stylesheet";
      document.head.appendChild(link);
      return () => {
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      };
    } catch (error) {
      console.error("Error loading Google Fonts:", error);
    }
  }, []);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<IPOListPage />} />
        <Route path="/details/:id" element={<IPODetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
