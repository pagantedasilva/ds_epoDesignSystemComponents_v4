import { borderColor, borderStyle, borderWidth } from '@epo/epods-react-components/src/Utilities/utils/Theming';
import { StyleObject } from 'src/Themes';
import { corporateThemes, renderToggleIcon } from './styles';

export const panelOverrides = (isExpanded, theme, props) => {
  return {
    ToggleIcon: { component: () => renderToggleIcon(isExpanded) },
    PanelContainer: {
      style: {
        ...borderWidth('0'),
      },
    },
    Header: {
      style: {
        ...borderWidth('1px'),
        ...borderStyle('solid'),
        ...borderColor(corporateThemes[theme]['header']['border-color']),
        ...(isExpanded && props.hideSeparator && { borderBottomWidth: '0' }),
        color: corporateThemes[theme]['header']['color'],
        backgroundColor: corporateThemes[theme]['header']['background-color'],
        ':hover': {
          color: corporateThemes[theme]['header']['color'],
        },
      } as StyleObject,
    },
    Content: {
      style: {
        ...borderWidth(isExpanded ? '1px' : '0'),
        ...borderStyle('solid'),
        ...borderColor(corporateThemes[theme]['header']['border-color']),
        ...(isExpanded && props.hideSeparator && { borderTopWidth: '0' }),
        marginBottom: '0',
        paddingBottom: '16px',
      } as StyleObject,
    },
  };
};
