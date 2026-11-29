\# BillSathi — Voice-First Electricity Bill Assistant



A mobile-first React + Vite hackathon prototype that makes electricity bill management more accessible through multilingual voice interaction.



BillSathi is designed to help elderly people, rural households, small shop owners, and people who are uncomfortable navigating complex applications check their electricity bills and understand payment details through simple voice or text commands.



\## Application Preview



!\[BillSathi Dashboard](./billsathi-dashboard.png)



\## Key Features



\- \*\*Multilingual interface:\*\* English (`en-IN`), Telugu (`te-IN`), Hindi (`hi-IN`), and Tamil (`ta-IN`).

\- \*\*Voice interaction:\*\* Browser-based speech recognition with live transcript.

\- \*\*Spoken responses:\*\* Text-to-speech responses using browser speech synthesis.

\- \*\*Bill information:\*\* Check electricity bill amount, due date, payment status, and usage details.

\- \*\*Payment confirmation:\*\* Explicit user confirmation before changing a sample bill to paid.

\- \*\*Simulated payment:\*\* Demonstrates a payment flow without transferring real money.

\- \*\*Bill history:\*\* View previous bills and compare usage and amounts.

\- \*\*Payment reminders:\*\* Save and manage reminder dates locally.

\- \*\*Text fallback:\*\* Use typed commands when speech recognition is unavailable.

\- \*\*Responsive design:\*\* Mobile-first interface designed for accessibility.



\## Technology Stack



| Technology | Purpose |

|---|---|

| React | User interface |

| Vite | Development and production build |

| JavaScript | Application logic |

| CSS | Responsive styling |

| Lucide React | Icons |

| Web Speech API | Speech recognition and synthesis |

| LocalStorage | Demo payment state and reminder persistence |



\## How It Works



1\. The user selects a preferred language.

2\. The user speaks or types a bill-related request.

3\. BillSathi identifies the request using a rule-based intent engine.

4\. The application displays the relevant sample electricity bill information.

5\. If the user requests payment, BillSathi asks for explicit confirmation.

6\. After confirmation, the simulated payment updates the bill status.

7\. The updated demo state is saved locally in the browser.



\## Getting Started



\### Requirements



\- Node.js 18 or newer

\- npm

\- A modern browser

\- Microphone permission for voice input



\### Installation



Clone the repository:



```bash

git clone https://github.com/VenkatI06/BillSathi.git

```



Navigate into the project:



```bash

cd BillSathi

```



Install dependencies:



```bash

npm install

```



Start the development server:



```bash

npm run dev

```



Open the local URL printed by Vite in your browser.



For microphone access, use `localhost` or HTTPS.



\## Production Build



Build the application:



```bash

npm run build

```



Preview the production build:



```bash

npm run preview

```



Run the code-quality check:



```bash

npm run lint

```



\## Demo Commands



Try these example requests using the microphone or typed-input field:



\- "Show my pending electricity bill"

\- "How much do I need to pay?"

\- "When is my bill due?"

\- "What is my payment status?"

\- "Compare my bills"

\- "I want to pay my bill"

\- "Yes" (after the payment confirmation question)

\- "No" (to cancel payment)

\- "Remind me before my next payment"



You can also switch between the four available language options.



\## Prototype Limitations



BillSathi is currently a demonstration prototype, not a production electricity payment platform.



\- All electricity bill information is fictional sample data.

\- Payments are simulated in the browser. No real money is transferred.

\- No electricity board, utility provider, bank, or payment gateway is connected.

\- Speech recognition accuracy and language availability depend on the browser, operating system, network, and installed language services.

\- Chrome generally provides better Web Speech API support, but each Indian language must be tested on the target device.

\- The current intent engine uses keyword matching. It is a deterministic prototype, not a production-grade multilingual natural-language understanding system.

\- Mixed-language recognition is not guaranteed.

\- Reminders are stored in browser LocalStorage and do not trigger background notifications.

\- Speech synthesis voices vary by device. An unavailable language voice may result in a fallback voice.



\## Project Structure



```text

BillSathi/

├── public/

├── src/

│   ├── components/

│   │   ├── BillHistory.jsx

│   │   ├── BillOverview.jsx

│   │   ├── ConversationPanel.jsx

│   │   ├── Header.jsx

│   │   ├── PaymentModal.jsx

│   │   ├── ReminderPanel.jsx

│   │   └── VoiceAssistant.jsx

│   ├── data/

│   │   └── sampleBills.js

│   ├── hooks/

│   │   └── useSpeech.js

│   ├── utils/

│   │   ├── intentEngine.js

│   │   └── languageConfig.js

│   ├── App.jsx

│   ├── main.jsx

│   └── styles.css

├── .gitignore

├── eslint.config.js

├── index.html

├── package.json

└── README.md

```



\## Vision



BillSathi explores how voice-first technology can make everyday digital services easier to access for people who face language, literacy, or usability barriers.



The long-term vision is to evolve this prototype into a more reliable, accessible bill-management assistant with verified utility integrations, stronger multilingual understanding, and secure payment-provider integration.



\## Repository



\*\*GitHub:\*\* https://github.com/VenkatI06/BillSathi



\---



\*\*BillSathi — Making everyday bill management simpler, more accessible, and voice-first.\*\*

