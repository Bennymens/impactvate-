import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Bot } from 'lucide-react';
import './ChatWidget.css';

const chatbotData = {
    greeting: {
        text: "👋 Hi! Welcome to Impactvate Solutions.\n\nWe help organizations turn ideas into measurable impact through project execution, capacity building, and impact reporting.\n\nHow can I help you today?",
        options: [
            "Tell me about yourself",
            "Tell me about your services",
            "Tell me about Impactvate Solutions",
            "How can I contact you?",
            "Frequently Asked Questions"
        ]
    },
    // Mappings for User's specified buttons
    "Tell me about yourself": {
        text: "Impactvate Solutions is a project execution and innovation consultancy focused on development, agriculture, the green economy, and youth empowerment.\n\nWe don’t just advise — we design, implement, monitor, and scale impact projects.",
        options: ["What problems do you solve?", "Who do you work with?", "What makes you different?", "Back to main menu"]
    },
    "Tell me about Impactvate Solutions": {
        text: "Impactvate Solutions is a project execution and innovation consultancy focused on development, agriculture, the green economy, and youth empowerment.\n\nWe don’t just advise — we design, implement, monitor, and scale impact projects.",
        options: ["What problems do you solve?", "Who do you work with?", "What makes you different?", "Back to main menu"]
    },
    "Tell me about your services": {
        text: "We offer four core service areas. Which would you like to explore?",
        options: ["Project Execution", "Impact Measurement & Reporting", "Consulting & Strategy", "Youth Capacity Development", "Back to main menu"]
    },
    "How can I contact you?": {
        text: "No problem 😊\n\nI’ll connect you with our team. Please choose your preferred option:",
        options: ["WhatsApp chat", "Email us", "Book a call", "Back to main menu"]
    },
    "Frequently Asked Questions": {
        text: "Here are some of our most frequently asked questions. What would you like to know?",
        options: ["What problems do you solve?", "Who do you work with?", "What makes you different?", "Do you apply for grants?", "Back to main menu"]
    },

    // Logic Nodes
    "What problems do you solve?": {
        text: "Many development and sustainability projects fail due to weak execution, poor coordination, and limited reporting.\n\nWe bridge this gap by combining strategy, field execution, impact measurement, and capacity building under one roof.",
        options: ["Who do you work with?", "What makes you different?", "Back to main menu"]
    },
    "Who do you work with?": {
        text: "We work with:\n• NGOs and international development partners\n• Donors and foundations\n• Social enterprises and startups\n• Corporate CSR and ESG teams\n• Government and public-private initiatives",
        options: ["What problems do you solve?", "What makes you different?", "Back to main menu"]
    },
    "What makes you different?": {
        text: "Our edge is execution.\n\nWe combine local expertise, strong project management, youth deployment, and data-driven reporting — ensuring ideas translate into real-world results.",
        options: ["What problems do you solve?", "Who do you work with?", "Back to main menu"]
    },
    "Our services": {
        text: "We offer four core service areas. Which would you like to explore?",
        options: ["Project Execution", "Impact Measurement & Reporting", "Consulting & Strategy", "Youth Capacity Development", "Back to main menu"]
    },
    "Project Execution": {
        text: "We manage projects end-to-end — from planning to field implementation, partner coordination, and delivery reporting.\n\nIdeal for NGOs and donors looking for reliable local execution partners.",
        options: ["Request a proposal", "See sectors we work in", "Back to main menu"]
    },
    "Impact Measurement & Reporting": {
        text: "We design Monitoring, Evaluation, and Learning (MEL) frameworks, dashboards, and donor-ready reports that track outcomes, not just activities.",
        options: ["MEL for donor-funded projects", "MEL tools & dashboards", "Back to main menu"]
    },
    "Consulting & Strategy": {
        text: "We support organizations with sustainability strategy, circular economy solutions, value-chain analysis, and go-to-market planning — with execution in mind.",
        options: ["Back to main menu"]
    },
    "Youth Capacity Development": {
        text: "We design and deliver youth training programs focused on green skills, agribusiness, digital tools, leadership, and project delivery.",
        options: ["Youth training programs", "Partner on youth projects", "Back to main menu"]
    },
    "Partner with us": {
        text: "Great! We partner with organizations in different ways. What best describes you?",
        options: ["NGO / Development Partner", "Donor / Foundation", "Corporate / CSR Team", "Social Enterprise", "Back to main menu"]
    },
    "NGO / Development Partner": {
        text: "We can support you with project implementation, field operations, community engagement, and reporting.",
        options: ["Discuss a current project", "Request a capability statement", "Schedule a call", "Back to main menu"]
    },
    "Donor / Foundation": {
        text: "We act as a local execution and monitoring partner — ensuring accountability, efficiency, and transparent reporting for funded projects.",
        options: ["Request pilot proposal", "Speak to project lead", "Back to main menu"]
    },
    "Corporate / CSR Team": {
        text: "We help design and execute CSR and ESG programs that deliver real community and environmental impact.",
        options: ["Back to main menu"]
    },
    "Social Enterprise": {
        text: "We support social enterprises with implementation partnerships, field pilots, capacity building, and impact reporting.",
        options: ["Back to main menu"]
    },
    "Funding / donor projects": {
        text: "We have experience working within donor compliance frameworks and delivering projects with clear reporting and accountability.",
        options: ["Do you apply for grants?", "Can you manage donor-funded projects?", "Back to main menu"]
    },
    "Do you apply for grants?": {
        text: "We may participate as an implementation or consortium partner in donor-funded projects.\n\nWe typically focus on delivery, field execution, and reporting, rather than acting as a grant-only organization.",
        options: ["Can you manage donor-funded projects?", "Back to main menu"]
    },
    "Can you manage donor-funded projects?": {
        text: "Yes. We have experience working within donor compliance frameworks and delivering projects with clear reporting and accountability.",
        options: ["Do you apply for grants?", "Back to main menu"]
    },
    "Youth training programs": {
        text: "We run capacity-building programs focused on employability, green skills, agribusiness, and project delivery.",
        options: ["Upcoming programs", "Partner on youth projects", "Youth enrollment", "Are the programs free?", "Back to main menu"]
    },
    "Are the programs free?": {
        text: "Some programs are donor-funded or partner-sponsored, while others may be fee-based.\n\nAvailability depends on the specific program.",
        options: ["Upcoming programs", "Youth enrollment", "Back to main menu"]
    },
    "Talk to a human": {
        text: "No problem 😊\n\nI’ll connect you with our team. Please choose your preferred option:",
        options: ["WhatsApp chat", "Email us", "Book a call", "Back to main menu"]
    },
    "WhatsApp chat": {
        text: "Opening WhatsApp chat... (Link: https://wa.me/233248535282)",
        options: ["Back to main menu"]
    },
    "Email us": {
        text: "You can email us at info@impactvate.com",
        options: ["Back to main menu"]
    },
    "Book a call": {
        text: "Schedule a time to speak with our team: (Link: Schedule a call)",
        options: ["Back to main menu"]
    },
    "Back to main menu": {
        text: "How else can I help you today?",
        options: [
            "Tell me about yourself",
            "Tell me about your services",
            "Tell me about Impactvate Solutions",
            "How can I contact you?",
            "Frequently Asked Questions"
        ]
    },
};

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [history, setHistory] = useState([
        { text: chatbotData.greeting.text, sender: 'bot' }
    ]);
    const [currentOptions, setCurrentOptions] = useState(chatbotData.greeting.options);

    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [history]);

    const toggleChat = () => setIsOpen(!isOpen);

    const handleOptionClick = (option) => {
        const userMsg = { text: option, sender: 'user' };
        let botResponse = null;

        if (chatbotData[option]) {
            botResponse = { text: chatbotData[option].text, sender: 'bot' };
            setCurrentOptions(chatbotData[option].options);
        } else {
            if (option === "WhatsApp chat") {
                window.open("https://wa.me/233248535282", "_blank");
            }
            botResponse = {
                text: "Thanks for your interest. Would you like to explore something else or head back to the main menu?",
                sender: 'bot'
            };
            setCurrentOptions(["Back to main menu", "Talk to a human"]);
        }

        setHistory(prev => [...prev, userMsg, botResponse]);
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        const userMsg = { text: message, sender: 'user' };
        setMessage('');

        const lowerMsg = message.toLowerCase();
        if (lowerMsg.includes('human') || lowerMsg.includes('person') || lowerMsg.includes('call')) {
            const botResponse = { text: chatbotData["Talk to a human"].text, sender: 'bot' };
            setHistory(prev => [...prev, userMsg, botResponse]);
            setCurrentOptions(chatbotData["Talk to a human"].options);
            return;
        }

        const fallbackResponse = {
            text: "Thanks for your question. I may not have the full answer, but I’ll make sure someone from our team follows up.\n\n🌍 Impactvate Solutions — Activating Innovation. Delivering Impact.",
            sender: 'bot'
        };

        setHistory(prev => [...prev, userMsg, fallbackResponse]);
        setCurrentOptions(["Back to main menu", "Talk to a human"]);
    };

    return (
        <div className="chat-widget-container">
            <div className={`chat-window ${isOpen ? 'active' : ''}`}>
                <div className="chat-header">
                    <div className="chat-header-left">
                        <div className="bot-icon-circle">
                            <Bot size={20} color="white" />
                        </div>
                        <span>IMPACTVATE SOLUTIONS</span>
                    </div>
                    <button className="chat-close-btn" onClick={toggleChat}>
                        <X size={20} />
                    </button>
                </div>

                <div className="chat-body">
                    {history.map((msg, index) => (
                        <div key={index} className={`chat-message ${msg.sender}-message`}>
                            {msg.sender === 'bot' && (
                                <div className="message-icon">
                                    <img src="/images/impact_logo-removebg-preview.png" alt="Bot Icon" />
                                </div>
                            )}
                            <div className="message-bubble">
                                {msg.text.split('\n').map((line, i) => (
                                    <React.Fragment key={i}>
                                        {line}
                                        <br />
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-quick-replies">
                    {currentOptions.map((option, index) => (
                        <button
                            key={index}
                            className="quick-reply-btn"
                            onClick={() => handleOptionClick(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                <form className="chat-footer" onSubmit={handleSendMessage}>
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                    <button type="submit" className="chat-send-btn">
                        Send
                    </button>
                </form>
            </div>

            <button className={`chat-toggle-btn ${isOpen ? 'hidden' : ''}`} onClick={toggleChat}>
                <div className="bot-icon-main">
                    <Bot size={28} />
                </div>
            </button>
        </div>
    );
};

export default ChatWidget;
