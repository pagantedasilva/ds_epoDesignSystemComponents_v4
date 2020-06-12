// import { text } from '@storybook/addon-knobs';

export default { title: 'Progress Steps' };

export const progressSteps = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Progress Steps</h2>
    <hr />

    <epo-progress-steps
        id="prTest"
        current="0"
        previous-button
        next-button
    >
        <epo-step title="Verify Address 2">
            <p>Address on file: 1455 Market Street</p>
        </epo-step>
        <epo-step title="Verify Paymen 2t">
            <p>Payment verified</p>
        </epo-step>
        <epo-step title="Confirmed">
            <p>Payment verified</p>
        </epo-step>
        <epo-step title="Finish">
            <p>Finish verified</p>
        </epo-step>
    </epo-progress-steps>`;

export const progressNumberedSteps = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Progress Numbered Steps</h2>
    <hr />

    <epo-progress-steps
        id="prTest"
        current="0"
        numbered
        previous-button
        next-button
    >
        <epo-step title="Verify Address 2">
            <p>Address on file: 1455 Market Street</p>
        </epo-step>
        <epo-step title="Verify Paymen 2t">
            <p>Payment verified</p>
        </epo-step>
        <epo-step title="Confirmed">
            <p>Payment verified</p>
        </epo-step>
        <epo-step title="Finish">
            <p>Finish verified</p>
        </epo-step>
    </epo-progress-steps>`;
