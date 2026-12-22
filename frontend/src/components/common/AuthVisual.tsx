import { motion } from "framer-motion";
import {
  Activity,
  TriangleAlert,
  Radio,
  ArrowUpRight,
} from "lucide-react";

const AuthVisual = () => {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden
      flex items-center justify-center
      bg-linear-to-br from-[#291019]
      via-[#521D2D] to-[#792E43]"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(#ffffff 1px, transparent 1px),
            linear-gradient(90deg, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient lighting */}
      <div
        className="absolute -top-32 -right-32
        w-96 h-96 rounded-full
        bg-[#C58B62]/15 blur-3xl"
      />

      <div
        className="relative z-10 w-full max-w-xl
        px-8 py-8 lg:px-12"
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="flex items-center gap-2
            text-[#E8B99A] mb-6"
          >
            <Radio size={18} />

            <span
              className="text-xs font-medium
              tracking-[0.22em] uppercase"
            >
              Incident Intelligence
            </span>
          </div>

          <h1
            className="text-4xl xl:text-5xl
            font-bold text-white leading-[1.15]
            tracking-tight"
          >
            Detect.
            <br />
            Diagnose.
            <br />
            <span className="text-[#E8B99A]">
              Resolve.
            </span>
          </h1>

          <p
            className="mt-5 text-white/75
            text-base leading-relaxed max-w-sm"
          >
            Turn application logs into actionable insights
            and resolve incidents with confidence.
          </p>
        </motion.div>

        {/* Monitoring panel */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mt-7 mb-16"
        >
          <div
            className="rounded-2xl
            bg-white/[0.08] backdrop-blur-xl
            border border-white/15
            p-6 shadow-2xl"
          >
            {/* Graph header */}
            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2">
                <Activity
                  size={18}
                  className="text-[#E8B99A]"
                />

                <span className="text-white text-sm font-medium">
                  API Response Time
                </span>
              </div>

              <div
                className="flex items-center gap-2
                text-xs text-white/70"
              >
                <span
                  className="w-2 h-2 rounded-full
                  bg-emerald-400 animate-pulse"
                />
                Demo
              </div>

            </div>

            {/* Performance metric */}
            <div className="flex items-end gap-3 mt-5">

              <h2 className="text-3xl font-bold text-white">
                248
                <span
                  className="text-sm font-normal
                  text-white/60 ml-1"
                >
                  ms
                </span>
              </h2>

              <div
                className="flex items-center
                text-[#F3C3A4] text-xs mb-1"
              >
                <ArrowUpRight size={15} />
                12.8%
              </div>

            </div>

            {/* Animated graph */}
            <svg
  viewBox="0 0 400 140"
  className="w-full h-28 mt-3"
  preserveAspectRatio="none"
  role="img"
  aria-label="Sample API response time showing a spike"
>
              <defs>
                <linearGradient
                  id="graphGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#E8B99A"
                    stopOpacity="0.35"
                  />

                  <stop
                    offset="100%"
                    stopColor="#E8B99A"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              {/* Graph grid lines */}
              {[20, 50, 80, 110, 139].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="400"
                  y2={y}
                  stroke="white"
                  strokeOpacity="0.1"
                  strokeDasharray="4 5"
                />
              ))}

              {/* Graph background fill */}
              <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                d="
                  M0 105 L20 98 L40 105
                  L60 85 L80 90 L100 75
                  L120 95 L140 88 L160 100
                  L180 80 L200 87 L220 65
                  L240 75 L260 20 L280 95
                  L300 70 L320 85 L340 60
                  L360 75 L380 55 L400 65
                  L400 140 L0 140 Z
                "
                fill="url(#graphGradient)"
              />

              {/* Animated line */}
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 2.5,
                  ease: "easeInOut",
                }}
                d="
                  M0 105 L20 98 L40 105
                  L60 85 L80 90 L100 75
                  L120 95 L140 88 L160 100
                  L180 80 L200 87 L220 65
                  L240 75 L260 20 L280 95
                  L300 70 L320 85 L340 60
                  L360 75 L380 55 L400 65
                "
                fill="none"
                stroke="#E8B99A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Anomaly indicator */}
              <motion.circle
                cx="260"
                cy="20"
                r="5"
                fill="#FFD3AE"
                animate={{
                  opacity: [1, 0.4, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />

            </svg>

            {/* Timeline */}
            <div
              className="flex justify-between mt-3
              text-[11px] text-white/60"
            >
              <span>10:00</span>
              <span>10:15</span>
              <span>10:30</span>
              <span>10:45</span>
              <span>11:00</span>
            </div>

          </div>

          {/* Floating incident notification */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.8 }}
            className="absolute -bottom-14 right-0
            lg:-right-5 flex items-center gap-3
            bg-[#421827]/90 backdrop-blur-xl
            border border-white/20
            rounded-xl px-5 py-4 shadow-xl"
          >
            <div
              className="p-2 rounded-lg
              bg-[#E8B99A]/15"
            >
              <TriangleAlert
                size={20}
                className="text-[#E8B99A]"
              />
            </div>

            <div>
              <p className="text-white text-sm font-semibold">
                Anomaly detected
              </p>

              <p className="text-white/65 text-xs mt-1">
                Payment API · Latency spike
              </p>
            </div>

          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};

export default AuthVisual;