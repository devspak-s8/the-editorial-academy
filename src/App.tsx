/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Bell, 
  History, 
  ArrowRight, 
  Palette, 
  Code, 
  Database, 
  Sparkles 
} from "lucide-react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Curriculum } from "./pages/Curriculum";
import { Tracks } from "./pages/Tracks";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tracks" element={<Tracks />} />
            <Route path="/curriculum/:trackId" element={<Curriculum />} />
            {/* Fallback for /curriculum without ID */}
            <Route path="/curriculum" element={<Curriculum />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
