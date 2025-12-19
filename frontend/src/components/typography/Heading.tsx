import { cn } from "@/lib/utils";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export function Heading({ level = 1, className, children, ...props }: HeadingProps) {
  const Component = `h${level}` as keyof JSX.IntrinsicElements;

  const baseStyles: Record<number, string> = {
    1: "font-mluvka font-extrabold h1-clamp",
    2: "font-mluvka font-extrabold h2-clamp",
    3: "font-mluvka font-extrabold h3-clamp",
    4: "font-mluvka font-extrabold h4-clamp",
    5: "font-mluvka font-extrabold h5-clamp",
    6: "font-mluvka font-extrabold h6-clamp",
  };

  return (
    <Component className={cn(baseStyles[level], className)} {...props}>
      {children}
    </Component>
  );
}
