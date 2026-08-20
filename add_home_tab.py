import re

with open('src/components/RelayPlatform.tsx', 'r') as f:
    content = f.read()

# 1. Update the activeTab state to include "home" and default to "home"
content = content.replace(
    'const [activeTab, setActiveTab] = useState<"inbox" | "leads" | "simulator" | "crm" | "api" | "analytics" | "superadmin">("inbox");',
    'const [activeTab, setActiveTab] = useState<"home" | "inbox" | "leads" | "simulator" | "crm" | "api" | "analytics" | "superadmin">("home");'
)

# 2. Add the Home tab button in the navigation
home_btn = """
        <button
          onClick={() => setActiveTab("home")}
          className={`px-4 py-2 font-mono text-xs uppercase font-bold tracking-wider rounded-md transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === "home"
              ? "bg-amber-500 text-slate-950 shadow"
              : "text-slate-400 hover:text-white hover:bg-slate-800/60"
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
"""
if '<span>Home</span>' not in content:
    # We find the start of the navigation tabs (inbox)
    inbox_btn_pattern = r'<button\s*onClick={\(\) => setActiveTab\("inbox"\)}'
    content = re.sub(inbox_btn_pattern, home_btn + '\n        <button\n          onClick={() => setActiveTab("inbox")}', content, count=1)

# 3. Import Home icon from lucide-react if not present
if 'Home' not in content.split('from "lucide-react"')[0]:
    content = content.replace('Smartphone, Monitor, Bell', 'Home, Smartphone, Monitor, Bell')

# 4. Add the Home dashboard UI
home_ui = """
        {/* TAB 0: HOME DASHBOARD */}
        {activeTab === "home" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-white font-mono uppercase">Home Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-lg">
                <h3 className="font-mono text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Total Enquiries</h3>
                <div className="text-4xl font-black text-white">{events.length}</div>
              </div>
              <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <AlertCircle className="w-16 h-16 text-amber-500" />
                </div>
                <h3 className="font-mono text-xs text-amber-400 uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Needs Attention
                </h3>
                <div className="text-4xl font-black text-amber-400">{events.filter(e => e.status === "new").length}</div>
                <p className="text-xs text-slate-400 mt-2 font-mono">Unread or new status enquiries</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-lg">
                <h3 className="font-mono text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Completed</h3>
                <div className="text-4xl font-black text-emerald-400">{events.filter(e => e.status === "completed").length}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#121824] border border-slate-800 rounded-lg p-6">
                <h3 className="font-mono text-sm text-white font-bold uppercase mb-4">Recent Enquiries</h3>
                <div className="space-y-3">
                  {events.slice(0, 5).map(ev => (
                    <div key={ev.id} onClick={() => { setSelectedEventId(ev.id); setActiveTab("inbox"); }} className="p-3 bg-slate-900/70 border border-slate-800 rounded cursor-pointer hover:border-amber-500/50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div className="font-bold text-sm text-white">{ev.customerName} {ev.leadDetails?.businessName ? `(${ev.leadDetails.businessName})` : ''}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{new Date(ev.timestamp).toLocaleDateString()}</div>
                      </div>
                      <div className="text-xs text-slate-300 mt-1 line-clamp-1">{ev.description}</div>
                    </div>
                  ))}
                  {events.length === 0 && <div className="text-xs text-slate-500 font-mono">No recent enquiries found.</div>}
                </div>
              </div>
              
              <div className="bg-[#121824] border border-slate-800 rounded-lg p-6">
                <h3 className="font-mono text-sm text-white font-bold uppercase mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Latest Activity
                </h3>
                <div className="space-y-4">
                  {events.slice(0, 6).map((ev, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1 flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      </div>
                      <div>
                        <div className="text-xs text-white">
                          <span className="font-bold">{ev.customerName}</span> submitted a new {ev.leadDetails?.service || "enquiry"}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {new Date(ev.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                  {events.length === 0 && <div className="text-xs text-slate-500 font-mono">No recent activity.</div>}
                </div>
              </div>
            </div>
          </div>
        )}
"""

content = content.replace('{/* TAB 1: UNIVERSAL INBOX */}', home_ui + '\n        {/* TAB 1: UNIVERSAL INBOX */}')

with open('src/components/RelayPlatform.tsx', 'w') as f:
    f.write(content)

