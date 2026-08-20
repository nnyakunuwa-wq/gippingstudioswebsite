import re

with open('src/components/RelayPlatform.tsx', 'r') as f:
    content = f.read()

# Add import
if 'import { supabase }' not in content:
    content = content.replace('import React, { useState, useEffect } from "react";', 'import React, { useState, useEffect } from "react";\nimport { supabase } from "../lib/supabase";')

# We need to replace the state initialization and the useEffect for fetching.
# Let's find:
#   const [events, setEvents] = useState<RelayEvent[]>(INITIAL_EVENTS);
content = content.replace('const [events, setEvents] = useState<RelayEvent[]>(INITIAL_EVENTS);', 'const [events, setEvents] = useState<any[]>([]);\n  const [isLoading, setIsLoading] = useState(true);\n  const [dataError, setDataError] = useState<string | null>(null);\n  const [currentBusinessName, setCurrentBusinessName] = useState("Business");\n  const [currentRole, setCurrentRole] = useState("");')

# Replace the polling useEffect with Supabase logic.
# The original useEffect starts with:
#   // Poll server for new events created via /api/enquiry or /api/public/enquiries
#   useEffect(() => {
#     const fetchEvents = async () => { ... }
#   }, [currentWorkspaceId]);

pattern_effect = re.compile(r'// Poll server for new events created via /api/enquiry or /api/public/enquiries.*?}, \[currentWorkspaceId\]\);', re.DOTALL)

new_effect = """// Supabase Data Fetching
  useEffect(() => {
    async function loadData() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          window.location.href = '/admin'; // Redirect to login
          return;
        }
        console.log("Relay user", session.user.id, session.user.email);

        const { data: membership, error: memError } = await supabase
          .from("memberships")
          .select(`
            business_id,
            role,
            businesses (
              id,
              name,
              slug
            )
          `)
          .eq("user_id", session.user.id)
          .maybeSingle();

        if (memError) throw memError;
        if (!membership) throw new Error("No membership found.");

        const bizId = membership.business_id;
        setCurrentWorkspaceId(bizId);
        
        // TypeScript workaround for nested join
        const bizData = membership.businesses as any;
        setCurrentBusinessName(bizData?.name || "Business");
        setCurrentRole(membership.role);

        const { data: enquiriesData, error: enqError } = await supabase
          .from("enquiries")
          .select("*")
          .eq("business_id", bizId)
          .order("created_at", { ascending: false });

        if (enqError) throw enqError;
        
        // Map enquiries to RelayEvent format for the UI
        const mappedEvents = (enquiriesData || []).map(enq => ({
          id: enq.id,
          workspaceId: enq.business_id,
          type: "enquiry.received",
          title: enq.form_name || "Website Enquiry",
          description: enq.message || "",
          priority: "normal",
          status: enq.status || "new",
          leadStage: "New",
          customerId: "cust_" + enq.id,
          customerName: enq.name || "Unknown",
          customerPhone: enq.phone || "N/A",
          customerEmail: enq.email || "N/A",
          timestamp: enq.created_at,
          leadDetails: {
            businessName: enq.business_name || null,
            website: "N/A",
            service: "General",
            timeframe: "N/A",
            description: enq.message
          },
          aiSummary: "",
          aiDraftReply: ""
        }));
        
        setEvents(mappedEvents);
      } catch (err: any) {
        console.error("Failed to load enquiries", err);
        setDataError("We couldn't load your enquiries.");
      } finally {
        setIsLoading(false);
      }
    }
    
    loadData();
  }, []);

  // Realtime subscription
  useEffect(() => {
    if (!currentWorkspaceId || currentWorkspaceId === "ws_gipping_agency") return;

    const channel = supabase
      .channel("enquiries_changes")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "enquiries",
          filter: `business_id=eq.${currentWorkspaceId}`
        },
        (payload) => {
          const enq = payload.new;
          const newEvent = {
            id: enq.id,
            workspaceId: enq.business_id,
            type: "enquiry.received",
            title: enq.form_name || "Website Enquiry",
            description: enq.message || "",
            priority: "normal",
            status: enq.status || "new",
            leadStage: "New",
            customerId: "cust_" + enq.id,
            customerName: enq.name || "Unknown",
            customerPhone: enq.phone || "N/A",
            customerEmail: enq.email || "N/A",
            timestamp: enq.created_at,
            leadDetails: {
              businessName: enq.business_name || null,
              website: "N/A",
              service: "General",
              timeframe: "N/A",
              description: enq.message
            },
            aiSummary: "",
            aiDraftReply: ""
          };
          setEvents(prev => [newEvent, ...prev]);
          showToast(`⚡ New Enquiry`, `New enquiry from ${enq.name || "someone"}`, "success");
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentWorkspaceId]);"""

