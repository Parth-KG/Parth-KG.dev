import { Providers } from "@/components/providers";

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers storageKey="theme-research" defaultTheme="system">
      {children}
    </Providers>
  );
}
