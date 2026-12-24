export function Privacy() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-8 lg:px-12 bg-[#F5F1EC] text-[#1B1F23] flex flex-col items-center flex-grow selection:bg-[#C85A32] selection:text-white">
      <div className="max-w-3xl w-full space-y-10">
        <div className="border-b border-[#1B1F23]/15 pb-8 space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C85A32] block">
            Legal
          </span>
          <h1 className="font-[Archivo] text-4xl md:text-5xl font-medium uppercase tracking-[-0.03em]">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs uppercase tracking-widest text-[#55504B]">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="space-y-8 text-base leading-relaxed text-[#55504B]">
          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">1. Introduction</h2>
            <p>Welcome to Gipping Studios. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we look after your personal information when you visit our website or contact us about a project.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">2. The Data We Collect</h2>
            <p>When you submit an enquiry or browse our website, we may collect:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-[#1B1F23]">Identity Data</strong> such as your name and business name.</li>
              <li><strong className="text-[#1B1F23]">Contact Data</strong> such as your email address, telephone number, and existing website URL.</li>
              <li><strong className="text-[#1B1F23]">Technical Data</strong> such as browser type, device screen size, and general usage information to keep our site fast and reliable.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">3. How We Use Your Data</h2>
            <p>We use your contact details solely to reply to your project enquiry, provide a quote, deliver your website, and communicate clearly throughout our work together. We never sell or share your information with third-party marketers.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[#1B1F23]">4. Data Security &amp; Your Rights</h2>
            <p>We apply sensible security safeguards to keep your enquiry data protected. You may contact us anytime at gippingstudios@outlook.com to view, update, or request deletion of any personal information you have sent us.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
