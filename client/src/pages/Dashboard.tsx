import { useCallbackList } from "@/hooks/use-callbacks";
import { Header } from "@/components/Header";
import { CallbackCard } from "@/components/CallbackCard";
import { EmptyState } from "@/components/EmptyState";
import { Loader2, RefreshCcw } from "lucide-react";

export default function Dashboard() {
  const { data: callbacks, isLoading, isError, error, refetch } = useCallbackList();

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground">Incoming Webhooks</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Real-time monitor for 3DS authentication callbacks. Data refreshes automatically every 2 seconds.
            </p>
          </div>
          
          <div className="hidden sm:block text-right">
             <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-3 py-1 rounded-full border border-border">
               Endpoint: POST /3ds/callback
             </span>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground font-medium">Connecting to stream...</p>
          </div>
        ) : isError ? (
          <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6 text-center">
            <h3 className="text-lg font-bold text-destructive mb-2">Connection Error</h3>
            <p className="text-muted-foreground mb-4">
              Failed to load callback data: {(error as Error).message}
            </p>
            <button 
              onClick={() => refetch()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-colors shadow-sm"
            >
              <RefreshCcw className="w-4 h-4" />
              Retry Connection
            </button>
          </div>
        ) : !callbacks || callbacks.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4 pb-12">
            <div className="flex items-center justify-between text-sm text-muted-foreground px-1 mb-2">
              <span>Showing {callbacks.length} event{callbacks.length !== 1 ? 's' : ''}</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Live
              </span>
            </div>
            
            <div className="grid gap-6">
              {callbacks.map((callback, i) => (
                <CallbackCard 
                  key={callback.id} 
                  callback={callback} 
                  index={i} 
                />
              ))}
            </div>
          </div>
        )}
      </main>
      
      <footer className="py-6 border-t border-border/40 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} 3DS Monitor System. Secure Webhook Viewer.</p>
      </footer>
    </div>
  );
}
