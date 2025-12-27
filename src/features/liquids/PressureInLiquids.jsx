import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowLeft, Droplets, ArrowDown } from "lucide-react";
import LiquidColumn from "./LiquidColumn";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Slider } from "../../components/ui/Slider";

const PressureInLiquids = ({ onBack }) => {
  const [depth, setDepth] = useState(5);
  const [density, setDensity] = useState(1000);
  const [gravity, setGravity] = useState(9.8);

  const pressure = depth * density * gravity;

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
        <Canvas camera={{ position: [8, 8, 8], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <LiquidColumn depth={depth} density={density} pressure={pressure} />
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
              <Droplets className="text-cyan-400" /> Pressure in Liquids
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-6">
              <Slider
                label="Depth (h)"
                value={depth}
                min={1}
                max={10}
                step={0.5}
                onChange={(e) => setDepth(Number(e.target.value))}
                unit=" m"
              />
              <Slider
                label="Density (ρ)"
                value={density}
                min={800}
                max={1200}
                step={10}
                onChange={(e) => setDensity(Number(e.target.value))}
                unit=" kg/m³"
              />
              <Slider
                label="Gravity (g)"
                value={gravity}
                min={1.6}
                max={20}
                step={0.1}
                onChange={(e) => setGravity(Number(e.target.value))}
                unit=" m/s²"
              />
            </div>

            {/* Formula & Result */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 space-y-3">
              <div className="text-center text-slate-400 text-sm font-mono border-b border-slate-700/50 pb-2">
                P = h × ρ × g
              </div>

              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500 uppercase tracking-wider">
                    Fluid Pressure
                  </div>
                  <div className="text-3xl font-bold text-white font-mono leading-none">
                    {pressure.toFixed(0)}
                  </div>
                </div>
                <div className="text-cyan-400 font-medium mb-1">
                  Pascals (Pa)
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-500 leading-relaxed">
              Pressure increases with depth and density.
              <span className="text-cyan-400 block mt-1">
                Notice how the water column changes as you adjust parameters.
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default PressureInLiquids;
