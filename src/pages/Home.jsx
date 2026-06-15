import Navbar from "../components/Navbar";
import CareerCard from "../components/CareerCard";
import { careers } from "../data/careers";

const Home = () => {
  return (
    <>
      <Navbar />

     <section
  id="hero"
 className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-100"
>
  {/* Background Blur Circles */}

  <div className="absolute top-20 left-20 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>

  <div className="absolute bottom-10 right-20 w-80 h-80 bg-purple-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
<h1 className="text-6xl font-extrabold mb-6 leading-tight">
  Build Your Dream
  <br />
  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
    Career
  </span>
</h1>

    <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-8">
      Generate personalized career roadmaps,
      track your progress, and achieve your
      professional goals with confidence.
    </p>

    <a
      href="#roadmaps"
      className="mt-10 inline-block bg-blue-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:bg-blue-700 hover:scale-105 transition duration-300"
    >
      Get Started
    </a>

</section>


      {/* Career Cards */}

      <section id="roadmaps" className="px-10 py-16 bg-gray-100" >
        {/* <h2 className="text-4xl font-bold text-center mb-10">
          Popular Career Paths
        </h2> */}

        <div className="text-center mb-14">
  <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
     Explore Careers
  </span>

  <h2 className="mt-4 text-5xl font-extrabold text-gray-800">
    Popular
    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
      {" "}Career Paths
    </span>
  </h2>

  <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
    Choose your desired career path and follow a
    structured roadmap to become industry-ready.
  </p>
</div>

        <div className="grid md:grid-cols-3 gap-8">
          {careers.map((career) => (
            <CareerCard
              key={career.id}
              title={career.title}
              icon={career.icon}
              description={career.description}
            />
          ))}
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    <div className="hover:translate-y-[-5px] transition duration-500">
      <h2 className="text-4xl font-bold mb-6 text-gray-800">
        Why CareerMap?
      </h2>

      <p className="text-gray-600 leading-8 text-lg">
        CareerMap helps students and professionals discover the
        right career path with structured roadmaps, curated
        learning resources, progress tracking, and personalized
        guidance.
      </p>

      <p className="text-gray-600 leading-8 mt-4">
        Whether you're aiming to become a Frontend Developer,
        Data Analyst, AI Engineer, or Cloud Expert, CareerMap
        provides a clear path from beginner to job-ready.
      </p>
    </div>

    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-10 rounded-3xl text-white shadow-xl hover:scale-105 transition duration-500">
      <h3 className="text-3xl font-bold mb-4">
         Features
      </h3>

      <ul className="space-y-4 text-lg">
        <li>✅ Personalized Career Roadmaps</li>
        <li>✅ Progress Tracking</li>
        <li>✅ Learning Resources</li>
        <li>✅ YouTube Recommendations</li>
        <li>✅ Career Guidance</li>
      </ul>
    </div>

  </div>
</section>

<section className="py-16 bg-gray-50">
  <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

    <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-blue-600">12+</h3>
      <p className="text-gray-600 mt-2">Career Paths</p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-blue-600">60+</h3>
      <p className="text-gray-600 mt-2">Learning Resources</p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-blue-600">100+</h3>
      <p className="text-gray-600 mt-2">Roadmap Steps</p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-blue-600">∞</h3>
      <p className="text-gray-600 mt-2">Career Opportunities</p>
    </div>

  </div>
</section>

<footer className="bg-slate-900 text-white py-12">
  <div className="max-w-6xl mx-auto px-6">

    <div className="grid md:grid-cols-3 gap-10">

      <div>
        <h2 className="text-3xl font-bold mb-4 text-blue-400">
          CareerMap 
        </h2>

        <p className="text-gray-400">
          Helping students and professionals build
          successful careers through structured learning
          roadmaps.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">
          Quick Links
        </h3>

        <ul className="space-y-2 text-gray-400">
          <li><a href="#hero">Home</a></li>
          <li><a href="#roadmaps">Roadmaps</a></li>
          <li>Progress</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">
          Contact
        </h3>

        <p className="text-gray-400">
          support@careermap.com
        </p>

        <p className="text-gray-400 mt-2">
          Build Your Future With Confidence 
        </p>
      </div>

    </div>

    <hr className="border-gray-700 my-8" />

    <p className="text-center text-gray-500">
      © 2026 CareerMap. All Rights Reserved.
    </p>

  </div>
</footer>

    </>
  );
};

export default Home;