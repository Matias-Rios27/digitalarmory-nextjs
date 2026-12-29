import React from 'react';
import type { UserProfile } from '@/lib/db';

interface AvatarProps {
  user: Pick<UserProfile, 'name' | 'avatarUrl'>;
  className?: string;
}

// Foto del usuario o, si no tiene, la inicial de su nombre
export default function Avatar({ user, className = 'w-8 h-8' }: AvatarProps) {
  if (user.avatarUrl) {
    return <img src={user.avatarUrl} alt="" className={`${className} shrink-0 rounded-full object-cover`} />;
  }
  return (
    <span aria-hidden="true" className={`${className} shrink-0 rounded-full bg-ember text-ink font-bold flex items-center justify-center`}>
      {user.name.charAt(0).toUpperCase()}
    </span>
  );
}
