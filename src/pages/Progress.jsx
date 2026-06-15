import Navbar from "../components/Navbar";
import { roadmapData } from "../data/roadmapData";
import { Link } from "react-router-dom";

const Progress = () => {

  const roadmapKeys = Object.keys(roadmapData);

  const progressData = roadmapKeys.map((career) => {

    const completed =
      JSON.parse(localStorage.getItem(career)) || [];

    const totalSteps =
      roadmapData[career].length;

    const progress = Math.round(
      (completed.length / totalSteps) * 100
    );

    return {
      career,
      completed: completed.length,
      totalSteps,
      progress,
    };
  });

  const totalCompleted = progressData.reduce(
    (sum, item) => sum + item.completed,
    0
  );

  const totalSteps = progressData.reduce(
    (sum, item) => sum + item.totalSteps,
    0
  );

  const overallProgress = Math.round(
    (totalCompleted / totalSteps) * 100
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-8">

        {/* Header */}

        <div className="text-center mb-12">

          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full">
            Progress Dashboard
          </span>

          <h1 className="text-5xl font-bold mt-5">
            Your Learning Journey 
          </h1>

          <p className="text-gray-600 mt-3">
            Track all your roadmap progress in one place.
          </p>

        </div>

        {/* Overall Card */}

        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-lg p-8 mb-10">

          <div className="flex justify-between mb-3">
            <span className="font-semibold">
              Overall Progress
            </span>

            <span className="font-bold">
              {overallProgress}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-5">

            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-5 rounded-full transition-all duration-700"
              style={{
                width: `${overallProgress}%`,
              }}
            />

          </div>

        </div>

{/* Stats */}

<div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mb-10">

  <div className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
    <h3 className="text-gray-500">
      Completed Steps
    </h3>

    <p className="text-4xl font-bold text-blue-600 mt-2">
      {totalCompleted}
    </p>
  </div>

  <div className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
    <h3 className="text-gray-500">
      Total Steps
    </h3>

    <p className="text-4xl font-bold text-green-600 mt-2">
      {totalSteps}
    </p>
  </div>

  <div className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
    <h3 className="text-gray-500">
      Roadmaps
    </h3>

    <p className="text-4xl font-bold text-purple-600 mt-2">
      {roadmapKeys.length}
    </p>
  </div>

</div>
        {/* Achievements */  }
{/* Achievements */}

<div className="text-center mb-8">

  <h2 className="text-4xl font-bold">
    🏆 Achievements
  </h2>

  <p className="text-gray-500 mt-3 text-lg">
    Unlock milestones as you progress through your career journey.
  </p>

</div>

<div className="grid md:grid-cols-4 gap-5 mb-10">

  <div className="bg-yellow-50 border border-yellow-200 p-5 rounded-2xl shadow hover:scale-105 transition">
    🥇 First Step Completed
  </div>

  <div className="bg-green-50 border border-green-200 p-5 rounded-2xl shadow hover:scale-105 transition">
    🎯 25% Progress
  </div>

  <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl shadow hover:scale-105 transition">
    🚀 Consistent Learner
  </div>

  <div className="bg-purple-50 border border-purple-200 p-5 rounded-2xl shadow hover:scale-105 transition">
    ⭐ Career Explorer
  </div>

</div>

{/* Motivation */}
<div className="max-w-5xl mx-auto mt-10 mb-10">

  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-3xl shadow-xl">

    <h2 className="text-3xl font-bold mb-3">
      Keep Going 
    </h2>

    <p className="text-lg">
      Success is the sum of small efforts repeated every day.
      Complete one roadmap step today and move closer to your dream job.
    </p>

  </div>

</div>


{/* Career Progress */}

<div className="max-w-6xl mx-auto">

  <h2 className="text-4xl font-bold text-center mb-10">
     Career Progress
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    {progressData.map((item) => (

      <div
        key={item.career}
        className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
      >

        <div className="flex justify-between items-center mb-5">

          <h3 className="capitalize text-xl font-bold text-gray-800">
            {item.career.replaceAll("-", " ")}
          </h3>

          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            {item.progress}%
          </div>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mb-3">

          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-1000"
            style={{
              width: `${item.progress}%`,
            }}
          />

        </div>

        <p className="text-gray-500 text-sm">
          {item.completed} of {item.totalSteps} steps completed
        </p>

        <div className="mt-5">

  <Link
    to={`/roadmap/${item.career}`}
    className="inline-block bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 hover:scale-105 transition duration-300"
  >
    View Roadmap →
  </Link>

</div>

      </div>

    ))}

  </div>

</div>
</div>

        {/* Footer */}

      <footer className="bg-slate-900 text-white py-12 mt-16">

  <div className="max-w-6xl mx-auto px-6">

    <div className="grid md:grid-cols-3 gap-10">

      <div>
        <h2 className="text-3xl font-bold text-blue-400">
          CareerMap 
        </h2>

        <p className="text-gray-400 mt-3">
          Helping learners achieve their dream careers
          through structured roadmaps and progress tracking.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">
          Dashboard
        </h3>

        <ul className="space-y-2 text-gray-400">
          <li>Progress Tracking</li>
          <li>Achievements</li>
          <li>Career Analytics</li>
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
  </>
  );
};

export default Progress;