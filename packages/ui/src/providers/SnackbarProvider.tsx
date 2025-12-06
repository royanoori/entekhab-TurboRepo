"use client";

import React, { createContext, useContext, ReactNode, useState } from "react";
import {
  Snackbar,
  Alert,
  IconButton,
  Slide,
  SlideProps,
  SnackbarCloseReason,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

type SnackbarMessage = {
  id: number;
  message: string;
  severity: "error" | "success" | "info" | "warning";
  open: boolean;
};

type SnackbarContextType = {
  showMessage: (
    message: string,
    severity?: "error" | "success" | "info" | "warning"
  ) => void;
};

const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined
);

export const useSnackbar = () => {
  const ctx = useContext(SnackbarContext);
  if (!ctx)
    throw new Error("useSnackbar باید داخل SnackbarProvider استفاده شود");
  return ctx;
};

const TransitionUp = (props: SlideProps) => (
  <Slide {...props} direction="down" />
);

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<SnackbarMessage[]>([]);

  const showMessage = (
    message: string,
    severity: "error" | "success" | "info" | "warning" = "info"
  ) => {
    const id = new Date().getTime() + Math.random();
    setMessages((prev) => [...prev, { id, message, severity, open: true }]);
  };

  const handleClose =
    (id: number) =>
    (
      event: Event | React.SyntheticEvent<any, Event>,
      reason?: SnackbarCloseReason
    ) => {
      if (reason === "clickaway") return;
      setMessages((prev) =>
        prev.map((msg) => (msg.id === id ? { ...msg, open: false } : msg))
      );
    };

  const handleExited = (id: number) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  return (
    <SnackbarContext.Provider value={{ showMessage }}>
      {children}

      {messages.map((msg, index) => (
        <Snackbar
          key={msg.id}
          open={msg.open}
          autoHideDuration={5000}
          onClose={handleClose(msg.id)}
          TransitionComponent={TransitionUp}
          TransitionProps={{ onExited: () => handleExited(msg.id) }}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          sx={{ mt: `${index * 70}px`, direction: "rtl" }}
        >
          <Alert
            severity={msg.severity}
            variant="filled"
            action={
              <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleClose(msg.id)}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            }
          >
            {msg.message}
          </Alert>
        </Snackbar>
      ))}
    </SnackbarContext.Provider>
  );
};
