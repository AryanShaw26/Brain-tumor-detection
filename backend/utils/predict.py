# utils/predict.py

import numpy as np
from PIL import Image

from tensorflow.keras.models import load_model
from tensorflow.keras.applications.resnet50 import preprocess_input

MODEL_PATH = "model/hybrid_cnn_resnet50.h5"

# Load model once when Flask starts
model = load_model(MODEL_PATH)

CLASS_NAMES = [
    "Glioma",
    "Meningioma",
    "No Tumor",
    "Pituitary"
]


def predict_image(image_path):

    # Load image
    img = Image.open(image_path).convert("RGB")

    # Resize to match training input size
    img = img.resize((128, 128))

    # Convert to numpy array
    img = np.array(img).astype(np.float32)

    # Apply preprocessing
    img = preprocess_input(img)

    # Add batch dimension
    img = np.expand_dims(img, axis=0)

    print("\nInput Shape:", img.shape)

    # Predict
    prediction = model.predict(img, verbose=0)[0]

    # Debug Output
    print("\nPrediction Vector:")
    print(prediction)

    predicted_index = np.argmax(prediction)

    print("Predicted Index:", predicted_index)
    print("Predicted Class:", CLASS_NAMES[predicted_index])

    predicted_class = CLASS_NAMES[predicted_index]

    confidence = float(np.max(prediction) * 100)

    probabilities = {}

    for cls, prob in zip(CLASS_NAMES, prediction):
        probabilities[cls] = round(float(prob * 100), 2)

    return {
        "prediction": predicted_class,
        "confidence": round(confidence, 2),
        "probabilities": probabilities,
    }