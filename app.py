from flask import Flask, request, jsonify, send_from_directory
from config import Config
from image_generator import ImageGenerator
import os

app = Flask(__name__, static_folder="static", static_url_path="/static")
app.config.from_object(Config)

os.makedirs(app.config["GENERATED_FOLDER"], exist_ok=True)

generator = ImageGenerator()


@app.route("/")
def home():
    """Serve the React SPA entry point."""
    return send_from_directory("static", "index.html")


@app.route("/generate", methods=["POST"])
def generate():
    """
    JSON API endpoint for image generation.

    Accepts:  { "prompt": "..." }
    Returns:  { "image_url": "/generated_images/<file>", "prompt": "..." }
    """
    data = request.get_json(silent=True)

    if not data or "prompt" not in data:
        return jsonify({"error": "Missing 'prompt' field"}), 400

    prompt = data["prompt"].strip()

    if not prompt:
        return jsonify({"error": "Prompt cannot be empty"}), 400

    try:
        image_path = generator.generate_image(prompt)

        if image_path:
            image_name = os.path.basename(image_path)
            return jsonify({
                "image_url": f"/generated_images/{image_name}",
                "prompt": prompt,
            })
        else:
            return jsonify({"error": "Image generation failed"}), 500

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/generated_images/<filename>")
def generated_images(filename):
    return send_from_directory(
        app.config["GENERATED_FOLDER"],
        filename,
    )


if __name__ == "__main__":
    app.run(debug=True)