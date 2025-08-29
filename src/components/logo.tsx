import Image from "next/image";
import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.ComponentProps<typeof Image>) => {
  return (
    <Image
      src="https://i.postimg.cc/QtMMNHtJ/Minimalist-Circular-Logo.png"
      alt="View For You NYC Logo"
      width={32}
      height={32}
      className={cn("h-8 w-8", className)}
      {...props}
    />
  );
};

export default Logo;
