"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookie-consent");
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40"
        >
          <div className="glass m-4 rounded-xl p-6 max-w-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-secondary-950 dark:text-white mb-2">
                  Cookie Consent
                </h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  We use cookies to enhance your experience. By continuing to browse, you agree to our use of cookies. Read our{" "}
                  <a href="/privacy" className="text-primary-600 hover:text-primary-700 underline">
                    Privacy Policy
                  </a>{" "}
                  to learn more.
                </p>
              </div>
              <button
                onClick={handleDecline}
                className="text-secondary-600 dark:text-secondary-400 hover:text-secondary-950 dark:hover:text-white mt-1 flex-shrink-0"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex items-center gap-3 mt-4 flex-wrap">
              <button
                onClick={handleAccept}
                className="btn-primary"
              >
                Accept All
              </button>
              <button
                onClick={handleDecline}
                className="btn-outline"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
