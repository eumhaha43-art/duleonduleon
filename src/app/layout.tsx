import localFont from "next/font/local";
import BottomNav from "@/layouts/BottomNav";
import { SavedProvider } from "@/state/Saved";
import "@/styles/globals.css";
const font = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  weight: "100 900",
});
export const metadata = {
  title: "두런두런 | 산책",
  description: "산책 코스를 찾고 지난 산책을 돌아보세요.",
};
export const viewport = { viewportFit: "cover" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={font.className}>
        <SavedProvider>
          <main>{children}</main>
          <BottomNav />
        </SavedProvider>
      </body>
    </html>
  );
}
