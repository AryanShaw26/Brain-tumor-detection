import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Brain Tumor Detection & Classification</h1>

        <p>
          AI Powered MRI Analysis using Hybrid CNN + ResNet50
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate("/upload")}
        >
          Upload MRI Scan
        </button>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>Detection</h3>
          <p>Detect presence of brain tumor.</p>
        </div>

        <div className="feature-card">
          <h3>Classification</h3>
          <p>
            Glioma, Meningioma, Pituitary & No Tumor.
          </p>
        </div>

        <div className="feature-card">
          <h3>Confidence Score</h3>
          <p>AI prediction probability.</p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;