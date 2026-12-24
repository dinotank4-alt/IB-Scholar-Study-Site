import React, { useEffect, useState } from 'react';
import {
  AVATAR_COLORS,
  type AvatarColorId,
  type AvatarIconId,
} from '../lib/customization';
import {
  PFP_RING_OPTIONS,
  type ProfilePictureAdjustments,
} from '../lib/profilePhoto';

type ProfileAvatarProps = {
  icon: AvatarIconId;
  color: AvatarColorId;
  displayName?: string;
  photoUrl?: string | null;
  adjustments?: Partial<ProfilePictureAdjustments>;
  shape?: 'rounded' | 'circle';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
};

const SIZE_MAP: Record<
  NonNullable<ProfileAvatarProps['size']>,
  { box: string; radius: string; svg: string; text: string }
> = {
  xs: { box: 'w-7 h-7', radius: 'rounded-lg', svg: 'w-4 h-4', text: 'text-[11px]' },
  sm: { box: 'w-9 h-9', radius: 'rounded-xl', svg: 'w-5 h-5', text: 'text-xs' },
  md: { box: 'w-11 h-11', radius: 'rounded-2xl', svg: 'w-6 h-6', text: 'text-sm' },
  lg: { box: 'w-14 h-14', radius: 'rounded-2xl', svg: 'w-8 h-8', text: 'text-lg' },
  xl: {
    box: 'w-16 h-16 sm:w-20 sm:h-20',
    radius: 'rounded-2xl',
    svg: 'w-9 h-9 sm:w-11 sm:h-11',
    text: 'text-xl sm:text-2xl',
  },
};

function getInitials(name?: string): string {
  const clean = (name || 'IB').trim();
  if (!clean) return 'IB';
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

function PixelGlyph({ icon, className }: { icon: AvatarIconId; className: string }) {
  switch (icon) {
    case 'star':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="2" height="2" />
          <rect x="4" y="3" width="4" height="2" />
          <rect x="1" y="4" width="10" height="2" />
          <rect x="2" y="6" width="8" height="2" />
          <rect x="3" y="8" width="2" height="2" />
          <rect x="7" y="8" width="2" height="2" />
          <rect x="2" y="10" width="2" height="1" />
          <rect x="8" y="10" width="2" height="1" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="2" width="4" height="7" />
          <rect x="7" y="2" width="4" height="7" />
          <rect x="5" y="3" width="2" height="7" opacity="0.75" />
          <rect x="2" y="9" width="3" height="1" />
          <rect x="7" y="9" width="3" height="1" />
          <rect x="2" y="4" width="2" height="1" fill="rgba(15,23,42,0.28)" />
          <rect x="8" y="4" width="2" height="1" fill="rgba(15,23,42,0.28)" />
          <rect x="2" y="6" width="2" height="1" fill="rgba(15,23,42,0.28)" />
          <rect x="8" y="6" width="2" height="1" fill="rgba(15,23,42,0.28)" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="1" width="4" height="1" />
          <rect x="5" y="2" width="2" height="3" />
          <rect x="4" y="5" width="4" height="1" />
          <rect x="3" y="6" width="6" height="2" />
          <rect x="2" y="8" width="8" height="3" />
          <rect x="4" y="8" width="1" height="1" fill="rgba(15,23,42,0.25)" />
          <rect x="7" y="9" width="1" height="1" fill="rgba(15,23,42,0.25)" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="1" width="4" height="1" />
          <rect x="2" y="2" width="8" height="2" />
          <rect x="1" y="4" width="10" height="4" />
          <rect x="2" y="8" width="8" height="2" />
          <rect x="4" y="10" width="4" height="1" />
          <rect x="3" y="4" width="2" height="2" fill="rgba(15,23,42,0.26)" />
          <rect x="7" y="3" width="2" height="3" fill="rgba(15,23,42,0.26)" />
          <rect x="5" y="7" width="3" height="2" fill="rgba(15,23,42,0.26)" />
        </svg>
      );
    case 'sprout':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="3" height="2" />
          <rect x="3" y="4" width="3" height="1" />
          <rect x="7" y="3" width="3" height="2" />
          <rect x="6" y="5" width="3" height="1" />
          <rect x="5" y="4" width="2" height="6" />
          <rect x="3" y="10" width="6" height="1" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="3" height="1" />
          <rect x="3" y="2" width="3" height="2" />
          <rect x="2" y="4" width="3" height="4" />
          <rect x="3" y="8" width="3" height="2" />
          <rect x="5" y="9" width="4" height="2" />
          <rect x="8" y="8" width="2" height="1" />
          <rect x="8" y="3" width="1" height="1" opacity="0.85" />
          <rect x="9" y="5" width="1" height="1" opacity="0.85" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="1" y="3" width="2" height="6" />
          <rect x="5" y="2" width="2" height="7" />
          <rect x="9" y="3" width="2" height="6" />
          <rect x="3" y="5" width="2" height="4" />
          <rect x="7" y="5" width="2" height="4" />
          <rect x="2" y="9" width="8" height="2" />
          <rect x="5" y="7" width="2" height="1" fill="rgba(15,23,42,0.25)" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="2" height="2" />
          <rect x="4" y="3" width="4" height="2" />
          <rect x="1" y="5" width="10" height="2" />
          <rect x="4" y="7" width="4" height="2" />
          <rect x="5" y="9" width="2" height="2" />
          <rect x="5" y="5" width="2" height="2" fill="rgba(15,23,42,0.28)" />
        </svg>
      );
    case 'palette':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="2" width="6" height="1" />
          <rect x="2" y="3" width="8" height="2" />
          <rect x="1" y="5" width="10" height="3" />
          <rect x="2" y="8" width="6" height="2" />
          <rect x="4" y="4" width="1" height="1" fill="rgba(15,23,42,0.32)" />
          <rect x="7" y="4" width="1" height="1" fill="rgba(15,23,42,0.32)" />
          <rect x="3" y="6" width="1" height="1" fill="rgba(15,23,42,0.32)" />
          <rect x="8" y="6" width="1" height="1" fill="rgba(15,23,42,0.32)" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="2" height="1" />
          <rect x="4" y="2" width="4" height="2" />
          <rect x="3" y="4" width="6" height="4" />
          <rect x="2" y="6" width="1" height="3" />
          <rect x="9" y="6" width="1" height="3" />
          <rect x="4" y="8" width="4" height="1" />
          <rect x="5" y="9" width="2" height="2" opacity="0.8" />
          <rect x="5" y="4" width="2" height="2" fill="rgba(15,23,42,0.28)" />
        </svg>
      );
    case 'crystal':
      return (
        <svg viewBox="0 0 12 12" className={className} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="2" height="2" />
          <rect x="4" y="3" width="4" height="2" />
          <rect x="2" y="5" width="8" height="2" />
          <rect x="3" y="7" width="6" height="2" />
          <rect x="5" y="9" width="2" height="2" />
          <rect x="4" y="5" width="2" height="2" fill="rgba(255,255,255,0.35)" />
        </svg>
      );
    default:
      return null;
  }
}

