import { cn } from "@/lib/utils";
import { GeneralBoxAtomsProps } from "@/lib/interfaces/atoms.interface";
import { ReactNode } from "react";

interface BoxProps extends Partial<GeneralBoxAtomsProps> {
  children?: ReactNode;
  shadow?: boolean;
}

export const CardAtom = ({
  children,
  className,
  padding = "p-4",
  margin,
  border = false,
  borderWidth = "border",
  borderColor = "border-inherit",
  borderRadius = "rounded-lg",
  background = "bg-card",
  width,
  position,
  style,
}: BoxProps) => {
  return (
    <div
      style={style}
      className={cn(
        padding,
        margin,
        background,
        width,
        position,
        border && borderWidth,
        border && borderColor,
        borderRadius,
        className
      )}
    >
      {children}
    </div>
  );
};
