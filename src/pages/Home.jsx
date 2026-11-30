

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      
      <div className="flex flex-col md:flex-row items-center gap-10 max-w-4xl">

        <img
          src="/profile.jpg"
          alt="Tasbiha Jannat"
          className="w-56 h-56 object-cover rounded-full"
        />

        <div>
          <h1 className="text-lg text-black mb-2">
            Hi there!
          </h1>

          <h2 className="text-4xl md:text-5xl font-semibold text-blue-400 mb-3">
            Welcome to my portfolio
          </h2>

          <p className="text-xl text-black">
            My name is Hussain Tasbiha Jannat. I am doing my B.Sc.(Hons) in Computer Science and Engineering from Metropolitan University,Sylhet.
          </p>
          <p className="text-xl text-black mt-2">
            Currently interested in AI ML and Research.
          </p>
          
        </div>

      </div>

    </div>
  )
}

export default Home