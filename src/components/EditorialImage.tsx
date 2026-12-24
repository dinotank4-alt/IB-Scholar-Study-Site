import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function EditorialImage({ src, alt, caption, className = '' }: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-indigo-50/70 border border-indigo-200 text-indigo-700 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-7 h-7 mb-2 text-indigo-600" strokeWidth={1.75} />
        <p className="text-xs font-bold text-slate-800 text-center max-w-xs">{caption || alt}</p>
      </div>
    );
  }

  return (
    <figure className={`relative overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent px-4 pb-3 pt-8 text-xs text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
