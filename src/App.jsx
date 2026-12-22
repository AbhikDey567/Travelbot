import React, { useState, useEffect, useRef } from "react";
import botImage from "./assets/botImage.jpg";
import travelImage from "./assets/travel.jpg";
import "./App.css";

// Predefined conversational rules
const rules = [
  {
    keywords: ["refund", "refunds"],
    response:
      "Refunds depend on your travel provider's cancellation policy.",
  },
  {
    keywords: ["price", "fare", "fares", "cost"],
    response:
      "Ticket prices depend on your destination, travel date and transport type.",
  },
  {
    keywords: ["luggage", "baggage"],
    response:
      "Luggage allowances depend on your transport provider.",
  },
  {
    keywords: ["payment", "pay"],
    response:
      "Most travel platforms accept UPI, cards and net banking.",
  },
  {
    keywords: ["help", "support"],
    response:
      "I can help you book tickets, check fares and cancel bookings.",
  },
  {
    keywords: ["hello", "hi", "hey"],
    response:
      "Hello! Welcome to TravelBot. How can I help you?",
  },
  {
    keywords: ["thanks", "thank you"],
    response: "You're welcome! Happy to help. 😊",
  },
  {
    keywords: ["bye", "goodbye"],
    response: "Goodbye! Have a safe journey. 👋",
  },
];

// Initial booking context
const initialContext = {
  stage: "idle",
  transport: "",
  destination: "",
  date: "",
};

const initialMessages = [
  {
    sender: "bot",
    text: "Hello!  I'm TravelBot, your travel assistant. How can I help you today?",
  },
];

const transportModes = ["train", "bus", "flight"];

// Normalize user input
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Match complete words or phrases
function matches(text, keywords) {
  return keywords.some((keyword) =>
    ` ${text} `.includes(` ${keyword} `)
  );
}

