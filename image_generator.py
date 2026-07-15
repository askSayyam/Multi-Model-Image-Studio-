import os
import time
import urllib.parse

import requests

from config import Config


class ImageGenerator:
    """
    Generates images using Pollinations.ai — a free, no-API-key image
    generation service. No billing account or quota required.
    """

    BASE_URL = "https://image.pollinations.ai/prompt/"

    def __init__(self):
        # No client/auth needed for Pollinations.
        pass

    def generate_image(self, prompt):

        encoded_prompt = urllib.parse.quote(prompt)
        url = f"{self.BASE_URL}{encoded_prompt}"

        # nologo=true removes the Pollinations watermark;
        # width/height can be tuned as needed.
        params = {
            "width": 1024,
            "height": 1024,
            "nologo": "true",
        }

        response = requests.get(url, params=params, timeout=60)

        if response.status_code != 200:
            raise RuntimeError(
                f"Image generation failed with status "
                f"{response.status_code}: {response.text[:300]}"
            )

        filename = f"{int(time.time())}.png"

        filepath = os.path.join(
            Config.GENERATED_FOLDER,
            filename
        )

        with open(filepath, "wb") as f:
            f.write(response.content)

        return filepath