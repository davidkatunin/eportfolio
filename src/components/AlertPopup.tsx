"use client";

import { motion } from "motion/react";
import { LuCircleCheck, LuCircleX, LuX } from "react-icons/lu";
import { useState, useEffect } from "react";

type AlertPopupProps = {
  open: boolean;
  variant?: "success" | "error";
  title: string;
  description: string;
  onClose?: () => void;
  autoCloseDuration?: number;
};

export function AlertPopup({
  open,
  variant = "success",
  title,
  description,
  onClose,
  autoCloseDuration = 10000,
}: AlertPopupProps) {
  const [isVisible, setIsVisible] = useState(open);

  useEffect(() => {
    setIsVisible(open);
    if (open && autoCloseDuration) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, autoCloseDuration);
      return () => clearTimeout(timer);
    }
  }, [open, autoCloseDuration, onClose]);

  if (!isVisible) return null;

  const isSuccess = variant === "success";
  const borderColor = isSuccess ? "#3ddc84" : "#ff006e";
  const Icon = isSuccess ? LuCircleCheck : LuCircleX;

  return (
    <div className="fixed bottom-6 right-6 p-0 pointer-events-none z-50">
      <motion.div
          className="relative p-6 pointer-events-auto"
          style={{
            background: "#0a0e27",
            border: `2px solid ${borderColor}`,
            overflow: "hidden",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to right, ${borderColor}33, transparent)`,
            }}
          ></div>
          <div className="relative flex items-start gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <Icon
                className="w-6 h-6 flex-shrink-0"
                style={{
                  color: borderColor,
                  filter: `drop-shadow(0 0 8px ${borderColor}cc)`,
                }}
              />
            </motion.div>
            <div className="flex-1">
              <h4 className="text-white mb-1 tracking-wide">{title}</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                {description}
              </p>
            </div>
            <motion.button
              className="text-gray-400 hover:text-white transition-colors p-1 flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setIsVisible(false);
                onClose?.();
              }}
            >
              <LuX className="w-5 h-5" />
            </motion.button>
          </div>
          <div
            className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2"
            style={{ borderColor }}
          ></div>
          <div
            className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2"
            style={{ borderColor }}
          ></div>
          <div
            className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2"
            style={{ borderColor }}
          ></div>
          <div
            className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2"
            style={{ borderColor }}
          ></div>
          {!isSuccess && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `${borderColor}1a`,
              }}
              animate={{
                opacity: [0, 0.3, 0, 0.2, 0],
              }}
              transition={{
                duration: 0.3,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            ></motion.div>
          )}
        </motion.div>
    </div>
  );
}
