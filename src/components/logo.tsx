import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={cn("fill-current", className)}
      shapeRendering="crispEdges"
      {...props}
    >
      <title>Doorstep Tours Logo</title>
      <path d="M4 2h24v28h-8v-12h-8v12h-8z" />
      <path d="M12 16h8v8h-8z" />
    </svg>
  );
};

export default Logo;
