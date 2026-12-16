import type { ReactNode } from "react";

type ContainerTag = "div" | "section" | "header" | "footer" | "nav";

export type ContainerProps = {
  as?: ContainerTag;
  className?: string;
  children: ReactNode;
};

/**
 * Centered 1280px max-width container with 16px mobile and 24px desktop gutters.
 */
export function Container({
  as: Tag = "div",
  className = "",
  children,
}: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full max-w-site px-4 md:px-6 ${className}`.trim()}>
      {children}
    </Tag>
  );
}
