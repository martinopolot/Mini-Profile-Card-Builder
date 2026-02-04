// here is the profile.js file

// let's select elements using document.getElementById()
const nameInput = document.getElementById("nameInput");
const techInput = document.getElementById("techInput");
const goalInput = document.getElementById("goalInput");

const updateBtn = document.getElementById("updateBtn");
const themeBtn = document.getElementById("themeBtn");
const resetBtn = document.getElementById("resetBtn");

const cardName = document.getElementById("cardName");
const cardTech = document.getElementById("cardTech");
const cardGoal = document.getElementById("cardGoal");

const card = document.getElementById("card");
const header = document.getElementById("header");

//reset text
const defaultText = {
  name: cardName.textContent,
  tech: cardTech.textContent,
  goal: cardGoal.textContent,
};

const defaultStyle = {
  cardBackground: card.style.backgroundColor,
  cardColor: card.style.color,
  cardPadding: card.style.padding,
  headerColor: header.style.color,
  headerFontWeight: header.style.fontWeight,
};

// flag to track theme state
let isDarkTheme = false;

// Update Card button click handler
updateBtn.addEventListener("click", () => {
  const nameVal = nameInput.value.trim();
  const techVal = techInput.value.trim();
  const goalVal = goalInput.value.trim();

  cardName.textContent = nameVal !== "" ? nameVal : defaultText.name;
  cardTech.textContent =
    techVal !== "" ? `Favorite Tech: ${techVal}` : defaultText.tech;
  cardGoal.textContent = goalVal !== "" ? `Goal: ${goalVal}` : defaultText.goal;

  // Apply at least 3 style changes to card
  card.style.backgroundColor = "#e0f7fa"; // light cyan background
  card.style.color = "#004d40"; // dark teal text
  card.style.padding = "20px";
  card.style.borderRadius = "12px";

  // Additional style changes for header
  header.style.color = "#00796b";
  header.style.fontWeight = "700";
});

// Toggle Theme button click handler
themeBtn.addEventListener("click", () => {
  if (!isDarkTheme) {
    // Switch to dark theme
    document.body.style.backgroundColor = "#121212";
    document.body.style.color = "#e0e0e0";

    card.style.backgroundColor = "#263238";
    card.style.color = "#80cbc4";

    header.style.color = "#80cbc4";

    isDarkTheme = true;
  } else {
    // Switch to light theme
    document.body.style.backgroundColor = "";
    document.body.style.color = "";

    card.style.backgroundColor = defaultStyles.cardBackground || "";
    card.style.color = defaultStyles.cardColor || "";

    header.style.color = defaultStyles.headerColor || "";
    header.style.fontWeight = defaultStyles.headerFontWeight || "";

    isDarkTheme = false;
  }
});

// Reset button click handler
resetBtn.addEventListener("click", () => {
  // Clear inputs
  nameInput.value = "";
  techInput.value = "";
  goalInput.value = "";

  // Restore default card text
  cardName.textContent = defaultText.name;
  cardTech.textContent = defaultText.tech;
  cardGoal.textContent = defaultText.goal;

  // Restore default styles
  card.style.backgroundColor = defaultStyles.cardBackground || "";
  card.style.color = defaultStyles.cardColor || "";
  card.style.padding = defaultStyles.cardPadding || "";
  card.style.borderRadius = "";

  header.style.color = defaultStyles.headerColor || "";
  header.style.fontWeight = defaultStyles.headerFontWeight || "";

  // Reset theme flag and body styles
  isDarkTheme = false;
  document.body.style.backgroundColor = "";
  document.body.style.color = "";
});
