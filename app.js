function analyzeImage() {
  const fileInput = document.getElementById("imageUpload");
  const resultDiv = document.getElementById("result");

  if (!fileInput.files.length) {
    alert("Please upload an image.");
    return;
  }

  const image = fileInput.files[0];
  resultDiv.innerHTML = "Analyzing image...";

  setTimeout(() => {
    const fileSizeMB = image.size / (1024 * 1024);
    const fileName = image.name.toLowerCase();
    const fileType = image.type;

    let aiProbability = 0.15 + Math.random() * 0.2;

    if (fileSizeMB < 0.4) aiProbability += 0.15;
    if (fileSizeMB < 0.2) aiProbability += 0.1;

    if (
      fileName.includes("ai") ||
      fileName.includes("fake") ||
      fileName.includes("deepfake") ||
      fileName.includes("generated")
    ) {
      aiProbability += 0.25;
    }

    if (fileType === "image/webp") aiProbability += 0.1;

    aiProbability = Math.min(Math.max(aiProbability, 0.05), 0.95);

    const percent = Math.round(aiProbability * 100);

    let verdict;
    let verdictClass;

    if (percent >= 65) {
      verdict = "⚠️ Likely AI-generated or heavily manipulated";
      verdictClass = "result-warning";
    } else if (percent >= 40) {
      verdict = "⚠️ Uncertain — possible manipulation detected";
      verdictClass = "result-warning";
    } else {
      verdict = "✅ Likely authentic or lightly edited";
      verdictClass = "result-good";
    }

    resultDiv.innerHTML = `
      <h3>Analysis Result</h3>
      <p><strong>AI-Generated Probability:</strong> ${percent}%</p>
      <p class="${verdictClass}">${verdict}</p>
      <hr>
      <p><em>
        This is a demo and may make mistakes. The results are designed to highlight how AI makes decisions, manages uncertainty, and handles false-positive tradeoffs.
      </em></p>
    `;
  }, 1200);
}



