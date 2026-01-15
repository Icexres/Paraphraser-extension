    // Import API_TOKEN and API_URL from config.js


document.getElementById("btn").addEventListener("click", async () => {
  const btn = document.getElementById("btn");
  btn.disabled = true;
  chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
    chrome.tabs.sendMessage(
      tabs[0].id,
      { type: "GET_SELECTED_TEXT" },
      async (response) => {
        if (chrome.runtime.lastError) {
          document.getElementById("output").innerText =
            "Could not connect to the page. Try refreshing the page or make sure you're on a supported website.";
          btn.disabled = false;
          return;
        }
        if (response && response.text) {
          const selectedText = response.text;
          document.getElementById("input").value = selectedText;
          document.getElementById("output").innerText = "Paraphrasing...";

          const paraphrased = await paraphraseWithAPI(selectedText);
          document.getElementById("output").innerText = paraphrased;
        } else {
          document.getElementById("output").innerText = "No text selected.";
        }
        btn.disabled = false; // Re-enable button
      }
    );
  });
});

// api call function
async function paraphraseWithAPI(text) {
  try {
    const response = await fetch(
      API_URL,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ inputs: text }) // Adjust as needed for your API
      }
    );

    const data = await response.json();

    // Adjust this logic for your API's response format
    if (data.error) {
      return typeof data.error === 'string' ? data.error : JSON.stringify(data.error);
    }

    if (Array.isArray(data) && data.length > 0 && data[0].generated_text) {
      return data[0].generated_text;
    }

    return "No paraphrase found.";
  } catch (err) {
    console.error(err);
    return "Error paraphrasing text";
  }
}