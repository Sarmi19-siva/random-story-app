document.getElementById("generateBtn").addEventListener("click", async () => {
  try {
    const res = await fetch("/api/story");
    const data = await res.json();
    document.getElementById("story").textContent = data.story;
    document.getElementById("moral").textContent = "✨ Moral: " + data.moral;
  } catch (err) {
    document.getElementById("story").textContent = "Error fetching story.";
  }
});
