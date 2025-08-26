"use client";

import {
  GitForkIcon,
  GithubLogoIcon,
  TelegramLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

// Animated Counter Component
const Counter = ({ to }: { to: number }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, to, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [to]);

  return <motion.span>{rounded}</motion.span>;
};

// SVG Animated Background Paths
function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.8 + i * 0.06,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <svg
        className="w-full h-full text-green-300 opacity-30 dark:text-green-300 dark:opacity-20"
        viewBox="0 0 696 316"
        fill="none"
      >
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={{ pathLength: 0.3, opacity: 0.3 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export function StatsSection() {
  const [githubStars, setGithubStars] = useState(0);
  const [githubForks, setGithubForks] = useState(0);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/github/stats");
        const data = await res.json();
        setGithubStars(data.stars || 0);
        setGithubForks(data.forks || 0);
      } catch (error) {
        console.error("Error fetching GitHub stats:", error);
      }
    }
    fetchStats();
  }, []);

  const stats = [
    { icon: <GithubLogoIcon />, label: "GitHub Stars", value: <Counter to={githubStars} /> },
    { icon: <TelegramLogoIcon />, label: "Telegram Members", value: "2860" },
    { icon: <GitForkIcon />, label: "GitHub Forks", value: <Counter to={githubForks} /> },
    { icon: <XLogoIcon />, label: "Twitter Mentions", value: "330" },
  ];

  return (
    <section className="container py-16">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center space-y-4"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-roboto">
          Community & Code Impact
        </h2>
        <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto font-montserrat">
          Our growing community and open-source reach demonstrate the impact we're making in the IoT security space.
        </p>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative mt-12 rounded-2xl bg-green-50/40 dark:bg-green-900/30 border border-green-200 dark:border-green-700 shadow-lg backdrop-blur-lg p-12 overflow-hidden"
      >
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />

        {/* Grid */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="text-green-600 dark:text-green-400 mb-2">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {item.value}+
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-10 flex justify-center mt-8"
        >
          <motion.button
            onClick={() => window.open('https://github.com/V33RU/IoTSecurity101', '_blank')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-white/50 dark:bg-white/20 backdrop-blur-md border border-gray-300 dark:border-gray-500 text-gray-900 dark:text-white rounded-lg px-6 py-3 font-medium shadow-md transition-all duration-300 hover:bg-white/60"
          >
            <GithubLogoIcon className="h-5 w-5" />
            View on GitHub
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
