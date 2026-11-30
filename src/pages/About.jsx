function About() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-16">

      <div className="max-w-5xl w-full">

        <div className="grid md:grid-cols-2 gap-10">

         
          <div>
            <h1 className="text-4xl font-bold text-black mb-5">
              About Me
            </h1>

            <p className="text-black leading-relaxed">
              I am a Computer Science and Engineering student with an interest
              in technology, research, and continuous learning. I enjoy
              exploring new ideas, developing my skills, and taking part in
              experiences that help me grow both personally and professionally.
            </p>

            <p className="text-black leading-relaxed mt-5">
              I believe that learning goes beyond the classroom. I am always
              looking for opportunities to learn, connect with people, and
              challenge myself through new experiences.
            </p>
          </div>


         
          <div>

            <h1 className="text-4xl font-bold text-black mb-5">
              Beyond Academics
            </h1>

            <p className="text-black leading-relaxed mb-8">
              Beyond academics, I believe university clubs are a great way to
              grow, connect with people, and develop teamwork and leadership
              skills. I have had the opportunity to contribute to two of my
              university’s important clubs through different roles and activities.
            </p>


            <div className="flex items-center gap-5 mb-7">

              <img
                src="/mugas.png"
                alt="MUGAS Logo"
                className="w-20 h-20 object-contain"
              />

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Metropolitan University Model United Nations Association
                </h2>

                <p className="text-black text-sm mt-2">
                  Executive Member (2024–2025) · Deputy Bureau (2025–2026)
                </p>
              </div>

            </div>


            
            <div className="flex items-center gap-5">

              <img
                src="/mun.png"
                alt="MUN Logo"
                className="w-20 h-20 object-contain"
              />

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Model United Nations
                </h2>

                <p className="text-black text-sm mt-2">
                  Executive Member (2024–2025) · Deputy Coordinator,
                  Conference and Hospitality Management (2025)
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default About