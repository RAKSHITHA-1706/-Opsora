import type { ReactNode } from "react";
import { motion } from "framer-motion";
import AuthVisual from "../common/AuthVisual";
import Logo from "../common/Logo";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <main className="min-h-screen flex bg-background">

      <div className="hidden lg:block lg:w-[55%]">
        <AuthVisual />
      </div>

      <div
        className="w-full lg:w-[45%]
        flex items-center justify-center
        px-6 sm:px-10 lg:px-12 py-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-sm"
        >
          <Logo className="w-40 mb-10" />

          {children}

        </motion.div>
      </div>

    </main>
  );
};

export default AuthLayout;