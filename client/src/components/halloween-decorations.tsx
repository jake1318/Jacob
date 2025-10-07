import { useTheme } from "@/contexts/ThemeContext";

export default function HalloweenDecorations() {
  const { theme } = useTheme();
  
  if (theme !== 'halloween') {
    return null;
  }

  return (
    <div className="halloween-decorations halloween-decorations-hero-only" aria-hidden="true">
      <div className="halloween-webs">
        <div className="web web-top-left">🕸️</div>
        <div className="web web-top-right">🕸️</div>
      </div>

      <div className="halloween-spiders">
        <div className="spider spider-1">🕷️</div>
        <div className="spider spider-2">🕷️</div>
      </div>
    </div>
  );
}
