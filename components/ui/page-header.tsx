import { ReactNode } from "react";

interface PageHeaderProps {
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  /** Judul lebih besar dan ruang lebih lapang, untuk beranda. */
  hero?: boolean;
}

export default function PageHeader({
  title,
  description,
  children,
  hero = false,
}: PageHeaderProps) {
  return (
    <header className="grid-lines">
      <div 
        className={`max-w-6xl mx-auto px-6 ${
          hero ? "py-14 md:py-20" : "pt-12 md:pt-16 pb-8 md:pb-10"
        }`}
      >
        <h1
          className={`font-bold text-ink text-balance ${
            hero
              ? "max-w-3xl text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] tracking-[-0.03em]"
              : "max-w-3xl text-3xl md:text-5xl leading-tight tracking-tight"
          }`}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-base md:text-lg leading-relaxed text-muted max-w-2xl">
            {description}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}
