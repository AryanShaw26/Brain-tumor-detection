import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PredictionChart from "../components/PredictionChart";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state;

  if (!result) {
    return (
      <>
        <Navbar />

        <div className="result-page">
          <div className="result-card">
            <h2>No Prediction Available</h2>

            <button
              className="primary-btn"
              onClick={() => navigate("/upload")}
            >
              Upload MRI
            </button>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="result-page">
        <div className="result-card">
          <h1>Prediction Result</h1>

          <h2>{result.prediction}</h2>

          <h3>
            Confidence: {result.confidence}%
          </h3>

          <PredictionChart
            probabilities={result.probabilities}
          />

          <button className="primary-btn">
            Download Report
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Result;