import React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import styles from "./Label.module.scss";

interface LabelProps extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {
  disabled?: boolean;
}

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(({ className, disabled, ...props }, ref) => {
  const classes = [styles.label, className];
  if (disabled) classes.push(styles.labelDisabled);

  return (
    <LabelPrimitive.Root
      ref={ref}
      className={classes.join(" ")}
      {...props}
    />
  );
});

Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
