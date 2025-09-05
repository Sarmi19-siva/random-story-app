const express = require("express");
const path = require("path");
const app = express();
const PORT = 5000;

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../frontend")));

// API endpoint to generate story
app.get("/api/story", (req, res) => {
  // More human-like characters
  const characters = [
    "a college student",
    "a software engineer",
    "a teacher",
    "a doctor",
    "a farmer",
    "a shopkeeper",
    "a traveler",
    "a little boy",
    "a nurse",
    "a driver"
  ];

  // Realistic settings
  const settings = [
    "in the city park",
    "at the railway station",
    "inside a small café",
    "in a classroom",
    "on the way to office",
    "in the hospital",
    "at the market",
    "near the bus stop",
    "at the beach",
    "in a village street"
  ];

  // Natural human actions
  const actions = [
    "was waiting for a friend",
    "helped someone in need",
    "started a conversation with a stranger",
    "found a lost wallet",
    "missed the last bus",
    "was thinking about the future",
    "shared a smile with someone nearby",
    "decided to try something new",
    "solved a small problem",
    "learned something unexpected"
  ];

  // Morals (life lessons)
  const morals = [
    "Kindness always comes back.",
    "Small actions make a big difference.",
    "Helping others makes life meaningful.",
    "Never stop learning from everyday life.",
    "Patience brings good results."
  ];

  // Random selection
  const randomCharacter = characters[Math.floor(Math.random() * characters.length)];
  const randomSetting = settings[Math.floor(Math.random() * settings.length)];
  const randomAction = actions[Math.floor(Math.random() * actions.length)];
  const randomMoral = morals[Math.floor(Math.random() * morals.length)];

  // Add natural sentence starter
  const starters = ["One day", "Yesterday", "This morning", "Last week", "Suddenly"];
  const starter = starters[Math.floor(Math.random() * starters.length)];

  res.json({
    story: `${starter}, ${randomCharacter} ${randomSetting} ${randomAction}.`,
    moral: randomMoral
  });
});

// Default route -> serve index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
