"use client";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import { useTheme } from "next-themes";
import { useIsMounted } from "@/hooks/use-is-mounted";

export default function NextProgress() {
  const { resolvedTheme } = useTheme();
  // The theme is unknown on the server, so only use it after mount.
  const isDark = useIsMounted() && resolvedTheme === "dark";
  return (
    <ProgressBar
      height="4px"
      color={isDark ? "#00a5e8" : "#f89a4d"}
      options={{ showSpinner: false }}
      shallowRouting
    />
  );
}
