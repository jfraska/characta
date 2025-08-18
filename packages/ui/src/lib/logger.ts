export const logError = (message: string, error?: any) => {
  console.error(`[ERROR] ${message}`, error || "");
};

export const logInfo = (message: string, data?: any) => {
  console.info(`[INFO] ${message}`, data || "");
};

export const logWarn = (message: string, data?: any) => {
  console.warn(`[WARN] ${message}`, data || "");
};
