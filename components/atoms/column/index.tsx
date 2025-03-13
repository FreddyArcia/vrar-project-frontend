import { cn } from "@/lib/utils";
import type {
  Align,
  FlexBasis,
  FlexGrow,
  FlexShrink,
  FlexWrap,
  Gap,
  Justify,
} from "@/lib/interfaces/tailwind.interface";
import { GeneralBoxAtomsProps } from "@/lib/interfaces/atoms.interface";
import { ReactNode } from "react";

interface ColumnProps extends Partial<GeneralBoxAtomsProps> {
  children?: ReactNode;
  align?: Align;
  justify?: Justify;
  wrap?: FlexWrap; // Nuevo
  grow?: FlexGrow;
  shrink?: FlexShrink;
  basis?: FlexBasis;
  gap?: Gap;
}

export const ColumnAtom = ({
  children,
  className,
  align = "start",
  justify = "start",
  wrap = "flex-nowrap",
  grow,
  shrink,
  basis = "basis-full",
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
}: ColumnProps) => {
  return (
    <div
      style={style}
      className={cn(
        "flex flex-col",
        wrap,
        grow,
        shrink,
        basis,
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
