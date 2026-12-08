import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Coffee } from 'lucide-react';

export const HAVEN_EASE = [0.2, 0.8, 0.2, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  distance = 40,
  duration = 0.9,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: HAVEN_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  index: number;
  className?: string;
}

export function StaggerItem({ children, index, className = '' }: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.09, 0.45),
        ease: HAVEN_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  placeholderSlot?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Sazz Cafe',
  loading = 'lazy',
  placeholderSlot,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        data-placeholder-slot={placeholderSlot}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6EDE4] to-[#EFDACC] text-[#6E5649] p-6 text-center ${className}`}
      >
        <Coffee className="w-7 h-7 mb-2 text-[#C1643B]" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-[#2B1A12]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      data-placeholder-slot={placeholderSlot}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function LineArtCup({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M28 18C26 13 31 9 28 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="animate-draw"
      />
      <path
        d="M42 16C40 11 45 7 42 2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="animate-draw"
      />
      <path
        d="M56 18C54 13 59 9 56 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="animate-draw"
      />
      <path
        d="M16 26H64V42C64 53.0457 55.0457 62 44 62H36C24.9543 62 16 53.0457 16 42V26Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-draw"
      />
      <path
        d="M64 31H69C74.5228 31 79 35.4772 79 41C79 46.5228 74.5228 51 69 51H63"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="animate-draw"
      />
      <path
        d="M10 66H70"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="animate-draw"
      />
    </svg>
  );
}

export function LineArtUnderline({ className = 'w-44 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 13.5C58 4.5 148 3 217 11.5"
        stroke="#C1643B"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="animate-draw"
      />
    </svg>
  );
}
