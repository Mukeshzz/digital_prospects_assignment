import "./App.css";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex h-[1080px] w-full">
      <div className="bg-[#3D5266] w-[100px] h-full">
        <Sidebar />
      </div>
      <div className="flex flex-col bg-[#1D2B3A] w-full">
        <Navbar />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
