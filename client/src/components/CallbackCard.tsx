import { format } from "date-fns";
import { motion } from "framer-motion";
import { Copy, Clock, Hash } from "lucide-react";
import { useState } from "react";
import type { Callback } from "@shared/schema";
import { cn } from "@/lib/utils";

interface CallbackCardProps {
  callback: Callback;
  index: number;
}

export function CallbackCard({ callback, index }: CallbackCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(callback.body, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = callback.createdAt 
    ? format(new Date(callback.createdAt), "MMM d, yyyy HH:mm:ss")
    : "Unknown date";

  // Pretty print JSON with syntax highlighting via logic (simple version)
  const jsonString = JSON.stringify(callback.body, null, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
      
      <div className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold font-mono">
              <Hash className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg leading-tight">
                Callback #{callback.id}
              </h3>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-0.5">
                <Clock className="w-3.5 h-3.5" />
                <span className="font-medium">{formattedDate}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors self-start sm:self-auto"
          >
            {copied ? (
              <span className="text-green-600 font-semibold">Copied!</span>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy JSON</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-muted/50 rounded-lg p-4 font-mono text-xs sm:text-sm overflow-x-auto border border-border/50">
          <pre className="text-foreground/80 leading-relaxed">
            {jsonString}
          </pre>
        </div>
      </div>
    </motion.div>
  );
}
