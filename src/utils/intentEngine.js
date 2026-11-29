
const INTENT_PATTERNS = {
  payment_status: [
    "is my bill paid",
    "is the bill paid",
    "have i paid",
    "did i pay",
    "payment status",
    "check payment",
    "was payment successful",
    "bill paid or not",
    "నా బిల్లు చెల్లించానా",
    "బిల్లు చెల్లించబడిందా",
    "भुगतान हुआ",
    "क्या बिल भर दिया",
    "बिल का भुगतान हुआ",
    "பணம் செலுத்திவிட்டேனா",
    "கட்டணம் செலுத்தப்பட்டதா"
  ],

  pay: [
    "pay my bill",
    "pay the bill",
    "i want to pay",
    "make a payment",
    "pay electricity bill",
    "proceed to payment",
    "నేను బిల్లు కట్టాలి",
    "బిల్లు చెల్లించాలి",
    "बिल भरना है",
    "मुझे बिल भरना है",
    "बिल का भुगतान करना है",
    "நான் பில் கட்ட வேண்டும்",
    "பில் செலுத்த வேண்டும்"
  ],

  due_date: [
    "when is it due",
    "when is my bill due",
    "due date",
    "last date",
    "payment deadline",
    "when should i pay",
    "నా బిల్లు ఎప్పుడు కట్టాలి",
    "చివరి తేదీ",
    "अंतिम तारीख",
    "बिल कब भरना है",
    "आखिरी तारीख",
    "கடைசி தேதி",
    "எப்போது கட்ட வேண்டும்"
  ],

  amount: [
    "how much do i need to pay",
    "how much is my bill",
    "what is my bill amount",
    "bill amount",
    "amount to pay",
    "total amount",
    "నా బిల్లు ఎంత",
    "ఎంత కట్టాలి",
    "कितना बिल है",
    "कितना भुगतान करना है",
    "कितनी राशि",
    "எவ்வளவு கட்ட வேண்டும்",
    "என் பில் எவ்வளவு"
  ],

  history: [
    "show bill history",
    "previous bills",
    "past bills",
    "last month's bill",
    "last month bill",
    "what about last month",
    "show previous month",
    "bill history",
    "పాత బిల్లులు",
    "గత నెల బిల్లు",
    "పాత బిల్లు చూపించు",
    "पिछले महीने का बिल",
    "पुराने बिल",
    "बिल इतिहास",
    "கடந்த மாத பில்",
    "பழைய பில்கள்"
  ],

  compare: [
    "why is it higher",
    "why is my bill high",
    "why did it increase",
    "compare my bills",
    "compare bills",
    "difference from last month",
    "higher than last month",
    "bill increased",
    "బిల్లు ఎందుకు పెరిగింది",
    "ఎందుకు ఎక్కువ వచ్చింది",
    "बिल ज्यादा क्यों आया",
    "बिल क्यों बढ़ गया",
    "கட்டணம் ஏன் அதிகம்",
    "பில் ஏன் உயர்ந்தது"
  ],

  reminder: [
    "set a reminder",
    "remind me",
    "create reminder",
    "bill reminder",
    "remind me before due date",
    "రిమైండర్ పెట్టు",
    "నాకు గుర్తు చేయి",
    "याद दिलाना",
    "रिमाइंडर लगाओ",
    "நினைவூட்டல் அமை",
    "எனக்கு நினைவூட்டு"
  ],

  help: [
    "help",
    "what can you do",
    "how does this work",
    "show commands",
    "what can i ask",
    "సహాయం",
    "ఏమి చేయగలవు",
    "मदद",
    "आप क्या कर सकते हैं",
    "உதவி",
    "நீங்கள் என்ன செய்ய முடியும்"
  ],

  greeting: [
    "hello",
    "hi",
    "hey",
    "good morning",
    "good afternoon",
    "good evening",
    "నమస్కారం",
    "హలో",
    "नमस्ते",
    "नमस्कार",
    "வணக்கம்"
  ],

  bill: [
    "show my bill",
    "my electricity bill",
    "current bill",
    "bill details",
    "show bill",
    "నా బిల్లు చూపించు",
    "నా విద్యుత్ బిల్లు",
    "मेरा बिजली बिल",
    "बिल दिखाओ",
    "என் மின்சார பில்",
    "பில் விவரங்கள்"
  ]
};

