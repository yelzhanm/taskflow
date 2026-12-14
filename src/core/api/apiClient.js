/**
 * apiClient — the single entry point for all "network" calls.
 * It simulates a real REST API: every call is asynchronous,
 * takes some time (delay) and can fail (failureRate).
 * To switch to a real backend, only this file needs to change
 * (e.g. replace the handler with fetch('/api/...')).
 */
export const apiConfig = {
  delay: 600, // ms
  failureRate: 0, // 0 = never fail, 1 = always fail
};

export function configureApi(options) {
  Object.assign(apiConfig, options);
}

export function request(handler) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < apiConfig.failureRate) {
        reject(new Error('Server error (simulated). Please try again.'));
        return;
      }
      try {
        // structuredClone imitates JSON over the network: callers get a copy, not a reference
        resolve(structuredClone(handler()));
      } catch (error) {
        reject(error);
      }
    }, apiConfig.delay);
  });
}
