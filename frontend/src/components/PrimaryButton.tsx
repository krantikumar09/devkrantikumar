"use client";

import * as React from "react";
import { motion, easeInOut } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type BaseProps = {
  label: string;
  className?: string;

  /** Style controls */
  buttonBg?: string;
  buttonBorder?: string;
  textColor?: string;
  textHoverColor?: string;
  iconBg?: string;
  iconColor?: string;
};

type InternalLinkProps = {
  to: string;
  href?: never;
  external?: never;
};

type ExternalLinkProps = {
  href: string;
  external?: boolean;
  to?: never;
};

type ButtonProps = {
  to?: never;
  href?: never;
  external?: never;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

type PrimaryButtonProps = BaseProps &
  (InternalLinkProps | ExternalLinkProps | ButtonProps);

export function PrimaryButton({
  label,
  to,
  href,
  external,

  buttonBg = "bg-primary-500",
  buttonBorder = "border border-[rgba(19,21,23,0.1)]",
  textColor = "#FFFFFF",
  textHoverColor = "#FF5E00",
  iconBg = "bg-white",
  iconColor = "text-primary-500",

  className,
  ...props
}: PrimaryButtonProps) {
  const [isHovering, setIsHovering] = React.useState(false);

  const sharedProps = {
    onMouseEnter: () => setIsHovering(true),
    onMouseLeave: () => setIsHovering(false),
    whileTap: { scale: 0.96 },
    transition: { ease: easeInOut, duration: 0.25 },
    className: cn(
      "relative inline-flex h-[50px] items-center gap-[10px]",
      "ps-6 pe-14 rounded-4xl cursor-pointer overflow-hidden",
      "font-mluvka font-bold leading-[1.4em]",
      "text-[14px] md:text-[11px] lg:text-[14px]",
      buttonBg,
      buttonBorder,
      className
    ),
  };

  const Content = (
    <>
      {/* LABEL */}
      <motion.span
        initial={{ x: 0 }}
        animate={
          isHovering
            ? { translateX: 28, color: textHoverColor }
            : { translateX: 0, color: textColor }
        }
        transition={{ ease: easeInOut, duration: 0.3 }}
        className="relative z-20 inline-block"
      >
        {label}
      </motion.span>

      {/* ICON CONTAINER */}
      <motion.div
        initial={{ width: 40, paddingLeft: 0 }}
        animate={
          isHovering
            ? {
                width: "95%",
                justifyContent: "flex-start",
              }
            : {
                width: 40,
                justifyContent: "center",
              }
        }
        transition={{ ease: easeInOut, duration: 0.3 }}
        className={cn(
          "absolute top-1/2 right-1 -translate-y-1/2",
          "h-[40px] flex items-center aspect-square rounded-full",
          iconBg
        )}
      >
        <ArrowRight className={cn("size-5", iconColor, `${isHovering ? "ms-4" : "ms-0"}`)} />
      </motion.div>
    </>
  );

  /* ---------- RENDER LOGIC ---------- */

  if (href && external) {
    return (
      <motion.a
        {...sharedProps}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {Content}
      </motion.a>
    );
  }

  if (to) {
    return (
      <motion.div {...sharedProps}>
        <Link to={to} className="absolute inset-0 z-30" />
        {Content}
      </motion.div>
    );
  }

  return (
    <motion.button {...sharedProps} {...props}>
      {Content}
    </motion.button>
  );
}
