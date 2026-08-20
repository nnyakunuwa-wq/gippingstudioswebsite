export function Terms() {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 text-foreground flex flex-col items-center flex-grow">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-12 flex items-center gap-4">
          <span className="w-6 h-6 bg-brand-accent inline-block"></span>
          Terms of Service
        </h1>
        <div className="prose prose-slate prose-lg max-w-none font-medium text-foreground/80 space-y-8">
          <p className="font-mono text-sm uppercase tracking-widest opacity-60">Last updated: {new Date().toLocaleDateString()}</p>
          
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">1. Acceptance of Terms</h2>
            <p>By accessing and using the website and services of Gipping Studios ("we", "us", "our"), you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">2. Provision of Services</h2>
            <p>We provide custom web design, development, and maintenance services. The specific scope of work, deliverables, timeline, and pricing will be outlined in a separate Statement of Work (SOW) or project proposal agreed upon by both parties before work commences.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">3. Payment Terms</h2>
            <p>Unless otherwise agreed in writing, we require a 50% non-refundable deposit prior to the commencement of any design or development work. The remaining 50% balance is due upon project completion and before the final website is launched or source code is handed over. We reserve the right to suspend services if payments are not made in a timely manner.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">4. Intellectual Property</h2>
            <p>Upon final payment, the client is granted full ownership and rights to the final website design and custom code developed specifically for their project. We reserve the right to showcase the completed work in our portfolio and marketing materials unless a non-disclosure agreement (NDA) is explicitly signed.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">5. Revisions and Scope Creep</h2>
            <p>Our packages include a specified number of revision rounds. Additional revisions, features, or functionality requested outside the original scope of work will be billed at our standard hourly rate or negotiated as a separate project phase.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">6. Limitation of Liability</h2>
            <p>In no event shall Gipping Studios be liable for any direct, indirect, incidental, consequential, special, or exemplary damages arising out of or in connection with your access or use of or inability to access or use the services and products we provide.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
