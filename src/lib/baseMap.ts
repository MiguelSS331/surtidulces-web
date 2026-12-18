import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";

export const baseStyle = "/destinos-claro.json";

export async function loadMapLibre() {
  const lib = await import("maplibre-gl");
  lib.setWorkerUrl(workerUrl);
  return lib;
}
