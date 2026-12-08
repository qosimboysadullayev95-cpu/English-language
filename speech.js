window.SpeechHelper = (() => {
  let slowMode = false;

  function isSupported() {
    return "speechSynthesis" in window;
  }

  function setSlowMode(value) {
    slowMode = Boolean(value);
  }

  function isSlowMode() {
    return slowMode;
  }

  function getEnglishVoice() {
    if (!isSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-us")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  function speak(text, onEnd) {
    if (!isSupported()) {
      if (onEnd) onEnd();
      return false;
    }

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = getEnglishVoice();
    if (voice) utter.voice = voice;
    utter.lang = "en-US";
    utter.rate = slowMode ? 0.68 : 0.96;
    utter.pitch = 1.0;

    utter.onend = () => {
      if (onEnd) onEnd();
    };
    utter.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utter);
    return true;
  }

  function stop() {
    if (isSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  function startListening(onResult, onError) {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (onError) onError("Brauzeringiz ovozli kiritishni qo'llab-quvvatlamaydi.");
      return null;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (onResult) onResult(transcript);
    };

    recognition.onerror = () => {
      if (onError) onError("Ovozni aniqlab bo'lmadi. Qaytadan urinib ko'ring.");
    };

    recognition.start();
    return recognition;
  }

  return {
    speak,
    stop,
    setSlowMode,
    isSlowMode,
    startListening,
    isSupported
  };
})();
