import DesktopOnly from "../DesktopOnly";

/**
 * Everything outside the home page lives in this group, so the desktop-only
 * gate is declared once here instead of being repeated in each section and
 * remembered for each new one.
 */
export default function DesktopLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DesktopOnly>{children}</DesktopOnly>;
}
