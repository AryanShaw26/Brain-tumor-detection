import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import UploadCard from "../components/UploadCard";

function Upload() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handlePredict = async () => {
    if (!image) {
      alert("Please upload an MRI image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", image);

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      navigate("/result", {
        state: response.data,
      });
    } catch (error) {
      console.error(error);
      alert("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="upload-page">
        <UploadCard image={image} setImage={setImage} />

        <button
          className="primary-btn"
          onClick={handlePredict}
          disabled={loading}
        >
          {loading ? "Predicting..." : "Predict"}
        </button>
      </div>

      <Footer />
    </>
  );
}

export default Upload;