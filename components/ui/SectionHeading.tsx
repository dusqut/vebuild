import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'start' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  theme = 'light',
  as = 'h2',
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'max-w-3xl',
        isCentered ? 'mx-auto text-center' : 'text-start',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-3 text-xs font-semibold uppercase tracking-[0.14em]',
            isDark ? 'text-teal-300' : 'text-blue-700'
          )}
        >
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={cn(
          'font-bold tracking-tight',
          as === 'h1'
            ? 'text-3xl leading-tight sm:text-4xl lg:text-5xl'
            : 'text-2xl leading-tight sm:text-3xl lg:text-[2.15rem]',
          isDark ? 'text-white' : 'text-slate-900'
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            isDark ? 'text-slate-300' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
