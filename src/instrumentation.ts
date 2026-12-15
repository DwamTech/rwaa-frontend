export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NODE_ENV === "production"
    && process.env.NEXT_PHASE !== "phase-production-build") {
    const { startFileCoverWorker } = await import("./lib/file-cover-worker");
    startFileCoverWorker();
  }
}
