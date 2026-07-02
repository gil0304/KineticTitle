import * as React from "react";
import type { KineticSplit, KineticTextProps, KineticTitleProps } from "./types";
export declare const KineticTitle: React.ForwardRefExoticComponent<{
    children: React.ReactNode;
    as?: keyof React.JSX.IntrinsicElements;
    effect?: import("./types").KineticEffect;
    size?: import("./types").KineticSize;
    speed?: import("./types").KineticSpeed;
    delay?: number;
    loop?: boolean;
    split?: KineticSplit;
    onScroll?: boolean;
    once?: boolean;
    threshold?: number;
    className?: string;
    style?: React.CSSProperties;
} & Omit<React.HTMLAttributes<HTMLElement>, "style" | "children" | "className" | "onScroll"> & React.RefAttributes<HTMLElement>>;
export declare const KineticText: React.ForwardRefExoticComponent<KineticTextProps & React.RefAttributes<HTMLElement>>;
export declare const KineticHeading: React.ForwardRefExoticComponent<Omit<KineticTitleProps, "as"> & {
    level?: 1 | 2 | 3 | 4 | 5 | 6;
} & React.RefAttributes<HTMLElement>>;
