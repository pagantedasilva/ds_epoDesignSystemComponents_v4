import React from 'react';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { C5, C6, Caption, H1, H2, H3, H4, H5, H6, Label, Paragraph } from '../';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { withTooltip } from '../../../Utilities/hoc';
import { TButton } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { LayerTooltip } from '../../Layer';
import { ContextMenu, ContextMenuItem } from '../../Contextmenu-next';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { BasicItem } from '../../List';
export default {
  title: 'Drupal/Typography/Paragraph',
  component: Paragraph,
  argTypes: {
    size: {
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
    },
    truncate: { type: 'number' },
    columnWidth: { type: 'number' },
    columnCount: { type: 'number' },
    contextualContentExample: { type: 'string' },
    tooltipExample: { type: 'string' },
    tooltip: { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
        code: ``,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = (args: any) => {
  const _cx = () => {
    if (args.contextualContentExample) {
      return {
        contextualContent: (
          <FocusManager direction={ArrowDirection.UpDown}>
            <ContextMenuItem>
              <div style={{ width: '350px' }}>
                <BasicItem
                  size={args.size}
                  icon={'warning'}
                  label={args.contextualContentExample}
                  onClick={(e) => {
                    alert(args.contextualContentExample);
                  }}
                  onKeyPress={(e) => {
                    alert(args.contextualContentExample);
                  }}
                />
              </div>
              <div className="m-s pt-s border-top border-light">
                <PlaceholderComponent className="m-m w-auto" />
              </div>
            </ContextMenuItem>
          </FocusManager>
        ),
      };
    }
    return {};
  };
  const _tt = () => {
    if (args.tooltipExample) {
      return {
        tooltip: {
          content: (
            <Paragraph size={args.size} className="m-0 text-inverted">
              {args.tooltipExample}
            </Paragraph>
          ),
        },
      };
    }
    return {};
  };

  return (
    <div className="m-l p-l">
      <Label {...args}>Source sans pro</Label>
      <Paragraph {...args} {..._tt()} {..._cx()}>
        Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif
        typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes,
        for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an
        issue with other typeface family, including Open Sans.
      </Paragraph>
      <Caption {...args}>Neutral typography</Caption>
      <hr />
      <h2>Headings</h2>
      <table>
        <thead>
          <th>h-tags</th>
          <th>h-tags with h-class</th>
          <th>Comment</th>
        </thead>
        <tbody className="font-ansera font-serif">
          <tr>
            <td>
              <H1>Header 1</H1>
            </td>
            <H1 className="h1">Header 1</H1>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td>
              <H2>Header 2</H2>
            </td>
            <td>
              <H2 className="h2">Header 2</H2>
            </td>
            <td></td>
          </tr>
          <tr>
            <td>
              <H3>Header 3</H3>
            </td>
            <td>
              <H3 className="h3">Header 3</H3>
            </td>
            <td></td>
          </tr>
          <tr>
            <td>
              <H4>Header 4</H4>
            </td>
            <td>
              <H4 className="h4">Header 4</H4>
            </td>
            <td></td>
          </tr>
          <tr>
            <td>
              <H5>Header 5</H5>
            </td>
            <td>
              <H5 className="h5">Header 5</H5>
            </td>
            <td></td>
          </tr>
          <tr>
            <td>
              <H6>Header 6</H6>
            </td>
            <td>
              <H6 className="h6">Header 6</H6>
            </td>
            <td></td>
          </tr>
          <tr>
            <td>
              <C5>C5</C5>
            </td>
            <td>
              <C5>C5</C5>
            </td>
            <td></td>
          </tr>
          <tr>
            <td>
              <C6>C6</C6>
            </td>
            <td>
              <C6>C6</C6>
            </td>
            <td></td>
          </tr>
          <tr>
            <td>
              <C6>C6</C6>
            </td>
            <td>
              <C6>C6</C6>
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
      <h2>Other tags</h2>
      <table>
        <thead>
          <th>standard tag</th>
          <th>tags with class</th>
          <th>Comment</th>
        </thead>
        <tbody className="font-ansera font-serif">
          <tr>
            <td>
              <p>
                The typographic scale is built from the base font unit used as the reference multiplier that defines the
                default font text size.
              </p>
            </td>
            <p>
              The typographic scale is built from the base font unit used as the reference multiplier that defines the
              default font text size.
            </p>
            <td></td>
            <td>p-tag</td>
          </tr>
          <tr>
            <td>
              <p>
                <b>bold</b> and <strong>strong</strong>
              </p>
            </td>
            <td>
              <p className="p">
                <b className="bold">bold</b> and <strong className="strong">strong</strong>
              </p>
            </td>
            <td>b and strong</td>
          </tr>
          <tr>
            <td>
              <p>
                Regular
                <br />
                ABCDEFGHIJKLMÑOPQRSTUVWXYZ
                <br />
                abcdefghijklmnñopqrstuvwxyz
                <br />
                1234567890!”#@?/%€0+-=
              </p>
            </td>
            <td>
              <p className="p">
                Source Sans Pro Regular
                <br />
                ABCDEFGHIJKLMÑOPQRSTUVWXYZ
                <br />
                abcdefghijklmnñopqrstuvwxyz
                <br />
                1234567890!”#@?/%€0+-=
              </p>
            </td>
            <td>mixed 1</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
