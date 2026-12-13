const askAI = async () => {
  if (!question) {
    alert("Please ask a question first");
    return;
  }

  console.log("Sending to backend:", question);

  try {
    const res = await api.post("/ask", { question });
    setAnswer(res.data.answer);
  } catch (error) {
    console.error("API Error:", error);
    alert("Backend not responding");
  }
};
