"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import LoginModal from "@/components/auth/LoginModal";
import { useDemo } from "@/lib/DemoContext";

interface AuthContextType {
  isAuthModalOpen: boolean;
  showAuthModal: () => void;
  hideAuthModal: () => void;
  requireAuth: (callback: () => void) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const pendingActionRef = useRef<(() => void) | null>(null);
  const { isDemo, demoUser } = useDemo();

  // Execute pending action when user becomes authenticated
  useEffect(() => {
    if (isDemo && demoUser && pendingActionRef.current) {
      pendingActionRef.current();
      pendingActionRef.current = null;
    }
  }, [isDemo, demoUser]);

  const showAuthModal = () => setIsAuthModalOpen(true);
  const hideAuthModal = () => {
    setIsAuthModalOpen(false);
    pendingActionRef.current = null;
  };

  // Helper that checks if user is logged in before executing an action
  const requireAuth = (callback: () => void) => {
    if (isDemo && demoUser) {
      callback(); // User is logged in, proceed
    } else {
      pendingActionRef.current = callback;
      showAuthModal(); // User is not logged in, show modal
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthModalOpen, showAuthModal, hideAuthModal, requireAuth }}>
      {children}
      {isAuthModalOpen && <LoginModal onClose={hideAuthModal} />}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
