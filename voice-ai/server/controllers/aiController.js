export const askGemini = async (req, res) => {
  const { question } = req.body;
  console.log("Received question:", question);

  if (!question) {
    return res.status(400).json({ error: "No question provided" });
  }

  try {
    // Gemini call here
  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({ error: "AI error" });
  }
};
