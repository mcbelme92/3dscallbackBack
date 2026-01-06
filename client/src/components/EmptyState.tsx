import { Inbox } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-card rounded-2xl border border-dashed border-border/60">
      <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
        <Inbox className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">No callbacks received yet</h3>
      <p className="text-muted-foreground max-w-md mx-auto mb-6">
        Waiting for incoming 3DS webhooks. Send a POST request to <code className="bg-muted px-1.5 py-0.5 rounded text-sm text-foreground">/3ds/callback</code> to see data appear here.
      </p>
      
      <div className="w-full max-w-lg bg-slate-950 rounded-lg p-4 text-left shadow-xl shadow-black/10">
        <div className="flex items-center gap-1.5 mb-3 border-b border-slate-800 pb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-slate-500 font-mono">bash</span>
        </div>
        <pre className="font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto whitespace-pre-wrap break-all">
          <span className="text-purple-400">curl</span> -X POST \<br/>
          &nbsp;&nbsp;https://your-app-url.replit.app/3ds/callback \<br/>
          &nbsp;&nbsp;-H <span className="text-green-400">"Content-Type: application/json"</span> \<br/>
          &nbsp;&nbsp;-d <span className="text-orange-300">{'\'{"status": "success", "amount": 5000}\''}</span>
        </pre>
      </div>
    </div>
  );
}
