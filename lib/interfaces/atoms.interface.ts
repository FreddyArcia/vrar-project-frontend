import { CSSProperties, ReactNode } from "react";
import {
  BackgroundColor,
  BorderColor,
  BorderRadius,
  BorderWidth,
  Margin,
  Padding,
  Position,
  Width,
} from "./tailwind.interface";

export interface GeneralBoxAtomsProps {
  className: string;
  padding: Padding;
  margin: Margin;
  border: boolean; // mantiene la lógica booleana básica (opcional)
  borderWidth: BorderWidth;
  borderColor: BorderColor;
  borderRadius: BorderRadius;
  background: BackgroundColor;
  width: Width;
  position: Position;
  style: CSSProperties;
}
