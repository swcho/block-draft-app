import Avatar from 'boring-avatars';

interface PlayerAvatarProps {
  name: string;
  size?: number;
}

export function PlayerAvatar({ name, size = 40 }: PlayerAvatarProps) {
  return <Avatar name={name} size={size} variant="beam" />;
}
