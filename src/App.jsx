import React, { useState } from "react";
import LandingPage from "./features/landing/LandingPage";
import MenuPage from "./features/menu/MenuPage";
import MolecularPlayground from "./features/molecular/MolecularPlayground";
import PressureInSolids from "./features/solids/PressureInSolids";
import PressureInLiquids from "./features/liquids/PressureInLiquids";
import "./App.css";

const App = () => {
  const [currentView, setCurrentView] = useState("landing");

  const modules = [
    {
      id: "molecular",
      name: "States of Matter",
      description:
        "Explore solid, liquid, gas, and plasma states at the molecular level.",
      component: MolecularPlayground,
    },
    {
      id: "solids",
      name: "Pressure in Solids",
      description:
        "Understand the relationship between force, area, and pressure.",
      component: PressureInSolids,
    },
    {
      id: "liquids",
      name: "Pressure in Liquids",
      description: "Dive into fluid dynamics and hydrostatic pressure.",
      component: PressureInLiquids,
    },
  ];

  if (currentView === "landing") {
    return <LandingPage onEnter={() => setCurrentView("menu")} />;
  }

  if (currentView === "menu") {
    return <MenuPage modules={modules} setCurrentView={setCurrentView} />;
  }

  const CurrentModule = modules.find((m) => m.id === currentView)?.component;

  return (
    <div className="w-full h-screen bg-slate-950">
      {CurrentModule && <CurrentModule onBack={() => setCurrentView("menu")} />}
    </div>
  );
};

export default App;
