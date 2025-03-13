import { cn } from "@/lib/utils";
import type { Align, Gap, Justify } from "@/lib/interfaces/tailwind.interface";
import { GeneralBoxAtomsProps } from "@/lib/interfaces/atoms.interface";
import { ReactNode } from "react";

interface RowProps extends Partial<GeneralBoxAtomsProps> {
  children?: ReactNode;
  align?: Align;
  justify?: Justify;
  wrap?: boolean;
  gap?: Gap;
}

export const RowAtom = ({
  children,
  className,
  align = "center",
  justify = "start",
  wrap = false,
  padding,
  margin,
  gap,
  border = false,
  borderWidth = "border",
  borderColor = "border-inherit",
  borderRadius,
  background,
  width,
  position,
  style,
}: RowProps) => {
  return (
    <div
      style={style}
      className={cn(
        "flex",
        wrap ? "flex-wrap" : "flex-nowrap",
        `items-${align}`,
        `justify-${justify}`,
        padding,
        margin,
        gap,
        border && borderWidth,
        border && borderColor,
        borderRadius,
        background,
        width,
        position,
        className
      )}
    >
      {children}
    </div>
  );
};
