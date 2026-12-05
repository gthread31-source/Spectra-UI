import { forwardRef, type ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

export interface BeamButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>{
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
}

export const BeamButton = forwardRef<HTMLButtonElement, BeamButtonProps>(
  ({ variant = "primary", size = "md", className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={[styles.button, styles[variant], styles[size], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  )
);

Button.displayName = "BeamButton";
