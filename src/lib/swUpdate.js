// Make sure the next full page load (a market switch) runs the build that is
// deployed now, not a copy cached by an older service worker.
//
// - If this page is not controlled by a service worker (first visit or a hard
//   refresh), any registered worker may be from an older build, and it would
//   answer the next navigation with its cached index.html. Unregister it so the
//   next load comes from the network; that page registers a fresh worker.
// - Otherwise ask for an update and give a newer worker a moment to activate.
export async function ensureLatestServiceWorker(timeoutMs = 4000) {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg) return;
    if (!navigator.serviceWorker.controller) {
      await Promise.race([reg.unregister(), wait(timeoutMs)]);
      return;
    }
    await Promise.race([reg.update(), wait(timeoutMs)]);
    const pending = reg.installing || reg.waiting;
    if (!pending) return;
    await Promise.race([
      new Promise((resolve) => {
        pending.addEventListener('statechange', () => {
          if (pending.state === 'activated' || pending.state === 'redundant') resolve();
        });
      }),
      wait(timeoutMs),
    ]);
  } catch {
    // Offline or the update failed: switch anyway.
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
