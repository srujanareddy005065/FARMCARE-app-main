import os

# Set HuggingFace cache to project folder BEFORE importing transformers
MODELS_DIR = os.path.abspath("./models")
os.makedirs(MODELS_DIR, exist_ok=True)
os.environ["HF_HOME"] = MODELS_DIR
os.environ["TRANSFORMERS_CACHE"] = MODELS_DIR

from flask import Flask, request, jsonify
from transformers import pipeline
from PIL import Image
import io

app = Flask(__name__)

print("Loading plant disease model...")
disease_classifier = pipeline(
    "image-classification",
    model="linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification",
)

print("Loading pest detection model...")
pest_classifier = pipeline(
    "image-classification",
    model="dima806/farm_insects_image_detection",
)

print("Both models loaded. Flask ready.")

DISEASE_ADVICE = {
    "default": "Consult a local agronomist for targeted treatment.",
    "healthy": "Plant appears healthy. Maintain current care routine.",
    "blight": "Apply copper-based fungicide. Remove affected leaves immediately.",
    "rust": "Apply sulfur-based fungicide. Improve air circulation around plants.",
    "mold": "Reduce humidity and watering frequency. Apply fungicide spray.",
    "spot": "Remove infected leaves. Apply mancozeb fungicide.",
    "scab": "Apply captan or myclobutanil fungicide. Prune infected branches.",
    "rot": "Remove affected tissue. Improve soil drainage. Apply fungicide.",
    "mosaic": "Remove infected plants. Control aphid vectors with neem oil.",
    "curl": "Control whitefly population. Apply imidacloprid if severe.",
    "canker": "Prune 15cm below visible infection. Apply copper paste on cuts.",
    "wilt": "Improve drainage. Apply trichoderma-based biocontrol agent.",
}

PEST_ADVICE = {
    "default": "Monitor population levels. Consult local pest control if infestation is severe.",
    "aphid": "Spray neem oil solution (5ml/L water). Introduce ladybugs as natural predators.",
    "whitefly": "Use yellow sticky traps. Apply imidacloprid or spinosad spray.",
    "caterpillar": "Apply Bt (Bacillus thuringiensis) spray. Hand-pick if population is small.",
    "beetle": "Use kaolin clay spray. Apply pyrethrin in severe cases.",
    "mite": "Increase humidity. Apply miticide or neem oil spray.",
    "thrip": "Use blue sticky traps. Apply spinosad or pyrethrin.",
    "grasshopper": "Apply neem oil early morning. Use kaolin clay as repellent.",
    "locust": "Contact local agricultural department immediately. Apply malathion if authorized.",
    "fly": "Use yellow sticky traps. Apply spinosad bait.",
    "moth": "Use pheromone traps. Apply Bt spray on larvae.",
    "bug": "Apply neem oil spray. Remove infected plant debris.",
}

def get_advice(label, advice_map):
    label_lower = label.lower()
    for key in advice_map:
        if key in label_lower:
            return advice_map[key]
    return advice_map["default"]

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})

@app.route("/predict/disease", methods=["POST"])
def predict_disease():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400
    file = request.files["file"]
    image = Image.open(io.BytesIO(file.read())).convert("RGB")
    results = disease_classifier(image)
    top = results[0]
    label = top["label"]
    confidence = round(top["score"] * 100, 2)
    treatment = get_advice(label, DISEASE_ADVICE)
    return jsonify({"disease": label, "confidence": confidence, "treatment": treatment})

@app.route("/predict/pest", methods=["POST"])
def predict_pest():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400
    file = request.files["file"]
    image = Image.open(io.BytesIO(file.read())).convert("RGB")
    results = pest_classifier(image)
    top = results[0]
    label = top["label"]
    confidence = round(top["score"] * 100, 2)
    action = get_advice(label, PEST_ADVICE)
    return jsonify({"pest": label, "confidence": confidence, "action": action})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=False)
