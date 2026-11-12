import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Toda la web es estática (SSG, sin ISR): las páginas ya compiladas se sirven desde los
// static assets del Worker, sin volver a dibujarlas. Si algún día se usa revalidate, cambiar a R2.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
