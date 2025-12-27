import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  RefreshCw,
  ArrowLeft,
  Thermometer,
  Box,
} from "lucide-react";
import ParticleSystem from "./ParticleSystem";
import Container from "./Container";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Slider } from "../../components/ui/Slider";

const MolecularPlayground = ({ onBack }) => {
  const [state, setState] = useState("gas");
  const [temperature, setTemperature] = useState(300);
  const [volume, setVolume] = useState(10);
  const [isPaused, setIsPaused] = useState(false);

  const stateInfo = {
    solid: { spacing: 0.8, speed: 0.02, color: "#3b82f6", name: "Solid" },
    liquid: { spacing: 1.2, speed: 0.1, color: "#06b6d4", name: "Liquid" },
    gas: { spacing: 3, speed: 0.3, color: "#8b5cf6", name: "Gas" },
    plasma: { spacing: 4, speed: 0.5, color: "#f59e0b", name: "Plasma" },
  };

  const currentState = stateInfo[state];
  const pressure = (temperature * 50) / volume;
  const density = 100 / volume;

  return (
    <div className="relative w-full h-screen bg-slate-950  font-sans">
      {/* Back Navigation */}
      <div className="absolute top-4 left-4 z-20">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-white/70 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      {/* Main 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <ParticleSystem
            state={state}
            temperature={temperature}
            volume={volume}
            isPaused={isPaused}
            stateInfo={currentState}
          />
          <Container size={volume} />
          <OrbitControls enableZoom={true} enablePan={false} />
        </Canvas>
      </div>

      {/* Floating Control Panel */}
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="absolute top-4 right-4 w-full max-w-sm z-10"
      >
        <Card className="max-h-[calc(100vh-2rem)] overflow-y-auto custom-scrollbar">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-blue-400">⚛️</span> States of Matter
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* State Selection */}
            <div className="space-y-3">
              <label className="text-slate-400 text-sm font-medium">
                State
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(stateInfo).map((s) => (
                  <button
                    key={s}
                    onClick={() => setState(s)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      state === s
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25 ring-1 ring-blue-400"
                        : "bg-slate-700/50 text-slate-400 hover:bg-slate-700 hover:text-white"
                    }`}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-6 pt-2">
              <Slider
                label="Temperature (K)"
                value={temperature}
                min={100}
                max={1000}
                onChange={(e) => setTemperature(Number(e.target.value))}
                unit="K"
              />
              <Slider
                label="Volume (m³)"
                value={volume}
                min={5}
                max={15}
                step={0.5}
                onChange={(e) => setVolume(Number(e.target.value))}
                unit="m³"
              />
            </div>

            {/* Stats Display */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                <div className="text-slate-500 text-xs uppercase tracking-wider mb-1">
                  Pressure
                </div>
                <div className="text-xl font-bold text-white font-mono">
                  {pressure.toFixed(1)}{" "}
                  <span className="text-sm text-slate-500 font-sans">Pa</span>
                </div>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                <div className="text-slate-500 text-xs uppercase tracking-wider mb-1">
                  Density
                </div>
                <div className="text-xl font-bold text-white font-mono">
                  {density.toFixed(1)}{" "}
                  <span className="text-sm text-slate-500 font-sans">
                    kg/m³
                  </span>
                </div>
              </div>
            </div>

            {/* Play/Pause */}
            <Button
              variant={isPaused ? "primary" : "secondary"}
              onClick={() => setIsPaused(!isPaused)}
              className="w-full"
            >
              {isPaused ? (
                <>
                  <Play size={16} className="mr-2" /> Resume Simulation
                </>
              ) : (
                <>
                  <Pause size={16} className="mr-2" /> Pause Simulation
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default MolecularPlayground;
