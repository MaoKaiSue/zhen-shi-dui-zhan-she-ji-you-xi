// 獨立部署版（GitHub Pages）的小工具，取代 Muse 空間 SDK 的同名函式，
// 讓 App.tsx 不用改就能在一般瀏覽器跑。

/** 頂部安全區遮罩：瀏海/狀態列下方補一塊底色。 */
export function SafeAreaTopScrim({ backgroundColor }: { backgroundColor?: string }) {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "env(safe-area-inset-top, 0px)",
        background: backgroundColor ?? "var(--bg)",
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
}

/** Uint8Array -> base64（語音中繼片段用）。 */
export function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/** 空間版用來讀檢視者身分；獨立版不需要，做什麼都不做。 */
export function useSpaceViewer(): null {
  return null;
}
