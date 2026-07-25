import React from "react";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const base =
"inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "bg-forest-600 text-white hover:bg-forest-700",
  secondary: "bg-lime-400 text-forest-800 hover:bg-lime-500",
  outline: "border border-forest-300 text-forest-700 hover:bg-forest-50",
  ghost: "text-forest-700 hover:bg-forest-50",
  danger: "bg-amber-warm text-white hover:brightness-95"
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-3 py-1.5",
  md: "text-sm px-4 py-2.5",
  lg: "text-base px-6 py-3"
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = CommonProps &
React.ButtonHTMLAttributes<HTMLButtonElement> & {as?: "button";};
type AnchorProps = CommonProps & {as: "a";href: string;} & React.AnchorHTMLAttributes<HTMLAnchorElement>;
type LinkProps = CommonProps & {as: "link";to: string;};

export function Button(props: ButtonProps | AnchorProps | LinkProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const cls = twMerge(base, variants[variant], sizes[size], className);

  if (props.as === "a") {
    const { as, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    return (
      <a className={cls} {...rest}>
        {children}
      </a>);

  }
  if (props.as === "link") {
    const { as, to, variant: _v, size: _s, className: _c, children: _ch } = props;
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>);

  }
  const { as, variant: _v, size: _s, className: _c, children: _ch, ...rest } =
  props as ButtonProps;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>);

}