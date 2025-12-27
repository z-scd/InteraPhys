import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowLeft, Box, Maximize2, Minimize2 } from "lucide-react";
import SolidPressureViz from "./SolidPressureViz";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Slider } from "../../components/ui/Slider";

const PressureInSolids = ({ onBack }) => {
  const [force, setForce] = useState(50);
  const [area, setArea] = useState(2);
  const pressure = force / area;

  return (
    <div className="relative w-full h-screen bg-slate-950 font-sans">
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
        <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <SolidPressureViz force={force} area={area} />
          <OrbitControls enableZoom={true} />
          <gridHelper args={[20, 20, 0x444444, 0x222222]} />
        </Canvas>
      </div>

      {/* Floating Control Panel */}
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="absolute top-4 right-4 w-full max-w-sm z-10"
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Box className="text-blue-400" /> Pressure in Solids
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-6">
              <Slider
                label="Force (Newtons)"
                value={force}
                min={10}
                max={100}
                onChange={(e) => setForce(Number(e.target.value))}
                unit=" N"
              />
              <Slider
                label="Surface Area (m²)"
                value={area}
                min={0.5}
                max={5}
                step={0.1}
                onChange={(e) => setArea(Number(e.target.value))}
                unit=" m²"
              />
            </div>

            {/* Formula & Result */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 space-y-3">
              <div className="text-center text-slate-400 text-sm font-mono border-b border-slate-700/50 pb-2">
                P = F / A
              </div>

              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500 uppercase tracking-wider">
                    Calculated Pressure
                  </div>
                  <div className="text-3xl font-bold text-white font-mono leading-none">
                    {pressure.toFixed(2)}
                  </div>
                </div>
                <div className="text-blue-400 font-medium mb-1">
                  Pascals (Pa)
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-500 leading-relaxed">
              Observe how pressure changes as you modify force and area.
              <span className="text-blue-400 block mt-1">
                Note: Smaller area with same force = Higher Pressure.
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default PressureInSolids;
