
# Multimodal Image Generation Studio

A lightweight web application for generating images from text prompts, built with Flask on the backend and a simple, clean UI on the frontend.

## Demo video 




https://github.com/user-attachments/assets/086d6176-5a8d-4c5f-8d69-572de9c862ce








## Overview

This app lets a user type a text prompt into a form and instantly generates an image based on it, displaying the result directly on the page. It's built to be simple to run, easy to extend, and free to operate — no paid API keys or billing setup required.

## Features

- Text-to-image generation from a single prompt input
- Instant in-browser display of the generated image
- No API key or billing account required to run
- Clean, minimal Flask backend that's easy to extend (e.g. swap image providers, add editing, add authentication)

## Tech Stack

- **Backend:** Python, Flask
- **Image Generation:** [Pollinations.ai](https://pollinations.ai) — a free, key-less image generation API
- **Frontend:** HTML, CSS, JavaScript (Jinja templates)
- **Environment management:** python-dotenv

## Project Structure

```
Multimodal Image Generation Studio/
├── app.py                 # Flask app and routes
├── config.py               # App configuration
├── image_generator.py       # Image generation logic (Pollinations.ai)
├── requirements.txt         # Python dependencies
├── templates/
│   └── index.html           # Main page template
├── static/
│   ├── css/                 # Stylesheets
│   └── js/                  # Client-side scripts
└── generated_images/         # Output folder for generated images (auto-created)
```

## Getting Started

### Prerequisites

- Python 3.9 or higher
- pip

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/your-repo-name.git
   cd "Multimodal Image Generation Studio"
   ```

2. Create and activate a virtual environment
   ```bash
   python -m venv venv
   source venv/bin/activate      # On Windows: venv\Scripts\activate
   ```

3. Install dependencies
   ```bash
   pip install -r requirements.txt
   ```

4. Run the app
   ```bash
   python app.py
   ```

5. Open your browser at `http://127.0.0.1:5000`

No `.env` file or API key is required by default, since image generation runs through Pollinations.ai's free, key-less endpoint.

## Usage

1. Enter a text prompt describing the image you want (e.g. *"a cat wearing sunglasses on a beach"*)
2. Click **Generate**
3. The generated image appears on the page along with the prompt used

## Roadmap / Ideas for Extension

- Add image editing (crop, resize, filters, text overlay) using Pillow
- Add a React-based frontend with multiple selectable themes
- Add generation history / gallery view
- Support additional image providers (Gemini, Stability AI) as optional backends

## License

This project is open for personal and educational use. Feel free to fork and adapt it.
