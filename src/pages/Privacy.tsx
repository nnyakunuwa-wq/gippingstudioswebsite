export function Privacy() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-8 md:px-12 bg-white text-[#0D0D0D] flex flex-col items-center flex-grow selection:bg-[#0D0D0D] selection:text-white">
      <div className="max-w-3xl w-full space-y-10">
        <div className="border-b border-[#0D0D0D] pb-8 space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2B8AE8] block">
            Legal
          </span>
          <h1 className="font-[Syne] text-4xl md:text-5xl font-extrabold uppercase tracking-[-0.03em]">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs uppercase tracking-widest text-[#52525B]">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="space-y-8 text-base leading-relaxed text-[#52525B]">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0D0D0D]">1. Introduction</h2>
            <p>Welcome to Gipping Studios. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we look after your personal information when you visit our website or contact us about a project.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0D0D0D]">2. The Data We Collect</h2>
            <p>When you submit an enquiry or browse our website, we may collect:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-[#0D0D0D]">Identity Data</strong> such as your name and business name.</li>
              <li><strong className="text-[#0D0D0D]">Contact Data</strong> such as your email address, telephone number, and existing website URL.</li>
              <li><strong className="text-[#0D0D0D]">Technical Data</strong> such as browser type, device screen size, and general usage information to keep our site fast and reliable.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0D0D0D]">3. How We Use Your Data</h2>
            <p>We use your contact details solely to reply to your project enquiry, provide a quote, deliver your website, and communicate clearly throughout our work together. We never sell or share your information with third-party marketers.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0D0D0D]">4. Data Security &amp; Your Rights</h2>
            <p>We apply sensible security safeguards to keep your enquiry data protected. You may contact us anytime at gippingstudios@outlook.com to view, update, or request deletion of any personal information you have sent us.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
