import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./theme.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
    mutations: { retry: false },
  },
});

// 最後防線：渲染出錯時顯示可回復的畫面，不要留一片黑。
class CrashBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("app crashed", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          padding: 24,
          textAlign: "center",
          background: "#0b0f14",
          color: "#eef4fa",
          fontFamily: "system-ui, 'PingFang TC', 'Microsoft JhengHei', sans-serif",
        }}
      >
        <p style={{ margin: 0, fontSize: 26, fontWeight: 900 }}>畫面出了點問題</p>
        <p style={{ margin: 0, fontSize: 15, color: "#93a5b8", lineHeight: 1.6 }}>
          可能是手機暫時資源不足。重新載入通常就能恢復，
          <br />
          房間和你的名字都還在。
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            minHeight: 52,
            padding: "12px 36px",
            fontSize: 18,
            fontWeight: 900,
            color: "#04121d",
            background: "#38bdf8",
            border: "none",
            borderRadius: 10,
          }}
        >
          重新載入遊戲
        </button>
      </div>
    );
  }
}

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("missing root element");

createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <CrashBoundary>
        <App />
      </CrashBoundary>
    </QueryClientProvider>
  </StrictMode>,
);
