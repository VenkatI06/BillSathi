
import React, { useState } from "react";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Languages,
  AlertCircle,
} from "lucide-react";
import { LANGUAGES, getCopy } from "../utils/languageConfig";

export default function VoiceAssistant({
  language,
  onLanguageChange,
  onSendMessage,
  speech,
  disabled = false,
}) {
  const [typedMessage, setTypedMessage] = useState("");

  const copy = getCopy(language);

  const handleSend = () => {
    const message = typedMessage.trim();

    if (!message || disabled) return;

    onSendMessage(message);
    setTypedMessage("");
  };

  const handleTranscriptSend = () => {
    const transcript = speech.transcript?.trim();

    if (!transcript || disabled) return;

    onSendMessage(transcript);
    speech.setTranscript("");
  };

  return (
    <div className="bs-voice-assistant">
      <div className="bs-voice-top">
        <div>
          <div className="bs-voice-label">
            <span className="bs-voice-dot" />
            VOICE ASSISTANT
          </div>
          <h2>Talk to BillSathi</h2>
          <p>Speak naturally. I&aposll help you understand your bill.</p>
        </div>

        <div className="bs-language-select">
          <Languages size={16} />
          <select
            value={language}
            onChange={(event) => onLanguageChange(event.target.value)}
            aria-label="Choose language"
          >
            {LANGUAGES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.nativeName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bs-mic-area">
        <div className="bs-mic-orbit">
          <div className="bs-mic-orbit-inner">
            <button
              type="button"
              className={`bs-mic-button ${
                speech.isListening ? "is-listening" : ""
              }`}
              onClick={
                speech.isListening
                  ? speech.stopListening
                  : speech.startListening
              }
              disabled={disabled || !speech.isRecognitionSupported}
              aria-label={
                speech.isListening ? "Stop listening" : "Start listening"
              }
            >
              {speech.isListening ? (
                <MicOff size={31} />
              ) : (
                <Mic size={31} />
              )}
            </button>
          </div>
        </div>

        <div className="bs-mic-description">
          <strong>
            {speech.isListening
              ? copy.listening
              : "Tap the microphone to speak"}
          </strong>
          <span>
            {speech.isListening
              ? "I'm listening to your request..."
              : "Ask about your bill, due date or payment"}
          </span>
        </div>

        {speech.isListening && (
          <div className="bs-audio-wave" aria-label="Listening">
            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
              <span key={item} />
            ))}
          </div>
        )}
      </div>

      {!speech.isRecognitionSupported && (
        <div className="bs-speech-warning">
          <AlertCircle size={17} />
          <span>
            Voice recognition is unavailable in this browser. You can still
            type your request below.
          </span>
        </div>
      )}

      {speech.speechError && (
        <div className="bs-speech-warning">
          <AlertCircle size={17} />
          <span>{speech.speechError}</span>
        </div>
      )}

      {speech.transcript && (
        <div className="bs-recognized-text">
          <div>
            <span>HEARD</span>
            <p>{speech.transcript}</p>
          </div>

          <button
            type="button"
            onClick={handleTranscriptSend}
            disabled={disabled}
            aria-label="Send recognized message"
          >
            <Send size={17} />
          </button>
        </div>
      )}

      <form
        className="bs-text-input"
        onSubmit={(event) => {
          event.preventDefault();
          handleSend();
        }}
      >
        <input
          type="text"
          value={typedMessage}
          onChange={(event) => setTypedMessage(event.target.value)}
          placeholder="Or type your question here..."
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={!typedMessage.trim() || disabled}
          aria-label="Send message"
        >
          <Send size={17} />
        </button>
      </form>

      <div className="bs-voice-bottom">
        <span>
          <span className="bs-voice-dot" />
          English, తెలుగు, हिंदी, தமிழ்
        </span>

        <button
          type="button"
          className="bs-speech-toggle"
          onClick={
            speech.isSpeaking
              ? speech.stopSpeaking
              : () => speech.speak(copy.greetingShort)
          }
        >
          {speech.isSpeaking ? (
            <>
              <VolumeX size={15} />
              Stop voice
            </>
          ) : (
            <>
              <Volume2 size={15} />
              Test voice
            </>
          )}
        </button>
      </div>
    </div>
  );
}
