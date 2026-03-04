import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ScanDetail from "./pages/ScanDetail";

function App() {
  const [currentScreen, setCurrentScreen] = useState("login");
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen transition-colors duration-300">
      {currentScreen === "login" && (
        <Login onLogin={() => setCurrentScreen("dashboard")} />
      )}
      {currentScreen === "dashboard" && (
        <Dashboard
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          onScanClick={() => setActiveMenu("Scans")}
          toggleTheme={toggleTheme}
          isDarkMode={isDarkMode}
        />
      )}
    </div>
  );
}

export default App;