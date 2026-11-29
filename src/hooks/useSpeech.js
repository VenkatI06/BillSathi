
import { useCallback, useEffect, useRef, useState } from "react";

export default function useSpeech(language = "en-IN") {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [speechError, setSpeechError] = useState("");

  const recognitionRef = useRef(null);

  const isRecognitionSupported =
    typeof window !== "undefined" &&
    Boolean(
      window.SpeechRecognition ||
      window.webkitSpeechRecognition
    );

  const isSpeechSynthesisSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;

  // Start microphone recognition.
  const startListening = useCallback(() => {
    if (!isRecognitionSupported) {
      setSpeechError(
        "Speech recognition is not supported in this browser. Please use text input."
      );
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }

    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    const recognition = new Recognition();

    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setSpeechError("");
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0]?.transcript || "";

        if (result.isFinal) {
          finalText += text;
        } else {
          interimText += text;
        }
      }

      setTranscript(finalText.trim());
      setInterimTranscript(interimText.trim());
    };

    recognition.onerror = (event) => {
      const errorMessages = {
        "not-allowed":
          "Microphone permission was denied. Please allow microphone access.",
        "audio-capture":
          "No microphone was detected. Please check your device.",
        "no-speech":
          "No speech was detected. Please try speaking again.",
        network:
          "A network error interrupted speech recognition.",
        aborted: "",
      };

      setSpeechError(
        errorMessages[event.error] ||
          "Speech recognition encountered an error. Please try again."
      );

      setIsListening(false);
    };

    recognition.onend = () => {
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      setIsListening(false);
    };

    recognitionRef.current = recognition;

    setTranscript("");
    setInterimTranscript("");
    setSpeechError("");

    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      setSpeechError(
        "Unable to start the microphone. Please try again."
      );
    }
  }, [isRecognitionSupported, language]);

  // Stop microphone recognition.
  const stopListening = useCallback(() => {
    const recognition = recognitionRef.current;

    if (!recognition) {
      setIsListening(false);
      return;
    }

    try {
      recognition.stop();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
    }
  }, []);

  // Speak a response using the selected language.
  const speak = useCallback(
    (text) => {
      if (!isSpeechSynthesisSupported || !text) {
        return;
      }

      const synthesis = window.speechSynthesis;

      synthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(
        String(text)
      );

      utterance.lang = language;
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 1;

      const voices = synthesis.getVoices();

      const selectedVoice =
        voices.find((voice) => voice.lang === language) ||
        voices.find((voice) =>
          voice.lang.toLowerCase().startsWith(
            language.split("-")[0].toLowerCase()
          )
        );

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      setIsSpeaking(true);

      synthesis.speak(utterance);
    },
    [isSpeechSynthesisSupported, language]
  );

  // Stop spoken output.
  const stopSpeaking = useCallback(() => {
    if (isSpeechSynthesisSupported) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  }, [isSpeechSynthesisSupported]);

  // Clean up external browser resources when the language
  // changes or the hook's component unmounts.
  // No React state updates are performed directly in this effect.
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Recognition may already have stopped.
        }

        recognitionRef.current = null;
      }

      if (
        typeof window !== "undefined" &&
        window.speechSynthesis
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, [language]);

  return {
    isListening,
    isSpeaking,
    transcript,
    interimTranscript,
    speechError,

    isRecognitionSupported,
    isSpeechSynthesisSupported,

    // Compatibility aliases.
    isSpeechRecognitionSupported: isRecognitionSupported,
    speechRecognitionSupported: isRecognitionSupported,
    speechSynthesisSupported: isSpeechSynthesisSupported,

    startListening,
    stopListening,
    setTranscript,
    setInterimTranscript,
    speak,
    stopSpeaking,
  };
}