// Validate travel date
function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00`);

  if (isNaN(date.getTime())) return false;

  const [year, month, day] = value.split("-").map(Number);

  if (
    date.getFullYear() !== year ||
    date.getMonth() + 1 !== month ||
    date.getDate() !== day
  ) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return date >= today;
}

// Return the prompt for the current booking stage
function getStagePrompt(context) {
  switch (context.stage) {
    case "transport":
      return "Please choose train, bus or flight.";

    case "destination":
      return "Where would you like to travel?";

    case "date":
      return "Enter your travel date (YYYY-MM-DD).";

    case "confirm":
      return "Would you like to confirm your booking? (yes/no)";

    default:
      return "";
  }
}

// Core rule-based decision engine
function getBotResponse(input, context) {
  const text = normalize(input);
  const original = input.trim();

  const transport = transportModes.find((mode) =>
    matches(text, [mode])
  );

  // Rule 1: Global cancellation
  if (
    ["cancel", "cancel booking", "stop", "start over"]
      .includes(text)
  ) {
    return {
      response:
        context.stage === "idle"
          ? "There is no active booking to cancel."
          : "Booking cancelled. You can start over anytime.",
      nextContext: { ...initialContext },
    };
  }

  // Rule 2: General informational queries
  // Preserve booking context during these queries
  const informationalRule = rules
    .slice(0, 5)
    .find((rule) => matches(text, rule.keywords));

  if (informationalRule) {
    const prompt = getStagePrompt(context);

    return {
      response:
        informationalRule.response +
        (prompt ? `\n\n${prompt}` : ""),
      nextContext: context,
    };
  }

  // Rule 3: Handle the current conversation stage
  switch (context.stage) {
    // No active booking
    case "idle": {
      // Transport directly specified
      if (transport) {
        return {
          response:
            `Great! You chose ${transport}. ` +
            "Where would you like to travel?",
          nextContext: {
            ...initialContext,
            transport,
            stage: "destination",
          },
        };
      }

      // Start a booking
      if (
        matches(text, [
          "book",
          "booking",
          "ticket",
          "reserve",
        ])
      ) {
        return {
          response:
            "Which mode of transport would you prefer: train, bus or flight?",
          nextContext: {
            ...initialContext,
            stage: "transport",
          },
        };
      }

      break;
    }

    // Collect transport type
    case "transport": {
      if (!transport) {
        return {
          response:
            "Please choose a valid transport type: train, bus or flight.",
          nextContext: context,
        };
      }

      return {
        response:
          `Great! You chose ${transport}. ` +
          "Where would you like to travel?",
        nextContext: {
          ...context,
          transport,
          stage: "destination",
        },
      };
    }

    // Collect destination
    case "destination": {
      if (!/\p{L}/u.test(original)) {
        return {
          response: "Please enter a valid destination name.",
          nextContext: context,
        };
      }

      return {
        response:
          `Got it! Your destination is ${original}. ` +
          "Please enter your travel date (YYYY-MM-DD).",
        nextContext: {
          ...context,
          destination: original,
          stage: "date",
        },
      };
    }

    // Collect and validate travel date
    case "date": {
      if (!isValidDate(original)) {
        return {
          response:
            "Please enter a valid date in YYYY-MM-DD format. The date cannot be in the past.",
          nextContext: context,
        };
      }

      return {
        response:
          `Here is your booking summary:\n\n` +
          `🚆 Transport: ${context.transport}\n` +
          `📍 Destination: ${context.destination}\n` +
          `📅 Date: ${original}\n\n` +
          `Would you like to confirm your booking? (yes/no)`,
        nextContext: {
          ...context,
          date: original,
          stage: "confirm",
        },
      };
    }

    // Confirm or reject booking
    case "confirm": {
      if (["yes", "confirm", "sure"].includes(text)) {
        return {
          response:
            `🎉 Your demo booking is confirmed!\n\n` +
            `Transport: ${context.transport}\n` +
            `Destination: ${context.destination}\n` +
            `Travel date: ${context.date}\n\n` +
            `Thank you for choosing TravelBot!`,
          nextContext: { ...initialContext },
        };
      }

      if (["no", "reject"].includes(text)) {
        return {
          response:
            "Booking cancelled. You can start a new booking anytime.",
          nextContext: { ...initialContext },
        };
      }

      return {
        response: "Please reply with yes or no.",
        nextContext: context,
      };
    }

    default:
      break;
  }

  // Rule 4: Conventional keyword matching
  const matchedRule = rules.find((rule) =>
    matches(text, rule.keywords)
  );

  // Rule 5: Default fallback
  return {
    response: matchedRule
      ? matchedRule.response
      : "Sorry, I didn't understand that. Try asking about ticket booking, fares or travel options.",
    nextContext: context,
  };
}


function App() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [context, setContext] = useState(initialContext);

  // Controls chatbot visibility
  const [isOpen, setIsOpen] = useState(false);

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to latest message
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages, isOpen]);

  // Focus input when chatbot opens
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Send message and update context
  const handleSend = () => {
    const text = input.trim();

    if (!text) return;

    const result = getBotResponse(text, context);

    setMessages((prev) => [
      ...prev,
      { sender: "user", text },
      { sender: "bot", text: result.response },
    ]);

    setContext(result.nextContext);
    setInput("");
    inputRef.current?.focus();
  };

  // Reset conversation
  const resetChat = () => {
    setMessages(initialMessages);
    setContext({ ...initialContext });
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <main className="app">

      {/* Optional landing page */}
      <div className="landing">

        {/* Left section */}
        <div className="landing-content">
          <h1>Where to next?</h1>
          <p>Your journey starts here.</p>
        </div>

        {/* Right section - Image card */}
        <div className="landing-card">
          <img
            src={travelImage}
            alt="Travel destination"
            className="landing-image"
          />
        </div>

      </div>

      {/* Floating chatbot window */}
      {isOpen && (
        <section
          className="chat-container"
          aria-label="TravelBot chat"
        >

          {/* Header */}
          <header className="chat-header">
            <div className="bot-avatar">
              <BotIcon />
            </div>

            <div className="header-info">
              <h2>TravelBot</h2>
              <p>
                <span className="status-dot"></span>
                Online
              </p>
            </div>

            <button
              className="icon-button"
              onClick={resetChat}
              title="Reset conversation"
              aria-label="Reset conversation"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 1 1 9 9" />
                <path d="M3 3v9h9" />
              </svg>
            </button>

            <button
              className="icon-button"
              onClick={() => setIsOpen(false)}
              title="Close chat"
              aria-label="Close chat"
            >
              <CloseIcon />
            </button>
          </header>

          {/* Messages */}
          <div className="chat-box" role="log">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`message-row ${message.sender}`}
              >
                <div className={`message ${message.sender}`}>
                  {message.text}
                </div>
              </div>
            ))}

            <div ref={chatEndRef} />
          </div>

          {/* Message input */}
          <form
            className="input-container"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Message..."
              aria-label="Message"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              type="submit"
              className="send-button"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Floating chatbot launcher */}
      <button
        className="chat-launcher"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        aria-expanded={isOpen}
      >
        {isOpen ? <CloseIcon /> : <BotIcon />}
      </button>
    </main>
  );
}

// Reusable chatbot logo
function BotIcon() {
  return (
    <img
      src={botImage}
      alt="TravelBot"
      className="bot-image"
    />

  );
}

// Reusable close icon
function CloseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export default App;



