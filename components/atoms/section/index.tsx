import { GeneralBoxAtomsProps } from "@/lib/interfaces/atoms.interface";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const SectionAtom = ({
  children,
  className,
  padding,
  margin,
  border = false,
  borderWidth = "border",
  borderColor = "border-inherit",
  borderRadius = "rounded-lg",
  background,
  width,
  position,
  style,
}: Partial<GeneralBoxAtomsProps & { children: ReactNode }>) => {
  return (
    <section
      style={style}
      className={cn(
        "w-full",
        padding || "px-4 py-8 md:px-8 lg:px-16",
        margin,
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
    </section>
  );
};
