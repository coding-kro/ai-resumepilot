import { Mail, Globe, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-4 text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
            Have questions about resume analysis, AI resume creation, job
            matching, or interview preparation? We're here to help.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl text-center lg:text-left">
            <Mail className="w-8 h-8 mx-auto lg:mx-0 mb-4" />

            <h3 className="font-semibold text-lg mb-2">Email</h3>

            <p className="text-gray-400 break-all text-sm sm:text-base">
              workwithmohit01@gmail.com
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl text-center lg:text-left">
            <Globe className="w-8 h-8 mx-auto lg:mx-0 mb-4" />

            <h3 className="font-semibold text-lg mb-2">Platform</h3>

            <p className="text-gray-400 text-sm sm:text-base">AI ResumePilot</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl text-center lg:text-left sm:col-span-2 lg:col-span-1">
            <Clock className="w-8 h-8 mx-auto lg:mx-0 mb-4" />

            <h3 className="font-semibold text-lg mb-2">Support Hours</h3>

            <p className="text-gray-400 text-sm sm:text-base">
              Monday - Saturday
              <br />
              9:00 AM - 6:00 PM IST
            </p>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-10 sm:mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">Need Help?</h2>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Whether you're facing issues with resume analysis, AI resume
            generation, resume optimization, job matching, or interview
            preparation, our team is ready to assist you and ensure you get the
            best experience with AI ResumePilot.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
