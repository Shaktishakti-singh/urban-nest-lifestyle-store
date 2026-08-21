import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hi! Welcome to UrbanNest. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const webhookUrl = import.meta.env.VITE_N8N_CHATBOT_WEBHOOK_URL;

    if (!webhookUrl) {
      // Simulate n8n response if not configured
      setTimeout(() => {
        setMessages(prev => [
          ...prev, 
          { id: Date.now(), type: 'bot', text: 'Thank you for your message! This is a demo response as the n8n chatbot webhook is not yet configured.' }
        ]);
        setIsLoading(false);
      }, 1500);
      return;
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text })
      });

      if (response.ok) {
        const data = await response.json();
        const replyText = data.reply || data.output || data.message || "I've received your message.";
        setMessages(prev => [...prev, { id: Date.now(), type: 'bot', text: replyText }]);
      } else {
        throw new Error('Network response was not ok');
      }
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [
        ...prev, 
        { id: Date.now(), type: 'bot', text: 'Sorry, I am having trouble connecting right now. Please try again later or visit our Contact page.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        className={`chatbot-toggle ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label="Open chat"
      >
        <MessageSquare size={24} />
      </button>

      <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-header-title">
            <Bot size={20} />
            <h3>UrbanNest Assistant</h3>
          </div>
          <button onClick={() => setIsOpen(false)} aria-label="Close chat" className="chatbot-close">
            <X size={20} />
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-row ${msg.type === 'user' ? 'user' : 'bot'}`}>
              <div className="message-bubble">
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message-row bot">
              <div className="message-bubble loading-bubble">
                <Loader2 size={16} className="spinner" />
                <span>Typing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question here..."
            disabled={isLoading}
          />
          <button type="submit" disabled={!input.trim() || isLoading} className="send-btn">
            <Send size={18} />
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;
