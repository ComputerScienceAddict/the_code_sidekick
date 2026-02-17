import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link";
  size?: "sm" | "default" | "lg";
  asChild?: boolean;
}

const buttonVariants = {
  variant: {
    default:
      "bg-[#171717] text-white hover:bg-[#2d2d2d] active:bg-[#0a0a0a]",
    outline:
      "border border-[#d2d2d7] bg-transparent text-[#1d1d1f] hover:bg-[#f5f5f7] active:bg-[#ebebed]",
    ghost: "text-[#1d1d1f] hover:bg-[#f5f5f7] active:bg-[#ebebed]",
    link: "text-[#171717] hover:underline underline-offset-4",
  },
  size: {
    sm: "h-8 px-3 text-sm rounded-lg",
    default: "h-10 px-5 text-[15px] rounded-lg",
    lg: "h-11 px-6 text-[15px] rounded-lg",
  },
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${buttonVariants.variant[variant]} ${buttonVariants.size[size]} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
