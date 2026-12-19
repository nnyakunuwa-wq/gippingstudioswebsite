import { useState, FormEvent } from "react";
import { db } from "../lib/firebase";
import { useAppData } from "../lib/data-service";
import { collection, addDoc, updateDoc, deleteDoc, doc, setDoc } from "firebase/firestore";
import { portfolioItems as defaultPortfolio, testimonials as defaultTestimonials, packages as defaultPackages } from "../data";
import { Outreach } from "./Outreach";
import { BrandGuidelines } from "./BrandGuidelines";
import { SeoGenerator } from "../components/SeoGenerator";
import { PortfolioThumbnail, isSafeExternalUrl } from "../components/PortfolioThumbnail";
import { PortfolioThumbnailInput, type ThumbnailValue } from "../components/PortfolioThumbnailInput";

const EMPTY_THUMBNAIL: ThumbnailValue = {
  imageUrl: "",
  thumbnailHtml: "",
  thumbnailMode: "image",
  thumbnailScaleDesktop: true,
};

export function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem("admin_auth") === "true");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [activeTab, setActiveTab] = useState("outreach");
  const [editingPortfolioId, setEditingPortfolioId] = useState<string | null>(null);
  const [editingPortfolioData, setEditingPortfolioData] = useState<{
    title: string;
    description: string;
    link: string;
    tags: string;
    thumbnail: ThumbnailValue;
  }>({ title: "", description: "", link: "", tags: "", thumbnail: { ...EMPTY_THUMBNAIL } });
  const [newPortfolioTitle, setNewPortfolioTitle] = useState("");
  const [newPortfolioThumbnail, setNewPortfolioThumbnail] = useState<ThumbnailValue>({ ...EMPTY_THUMBNAIL });
  const [portfolioStatus, setPortfolioStatus] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const [savingPortfolio, setSavingPortfolio] = useState(false);

  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [editingPackageData, setEditingPackageData] = useState({ name: "", price: "", description: "", features: "" });

  const { portfolio, testimonials, packages, settings, subscribers, loading } = useAppData();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === "therivergipping.2026.") {
      setIsAuthenticated(true);
      localStorage.setItem("admin_auth", "true");
      setErrorMsg("");
    } else {
      setErrorMsg("Incorrect password.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("admin_auth");
  };

  const handleSeedData = async () => {
    if (!confirm("This will add default data. Are you sure?")) return;
    try {
      for (const t of defaultTestimonials) {
        await addDoc(collection(db, "testimonials"), {
          client: t.client,
          business: t.business,
          quote: t.quote,
          createdAt: Date.now()
        });
      }
      for (let i = 0; i < defaultPackages.length; i++) {
        const p = defaultPackages[i];
        await addDoc(collection(db, "packages"), {
          name: p.name,
          price: p.price,
          description: p.description,
          features: p.features,
          order: i
        });
      }
      for (let i = 0; i < defaultPortfolio.length; i++) {
        const p = defaultPortfolio[i];
        await addDoc(collection(db, "portfolio"), {
          title: p.title,
          description: p.description,
          link: p.link || "",
          tags: p.tags || [],
          order: i,
          createdAt: Date.now()
        });
      }
      alert("Data seeded successfully!");
    } catch (e) {
      console.error(e);
      alert("Error seeding data");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 bg-background text-foreground flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 bg-background text-foreground flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold tracking-tighter mb-8">Admin Access</h1>
        <form onSubmit={handleLogin} className="flex flex-col items-center gap-4 w-full max-w-xs">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Admin Password"
            className="w-full p-4 border border-foreground/20 bg-surface font-mono text-sm"
          />
          <button type="submit" className="w-full px-8 py-4 bg-brand-accent text-white font-mono text-sm tracking-widest uppercase hover:bg-opacity-90">
            Login
          </button>
        </form>
        {errorMsg && (
          <p className="mt-4 text-red-500 font-mono text-xs uppercase tracking-widest">{errorMsg}</p>
        )}
      </div>
    );
  }

  // Admin form handlers
  const saveSettings = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await setDoc(doc(db, "settings", "global"), {
      aboutBio: fd.get("bio")?.toString() || "",
      homeHeroTitle: fd.get("homeHeroTitle")?.toString() || "",
      homeHeroSubtitle: fd.get("homeHeroSubtitle")?.toString() || "",
      homeAboutHeading: fd.get("homeAboutHeading")?.toString() || "",
      homeAboutText: fd.get("homeAboutText")?.toString() || "",
      contactEmail: fd.get("contactEmail")?.toString() || "",
      contactLocation: fd.get("contactLocation")?.toString() || "",
      contactPhone: fd.get("contactPhone")?.toString() || "",
      contactPromise: fd.get("contactPromise")?.toString() || "",
    }, { merge: true });
    alert("Settings saved!");
  };

  const addTestimonial = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await addDoc(collection(db, "testimonials"), {
      client: fd.get("client")?.toString() || "",
      business: fd.get("business")?.toString() || "",
      quote: fd.get("quote")?.toString() || "",
      createdAt: Date.now()
    });
    (e.target as HTMLFormElement).reset();
  };

  const deleteTestimonial = async (id: string) => {
    if (confirm("Delete this testimonial?")) {
      await deleteDoc(doc(db, "testimonials", id));
    }
  };

  const updatePackage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingPackageId) return;
    if (editingPackageId.startsWith("def-")) {
      alert("This is a demo package. Add a real package first.");
      return;
    }
    const features = editingPackageData.features.split("\n").filter(f => f.trim());
    await updateDoc(doc(db, "packages", editingPackageId), {
      name: editingPackageData.name,
      price: editingPackageData.price,
      description: editingPackageData.description,
      features
    });
    setEditingPackageId(null);
  };

  const addPackage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const features = fd.get("features")?.toString().split("\n").filter(f => f.trim()) || [];
    await addDoc(collection(db, "packages"), {
      name: fd.get("name")?.toString() || "",
      price: fd.get("price")?.toString() || "",
      description: fd.get("description")?.toString() || "",
      features,
      order: packages.length
    });
    (e.target as HTMLFormElement).reset();
  };

  const deletePackage = async (id: string) => {
    if (confirm("Delete package?")) {
      await deleteDoc(doc(db, "packages", id));
    }
  };

  const addPortfolio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const tags = fd.get("tags")?.toString().split(",").map(t => t.trim()).filter(Boolean) || [];
    setSavingPortfolio(true);
    setPortfolioStatus(null);
    try {
      await addDoc(collection(db, "portfolio"), {
        title: (fd.get("title")?.toString() || newPortfolioTitle).trim(),
        description: fd.get("description")?.toString() || "",
        link: fd.get("link")?.toString().trim() || "",
        imageUrl: newPortfolioThumbnail.imageUrl || "",
        thumbnailHtml: newPortfolioThumbnail.thumbnailHtml || "",
        thumbnailMode: newPortfolioThumbnail.thumbnailMode || "image",
        thumbnailScaleDesktop: newPortfolioThumbnail.thumbnailScaleDesktop,
        tags,
        order: portfolio.length,
        createdAt: Date.now()
      });
      form.reset();
      setNewPortfolioTitle("");
      setNewPortfolioThumbnail({ ...EMPTY_THUMBNAIL });
      setPortfolioStatus({ type: "ok", text: "Project added with thumbnail." });
    } catch (err) {
      console.error(err);
      setPortfolioStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Could not save project. Try a smaller thumbnail.",
      });
    } finally {
      setSavingPortfolio(false);
    }
  };

  const updatePortfolio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingPortfolioId) return;
    if (editingPortfolioId.startsWith("def-")) {
      setPortfolioStatus({ type: "error", text: "This is a demo project. Add a real project first." });
      return;
    }
    const tags = editingPortfolioData.tags.split(",").map(t => t.trim()).filter(Boolean);
    setSavingPortfolio(true);
    setPortfolioStatus(null);
    try {
      await updateDoc(doc(db, "portfolio", editingPortfolioId), {
        title: editingPortfolioData.title.trim(),
        description: editingPortfolioData.description,
        link: editingPortfolioData.link.trim(),
        imageUrl: editingPortfolioData.thumbnail.imageUrl || "",
        thumbnailHtml: editingPortfolioData.thumbnail.thumbnailHtml || "",
        thumbnailMode: editingPortfolioData.thumbnail.thumbnailMode || "image",
        thumbnailScaleDesktop: editingPortfolioData.thumbnail.thumbnailScaleDesktop,
        tags
      });
      setEditingPortfolioId(null);
      setPortfolioStatus({ type: "ok", text: "Project updated." });
    } catch (err) {
      console.error(err);
      setPortfolioStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Could not update project. Try a smaller thumbnail.",
      });
    } finally {
      setSavingPortfolio(false);
    }
  };

  const deletePortfolio = async (id: string) => {
    if (id.startsWith("def-")) {
      alert("This is a demo project. Click 'Seed Demo Data' to make these editable, or add a new project.");
      return;
    }
    if (confirm("Delete project?")) {
      await deleteDoc(doc(db, "portfolio", id));
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-background text-foreground flex-grow transition-colors duration-500">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-32">
            <h1 className="text-3xl font-bold tracking-tighter mb-8">Admin Console</h1>
            
            <nav className="flex flex-col gap-2 mb-12">
              {[
                { id: "outreach", label: "Client Outreach Tool" },
                { id: "seo", label: "SEO Meta Generator" },
                { id: "brand", label: "Brand Guidelines" },
                { id: "settings", label: "Site Settings" },
                { id: "testimonials", label: "Testimonials" },
                { id: "packages", label: "Services / Packages" },
                { id: "portfolio", label: "Portfolio Projects" }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left px-4 py-3 font-mono text-sm tracking-widest uppercase transition-colors ${activeTab === tab.id ? 'bg-brand-accent text-white font-bold' : 'hover:bg-foreground/5 text-foreground/70 hover:text-foreground'}`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-foreground/10 pt-8">
              <button onClick={handleSeedData} className="text-left font-mono text-xs tracking-widest uppercase text-foreground/50 hover:text-brand-accent transition-colors">Seed Demo Data</button>
              <button onClick={handleLogout} className="text-left font-mono text-xs tracking-widest uppercase text-foreground/50 hover:text-brand-accent transition-colors">Sign Out</button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-grow bg-surface border border-foreground/10 p-6 md:p-10 shadow-sm">
          {activeTab === 'outreach' && (
            <section className="animate-in fade-in duration-300">
              <div className="flex justify-end mb-4">
                <a 
                  href="/outreach" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="font-mono text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline flex items-center gap-1.5 bg-brand-accent/10 px-3 py-1.5 rounded-sm border border-brand-accent/20"
                >
                  <span>Open Outreach Tool as Standalone Page</span>
                  <span>&rarr;</span>
                </a>
              </div>
              <Outreach embedded={true} />
            </section>
          )}

          {activeTab === 'seo' && (
            <section className="animate-in fade-in duration-300">
              <div className="flex justify-end mb-4">
                <a 
                  href="/seo" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="font-mono text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline flex items-center gap-1.5 bg-brand-accent/10 px-3 py-1.5 rounded-sm border border-brand-accent/20"
                >
                  <span>Open SEO Generator as Standalone Page</span>
                  <span>&rarr;</span>
                </a>
              </div>
              <SeoGenerator />
            </section>
          )}

          {activeTab === 'brand' && (
            <section className="animate-in fade-in duration-300">
              <div className="flex justify-end mb-4">
                <a 
                  href="/brand" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="font-mono text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline flex items-center gap-1.5 bg-brand-accent/10 px-3 py-1.5 rounded-sm border border-brand-accent/20"
                >
                  <span>Open Brand Guidelines as Standalone Page</span>
                  <span>&rarr;</span>
                </a>
              </div>
              <BrandGuidelines embedded={true} />
            </section>
          )}
          {activeTab === 'settings' && (
            <section className="animate-in fade-in duration-300">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-4 h-4 bg-brand-accent inline-block"></span>
                Site Settings
              </h2>
              <form onSubmit={saveSettings} className="space-y-6">
                <div className="p-6 bg-background/50 border border-foreground/5">
                  <h3 className="font-mono text-sm tracking-widest uppercase mb-6 text-brand-accent">Homepage Header</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold mb-2">Hero Title</label>
                      <input name="homeHeroTitle" defaultValue={settings.homeHeroTitle} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="e.g. Custom websites for local businesses built for growth." />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Hero Subtitle</label>
                      <textarea name="homeHeroSubtitle" defaultValue={settings.homeHeroSubtitle} rows={3} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="Hero Subtitle..."></textarea>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-background/50 border border-foreground/5">
                  <h3 className="font-mono text-sm tracking-widest uppercase mb-6 text-brand-accent">Homepage About Section</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold mb-2">Heading</label>
                      <input name="homeAboutHeading" defaultValue={settings.homeAboutHeading} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="e.g. Who we are" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Text</label>
                      <textarea name="homeAboutText" defaultValue={settings.homeAboutText} rows={4} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="About Section Text..."></textarea>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-background/50 border border-foreground/5">
                  <h3 className="font-mono text-sm tracking-widest uppercase mb-6 text-brand-accent">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-bold mb-2">Primary Contact Email</label>
                      <input name="contactEmail" defaultValue={settings.contactEmail || "gippingstudios@outlook.com"} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="gippingstudios@outlook.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Location / Base</label>
                      <input name="contactLocation" defaultValue={settings.contactLocation || "Stowmarket, Suffolk, UK"} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="Stowmarket, Suffolk, UK" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold mb-2">Lead Developer / Team Tagline</label>
                      <input name="contactPhone" defaultValue={settings.contactPhone || "Ndinashe Nyakunuwa · Founder & Lead Developer"} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="Ndinashe Nyakunuwa · Founder & Lead Developer" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Our Response Promise / Note</label>
                      <input name="contactPromise" defaultValue={settings.contactPromise || "We respond to every inquiry within 24 hours. Plain English, clear pricing, zero jargon."} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="We respond within 24 hours..." />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-background/50 border border-foreground/5">
                  <h3 className="font-mono text-sm tracking-widest uppercase mb-6 text-brand-accent">About Page Details</h3>
                  <div>
                    <label className="block text-sm font-bold mb-2">Full Bio</label>
                    <textarea name="bio" defaultValue={settings.aboutBio} rows={8} className="w-full border border-foreground/20 p-3 font-medium bg-surface focus:outline-none focus:border-brand-accent" placeholder="About page bio..."></textarea>
                  </div>
                </div>
                
                <button type="submit" className="px-8 py-4 bg-brand-accent text-white font-mono text-sm tracking-widest uppercase hover:bg-opacity-90 transition-opacity">Save All Settings</button>
              </form>
            </section>
          )}

          {activeTab === 'testimonials' && (
            <section className="animate-in fade-in duration-300">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-4 h-4 bg-brand-accent inline-block"></span>
                Testimonials
              </h2>
              <div className="grid gap-4 mb-12">
                {testimonials.map(t => (
                  <div key={t.id} className="p-6 bg-background/50 border border-foreground/10 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div>
                      <p className="font-bold text-lg">{t.client}</p>
                      <p className="font-mono text-xs uppercase tracking-widest opacity-60 mb-2">{t.business}</p>
                      <p className="font-medium opacity-80">"{t.quote}"</p>
                    </div>
                    <button onClick={() => deleteTestimonial(t.id)} className="text-red-500 font-mono text-xs uppercase tracking-widest hover:opacity-70 transition-opacity whitespace-nowrap">Delete</button>
                  </div>
                ))}
                {testimonials.length === 0 && <p className="opacity-60 italic">No testimonials added yet.</p>}
              </div>

              <h3 className="font-bold border-b border-foreground/10 pb-4 mb-6">Add New Testimonial</h3>
              <form onSubmit={addTestimonial} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input name="client" placeholder="Client Name" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                  <input name="business" placeholder="Business Name" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                </div>
                <textarea name="quote" placeholder="Quote" required rows={3} className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                <button type="submit" className="px-8 py-4 bg-brand-accent text-white font-mono text-sm tracking-widest uppercase hover:bg-opacity-90 transition-opacity">Add Testimonial</button>
              </form>
            </section>
          )}

          {activeTab === 'packages' && (
            <section className="animate-in fade-in duration-300">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-4 h-4 bg-brand-accent inline-block"></span>
                Services / Packages
              </h2>
              <div className="grid gap-4 mb-12">
                {packages.map(p => (
                  <div key={p.id} className="p-6 bg-background/50 border border-foreground/10 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div>
                      <div className="flex items-center gap-4 mb-2">
                        <p className="font-bold text-lg">{p.name}</p>
                        <span className="font-mono text-xs bg-brand-navy text-white px-2 py-1">{p.price}</span>
                      </div>
                      <p className="font-medium opacity-80 mb-3">{p.description}</p>
                      {p.features && p.features.length > 0 && (
                        <ul className="list-disc pl-4 opacity-70 text-sm space-y-1">
                          {p.features.map((f, i) => <li key={i}>{f}</li>)}
                        </ul>
                      )}
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => { setEditingPackageId(p.id); setEditingPackageData({ name: p.name, price: p.price, description: p.description, features: p.features?.join("\n") || "" }); }} className="font-mono text-xs uppercase tracking-widest hover:opacity-70 transition-opacity">Edit</button>
                      <button onClick={() => deletePackage(p.id)} className="text-red-500 font-mono text-xs uppercase tracking-widest hover:opacity-70 transition-opacity whitespace-nowrap">Delete</button>
                    </div>
                  </div>
                ))}
                {packages.length === 0 && <p className="opacity-60 italic">No packages added yet.</p>}
              </div>

              {editingPackageId && (
                <div className="mb-12 p-6 border border-brand-accent bg-brand-accent/5">
                  <h3 className="font-bold border-b border-foreground/10 pb-4 mb-6">Edit Package</h3>
                  <form onSubmit={updatePackage} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input value={editingPackageData.name} onChange={e => setEditingPackageData({ ...editingPackageData, name: e.target.value })} placeholder="Package Name" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                      <input value={editingPackageData.price} onChange={e => setEditingPackageData({ ...editingPackageData, price: e.target.value })} placeholder="Price" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                    </div>
                    <input value={editingPackageData.description} onChange={e => setEditingPackageData({ ...editingPackageData, description: e.target.value })} placeholder="Description" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                    <textarea value={editingPackageData.features} onChange={e => setEditingPackageData({ ...editingPackageData, features: e.target.value })} placeholder="Features (one per line)" rows={5} className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                    <div className="flex gap-4">
                      <button type="submit" className="px-6 py-2 bg-brand-accent text-white font-mono text-sm tracking-widest uppercase hover:bg-opacity-90 transition-opacity">Save</button>
                      <button type="button" onClick={() => setEditingPackageId(null)} className="px-6 py-2 border border-foreground/20 font-mono text-sm tracking-widest uppercase hover:bg-foreground/5 transition-opacity">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              <h3 className="font-bold border-b border-foreground/10 pb-4 mb-6">Add New Package</h3>
              <form onSubmit={addPackage} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input name="name" placeholder="Package Name" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                  <input name="price" placeholder="Price (e.g. £249)" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                </div>
                <input name="description" placeholder="Short Description" required className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                <textarea name="features" placeholder="Features (one per line)" rows={5} className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                <button type="submit" className="px-8 py-4 bg-brand-accent text-white font-mono text-sm tracking-widest uppercase hover:bg-opacity-90 transition-opacity">Add Package</button>
              </form>
            </section>
          )}

          {activeTab === 'portfolio' && (
            <section className="animate-in fade-in duration-300">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-4">
                <span className="w-4 h-4 bg-brand-accent inline-block"></span>
                Portfolio Projects
              </h2>

              {portfolioStatus && (
                <div
                  className={`mb-6 p-3 border text-xs font-mono ${
                    portfolioStatus.type === "error"
                      ? "border-red-300 bg-red-50 text-red-700"
                      : "border-emerald-300 bg-emerald-50 text-emerald-800"
                  }`}
                >
                  {portfolioStatus.text}
                </div>
              )}

              <div className="grid gap-4 mb-12">
                {portfolio.map(p => (
                  <div key={p.id} className="p-6 bg-background/50 border border-foreground/10 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    {editingPortfolioId === p.id ? (
                      <form onSubmit={updatePortfolio} className="space-y-4 w-full">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            value={editingPortfolioData.title}
                            onChange={e => setEditingPortfolioData({ ...editingPortfolioData, title: e.target.value })}
                            placeholder="Project Title"
                            required
                            className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent"
                          />
                          <input
                            value={editingPortfolioData.link}
                            onChange={e => setEditingPortfolioData({ ...editingPortfolioData, link: e.target.value })}
                            placeholder="Project URL (optional)"
                            className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent"
                          />
                        </div>
                        <PortfolioThumbnailInput
                          title={editingPortfolioData.title}
                          value={editingPortfolioData.thumbnail}
                          onChange={thumbnail => setEditingPortfolioData({ ...editingPortfolioData, thumbnail })}
                        />
                        <input
                          value={editingPortfolioData.tags}
                          onChange={e => setEditingPortfolioData({ ...editingPortfolioData, tags: e.target.value })}
                          placeholder="Tags (comma separated)"
                          className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent"
                        />
                        <textarea
                          value={editingPortfolioData.description}
                          onChange={e => setEditingPortfolioData({ ...editingPortfolioData, description: e.target.value })}
                          placeholder="Description"
                          required
                          rows={4}
                          className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent"
                        />
                        <div className="flex gap-4">
                          <button type="submit" disabled={savingPortfolio} className="px-6 py-2 bg-brand-accent text-white font-mono text-sm tracking-widest uppercase hover:bg-opacity-90 transition-opacity disabled:opacity-50 cursor-pointer">
                            {savingPortfolio ? "Saving..." : "Save"}
                          </button>
                          <button type="button" onClick={() => setEditingPortfolioId(null)} className="px-6 py-2 border border-foreground/20 text-foreground font-mono text-sm tracking-widest uppercase hover:bg-foreground/5 transition-colors cursor-pointer">Cancel</button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="flex flex-col sm:flex-row gap-5 flex-grow min-w-0">
                          <div className="w-full sm:w-44 aspect-[16/10] shrink-0 border border-[#0D0D0D] overflow-hidden bg-white">
                            <PortfolioThumbnail item={p} className="w-full h-full" showFallbackLabel={false} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-lg mb-1">{p.title}</p>
                            {isSafeExternalUrl(p.link) && (
                              <a href={p.link} target="_blank" rel="noreferrer" className="text-brand-accent text-sm hover:underline mb-2 inline-block break-all">{p.link}</a>
                            )}
                            <p className="font-medium opacity-80 mb-3 text-sm">{p.description}</p>
                            {p.tags && p.tags.length > 0 && (
                              <div className="flex gap-2 flex-wrap">
                                {p.tags.map(t => <span key={t} className="text-xs border border-foreground/20 px-2 py-1">{t}</span>)}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex sm:flex-col gap-4 sm:gap-2 shrink-0">
                          <button
                            onClick={() => {
                              if (p.id.startsWith("def-")) {
                                setPortfolioStatus({
                                  type: "error",
                                  text: "This is a demo project. Click 'Seed Demo Data' to make it editable, or add a new project below.",
                                });
                                return;
                              }
                              setPortfolioStatus(null);
                              setEditingPortfolioId(p.id);
                              setEditingPortfolioData({
                                title: p.title,
                                description: p.description,
                                link: p.link || "",
                                tags: (p.tags || []).join(", "),
                                thumbnail: {
                                  imageUrl: p.imageUrl || "",
                                  thumbnailHtml: p.thumbnailHtml || "",
                                  thumbnailMode:
                                    p.thumbnailMode || (p.thumbnailHtml ? "html" : p.imageUrl?.startsWith("data:") ? "image" : p.imageUrl ? "url" : "image"),
                                  thumbnailScaleDesktop: p.thumbnailScaleDesktop ?? true,
                                },
                              });
                            }}
                            className="text-brand-accent font-mono text-xs uppercase tracking-widest hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer"
                          >
                            Edit
                          </button>
                          <button onClick={() => deletePortfolio(p.id)} className="text-red-500 font-mono text-xs uppercase tracking-widest hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer">Delete</button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
                {portfolio.length === 0 && <p className="opacity-60 italic">No projects added yet.</p>}
              </div>

              <h3 className="font-bold border-b border-foreground/10 pb-4 mb-6">Add New Project</h3>
              <form onSubmit={addPortfolio} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    name="title"
                    value={newPortfolioTitle}
                    onChange={e => setNewPortfolioTitle(e.target.value)}
                    placeholder="Project Title"
                    required
                    className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent"
                  />
                  <input name="link" placeholder="Project URL (optional)" className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                </div>
                <PortfolioThumbnailInput
                  title={newPortfolioTitle}
                  value={newPortfolioThumbnail}
                  onChange={setNewPortfolioThumbnail}
                />
                <input name="tags" placeholder="Tags (comma separated, e.g. React, Design)" className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                <textarea name="description" placeholder="Description" required rows={4} className="w-full border border-foreground/20 p-3 bg-surface focus:outline-none focus:border-brand-accent" />
                <button type="submit" disabled={savingPortfolio} className="px-8 py-4 bg-brand-accent text-white font-mono text-sm tracking-widest uppercase hover:bg-opacity-90 transition-opacity disabled:opacity-50 cursor-pointer">
                  {savingPortfolio ? "Adding..." : "Add Project"}
                </button>
              </form>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
