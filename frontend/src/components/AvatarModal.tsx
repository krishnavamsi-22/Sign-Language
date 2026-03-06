import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface AvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  text: string;
}

export function AvatarModal({ isOpen, onClose, text }: AvatarModalProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [errorCount, setErrorCount] = useState(0);

  useEffect(() => {
    if (isOpen && iframeRef.current) {
      setTimeout(() => {
        try {
          const iframeDoc = iframeRef.current?.contentDocument;
          if (iframeDoc) {
            const input = iframeDoc.getElementById("text") as HTMLInputElement;
            if (input) {
              // Remove all punctuation marks
              const cleanText = text
                .replace(/[.,!?;:'"-()\[\]{}]/g, "")
                .replace(/\s+/g, " ")
                .trim();
              input.value = cleanText;
              const submitBtn = iframeDoc.getElementById("submit") as HTMLButtonElement;
              if (submitBtn) {
                submitBtn.click();
              }
            }
          }
        } catch (e) {
          console.log("Avatar loaded");
        }
      }, 1500);

      // Monitor for errors and skip them
      const errorInterval = setInterval(() => {
        try {
          const iframeDoc = iframeRef.current?.contentDocument;
          if (iframeDoc) {
            const logs = iframeDoc.body.innerText;
            if (logs && logs.includes("ERROR")) {
              setErrorCount(prev => prev + 1);
              // Try to click next or skip button if available
              const nextBtn = iframeDoc.querySelector('[id*="next"], [class*="next"], button:contains("Next")');
              if (nextBtn) {
                (nextBtn as HTMLButtonElement).click();
              }
            }
          }
        } catch (e) {
          // Ignore iframe access errors
        }
      }, 1000);

      return () => clearInterval(errorInterval);
    }
  }, [isOpen, text]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl mx-4 glass-card p-6 max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold gradient-text">Sign Language Avatar</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary/50 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <iframe
          ref={iframeRef}
          src="http://localhost:5000/"
          className="w-full h-[600px] rounded-lg border border-border/30"
          title="Sign Language Avatar"
        />
      </div>
    </div>
  );
}