export function ProfileAvatar({
  icon,
  color,
  displayName,
  photoUrl,
  adjustments,
  shape = 'rounded',
  size = 'md',
  className = '',
}: ProfileAvatarProps) {
  const [imgBroken, setImgBroken] = useState(false);

  useEffect(() => {
    setImgBroken(false);
  }, [photoUrl]);

  const colorSpec = AVATAR_COLORS.find((c) => c.id === color) || AVATAR_COLORS[0];
  const dim = SIZE_MAP[size];
  const shapeClass = shape === 'circle' ? 'rounded-full' : dim.radius;
  const ringClass =
    PFP_RING_OPTIONS.find((r) => r.id === (adjustments?.ringStyle || 'none'))?.ringClass || '';

  if (photoUrl && !imgBroken) {
    return (
      <div
        className={`${dim.box} ${shapeClass} ${ringClass} overflow-hidden shrink-0 shadow-xs bg-slate-100 select-none ${className}`}
      >
        <img
          src={photoUrl}
          alt={`${displayName || 'Student'} profile picture`}
          referrerPolicy="no-referrer"
          onError={() => setImgBroken(true)}
          className="w-full h-full object-cover block"
        />
      </div>
    );
  }

  const avatarScale = adjustments?.avatarScale ?? 1;
  const avatarOffsetX = adjustments?.avatarOffsetX ?? 0;
  const avatarOffsetY = adjustments?.avatarOffsetY ?? 0;
  const hasAvatarTransform =
    avatarScale !== 1 || avatarOffsetX !== 0 || avatarOffsetY !== 0;

  return (
    <div
      className={`${dim.box} ${shapeClass} ${ringClass} bg-gradient-to-br ${colorSpec.bgClass} text-white flex items-center justify-center overflow-hidden shrink-0 font-extrabold shadow-xs select-none ${className}`}
    >
      <div
        className="flex items-center justify-center"
        style={
          hasAvatarTransform
            ? {
                transform: `translate(${avatarOffsetX}%, ${avatarOffsetY}%) scale(${avatarScale})`,
              }
            : undefined
        }
      >
        {icon === 'initials' ? (
          <span className={`${dim.text} tracking-tight leading-none`}>
            {getInitials(displayName)}
          </span>
        ) : (
          <PixelGlyph icon={icon} className={dim.svg} />
        )}
      </div>
    </div>
  );
}
