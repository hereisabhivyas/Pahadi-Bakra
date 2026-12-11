if (typeof globalThis !== "undefined") {
  (globalThis as typeof globalThis & { CESIUM_BASE_URL?: string }).CESIUM_BASE_URL = "/cesium/";
}

export const CESIUM_BASE_URL = "/cesium/";
