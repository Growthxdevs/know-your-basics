import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyber-black">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center px-4"
      >
        <motion.h1 className="text-6xl md:text-8xl neon-text font-bold mb-6">
          Know Your Basics
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-cyber-cyan/80 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Master JavaScript fundamentals through interactive coding challenges
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            onClick={() => navigate("/levels")}
            variant="primary"
            className="text-lg px-8 py-4"
          >
            Start Game
          </Button>
          <Button
            onClick={() => navigate("/tutorial")}
            variant="secondary"
            className="text-lg px-8 py-4"
          >
            How to Play
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
