import { useState } from "react";

function ToggleStepImages({ images, title }) {
  const [showImages, setShowImages] = useState(true);

  return (
    <div className="recipe-col step-images">
      <h2 className="pill-title">{title}</h2>

      <button
        type="button"
        className="toggle-images-btn"
        onClick={() => setShowImages(!showImages)}
      >
        {showImages ? "Klicka här för att dölja steg för steg-bilder" : "Klicka här för att visa steg för steg-bilder"}
      </button>

      {showImages && (
        <div className="step-image-list">
          {images.map((img, index) => (
            <img key={index} src={img.src} alt={img.alt} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ToggleStepImages;