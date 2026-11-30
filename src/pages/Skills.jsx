function Skills() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-16">

      <div className="max-w-4xl w-full">

        <h1 className="text-4xl font-semibold text-black mb-10">
          Skills
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

        
          <div className="border border-black rounded-2xl p-7 bg-[#eee8f5]">
            <h2 className="text-2xl font-bold text-black mb-5">
              Programming
            </h2>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-white text-black">
                Java
              </span>

              <span className="px-4 py-2 rounded-full bg-white text-black">
                C
              </span>

              <span className="px-4 py-2 rounded-full bg-white text-black">
                C++
              </span>
            </div>
          </div>


       
          <div className="border border-black rounded-2xl p-7 bg-[#eee8f5]">
            <h2 className="text-2xl font-bold text-black mb-5">
              Skills in Development
            </h2>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-white text-black">
                HTML
              </span>

              <span className="px-4 py-2 rounded-full bg-white text-black">
                Python
              </span>
            </div>
          </div>


         
          <div className="border border-black rounded-2xl p-7 bg-[#eee8f5] md:col-span-2">
            <h2 className="text-2xl font-bold text-black mb-5">
              Currently Exploring
            </h2>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-white text-black">
                React
              </span>

              <span className="px-4 py-2 rounded-full bg-white text-black">
                Tailwind CSS
              </span>

              <span className="px-4 py-2 rounded-full bg-white text-black">
                Artificial Intelligence
              </span>

              <span className="px-4 py-2 rounded-full bg-white text-black">
                Machine Learning
              </span>

          
            </div>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Skills