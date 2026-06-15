import { useNavigate } from "react-router-dom";

const CareerCard = ({
  title,
  icon,
  description,
}) => {

  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">

      <div className="text-5xl mb-4">
        {icon}
      </div>

      <h2 className="text-xl font-bold mb-2">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>

      <button
        onClick={() =>
          navigate(`/roadmap/${title}`)
        }
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        View Roadmap
      </button>

    </div>
  );
};

export default CareerCard;