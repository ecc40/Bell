import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleProceed = () => {
    navigate("/home");
  };

  const getCookies = () => {
    return document.cookie.split("; ").reduce((acc, cookie) => {
      const [key, value] = cookie.split("=");
      acc[key] = value;
      return acc;
    }, {});
  };

  console.log(getCookies());

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#003778]">
      <div className="text-center">
        {loading ? (
          <>
            <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-6"></div>
            <p className="text-white text-lg font-medium">Loading...</p>
          </>
        ) : (
          <button
            onClick={handleProceed}
            className="px-8 py-3 bg-white text-[#003778] font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
          >
            Proceed
          </button>
        )}
      </div>
    </div>
  );
}
