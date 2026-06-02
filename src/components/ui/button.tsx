import type { ComponentPropsWithoutRef } from "react";

import { cn } from "../../libs/cn.utils";

export default function Button(props: ComponentPropsWithoutRef<"button">) {
  const { children, className, onClick, disabled, ...rest } = props;

  return (
    <button className={cn("", className)} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
