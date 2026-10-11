import { Providers } from "@/components/providers";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers storageKey="theme-home" defaultTheme="system">
      {children}
    </Providers>
  );
}
