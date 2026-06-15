import { useParams } from "react-router-dom";
import { roadmapData } from "../data/roadmapData";
import { useState, useEffect } from "react";

const Roadmap = () => {
  const { career } = useParams();

  const roadmap = roadmapData[career];
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
  const savedData = localStorage.getItem(career);

  if (savedData) {
    setCompleted(JSON.parse(savedData));
  }
}, [career]);

useEffect(() => {
  localStorage.setItem(
    career,
    JSON.stringify(completed)
  );
}, [completed, career]);

const handleCheck = (title) => {
  if (completed.includes(title)) {
    setCompleted(
      completed.filter((item) => item !== title)
    );
  } else {
    setCompleted([...completed, title]);
  }
};

const progress =
  roadmap
    ? Math.round(
        (completed.length / roadmap.length) * 100
      )
    : 0;


  return (
    
    
<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 relative overflow-hidden p-8">

  <div className="absolute top-10 left-10 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="text-center mb-12 relative z-10">

  <span className="bg-blue-100 text-blue-600 px-5 py-2 rounded-full font-medium">
     Career Roadmap
  </span>

  <h1 className="text-6xl font-extrabold mt-5">
    {career}
  </h1>

  <p className="text-gray-600 text-lg mt-4">
    Complete milestones, track progress and become job-ready.
  </p>

</div>
<div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl mb-12">

  <div className="flex justify-between mb-3">
    <span className="font-semibold text-lg">
      📈 Learning Progress
    </span>

    <span className="font-bold text-blue-600">
      {progress}%
    </span>
  </div>

  <div className="w-full bg-gray-200 rounded-full h-5">

    <div
      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-5 rounded-full transition-all duration-1000"
      style={{ width: `${progress}%` }}
    ></div>

  </div>

  <p className="mt-4 text-gray-500">
    {completed.length} of {roadmap?.length} steps completed
  </p>

</div>

      {roadmap?.map((step, index) => (
        <div key={step.title} className="flex gap-8 items-start mb-10">
         
          {/* Timeline */}

          <div className="flex flex-col items-center">

           <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg"></div>

            {index !== roadmap.length - 1 && (
              <div className="w-1 h-28 bg-blue-300"></div>
            )}

          </div>

          {/* Content */}

          <div className="
bg-white/90
backdrop-blur-lg
shadow-xl
rounded-3xl
p-6
flex-1
hover:-translate-y-2
hover:shadow-2xl
transition-all
duration-500
" >

            <h2 className="text-xl font-bold">
              {step.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {step.description}
            </p>
            <div className="mt-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={completed.includes(step.title)}
                  onChange={() => handleCheck(step.title)}
                />
                Completed
              </label>
            </div>

           <span className="inline-block mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              {step.level}
            </span>

          </div>

         <div className="mt-6 flex gap-4">

  <a
    href={step.resource}
    target="_blank"
    rel="noreferrer"
    className="
      flex-1 text-center
      bg-white border border-blue-200
      text-blue-600
      py-3 rounded-xl
      font-semibold
      shadow-md
      hover:bg-blue-50
      hover:-translate-y-1
      transition-all duration-300
    "
  >
     Study Resource
  </a>

  <a
    href={step.youtube}
    target="_blank"
    rel="noreferrer"
    className="
      flex-1 text-center
      bg-gradient-to-r from-blue-600 to-indigo-600
      text-white
      py-3 rounded-xl
      font-semibold
      shadow-lg
      hover:shadow-2xl
      hover:-translate-y-1
      transition-all duration-300
    "
  >
     Watch <br/>Tutorial
  </a>

</div>
        </div>
      ))}

      <div className="max-w-5xl mx-auto mb-12">

  <h2 className="text-3xl font-bold text-center mb-8">
    🏆 Achievements
  </h2>

  <div className="grid md:grid-cols-4 gap-5">

    <div className="bg-yellow-50 border border-yellow-200 p-5 rounded-2xl shadow">
      🥇 First Step Completed
    </div>

    <div className="bg-green-50 border border-green-200 p-5 rounded-2xl shadow">
      🎯 25% Progress
    </div>

    <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl shadow">
      🚀 Consistent Learner
    </div>

    <div className="bg-purple-50 border border-purple-200 p-5 rounded-2xl shadow">
      ⭐ Career Explorer
    </div>

  </div>

<div className="max-w-4xl mx-auto mt-16">

  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-10 rounded-3xl shadow-xl text-center">

    <h2 className="text-4xl font-bold mb-4">
      🎉 Keep Going!
    </h2>

    <p className="text-xl">
      You have completed {progress}% of your roadmap.
    </p>

    <p className="mt-3 opacity-90">
      Every completed step brings you closer to your dream career.
    </p>

  </div>

</div>
</div>
<footer className="bg-slate-900 text-white py-12 mt-20">

  <div className="max-w-6xl mx-auto px-6">

    <div className="grid md:grid-cols-3 gap-10">

      <div>
        <h2 className="text-3xl font-bold text-blue-400">
          CareerMap 🚀
        </h2>

        <p className="text-gray-400 mt-3">
          Helping learners achieve their dream careers through structured roadmaps.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">
          Quick Links
        </h3>

        <ul className="space-y-2 text-gray-400">
          <li>Home</li>
          <li>Roadmaps</li>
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
      </div>

    </div>

    <hr className="border-gray-700 my-8" />

    <p className="text-center text-gray-500">
      © {new Date().getFullYear()} CareerMap. All Rights Reserved.
    </p>

  </div>

</footer>
</div>
  );
};

export default Roadmap;