const YES_WORDS = [
  "yes", "yeah", "yep", "confirm", "proceed",
  "okay", "ok", "pay now",
  "అవును", "సరే",
  "हाँ", "जी हाँ", "ठीक है",
  "ஆம்", "சரி"
];

const NO_WORDS = [
  "no", "nope", "cancel", "don't pay", "do not pay",
  "not now", "stop",
  "వద్దు", "కాదు",
  "नहीं", "मत करो",
  "இல்லை", "வேண்டாம்"
];

function normalizeText(text = "") {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:।॥]/g, " ")
    .replace(/\s+/g, " ");
}

function matchesAny(text, phrases = []) {
  return phrases.some((phrase) => text.includes(phrase));
}

function isShortConfirmation(text, words) {
  return words.some((word) => text === word);
}

export function detectIntent(input, context = {}) {
  const text = normalizeText(input);

  if (!text) {
    return {
      intent: "empty",
      confidence: 1
    };
  }

  // Yes/no is meaningful only when payment confirmation is pending.
  if (context.pendingPayment) {
    if (isShortConfirmation(text, YES_WORDS)) {
      return {
        intent: "confirm_payment",
        confidence: 1
      };
    }

    if (isShortConfirmation(text, NO_WORDS)) {
      return {
        intent: "cancel_payment",
        confidence: 1
      };
    }
  }

  // Specific follow-up questions.
  if (
    matchesAny(text, [
      "why is it higher",
      "why is my bill high",
      "why did it increase",
      "compare my bills",
      "compare bills",
      "difference from last month",
      "higher than last month",
      "bill increased",
      "బిల్లు ఎందుకు పెరిగింది",
      "ఎందుకు ఎక్కువ వచ్చింది",
      "बिल ज्यादा क्यों आया",
      "बिल क्यों बढ़ गया",
      "கட்டணம் ஏன் அதிகம்",
      "பில் ஏன் உயர்ந்தது"
    ])
  ) {
    return { intent: "compare", confidence: 0.98 };
  }

  // Contextual follow-up: "What about last month?"
  if (
    matchesAny(text, [
      "what about last month",
      "and last month",
      "previous month",
      "last month",
      "show previous"
    ]) &&
    ["amount", "bill", "compare", "due_date"].includes(context.lastIntent)
  ) {
    return { intent: "history", confidence: 0.95 };
  }

  // Check payment status before payment action.
  if (matchesAny(text, INTENT_PATTERNS.payment_status)) {
    return { intent: "payment_status", confidence: 0.98 };
  }

  if (matchesAny(text, INTENT_PATTERNS.pay)) {
    return { intent: "pay", confidence: 0.98 };
  }

  if (matchesAny(text, INTENT_PATTERNS.due_date)) {
    return { intent: "due_date", confidence: 0.95 };
  }

  if (matchesAny(text, INTENT_PATTERNS.amount)) {
    return { intent: "amount", confidence: 0.95 };
  }

  if (matchesAny(text, INTENT_PATTERNS.history)) {
    return { intent: "history", confidence: 0.95 };
  }

  if (matchesAny(text, INTENT_PATTERNS.reminder)) {
    return { intent: "reminder", confidence: 0.95 };
  }

  if (matchesAny(text, INTENT_PATTERNS.help)) {
    return { intent: "help", confidence: 0.95 };
  }

  if (matchesAny(text, INTENT_PATTERNS.greeting)) {
    return { intent: "greeting", confidence: 0.95 };
  }

  if (matchesAny(text, INTENT_PATTERNS.bill)) {
    return { intent: "bill", confidence: 0.90 };
  }

  return {
    intent: "unknown",
    confidence: 0
  };
}
