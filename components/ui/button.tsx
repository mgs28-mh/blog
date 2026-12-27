type ButtonVariant = "primary" | "outline";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-accent text-canvas hover:bg-accent-hover active:bg-ink",
  outline: 
    "border border-edge text-ink hover:border-ink hover:bg-line active:bg-canvas",
};

export function buttonClasses(variant: ButtonVariant = "primary"): string {
  return `inline-flex min-h-11 items-center justify-center rounded-lg px-5 font-semibold transition-colors ${VARIANT_CLASSES[variant]}`;
}
