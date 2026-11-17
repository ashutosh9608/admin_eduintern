// src/context/FeedbackContext.tsx

import React, { createContext, useState, useCallback, PropsWithChildren } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from "lucide-react-native";

type FeedbackType = "success" | "error" | "warning" | "info";

interface FeedbackOptions {
  message: string;
  type?: FeedbackType;
  duration?: number;
}

interface FeedbackContextType {
  showFeedback: (options: FeedbackOptions) => void;
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showWarning: (message: string) => void;
  showInfo: (message: string) => void;
}

export const FeedbackContext = createContext<FeedbackContextType>({
  showFeedback: () => {},
  showSuccess: () => {},
  showError: () => {},
  showWarning: () => {},
  showInfo: () => {},
});

export function FeedbackProvider({ children }: PropsWithChildren) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState<FeedbackType>("info");
  const [fadeAnim] = useState(new Animated.Value(0));

  const showFeedback = useCallback(({ message, type = "info", duration = 3000 }: FeedbackOptions) => {
    setMessage(message);
    setType(type);
    setVisible(true);

    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.delay(duration),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setVisible(false);
    });
  }, [fadeAnim]);

  const showSuccess = useCallback((msg: string) => showFeedback({ message: msg, type: "success" }), [showFeedback]);
  const showError = useCallback((msg: string) => showFeedback({ message: msg, type: "error" }), [showFeedback]);
  const showWarning = useCallback((msg: string) => showFeedback({ message: msg, type: "warning" }), [showFeedback]);
  const showInfo = useCallback((msg: string) => showFeedback({ message: msg, type: "info" }), [showFeedback]);

  const getBackgroundColor = () => {
    switch (type) {
      case "success": return "#065F46";
      case "error": return "#991B1B";
      case "warning": return "#92400E";
      case "info": default: return "#1E293B";
    }
  };

  const getIcon = () => {
    switch (type) {
      case "success": return <CheckCircle2 size={20} color="#FFFFFF" />;
      case "error": return <AlertCircle size={20} color="#FFFFFF" />;
      case "warning": return <AlertTriangle size={20} color="#FFFFFF" />;
      case "info": default: return <Info size={20} color="#FFFFFF" />;
    }
  };

  return (
    <FeedbackContext.Provider
      value={{
        showFeedback,
        showSuccess,
        showError,
        showWarning,
        showInfo,
      }}
    >
      {children}
      {visible && (
        <Animated.View
          style={[
            styles.toastContainer,
            {
              backgroundColor: getBackgroundColor(),
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          {getIcon()}
          <Text style={styles.toastText} numberOfLines={3}>{message}</Text>
        </Animated.View>
      )}
    </FeedbackContext.Provider>
  );
}

const styles = StyleSheet.create({
  toastContainer: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 9999,
  },
  toastText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});

