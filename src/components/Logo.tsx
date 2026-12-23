import { logoBron } from "@/data/logo";

export { logoBron, icoonBron, logoBreedBron } from "@/data/logo";

export function Logo({
  alt = "Fresh Ride Lab",
  className,
  width = 320,
  height = 320,
}: {
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  return <img src={logoBron} alt={alt} width={width} height={height} className={className} />;
}
