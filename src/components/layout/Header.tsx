import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="border-b-2 border-cyber-cyan/30 bg-cyber-dark/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <motion.h1 className="text-2xl font-bold neon-text">
            Know Your Basics
          </motion.h1>
        </Link>
      </div>
    </header>
  );
}
