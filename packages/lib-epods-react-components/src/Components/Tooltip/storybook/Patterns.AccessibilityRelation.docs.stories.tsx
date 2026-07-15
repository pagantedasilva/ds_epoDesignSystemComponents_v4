import React from 'react';
import { StatefulTooltip } from '..';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';

export default {
  title: 'Overlays/Tooltip/Patterns/Accessibility Relation',
  component: StatefulTooltip,
  parameters: {
    docs: {
      description: {
        component:
          'The `accessibilityRelation` prop controls how the tooltip relates to its trigger for assistive technologies. ' +
          'Use `"description"` (default) when the tooltip adds supplementary information to an element that already has a label (`aria-describedby`). ' +
          'Use `"label"` when the tooltip IS the accessible name of the element, e.g. icon-only buttons (`aria-labelledby`).',
      },
    },
  },
};

/**
 * Default behaviour — the tooltip provides additional context to an element
 * that already has a visible label. The trigger gets `aria-describedby`.
 *
 * Note: `aria-describedby` is set by BaseWeb and is **only present while the
 * tooltip is open** (correct ARIA tooltip pattern). Hover/focus the trigger
 * and inspect the DOM to see the attribute appear on the underlying element.
 */
export const DescriptionMode = () => {
  return (
    <div className="py-m pl-l d-flex flex-column gap-l w-fitcontent align-items-start" style={{ marginLeft: '200px' }}>
      <p className="m-0">
        <strong>accessibilityRelation="description"</strong> (default)
      </p>

      <div className="d-flex flex-column gap-s">
        <p className="m-0">
          1. Button passed <strong>directly</strong> as the trigger — on hover/focus, <code>aria-describedby</code>{' '}
          lands on the underlying <code>&lt;button&gt;</code>.
        </p>
        <div className="w-fitcontent">
          <StatefulTooltip content="Downloads the document as a PDF file" accessibilityRelation="description">
            <Button theme="primary">Download (no wrapper)</Button>
          </StatefulTooltip>
        </div>
      </div>

      <div className="d-flex flex-column gap-s">
        <p className="m-0">
          2. Button wrapped in a <code>&lt;span&gt;</code> — on hover/focus, <code>aria-describedby</code> lands on the{' '}
          <code>&lt;span&gt;</code>, not on the button.
        </p>
        <StatefulTooltip content="Downloads the document as a PDF file" accessibilityRelation="description">
          <span className="w-fitcontent">
            <Button theme="primary">Download (span wrapper)</Button>
          </span>
        </StatefulTooltip>
      </div>
    </div>
  );
};
DescriptionMode.storyName = 'Description (aria-describedby)';

/**
 * Label mode — the tooltip IS the accessible name of the trigger element.
 * Ideal for icon-only buttons where no visible text label exists.
 * The trigger gets `aria-labelledby`.
 */
export const LabelMode = () => {
  return (
    <div className="py-m pl-l d-flex flex-column gap-m w-fitcontent align-items-start" style={{ marginLeft: '200px' }}>
      <p className="m-0">
        <strong>accessibilityRelation="label"</strong>
      </p>
      <p className="m-0">
        The icon button has no visible text — the tooltip provides the accessible name via <code>aria-labelledby</code>.
      </p>
      <div className="d-flex gap-m">
        <StatefulTooltip content="Save" accessibilityRelation="label" id="tooltip-save">
          <Button theme="primary">
            <MIcon icon="save" />
          </Button>
        </StatefulTooltip>

        <StatefulTooltip content="Delete" accessibilityRelation="label" id="tooltip-delete">
          <Button theme="secondary">
            <MIcon icon="delete" />
          </Button>
        </StatefulTooltip>

        <StatefulTooltip content="Edit" accessibilityRelation="label" id="tooltip-edit">
          <Button theme="secondary">
            <MIcon icon="mode_edit" />
          </Button>
        </StatefulTooltip>
      </div>
    </div>
  );
};
LabelMode.storyName = 'Label (aria-labelledby)';

/**
 * Side-by-side comparison of both modes to illustrate when to use each.
 */
export const Comparison = () => {
  return (
    <div className="py-m pl-l d-flex flex-column gap-l" style={{ marginLeft: '200px' }}>
      <h4 className="m-0">Side-by-side comparison</h4>

      <div className="d-flex gap-xl">
        <div className="d-flex flex-column gap-s" style={{ minWidth: '280px' }}>
          <strong>Description mode (default)</strong>
          <p className="m-0 text-medium">Button has its own label. Tooltip is extra context.</p>
          <StatefulTooltip content="Opens the settings panel" accessibilityRelation="description">
            <Button theme="secondary">
              <MIcon icon="settings" /> Settings
            </Button>
          </StatefulTooltip>
          <code className="text-medium">aria-describedby → tooltip id</code>
        </div>

        <div className="d-flex flex-column gap-s" style={{ minWidth: '280px' }}>
          <strong>Label mode</strong>
          <p className="m-0 text-medium">Icon-only button. Tooltip IS the accessible name.</p>
          <StatefulTooltip content="Settings" accessibilityRelation="label" id="tooltip-settings-label">
            <Button theme="secondary">
              <MIcon icon="settings" />
            </Button>
          </StatefulTooltip>
          <code className="text-medium">aria-labelledby → tooltip id</code>
        </div>
      </div>
    </div>
  );
};
Comparison.storyName = 'Comparison';
