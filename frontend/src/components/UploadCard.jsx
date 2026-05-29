import { useRef } from "react";

function UploadCard({ image, setImage }) {
  const fileRef = useRef();

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
    }
  };

  return (
    <div className="upload-card">
      <h2>Upload MRI Scan</h2>

      <button
        className="primary-btn"
        onClick={() => fileRef.current.click()}
      >
        Choose File
      </button>

      <input
        type="file"
        accept="image/*"
        hidden
        ref={fileRef}
        onChange={handleChange}
      />

      {image && (
        <img
          src={URL.createObjectURL(image)}
          alt="preview"
          className="preview-image"
        />
      )}
    </div>
  );
}

export default UploadCard;