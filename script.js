const imageInput = document.getElementById("imageInput");
const processBtn = document.getElementById("processBtn");
const loading = document.getElementById("loading");
const flashcardsDiv = document.getElementById("flashcards");
const mcqsDiv = document.getElementById("mcqs");

processBtn.addEventListener("click", async () => {
  if (!imageInput.files[0]) {
    alert("Please upload a chapter image first!");
    return;
  }

  loading.classList.remove("hidden");
  flashcardsDiv.innerHTML = "";
  mcqsDiv.innerHTML = "";

  const file = imageInput.files[0];

  // OCR using Tesseract.js
  const { data: { text } } = await Tesseract.recognize(file, 'eng');
  loading.classList.add("hidden");

  generateFlashcards(text);
  generateMCQs(text);
});

// Function to generate Flashcards
function generateFlashcards(text) {
  let sentences = text.split(".").filter(s => s.trim().length > 5);

  sentences.forEach((s, i) => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<b>Q${i+1}:</b> ${makeQuestion(s)} <br><b>Ans:</b> ${s.trim()}`;
    flashcardsDiv.appendChild(card);
  });
}

// Function to generate MCQs
function generateMCQs(text) {
  let sentences = text.split(".").filter(s => s.trim().length > 5);

  sentences.slice(0,5).forEach((s, i) => {
    let correct = makeQuestion(s, true);
    let options = shuffle([correct, "Option A", "Option B", "Option C"]);

    let mcq = document.createElement("div");
    mcq.className = "card";
    mcq.innerHTML = `<b>Q${i+1}:</b> ${makeQuestion(s)}<br>
                     ${options.map(o => `<input type='radio' name='q${i}'> ${o}<br>`).join("")}`;
    mcqsDiv.appendChild(mcq);
  });
}

// Helper to create simple question from sentence
function makeQuestion(sentence, keywordOnly=false) {
  let words = sentence.trim().split(" ");
  if (keywordOnly) return words.slice(0,2).join(" ");
  return "What is " + words.slice(0,3).join(" ") + "...?";
}

// Shuffle options
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
