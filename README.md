# BillSathi — Voice-first bill assistant

A mobile-first React + Vite hackathon prototype that demonstrates an accessible, multilingual flow for checking a fictional electricity bill and completing a simulated payment.

## Features

- Four language options: English (`en-IN`), Telugu (`te-IN`), Hindi (`hi-IN`) and Tamil (`ta-IN`)
- Browser speech recognition with live transcript
- Spoken responses using browser text-to-speech
- Rule-based intent handling for bill lookup, amount, due date, payment, confirmation and reminders
- Explicit confirmation before changing the sample bill to paid
- LocalStorage persistence for demo payment state and reminder details
- Typed-input fallback when speech recognition is unavailable
- Responsive, accessible mobile-first interface

## Requirements

- Node.js 18 or newer
- A modern browser
- Microphone permission for voice input

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For microphone access, use `localhost` or HTTPS.

## Production build

```bash
npm run build
npm run preview
```

## Important prototype limitations

- All bill information is fictional sample data.
- Payment is simulated in the browser. No money is transferred and no payment provider is connected.
- Speech recognition support and accuracy depend on the browser, operating system, network and installed language services. Chrome generally provides the best Web Speech API support, but availability of each Indian language must be tested on the target device.
- The current intent engine uses keyword matching. It is a deterministic prototype, not a production-grade multilingual natural-language understanding system. Mixed-language recognition is not guaranteed.
- Reminders are saved in this browser's localStorage only. They do not trigger background notifications.
- Browser speech synthesis voices vary by device. If a language voice is unavailable, the browser may use a fallback voice.

## Demo commands

Try selecting each language and using the typed request field or microphone:

- "Show my pending electricity bill"
- "How much do I need to pay?"
- "When is my bill due?"
- "I want to pay my bill"
- "Yes" (after the payment confirmation question)
- "Remind me before my next payment"

## Suggested GitHub repository description

BillSathi is a multilingual, voice-first bill management prototype for India. It demonstrates electricity bill lookup, spoken explanations and a safe simulated payment flow in English, Telugu, Hindi and Tamil.
