"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      toast.success("Message sent! We'll get back to you soon.");
      setMessage("");
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center z-40"
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-80 bg-white dark:bg-secondary-900 rounded-2xl shadow-2xl z-40 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-accent-500 text-white p-4">
              <h3 className="font-semibold">Chat with us</h3>
              <p className="text-sm text-white/80">We typically reply within minutes</p>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 h-64 flex flex-col justify-center items-center text-center">
              <MessageCircle size={48} className="text-primary-600 mb-3 opacity-50" />
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                Send us a message and we'll respond as soon as possible!
              </p>
            </div>

            {/* Input Area */}
            <div className="border-t border-secondary-200 dark:border-secondary-800 p-4 space-y-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="w-full bg-secondary-100 dark:bg-secondary-800 border-0 text-secondary-950 dark:text-white placeholder-secondary-500 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-600"
              />
              <button
                onClick={handleSend}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
