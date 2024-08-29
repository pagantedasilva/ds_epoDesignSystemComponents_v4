import { document } from 'global';

// HMR will cause this code to be invoked multiple times, so each warning should have a unique ID
export default function addHeadWarning(id, text) {
  if (!document.getElementById(id)) {
    const warning = document.createElement('h3');
    warning.textContent = text;
    warning.id = id;
    warning.style.backgroundColor = 'var(--epods--color-signal-warning-background)';
    warning.style.padding = '6px';
    warning.style.borderRadius = '4px';
    warning.style.color = 'var(--epods--color-signal-warning-text)';
    warning.style.border = '1px solid var(--epods--color-signal-warning-border)';
    warning.style.position = 'absolute';
    warning.style.bottom = '0';
    warning.style.right = '20px';

    // It adds a "under development" notification
    //document.body.insertBefore(warning, document.body.firstChild);
  }
}
