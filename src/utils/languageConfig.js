
export const LANGUAGES = [
  { code: "en-IN", name: "English", short: "EN" },
  { code: "te-IN", name: "తెలుగు", short: "TE" },
  { code: "hi-IN", name: "हिन्दी", short: "HI" },
  { code: "ta-IN", name: "தமிழ்", short: "TA" }
];

export const COPY = {
  "en-IN": {
    greeting: "Hello! I'm BillSathi. How can I help you with your electricity bill today?",
    welcome: "Welcome to BillSathi",
    amount: "Your current electricity bill amount is {amount}.",
    dueDate: "Your bill payment due date is {date}.",
    billPending: "Your current electricity bill is pending. The amount is {amount}, and the due date is {date}.",
    billPaid: "Your current electricity bill has already been paid.",
    paymentPaid: "Your payment has been completed successfully in this demo.",
    paymentPending: "Your electricity bill is still pending.",
    paymentPrompt: "You are about to make a simulated payment of {amount}. Do you want to continue?",
    paymentCancelled: "Payment cancelled. No payment was made.",
    paymentReceipt: "Your demo payment reference is {reference}.",
    comparison: "Your current sample bill is {currentAmount}, compared with {previousAmount} last month. That is an increase of {difference}. The sample usage changed from {previousUnits} units to {currentUnits} units. This comparison does not establish the actual cause of the increase.",
    history: "Your previous sample bill was {amount} for {month}.",
    reminderSaved: "Your reminder has been saved in this browser for {date}. This demo does not send background notifications.",
    reminderMissing: "Please select a reminder date first.",
    help: "You can ask me to show your bill, check its amount, find the due date, check payment status, compare bills, view bill history, set a reminder, or start a simulated payment.",
    unknown: "Sorry, I didn't understand that. You can ask me about your bill, amount, due date, payment status, or reminders.",
    empty: "Please say or type something.",
    listening: "I'm listening. Please speak now.",
    speechUnavailable: "Speech recognition is not available in this browser. Please use the text input instead.",
    speechError: "I couldn't recognize your speech. Please try again or type your request.",
    greetingShort: "Hello! How can I help you?",
    noPreviousBill: "There is no previous sample bill available.",
    paymentError: "I couldn't complete the demo payment. Please try again.",
    reminderRemoved: "Your saved reminder has been removed."
  },

  "te-IN": {
    greeting: "నమస్కారం! నేను బిల్‌సాథి. మీ విద్యుత్ బిల్లు విషయంలో మీకు ఎలా సహాయం చేయగలను?",
    welcome: "బిల్‌సాథికి స్వాగతం",
    amount: "మీ ప్రస్తుత విద్యుత్ బిల్లు మొత్తం {amount}.",
    dueDate: "మీ బిల్లు చెల్లించాల్సిన చివరి తేదీ {date}.",
    billPending: "మీ ప్రస్తుత విద్యుత్ బిల్లు ఇంకా పెండింగ్‌లో ఉంది. మొత్తం {amount}, చివరి తేదీ {date}.",
    billPaid: "మీ ప్రస్తుత విద్యుత్ బిల్లు ఇప్పటికే చెల్లించబడింది.",
    paymentPaid: "ఈ డెమోలో మీ చెల్లింపు విజయవంతంగా పూర్తయింది.",
    paymentPending: "మీ విద్యుత్ బిల్లు ఇంకా పెండింగ్‌లో ఉంది.",
    paymentPrompt: "మీరు {amount} మొత్తాన్ని డెమో చెల్లింపుగా చెల్లించబోతున్నారు. కొనసాగించాలనుకుంటున్నారా?",
    paymentCancelled: "చెల్లింపు రద్దు చేయబడింది. ఎలాంటి చెల్లింపు జరగలేదు.",
    paymentReceipt: "మీ డెమో చెల్లింపు రిఫరెన్స్ నంబర్ {reference}.",
    comparison: "ఈ నెల నమూనా బిల్లు {currentAmount}. గత నెల బిల్లు {previousAmount}. తేడా {difference}. నమూనా వినియోగం {previousUnits} యూనిట్ల నుండి {currentUnits} యూనిట్లకు మారింది. ఈ పోలిక మాత్రమే బిల్లు పెరగడానికి అసలు కారణాన్ని నిర్ధారించదు.",
    history: "{month} నెలలో మీ నమూనా బిల్లు {amount}.",
    reminderSaved: "{date} తేదీకి మీ రిమైండర్ ఈ బ్రౌజర్‌లో సేవ్ చేయబడింది. ఈ డెమోలో బ్యాక్‌గ్రౌండ్ నోటిఫికేషన్లు రావు.",
    reminderMissing: "ముందుగా రిమైండర్ తేదీని ఎంచుకోండి.",
    help: "మీరు బిల్లు చూపించమని, మొత్తం చెప్పమని, చివరి తేదీ అడగమని, చెల్లింపు స్థితి తెలుసుకోమని, బిల్లులను పోల్చమని, పాత బిల్లులు చూపించమని లేదా రిమైండర్ పెట్టమని అడగవచ్చు.",
    unknown: "క్షమించండి, మీ అభ్యర్థన నాకు అర్థం కాలేదు. మీ బిల్లు, మొత్తం, చివరి తేదీ లేదా చెల్లింపు స్థితి గురించి అడగండి.",
    empty: "దయచేసి ఏదైనా మాట్లాడండి లేదా టైప్ చేయండి.",
    listening: "నేను వింటున్నాను. దయచేసి మాట్లాడండి.",
    speechUnavailable: "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి టైప్ చేయండి.",
    speechError: "మీ మాటలను గుర్తించలేకపోయాను. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.",
    greetingShort: "నమస్కారం! నేను మీకు ఎలా సహాయం చేయగలను?",
    noPreviousBill: "గత నెల నమూనా బిల్లు అందుబాటులో లేదు.",
    paymentError: "డెమో చెల్లింపును పూర్తి చేయలేకపోయాను. మళ్లీ ప్రయత్నించండి.",
    reminderRemoved: "మీ సేవ్ చేసిన రిమైండర్ తొలగించబడింది."
  },

  "hi-IN": {
    greeting: "नमस्ते! मैं बिलसाथी हूँ। आज मैं आपके बिजली बिल में आपकी कैसे मदद कर सकता हूँ?",
    welcome: "बिलसाथी में आपका स्वागत है",
    amount: "आपके वर्तमान बिजली बिल की राशि {amount} है।",
    dueDate: "आपके बिजली बिल की अंतिम भुगतान तिथि {date} है।",
    billPending: "आपका वर्तमान बिजली बिल अभी बाकी है। राशि {amount} है और अंतिम तिथि {date} है।",
    billPaid: "आपके वर्तमान बिजली बिल का भुगतान पहले ही हो चुका है।",
    paymentPaid: "इस डेमो में आपका भुगतान सफलतापूर्वक पूरा हो गया है।",
    paymentPending: "आपका बिजली बिल अभी बाकी है।",
    paymentPrompt: "आप {amount} का डेमो भुगतान करने जा रहे हैं। क्या आप आगे बढ़ना चाहते हैं?",
    paymentCancelled: "भुगतान रद्द कर दिया गया है। कोई भुगतान नहीं हुआ।",
    paymentReceipt: "आपका डेमो भुगतान संदर्भ नंबर {reference} है।",
    comparison: "इस महीने का नमूना बिल {currentAmount} है, जबकि पिछले महीने यह {previousAmount} था। अंतर {difference} है। नमूना बिजली उपयोग {previousUnits} यूनिट से {currentUnits} यूनिट हुआ है। केवल इस तुलना से बिल बढ़ने का वास्तविक कारण साबित नहीं होता।",
    history: "{month} में आपका पिछला नमूना बिल {amount} था।",
    reminderSaved: "आपका रिमाइंडर {date} के लिए इस ब्राउज़र में सेव कर दिया गया है। यह डेमो बैकग्राउंड नोटिफिकेशन नहीं भेजता है।",
    reminderMissing: "कृपया पहले रिमाइंडर की तारीख चुनें।",
    help: "आप मुझसे अपना बिल दिखाने, राशि बताने, अंतिम तिथि जानने, भुगतान की स्थिति देखने, बिलों की तुलना करने, पुराने बिल देखने या रिमाइंडर लगाने के लिए कह सकते हैं।",
    unknown: "माफ़ कीजिए, मैं आपकी बात समझ नहीं पाया। आप बिल, राशि, अंतिम तिथि या भुगतान की स्थिति के बारे में पूछ सकते हैं।",
    empty: "कृपया कुछ बोलें या टाइप करें।",
    listening: "मैं सुन रहा हूँ। कृपया बोलें।",
    speechUnavailable: "इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। कृपया टाइप करके पूछें।",
    speechError: "मैं आपकी आवाज़ पहचान नहीं पाया। कृपया फिर से कोशिश करें या टाइप करें।",
    greetingShort: "नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?",
    noPreviousBill: "पिछले महीने का नमूना बिल उपलब्ध नहीं है।",
    paymentError: "मैं डेमो भुगतान पूरा नहीं कर पाया। कृपया फिर से कोशिश करें।",
    reminderRemoved: "आपका सेव किया हुआ रिमाइंडर हटा दिया गया है।"
  },

  "ta-IN": {
    greeting: "வணக்கம்! நான் பில்சாத்தி. உங்கள் மின்சாரக் கட்டணம் தொடர்பாக இன்று நான் எப்படி உதவலாம்?",
    welcome: "பில்சாத்திக்கு வரவேற்கிறோம்",
    amount: "உங்கள் தற்போதைய மின்சாரக் கட்டணத் தொகை {amount}.",
    dueDate: "உங்கள் மின்சாரக் கட்டணத்தின் கடைசி தேதி {date}.",
    billPending: "உங்கள் தற்போதைய மின்சாரக் கட்டணம் இன்னும் நிலுவையில் உள்ளது. தொகை {amount}, கடைசி தேதி {date}.",
    billPaid: "உங்கள் தற்போதைய மின்சாரக் கட்டணம் ஏற்கனவே செலுத்தப்பட்டுள்ளது.",
    paymentPaid: "இந்த டெமோவில் உங்கள் கட்டணம் வெற்றிகரமாக முடிக்கப்பட்டது.",
    paymentPending: "உங்கள் மின்சாரக் கட்டணம் இன்னும் நிலுவையில் உள்ளது.",
    paymentPrompt: "{amount} தொகையை டெமோ முறையில் செலுத்த உள்ளீர்கள். தொடர விரும்புகிறீர்களா?",
    paymentCancelled: "கட்டணம் ரத்து செய்யப்பட்டது. எந்தப் பணமும் செலுத்தப்படவில்லை.",
    paymentReceipt: "உங்கள் டெமோ கட்டணக் குறிப்பு எண் {reference}.",
    comparison: "இந்த மாத மாதிரி கட்டணம் {currentAmount}. கடந்த மாதம் அது {previousAmount}. வித்தியாசம் {difference}. மாதிரி மின்சாரப் பயன்பாடு {previousUnits} யூனிட்டிலிருந்து {currentUnits} யூனிட்டாக மாறியுள்ளது. இந்த ஒப்பீடு மட்டுமே கட்டணம் உயர்ந்ததற்கான உண்மையான காரணத்தை நிரூபிக்காது.",
    history: "{month} மாதத்தில் உங்கள் மாதிரி மின்சாரக் கட்டணம் {amount}.",
    reminderSaved: "{date} தேதிக்கான நினைவூட்டல் இந்த உலாவியில் சேமிக்கப்பட்டுள்ளது. இந்த டெமோ பின்னணி அறிவிப்புகளை அனுப்பாது.",
    reminderMissing: "முதலில் நினைவூட்டல் தேதியைத் தேர்ந்தெடுக்கவும்.",
    help: "உங்கள் பில்லைப் பார்க்க, தொகையைக் கேட்க, கடைசி தேதியை அறிய, கட்டண நிலையைச் சரிபார்க்க, பில்களை ஒப்பிட, பழைய பில்களைப் பார்க்க அல்லது நினைவூட்டல் அமைக்க என்னிடம் கேட்கலாம்.",
    unknown: "மன்னிக்கவும், உங்கள் கோரிக்கை எனக்குப் புரியவில்லை. உங்கள் பில், தொகை, கடைசி தேதி அல்லது கட்டண நிலையைப் பற்றிக் கேளுங்கள்.",
    empty: "தயவுசெய்து ஏதாவது பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.",
    listening: "நான் கேட்கிறேன். தயவுசெய்து பேசுங்கள்.",
    speechUnavailable: "இந்த உலாவியில் குரல் அறிதல் கிடைக்கவில்லை. தயவுசெய்து தட்டச்சு செய்யுங்கள்.",
    speechError: "உங்கள் குரலை என்னால் அடையாளம் காண முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
    greetingShort: "வணக்கம்! நான் எப்படி உதவலாம்?",
    noPreviousBill: "கடந்த மாத மாதிரி பில் கிடைக்கவில்லை.",
    paymentError: "டெமோ கட்டணத்தை முடிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    reminderRemoved: "சேமிக்கப்பட்ட நினைவூட்டல் நீக்கப்பட்டது."
  }
};

export function getCopy(language = "en-IN") {
  return COPY[language] || COPY["en-IN"];
}

export function getMessage(language, key, values = {}) {
  const messages = getCopy(language);
  let message = messages[key] || COPY["en-IN"][key] || "";

  Object.entries(values).forEach(([placeholder, value]) => {
    message = message.replaceAll(`{${placeholder}}`, String(value));
  });

  return message;
}
