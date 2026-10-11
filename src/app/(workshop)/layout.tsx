import { Providers } from "@/components/providers";

export default function WorkshopLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers storageKey="theme-workshop" defaultTheme="dark">
      {children}
    </Providers>
  );
}
