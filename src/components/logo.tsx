import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 8 8"
      className={cn("fill-current", className)}
      shapeRendering="crispEdges"
      {...props}
    >
      <title>View For You NYC Logo</title>
      <path d="M1 0h6v1h1v6H6v1H2v-1H1V1H0V0h1z m1 1v1h4V1H2z m-1 2h1v3H1V3z m6 0h1v3H7V3z m-2 1h-1v1h1V4z" />
    </svg>
  );
};

export default Logo;
