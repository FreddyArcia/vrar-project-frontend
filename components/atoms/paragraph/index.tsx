import { cn } from "@/lib/utils";
import type {
  TextSize,
  FontWeight,
  TextAlign,
  TextColor,
  Margin,
} from "@/lib/interfaces/tailwind.interface";

interface ParagraphAtomProps {
  children: React.ReactNode;
  className?: string;
  size?: TextSize;
  weight?: FontWeight;
  align?: TextAlign;
  color?: TextColor;
  margin?: Margin;
  ellipsis?: boolean; // single line ellipsis
  lineClamp?: number; // multi-line ellipsis
}

export const ParagraphAtom = ({
  children,
  className,
  size = "text-base",
  weight = "font-normal",
  align = "text-left",
  color = "text-muted-foreground",
  margin,
  ellipsis = false,
  lineClamp,
}: ParagraphAtomProps) => {
  return (
    <p
      className={cn(
        size,
        weight,
        align,
        color,
        margin,
        ellipsis && "truncate",
        lineClamp && `line-clamp-${lineClamp}`,
        className
      )}
    >
      {children}
    </p>
  );
};
