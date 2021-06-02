import { document } from 'global';

// HMR will cause this code to be invoked multiple times, so each warning should have a unique ID
export default function addHeadWarning(id, text) {
	if (!document.getElementById(id)) {
		const warning = document.createElement('h3');
		warning.textContent = text;
		warning.id = id;
		warning.style.backgroundColor = 'var(--epods--color-signal-warning-background)';
		warning.style.padding = '0.6rem';
		warning.style.borderRadius = '0.4rem';
		warning.style.color = 'var(--epods--color-signal-warning-text)';
		warning.style.border = '0.1rem solid var(--epods--color-signal-warning-stroke)';
		warning.style.position = 'absolute';
		warning.style.bottom = '0';
		warning.style.right = '2rem';

		// It adds a "under development" notification
		//document.body.insertBefore(warning, document.body.firstChild);
	}
}
