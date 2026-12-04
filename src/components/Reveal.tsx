import type { CSSProperties, ElementType, ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

interface Props {
  as?: ElementType;
  /** Position in a group; each step adds 70ms of delay. */
  index?: number;
  className?: string;
  "data-current"?: boolean;
  children: ReactNode;
}

export default function Reveal({
  as: Tag = "div",
  index = 0,
  className,
  children,
  ...data
}: Props) {
  const { ref, shown } = useReveal<HTMLElement>();
  const style: CSSProperties = { transitionDelay: `${index * 70}ms` };
  return (
    <Tag
      ref={ref}
      {...data}
      data-shown={shown}
      style={style}
      className={cn(
        "translate-y-[14px] opacity-0 transition-[opacity,transform] duration-(--dur-slow) ease-(--ease) data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
