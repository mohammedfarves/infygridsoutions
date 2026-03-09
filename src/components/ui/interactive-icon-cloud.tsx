import { useEffect, useRef, useState } from "react";

const ICON_SLUGS = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "nextdotjs",
  "postgresql",
  "firebase",
  "docker",
  "git",
  "github",
  "figma",
  "tailwindcss",
  "python",
  "flutter",
  "mysql",
  "mongodb",
];

function getSimpleIconUrl(slug: string) {
  return `https://cdn.simpleicons.org/${slug}`;
}

export type DynamicCloudProps = {
  iconSlugs: string[];
};

export function IconCloud({ iconSlugs }: DynamicCloudProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const [icons, setIcons] = useState<{ slug: string; x: number; y: number; z: number; }[]>([]);
  const angleRef = useRef(0);

  useEffect(() => {
    // Distribute icons on a sphere
    const slugs = iconSlugs.length > 0 ? iconSlugs : ICON_SLUGS;
    const count = slugs.length;
    const newIcons = slugs.map((slug, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      return {
        slug,
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      };
    });
    setIcons(newIcons);
  }, [iconSlugs]);

  useEffect(() => {
    const animate = () => {
      angleRef.current += 0.003;
      if (containerRef.current) {
        const items = containerRef.current.querySelectorAll<HTMLElement>('[data-icon]');
        items.forEach((el, i) => {
          const icon = icons[i];
          if (!icon) return;
          const cos = Math.cos(angleRef.current);
          const sin = Math.sin(angleRef.current);
          const x = icon.x * cos - icon.z * sin;
          const z = icon.x * sin + icon.z * cos;
          const scale = (z + 1.5) / 2.5;
          const radius = 130;
          el.style.transform = `translate(${x * radius}px, ${icon.y * radius}px) scale(${0.6 + scale * 0.5})`;
          el.style.opacity = `${0.3 + scale * 0.7}`;
          el.style.zIndex = `${Math.round(scale * 100)}`;
        });
      }
      animationRef.current = requestAnimationFrame(animate);
    };
    if (icons.length > 0) {
      animationRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [icons]);

  const [isDark, setIsDark] = useState(true);
  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains("dark"));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[300px] flex items-center justify-center"
    >
      {icons.map((icon) => (
        <div
          key={icon.slug}
          data-icon
          className="absolute transition-none"
          style={{ willChange: "transform, opacity" }}
        >
                  <img
          src={getSimpleIconUrl(icon.slug)}
          alt={icon.slug}
          className="w-10 h-10 opacity-80 hover:opacity-100 transition"
          loading="lazy"
          draggable={false}
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://cdn.simpleicons.org/code/ffffff";
          }}
        />
        </div>
      ))}
    </div>
  );
}
