import React from "react";
import { motion } from "framer-motion";
import { Atom, Box, Droplets, ArrowLeft, ArrowRight } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

const MenuPage = ({ modules, setCurrentView }) => {
  // Map icon strings to components if needed, or update App.jsx to pass components.
  // For now, let's just use a helper or conditional rendering,
  // but better to update the data structure in App.jsx.
  // I'll assume for this step that I'll fix App.jsx to pass proper Lucide icons or I handle it here.
  // Let's handle it here for safety or update App.jsx later.
  // Actually, I'll update App.jsx to pass the component directly.

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 pt-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Choose an Experiment
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Select a module to begin your virtual laboratory experience.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <Card
                className="h-full hover:bg-slate-800/80 cursor-pointer group border-slate-800 hover:border-blue-500/50 transition-all duration-300 relative "
                onClick={() => setCurrentView(module.id)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10 flex flex-col h-full items-start space-y-6">
                  <div className="p-4 rounded-2xl bg-slate-900/50 group-hover:bg-blue-500/20 text-blue-400 group-hover:text-blue-300 transition-colors">
                    {/* Render icon based on ID for now if passed as string, or use the component */}
                    {module.id === "molecular" && <Atom size={40} />}
                    {module.id === "solids" && <Box size={40} />}
                    {module.id === "liquids" && <Droplets size={40} />}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-100 transition-colors">
                      {module.name}
                    </h3>
                    <p className="text-slate-400 group-hover:text-slate-300 leading-relaxed">
                      {module.description || "Interactive simulation"}
                    </p>
                  </div>

                  <div className="pt-4 mt-auto">
                    <span className="text-sm font-medium text-blue-500 group-hover:translate-x-1 transition-transform inline-flex items-center">
                      Launch Simulation{" "}
                      <ArrowRight size={16} className="ml-1" />
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center pt-8"
        >
          <Button
            variant="ghost"
            onClick={() => setCurrentView("landing")}
            className="text-slate-500 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default MenuPage;
