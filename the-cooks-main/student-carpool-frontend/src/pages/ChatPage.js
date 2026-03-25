import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { chatAPI } from '../services/api';
import Loader from '../components/Common/Loader';
import '../styles/pages/ChatPage.css';

const ChatPage = () => {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { socket, connected, emitEvent, onEvent } = useSocket();
  
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchMessages();
    
    if (connected && socket) {
      // Join ride chat room
      emitEvent('join-ride-chat', { rideId });
      
      // Listen for new messages
      const unsubscribe = onEvent('new-message', (message) => {
        setMessages(prev => [...prev, message]);
      });

      return () => {
        if (unsubscribe) unsubscribe();
        emitEvent('leave-ride-chat', { rideId });
      };
    }
  }, [rideId, connected, socket]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await chatAPI.getMessages(rideId);
      setMessages(response.data.messages || []);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!newMessage.trim()) return;

    setSending(true);
    
    try {
      const messageData = {
        text: newMessage.trim(),
        rideId,
      };

      if (connected) {
        // Send via socket for real-time
        emitEvent('send-message', messageData);
      } else {
        // Fallback to API
        await chatAPI.sendMessage(rideId, messageData);
      }

      setNewMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return <Loader message="Loading chat..." />;
  }

  return (
    <div className="chat-page">
      <div className="chat-container">
        <div className="chat-header">
          <button onClick={() => navigate(-1)} className="back-button">
            ← Back
          </button>
          <div className="chat-info">
            <h2>Ride Chat</h2>
            <span className={`connection-status ${connected ? 'connected' : 'disconnected'}`}>
              {connected ? '🟢 Connected' : '🔴 Disconnected'}
            </span>
          </div>
        </div>

        <div className="chat-messages">
          {messages.length > 0 ? (
            messages.map((message, index) => {
              const isOwnMessage = message.sender?._id === user?._id;
              
              return (
                <div 
                  key={message._id || index} 
                  className={`message ${isOwnMessage ? 'own-message' : 'other-message'}`}
                >
                  {!isOwnMessage && (
                    <div className="message-avatar">
                      {message.sender?.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="message-content">
                    {!isOwnMessage && (
                      <span className="message-sender">{message.sender?.name}</span>
                    )}
                    <div className="message-bubble">
                      <p>{message.text}</p>
                      <span className="message-time">
                        {formatTime(message.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="empty-chat">
              <p>No messages yet. Start the conversation!</p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="chat-input-form">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="chat-input"
            disabled={sending}
          />
          <button 
            type="submit" 
            className="chat-send-button"
            disabled={sending || !newMessage.trim()}
          >
            {sending ? '⏳' : '➤'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;
