const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-gray-300 pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Privacy Policy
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
                Information We Collect
              </h2>

              <p className="text-sm sm:text-base">
                AI ResumePilot may collect your name, email address, uploaded
                resumes, job preferences, and account information to provide our
                services.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                How We Use Your Information
              </h2>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base">
                <li>Analyze resumes and provide AI-powered insights.</li>
                <li>Create and improve resumes.</li>
                <li>Match users with relevant job opportunities.</li>
                <li>Provide interview preparation assistance.</li>
                <li>Improve platform performance and user experience.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Data Security
              </h2>

              <p className="text-sm sm:text-base">
                We implement industry-standard security measures to protect your
                personal information and uploaded documents.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Third-Party Services
              </h2>

              <p className="text-sm sm:text-base">
                We may use third-party providers for authentication, cloud
                storage, analytics, and AI services. These services maintain
                their own privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                Your Rights
              </h2>

              <p className="text-sm sm:text-base">
                You may request access, modification, or deletion of your
                information by contacting us.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
