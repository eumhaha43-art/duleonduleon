import localFont from "next/font/local";
import BottomNav from "@/layouts/BottomNav";
import { BatteryFull, Signal, Wifi } from "lucide-react";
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
          <div className="device">
            <div className="status-bar" aria-hidden="true">
              <span>9:41</span>
              <div className="camera" />
              <div className="indicators">
                <Signal size={17} />
                <Wifi size={16} />
                <BatteryFull size={21} />
              </div>
            </div>
            <main>{children}</main>
            <BottomNav />
          </div>
        </SavedProvider>
      </body>
    </html>
  );
}
