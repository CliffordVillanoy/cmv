import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-border py-(--space-3) text-(length:--fs-xs) text-muted-foreground">
      <div className="wrap flex min-h-(--target-min) items-center justify-center">
        <span>{site.footer}</span>
      </div>
    </footer>
  );
}
