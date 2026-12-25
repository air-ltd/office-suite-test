// This page only relays the one-time authorisation code to its opener.
// It never exchanges or stores credentials.
(() => {
  const message = document.getElementById('message');
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const state = params.get('state');
  const error = params.get('error');
  const errorDescription = params.get('error_description');
  history.replaceState(null, '', window.location.pathname);
  if (!window.opener || window.opener === window) {
    message.textContent = 'This sign-in window was not opened by Office Suite. Close it and try again.';
    return;
  }
  if (error || !code || !state) {
    message.textContent = errorDescription || 'GitHub sign-in was cancelled or returned an invalid response.';
    try {
      window.opener.postMessage({ type: 'office-suite-github-oauth', error: 'oauth_failed', state }, window.location.origin);
    } catch { /* The opener may already have closed. */ }
    return;
  }
  try {
    window.opener.postMessage({ type: 'office-suite-github-oauth', code, state }, window.location.origin);
    message.textContent = 'Sign-in response returned to Office Suite. This window will close.';
    window.close();
  } catch {
    message.textContent = 'Office Suite could not receive the sign-in response. Close this window and reconnect.';
  }
})();
