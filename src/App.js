import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Router>
      <div className="App">
        {/* ✅ Header is now inside Router */}
        <Header onSearch={setSearchTerm} />

        <Routes>
          <Route
            path="/"
            element={<MainContent searchTerm={searchTerm} category="home" />}
          />
          <Route
            path="/tv-shows"
            element={<MainContent searchTerm={searchTerm} category="tv" />}
          />
          <Route
            path="/movies"
            element={<MainContent searchTerm={searchTerm} category="movies" />}
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
