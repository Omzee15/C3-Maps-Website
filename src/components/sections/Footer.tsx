import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";

export const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="container max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="text-xl font-bold text-primary">C3 Maps</h3>
            <p className="text-sm text-muted-foreground">
              Never miss your stop. Never lose your group.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3">
            <Link
              to="/privacy"
              className="text-muted-foreground hover:text-primary transition-smooth text-sm font-medium"
              aria-label="View Privacy Policy"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="text-center text-sm text-muted-foreground">
          © 2026 C3 Maps. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
