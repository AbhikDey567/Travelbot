# ✈️ TravelBot — Rule-Based Travel Booking Chatbot

A lightweight, interactive chatbot built with **React.js** that simulates a travel booking conversation using predefined rules and contextual memory. TravelBot guides users through selecting a mode of transport, entering a destination, providing a travel date, and confirming a simulated booking.

## 📌 Overview

TravelBot is a frontend chatbot project designed to demonstrate how rule-based conversational systems work. It combines keyword matching with a simple context-management mechanism to maintain the state of a booking conversation.

Instead of relying on an external AI API, the chatbot processes user messages locally and generates responses based on predefined rules and the current booking state.

The project demonstrates fundamental concepts in React, state management, conditional logic, and conversational user interface development.

## ✨ Features

- **Interactive Chat Interface** — Send messages and receive responses in a conversational format.
- **Rule-Based Response Engine** — Match user messages against predefined keywords.
- **Contextual Conversation Flow** — Maintain the selected transport mode, destination, and travel date.
- **Step-by-Step Booking Simulation** — Guide users through the booking process.
- **Multiple Transport Options** — Support conversations about trains, buses, and flights.
- **Booking Confirmation Flow** — Simulate confirmation or cancellation using simple yes/no responses.
- **Fallback Responses** — Handle messages that do not match a recognized rule.
- **Keyboard Interaction** — Send messages using the Enter key.
- **React State Management** — Manage chat messages, input values, and booking context with React hooks.

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Building the interactive user interface |
| JavaScript (ES6+) | Conversation logic and state management |
| HTML5 | Application structure |
| CSS3 | Chat interface styling |
| React Hooks | Managing component state with `useState` |
| Vite | Development server and build tooling, if configured in the project |

## 💬 How It Works

TravelBot combines keyword-based response matching with a simple state-driven booking workflow.

### 1. Greeting and Assistance

Users can start a conversation with messages such as:

- `Hello`
- `Hi`
- `Help`

The chatbot responds with a greeting or guidance about available travel options.

### 2. Select a Transport Mode

Users can enter a supported transport mode:

- `Train`
- `Bus`
- `Flight`

TravelBot stores the selected transport mode in its conversation context and asks for the destination.

### 3. Enter the Destination

The chatbot accepts the destination as text, stores it, and prompts the user for a travel date.

### 4. Provide the Travel Date

The user enters a travel date. TravelBot stores the value and asks whether the user wants to confirm the simulated booking.

### 5. Confirm or Cancel

- Entering `yes` completes the simulated booking confirmation.
- Entering `no` resets the booking context.

After confirmation or cancellation, users can begin another booking conversation.

### 6. Handle Other Queries

TravelBot includes predefined responses for common topics, including:

| Keywords | Response category |
|---|---|
| `hello`, `hi` | Greeting |
| `book`, `ticket`, `reserve` | Booking assistance |
| `train`, `bus`, `flight` | Transport selection |
| `price`, `fare`, `cost` | Fare information |
| `help` | General assistance |
| `cancel`, `refund` | Cancellation guidance |
| `bye`, `goodbye` | Farewell |

If no applicable rule matches, the chatbot displays a fallback response.

## 🧠 Conversation State Management

TravelBot maintains a small context object to remember the details collected during the booking conversation.

```javascript
const [context, setContext] = useState({
  transport: "",
  destination: "",
  date: ""
});
```

Each field represents a stage of the booking workflow:

- `transport` — Selected mode of travel.
- `destination` — User-provided destination.
- `date` — User-provided travel date.

The application checks these values to determine the next prompt. Once a booking is confirmed or cancelled, the context is reset.

This approach demonstrates a simple form of **stateful conversational logic** without requiring a backend or external AI service.

## 🏗️ Project Structure

```text
chatbot/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*The structure above is illustrative. Adjust it to match the actual files in your repository.*

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/AbhikDey567/chatbot.git
cd chatbot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to interact with TravelBot.

### 4. Build for Production

```bash
npm run build
```

The production build will be generated in the `dist/` directory when using the standard Vite configuration.

### 5. Run Linting

```bash
npm run lint
```

This command runs the lint script if it is configured in your `package.json`.

## 🧪 Example Conversation

```text
TravelBot: Hello! Welcome to TravelBot.
           Are you looking to book a ticket?

You:       I want to book a ticket.

TravelBot: Great! Please tell me your destination.

You:       Flight

TravelBot: Great! You chose flight.
           Please tell me your destination.

You:       Mumbai

TravelBot: Got it! Your destination is Mumbai.
           Please enter your travel date.

You:       2026-12-20

TravelBot: Perfect! Your travel date is 2026-12-20.
           Do you want to confirm your booking?

You:       yes

TravelBot: Your flight ticket to Mumbai on 2026-12-20
           has been booked successfully!
```

**Note:** This example illustrates the intended conversation. The current implementation has rule-matching and conversation-state precedence that can produce different results for certain message sequences.

## ⚠️ Current Limitations

- Responses are predefined and depend on keyword matching.
- The chatbot does not use a machine-learning model or large language model.
- Travel dates are stored as text and are not validated.
- No real-time availability or ticket prices are retrieved.
- Booking confirmations are simulated; no actual reservation is created.
- Booking information is maintained in component state and is not persisted across page reloads.
- The current implementation does not connect to an external booking API or payment gateway.
- Keyword matching can produce unintended results when messages contain overlapping keywords or when users provide unexpected input.

## 🔮 Future Enhancements

Potential improvements include:

- **Smarter Intent Recognition:** Use NLP techniques to identify the user's intent more accurately.
- **Improved Rule Prioritization:** Separate booking stages from general keyword matching to prevent conflicting responses.
- **Input Validation:** Validate travel dates and reject invalid or incomplete inputs.
- **Conversation Persistence:** Save chat history using browser storage or a backend database.
- **Enhanced User Interface:** Add timestamps, typing indicators, quick-reply buttons, and improved mobile responsiveness.
- **Booking API Integration:** Connect to a legitimate travel booking API for real availability and reservations.
- **Backend Integration:** Introduce Node.js, Express.js, and MongoDB for persistent booking records.
- **Automated Testing:** Test rule matching, conversation transitions, confirmation, cancellation, and fallback behavior.
- **AI Integration:** Optionally introduce an LLM or intent-classification model for more flexible conversations.

## 🎯 Learning Objectives

This project explores:

- React functional components and hooks.
- State management using `useState`.
- Event handling and controlled input fields.
- Conditional rendering and branching logic.
- Keyword-based pattern matching.
- Context management in conversational applications.
- Building and structuring interactive frontend projects.

## 🤝 Contributing

Suggestions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement and test your changes.
4. Commit and push your changes.
5. Open a pull request describing the improvements.

## 📄 License

No license is specified here. Add a `LICENSE` file if you intend to distribute the project under an open-source license.

## 👨‍💻 Author

**Abhik Dey**

- GitHub: [@AbhikDey567](https://github.com/AbhikDey567)
- Repository: [chatbot](https://github.com/AbhikDey567/chatbot)

---

*TravelBot is an educational project demonstrating rule-based conversational logic and React state management. It is not a real ticket booking service.*
