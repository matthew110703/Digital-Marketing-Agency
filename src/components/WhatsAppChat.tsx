import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = "1234567890"; // Replace with actual WhatsApp number

  const openWhatsApp = () => {
    const message = "Hi! I'm interested in your digital marketing services. Can you help me?";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* WhatsApp Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 bg-white rounded-lg shadow-2xl border border-gray-200 w-80">
          <div className="bg-green-500 text-white p-4 rounded-t-lg">
            <h3 className="font-semibold">Chat with us!</h3>
            <p className="text-sm text-green-100">We typically reply instantly</p>
          </div>
          <div className="p-4">
            <div className="bg-gray-100 p-3 rounded-lg mb-4">
              <p className="text-sm text-gray-700">
                👋 Hi there! How can we help you grow your business today?
              </p>
            </div>
            <button
              onClick={openWhatsApp}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors duration-300"
            >
              Start WhatsApp Chat
            </button>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Click to continue the conversation on WhatsApp
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppChat;