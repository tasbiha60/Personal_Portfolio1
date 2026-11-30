
function Project() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-16">

      <div className="max-w-4xl w-full">

        <h1 className="text-4xl font-bold text-slate-800 mb-10">
          Projects
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

        
          <div className="border border-black rounded-3xl p-7 bg-[#eee8f5]">

            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              Smart Attendance System
            </h2>

            <p className="text-black leading-relaxed">
              A smart attendance management system developed.
            </p>

          </div>

       
          <div className="border border-black rounded-3xl p-7 bg-[#eee8f5]">

            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              Snake Game
            </h2>

            <p className="text-black leading-relaxed">
              A simple Snake Game developed.
            </p>

          </div>

          
          <div className="border border-black rounded-3xl p-7 bg-[#eee8f5]">

            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              Online Job Portal
            </h2>

            <p className="text-black leading-relaxed">
              An online platform designed to connect job seekers with available
              job opportunities.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Project

