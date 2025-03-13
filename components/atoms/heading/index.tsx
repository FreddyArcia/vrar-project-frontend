import { cn } from "@/lib/utils";
import type {
  TextSize,
  FontWeight,
  TextAlign,
  TextColor,
  Margin,
} from "@/lib/interfaces/tailwind.interface";
import { CSSProperties, ReactNode } from "react";

interface HeadingAtomProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
  size?: TextSize;
  weight?: FontWeight;
  align?: TextAlign;
  color?: TextColor;
  margin?: Margin;
  ellipsis?: boolean; // single line ellipsis
  lineClamp?: number; // multi-line ellipsis
  style?: CSSProperties;
}

// Mapeo automático de tags HTML → tamaño de fuente
const defaultSizeMap: Record<NonNullable<HeadingAtomProps["as"]>, TextSize> = {
  h1: "text-5xl",
  h2: "text-4xl",
  h3: "text-3xl",
  h4: "text-2xl",
  h5: "text-xl",
  h6: "text-lg",
};

export const HeadingAtom = ({
  children,
  as: Tag = "h3",
  className,
  size,
  weight = "font-semibold",
  align = "text-left",
  color = "text-foreground",
  margin,
  ellipsis = false,
  lineClamp,
  style,
}: Partial<HeadingAtomProps>) => {
  const computedSize = size || defaultSizeMap[Tag];

  return (
    <Tag
      className={cn(
        computedSize,
        weight,
        align,
        color,
        margin,
        ellipsis && "truncate",
        lineClamp && `line-clamp-${lineClamp}`,
        className
      )}
      style={style}
    >
      {children}
    </Tag>
  );
};
