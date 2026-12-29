export const decode = (text = '') =>
  new DOMParser().parseFromString(String(text), 'text/html').documentElement.textContent;