content = pattern_effect.sub(new_effect, content)

# Remove INITIAL_EVENTS usage
# Wait, let's keep INITIAL_EVENTS in the file just so we don't break types if it's used elsewhere, but we replaced the initialization.

# We need to change currentWorkspaceId default so it doesn't default to the mock one, or it will just be overwritten.
content = content.replace('const [currentWorkspaceId, setCurrentWorkspaceId] = useState<string>("ws_gipping_agency");', 'const [currentWorkspaceId, setCurrentWorkspaceId] = useState<string>("");')

# Fix the currentWorkspace fallback since workspaces may not contain currentWorkspaceId.
# We'll just define currentWorkspace using currentBusinessName.
# Find: const currentWorkspace = workspaces.find(w => w.id === currentWorkspaceId) || workspaces[0];
new_workspace_logic = """  const currentWorkspace = workspaces.find(w => w.id === currentWorkspaceId) || {
    ...workspaces[0],
    id: currentWorkspaceId,
    name: currentBusinessName,
    type: "agency" // Default to agency so leads pipeline works
  };"""
content = content.replace('const currentWorkspace = workspaces.find(w => w.id === currentWorkspaceId) || workspaces[0];', new_workspace_logic)

# Replace "No website events match this filter" with proper empty/error states
empty_state_html = """{dataError ? (
                  <div className="text-center py-12 text-red-400 font-mono text-xs">
                    {dataError}
                  </div>
                ) : isLoading ? (
                  <div className="text-center py-12 text-slate-500 font-mono text-xs">
                    Loading enquiries...
                  </div>
                ) : filteredEvents.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 font-mono text-xs">
                    No website events match this filter.
                  </div>
                ) : ("""
content = content.replace('{filteredEvents.length === 0 ? (\n                  <div className="text-center py-12 text-slate-500 font-mono text-xs">\n                    No website events match this filter.\n                  </div>\n                ) : (', empty_state_html)

# Add Debug Panel
debug_panel = """
      {/* DEVELOPMENT DEBUG PANEL */}
      <div className="fixed bottom-4 left-4 z-50 bg-slate-900 border border-amber-500/50 p-3 rounded text-[10px] font-mono text-slate-300 max-w-sm shadow-xl">
        <div className="font-bold text-amber-400 mb-1 border-b border-slate-800 pb-1">RELAY DEBUG PANEL</div>
        <div>Auth User: <span className="text-white">{currentRole ? `Loaded (${currentRole})` : 'Pending'}</span></div>
        <div>Business: <span className="text-white">{currentBusinessName}</span></div>
        <div>Business ID: <span className="text-white truncate block">{currentWorkspaceId}</span></div>
        <div>Enquiries loaded: <span className="text-emerald-400 font-bold">{events.length}</span></div>
      </div>
"""
content = content.replace('{/* TOP HEADER BAR */}', debug_panel + '\n      {/* TOP HEADER BAR */}')

with open('src/components/RelayPlatform.tsx', 'w') as f:
    f.write(content)

