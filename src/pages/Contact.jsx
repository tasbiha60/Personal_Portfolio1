import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-16">

      <div className="max-w-3xl w-full">

        <h1 className="text-4xl font-bold text-black mb-5">
          Contact
        </h1>

        <p className="text-black leading-relaxed mb-10">
          I would be happy to hear from you. Feel free to send me a message
          using the form below.
        </p>

        <div className="border border-black rounded-3xl p-8 bg-[#eee8f5]">

          <form className="flex flex-col gap-5">

           
            <div>
              <label className="block text-black mb-2">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl border border-black bg-white outline-none focus:border-slate-400"
              />
            </div>


          
            <div>
              <label className="block text-black mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-black bg-white outline-none focus:border-slate-400 "
              />
            </div>


            <div>
              <label className="block text-black mb-2">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message"
                className="w-full px-4 py-3 rounded-xl border border-black bg-white outline-none focus:border-slate-400 resize-none"
              ></textarea>
            </div>


          
            <button
              type="submit"
              className="self-start px-6 py-3 rounded-xl bg-slate-800 text-white hover:bg-slate-700"
            >
              Send Message
            </button>

          </form>

        </div>


      
        <div className="flex gap-4 mt-6">

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-[#eee8f5] border border-black text-[#0A66C2] hover:bg-[#eee8f6]"
          >
            <FaLinkedin size={24} />
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-[#eee8f5] border border-black text-slate-800 hover:bg-[#eee8f6]"
          >
            <FaGithub size={24} />
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact