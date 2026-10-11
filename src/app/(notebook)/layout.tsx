import { Providers } from "@/components/providers";

export default function NotebookLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers storageKey="theme-notebook" defaultTheme="system">
      {children}
    </Providers>
  );
}
