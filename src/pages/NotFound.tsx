import { GlassBackdrop } from "@/components/GlassBackdrop";
import { CoveLogo } from "@/components/CoveLogo";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <GlassBackdrop />

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="glass-panel w-full max-w-md rounded-3xl px-8 py-12 text-center">
          <div className="flex justify-center">
            <CoveLogo className="size-14 rounded-2xl" />
          </div>
          <p className="mt-6 text-5xl font-extrabold tracking-tight text-gradient">
            404
          </p>
          <h1 className="mt-2 text-xl font-bold tracking-tight">
            This page drifted off course
          </h1>
          <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist — but your team
            board is right where you left it.
          </p>
          <Button asChild className="mt-6 gap-2 rounded-xl shadow-[0_12px_24px_-10px_rgba(56,130,246,0.55)]">
            <Link to="/">
              <Compass className="size-4" />
              Back to Cove
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}