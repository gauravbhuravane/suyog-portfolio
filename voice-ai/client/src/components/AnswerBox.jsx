const AnswerBox = ({ answer }) => {

  const speakAnswer = () => {
    const speech = new SpeechSynthesisUtterance(answer);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
  };

  return (
    <>
      <p>{answer}</p>
      {answer && <button onClick={speakAnswer}>🔊 Listen</button>}
    </>
  );
};

export default AnswerBox;
