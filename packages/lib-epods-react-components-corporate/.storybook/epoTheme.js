import { create } from '@storybook/theming/create';

export default create({
  base: 'default-theme',

  colorPrimary: '#066AE3',
  colorSecondary: '#066AE3',

  // UI
  //appBg: 'white',
  appContentBg: 'white',
  appBorderColor: '#eeeeee',
  appBorderRadius: 4,

  // Typography
  // fontBase: 'var(--epods--font-secondary)',
  fontCode: 'monospace',

  // Text colors
  textColor: '#404955',
  textInverseColor: 'rgba(255,255,255,0.9)',

  // Toolbar default and active colors
  barTextColor: '#066AE3',
  barSelectedColor: '#066AE3',
  barBg: '#f9f9f9',

  // Form colors
  inputBg: 'white',
  inputBorder: '#eeeeee',
  inputTextColor: '#066AE3',
  inputBorderRadius: 4,

  brandTitle: 'EPO DS',
  brandUrl: '',
  brandImage: './logo_epo.png',
});
