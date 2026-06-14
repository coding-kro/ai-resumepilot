const Terms = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-gray-300 pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Terms & Conditions
          </h1>

          <p className="text-gray-400 mt-3 text-sm sm:text-base">
            Last Updated: June 2026
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 sm:p-8 lg:p-10">
          <div className="space-y-6 md:space-y-8 leading-relaxed">
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Acceptance of Terms
              </h2>

              <p className="text-sm sm:text-base">
                By accessing and using AI ResumePilot, you agree to comply with
                these Terms & Conditions. If you do not agree with any part of
                these terms, please discontinue use of the platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Services
              </h2>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base">
                <li>Resume Analysis & ATS Score Evaluation</li>
                <li>AI Resume Builder</li>
                <li>Resume Improvement Suggestions</li>
                <li>AI Job Matching Recommendations</li>
                <li>Interview Preparation Assistance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                AI Disclaimer
              </h2>

              <p className="text-sm sm:text-base">
                AI-generated suggestions, resume recommendations, interview
                guidance, and job matches are provided for informational
                purposes only. AI ResumePilot does not guarantee job offers,
                interviews, employment opportunities, or career outcomes.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                User Responsibilities
              </h2>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base">
                <li>Provide accurate and truthful information.</li>
                <li>Do not upload harmful, illegal, or misleading content.</li>
                <li>Maintain the confidentiality of your account.</li>
                <li>Use the platform only for lawful purposes.</li>
                <li>Respect intellectual property rights.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Intellectual Property
              </h2>

              <p className="text-sm sm:text-base">
                All content, branding, software, designs, and features available
                on AI ResumePilot are protected by intellectual property laws
                and may not be copied or redistributed without permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Limitation of Liability
              </h2>

              <p className="text-sm sm:text-base">
                AI ResumePilot shall not be held liable for any direct,
                indirect, incidental, or consequential damages arising from the
                use of our platform or reliance on AI-generated recommendations.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Changes to Terms
              </h2>

              <p className="text-sm sm:text-base">
                We reserve the right to update or modify these Terms &
                Conditions at any time. Continued use of the platform after
                updates constitutes acceptance of the revised terms.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
