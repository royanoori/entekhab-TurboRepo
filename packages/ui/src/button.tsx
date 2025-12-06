"use client";

import { ReactNode } from "react";
import { Button as MuiButton } from "@mui/material";

type MuiButtonColor =
  | "primary"
  | "secondary"
  | "error"
  | "info"
  | "success"
  | "warning";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  colorButton?: MuiButtonColor; // تایپ امن
}

export const Button = ({
  children,
  className,
  colorButton = "primary",
}: ButtonProps) => {
  return (
    <MuiButton
      className={className}
      onClick={() => alert(`Hello from your ${colorButton} app!`)}
      variant="contained"
      color={colorButton}
    >
      {children}
    </MuiButton>
  );
};
