declare const __BUILD_ID__: string;

const RELOADED_KEY = "reloaded-for-build";

// GitHub Pages lets browsers reuse index.html for up to 10 minutes, so a
// returning visitor can get the previous build right after a deploy.
// version.json is fetched past the cache; if it names a newer build, reload.
async function checkForUpdate() {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const { id } = (await res.json()) as { id?: string };
    if (!id || id === __BUILD_ID__) return;
    // only once per build, so a reload that still gets the old page can't loop
    if (sessionStorage.getItem(RELOADED_KEY) === id) return;
    sessionStorage.setItem(RELOADED_KEY, id);
    window.location.reload();
  } catch {
    // offline or storage blocked: keep showing the current version
  }
}

export function startUpdateCheck() {
  if (import.meta.env.DEV) return;
  void checkForUpdate();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void checkForUpdate();
  });
}
