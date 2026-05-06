const request = (method, url, callback) => {
  const xhr = new XMLHttpRequest();
  xhr.onreadystatechange = () => {
    if (xhr.readyState === xhr.DONE) {
      if (xhr.status === 0 || xhr.status === 200) {
        callback(null, xhr.responseText);
      } else {
        callback(new Error(`${xhr.status} - ${xhr.responseText}`), null);
      }
    }
  };
  xhr.open(method, url, true);
  try {
    xhr.send(null);
  } catch {}
};

const createURL = (endpoint, params) =>
  new URL(endpoint, API_URL) + '?' + new URLSearchParams(params);

const api = (params, callback) => {
  const link = createURL('/api/v2/link', params);
  const download = createURL('/api/v2/download', params);
  request('GET', link, (error, data) => {
    if (error) {
      callback(false, error.message);
    } else {
      redirect(download);
      callback(true, data);
    }
  });
};

const setPrivacy = (a) => a.setAttribute('rel', 'noreferrer noopener');

const redirect = (url) => {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  setPrivacy(a);
  a.dispatchEvent(new MouseEvent('click'));
};

const match = (s, whitelist = ['krakenfiles', 'webshare']) => {
  const chunks = s.split('.');
  while (chunks.length > 0) {
    const chunk = chunks.pop();
    if (whitelist.includes(chunk)) return true;
  }
  return false;
};

const warn = (target) => (success, text) => {
  const span = document.createElement('span');
  span.classList.add('wb', 'wb-' + success.toString());
  span.setAttribute('data-wb-tooltip', text);
  span.setAttribute('tabindex', '0');
  target.appendChild(span);
};

const bindEvent = (element, type, listener, capture) => {
  const handler = (event) => {
    element.removeEventListener(type, handler, capture);
    listener.call(null, event);
  };
  element.addEventListener(type, handler, capture);
};

const eventHandler = (event) => {
  const { target } = event;
  const m = match(target.host);
  setPrivacy(target);
  if (m) {
    api({ link: target.href }, warn(target));
    event.preventDefault();
  }
};

for (const link of document.links) {
  if (link.host === location.hostname) continue;
  if (link.target !== '_blank') continue;
  bindEvent(link, 'click', eventHandler, false);
}
