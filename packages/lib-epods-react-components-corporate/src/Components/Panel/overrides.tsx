import { borderStyle, borderWidth } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'src/Themes';
import { renderToggleIcon } from './styles';
import { focusRing } from '../../Themes/base/focusRing';
import { PanelOverrides } from 'baseui/accordion';

export const panelOverrides = (isExpanded?: boolean, hideSectionBorder?: boolean): PanelOverrides => {
  const shouldRenderBorder = isExpanded && !hideSectionBorder;
  return {
    ToggleIcon: { component: () => renderToggleIcon(isExpanded) },
    PanelContainer: {
      style: {
        ...borderWidth('0'),
      },
    },
    Header: {
      style: {
        borderColor: 'var(--epods--color-border-light)',
        color: 'inherit',
        backgroundColor: 'var(--epods--color-border-light)',
        ':hover': {
          color: 'inherit',
        },
        ':focus': {
          ...focusRing,
        },
      },
    },
    Content: {
      style: {
        ...borderWidth(shouldRenderBorder ? '1px' : '0'),
        borderTopWidth: '0px',
        ...borderStyle('solid'),
        borderColor: 'var(--epods--color-border)',
        marginBottom: '0',
        paddingBottom: '16px',
      } as StyleObject,
    },
  };
};
