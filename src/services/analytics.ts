
const LOG_ENDPOINT = "https://cdn-log.ihim.workers.dev/log";

export const logEvent = (action: string, label?: string, details?: Record<string, string>) => {
  try {
    const params = new URLSearchParams();
    params.append("action", action);
    if (label) params.append("label", label);
    
    params.append("local_time", new Date().toLocaleString());
    params.append("screen", `${window.screen.width}x${window.screen.height}`);
    params.append("url", window.location.href);
    
    if (details) {
      Object.entries(details).forEach(([key, value]) => {
        params.append(key, String(value));
      });
    }

    // Using no-cors mode to send the request without waiting for a response 
    // or triggering CORS errors in the browser console.
    const url = `${LOG_ENDPOINT}?${params.toString()}`;
    fetch(url, {
      method: 'GET',
      mode: 'no-cors',
      priority: 'low'
    }).catch(err => console.warn("Log failed", err));
  } catch (error) {
    console.warn("Analytics error", error);
  }
};
