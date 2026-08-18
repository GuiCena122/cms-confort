"use client";

import { useRouter } from "next/navigation";

interface PageHeaderProps {
  title: string;
  showBack?: boolean;
}

export default function PageHeader({ title, showBack = false }: PageHeaderProps) {
  const router = useRouter();

  return (
    <header className="lg:hidden sticky top-0 z-40 bg-surface-white/90 backdrop-blur-md border-b border-black/5">
      <div className="flex items-center h-14 max-w-lg mx-auto px-4 relative">
        {showBack && (
          <button
            onClick={() => router.back()}
            className="absolute left-4 touch-target flex items-center justify-center text-navy hover:text-gold transition-colors rounded-full"
            aria-label="Retour"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}
        <h1 className="text-base font-semibold text-navy truncate w-full text-center">
          {title}
        </h1>
      </div>
    </header>
  );
}
