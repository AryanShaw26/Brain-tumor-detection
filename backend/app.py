from flask import Flask
from flask import request
from flask import jsonify

from flask_cors import CORS

import os

from utils.predict import predict_image

app = Flask(__name__)

CORS(app)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return {
        "message": "Brain Tumor Detection API Running"
    }


@app.route("/predict", methods=["POST"])
def predict():

    if "file" not in request.files:
        return jsonify(
            {
                "error": "No file uploaded"
            }
        ), 400

    file = request.files["file"]

    filepath = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    file.save(filepath)

    result = predict_image(filepath)

    return jsonify(result)


if __name__ == "__main__":
    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )