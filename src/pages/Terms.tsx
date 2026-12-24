export function Terms() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-8 lg:px-12 bg-[#F5F1EC] text-[#1B1F23] flex flex-col items-center flex-grow selection:bg-[#C85A32] selection:text-white">
      <div className="max-w-3xl w-full space-y-10">
        <div className="border-b border-[#1B1F23]/15 pb-8 space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
            Legal
          </span>
          <h1 className="font-[Archivo] text-4xl md:text-5xl font-medium uppercase tracking-[-0.03em]">
            Terms of Service
          </h1>
          <p className="font-mono text-xs uppercase tracking-widest text-[#55504B]">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="space-y-8 text-base leading-relaxed text-[#55504B]">
          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">1. Acceptance of Terms</h2>
            <p>By using the Gipping Studios website or engaging our web design and development services, you agree to these terms alongside any specific project quote or agreement shared with you in writing.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">2. Project Scope &amp; Delivery</h2>
            <p>We provide custom web design, development, booking apps, and ongoing maintenance. Your deliverables, pages, timeline, and agreed price are confirmed clearly in writing before work begins.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">3. Payment Terms</h2>
            <p>Unless agreed otherwise, projects operate on a simple 50/50 split: 50% upfront deposit to begin design and build work, and the remaining 50% balance upon completion prior to final launch and handover.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">4. Ownership &amp; Intellectual Property</h2>
            <p>Once final payment is completed, you own 100% of your completed website, domain name, content, and custom code built for your project. We may display completed work in our portfolio unless agreed otherwise.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">5. Revisions &amp; Changes</h2>
            <p>Reasonable design and copy revisions are included during the build stage. Additional pages or major new features requested outside the agreed project scope will be quoted clearly in advance.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
