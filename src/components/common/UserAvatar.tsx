import React from 'react';
import { Avatar } from '../ui/avatar';

interface UserAvatarProps {
  src?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'away';
  className?: string;
  onClick?: () => void;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  name = 'User',
  size = 'md',
  status = 'online',
  className = '',
  onClick,
}: UserAvatarProps) => {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full transition cursor-pointer hover:opacity-90 ${className}`}
      >
        <Avatar
          src={src}
          name={name}
          size={size}
          status={status}
        />
      </button>
    );
  }

  return (
    <div className={`inline-flex rounded-full shrink-0 ${className}`}>
      <Avatar
        src={src}
        name={name}
        size={size}
        status={status}
      />
    </div>
  );
};
