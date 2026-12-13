const VoiceInput = ({ setQuestion }) => {

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      console.log("🎤 Voice recognition started");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      console.log("User said:", text);
      setQuestion(text);
    };

    recognition.onerror = (e) => {
      console.error("Speech error:", e);
    };

    recognition.start();
  };

  return (
    <button onClick={startListening}>
      🎤 Ask by Voice
    </button>
  );
};

export default VoiceInput;
