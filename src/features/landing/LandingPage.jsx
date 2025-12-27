import React from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical } from "lucide-react";
import HeroParticles from "./HeroParticles";
import { Button } from "../../components/ui/Button";

const LandingPage = ({ onEnter }) => {
  return (
    <div className="relative w-full h-screen bg-slate-950">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-60">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <HeroParticles />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 pointer-events-none">
        <div className="max-w-4xl w-full text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm text-blue-400 font-medium text-sm mb-4"
          >
            <FlaskConical size={18} />
            <span>Virtual Physics Lab v1.0</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200 drop-shadow-2xl tracking-tight"
          >
            পদার্থের অবস্থা ও চাপ
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-2"
          >
            <p className="text-2xl md:text-3xl text-blue-200 font-light tracking-wide">
              State of Matter & Pressure
            </p>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed pt-4">
              Explore the fundamental states of matter and the physics of
              pressure through interactive 3D simulations.
              <br />
              <span className="text-sm opacity-70 block mt-2">
                কঠিন, তরল ও গ্যাসীয় অবস্থার বিজ্ঞানসম্মত সিমুলেশন
              </span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pointer-events-auto pt-8"
          >
            <Button size="lg" onClick={onEnter} className="group text-lg px-10">
              Start Experiment
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Footer / Credits */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 w-full text-center text-slate-500 text-sm"
      >
        Designed for Interactive Learning
      </motion.div>
    </div>
  );
};

export default LandingPage;
