import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'The Beam Of Hope Sr. Sec. School',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2557] via-[#16316e] to-[#0A1A3F] p-6 text-center text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#F59E0B]">
          <GraduationCap className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold tracking-tight">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-white/70">Punhana, District Nuh, Haryana</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
