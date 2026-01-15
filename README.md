# AI Paraphraser Chrome Extension

## Setup

1. Copy `config.example.js` to `config.js`.
2. Get your API token and API endpoint URL from your preferred paraphrasing service (e.g., Hugging Face, OpenAI, etc.).
3. Paste your token and endpoint in `config.js`:
   ```js
   const API_TOKEN = "your_token_here";
   const API_URL = "your_api_url_here";
   ```
4. If needed, adjust the request body and response handling in `popup.js` to match your API's requirements.
5. Load the extension in Chrome:
   - Go to `chrome://extensions`
   - Enable "Developer mode"
   - Click "Load unpacked" and select this folder

**Do not share your API key.**
(Experimental wip!!!)