import { Providers } from "@/components/providers";

export default function ProductionLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers storageKey="theme-production" defaultTheme="dark">
      {children}
    </Providers>
  );
}
