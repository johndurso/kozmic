import Image from "next/image";

interface SocialIconProps {
  name: "instagram" | "facebook";
  size?: number;
  className?: string;
}

export default function SocialIcon({
  name,
  size = 20,
  className = "",
}: SocialIconProps) {
  return (
    <Image
      src={`/icons/${name}.svg`}
      alt={name}
      width={size}
      height={size}
      className={className}
    />
  );
}