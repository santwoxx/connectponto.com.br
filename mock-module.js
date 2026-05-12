const isBrowser = typeof window !== 'undefined';

export const FormData = isBrowser ? window.FormData : class {};
export const Blob = isBrowser ? window.Blob : class {};
export const fetch = isBrowser ? window.fetch.bind(window) : () => {
  throw new Error('fetch is not available in this environment');
};
export default fetch;
