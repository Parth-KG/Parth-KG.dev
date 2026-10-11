import { Providers } from "@/components/providers";

export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers storageKey="theme-engineering" defaultTheme="dark">
      {children}
    </Providers>
  );
}
