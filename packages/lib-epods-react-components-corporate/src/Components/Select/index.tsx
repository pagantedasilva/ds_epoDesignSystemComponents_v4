import React from 'react';
import { Select as BaseSelect } from '@epo/epods-react-components/lib/Components/Select';
import { SelectProps, TranslationKeys } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';
import { defaultTranslations } from './i18n';

export type { Value } from '@epo/epods-react-components/lib/Components/Select/types';
export type { SelectProps } from './types';

export const Select = React.forwardRef((props: SelectProps, ref) => {
  const { overrides, size, searchable = false, customTranslations, locale = 'en', ...rest } = props;

  const t: TranslationKeys = {
    ...defaultTranslations,
    ...customTranslations,
  }[locale];

  return (
    <BaseSelect
      {...rest}
      ref={ref}
      type="select"
      searchable={searchable}
      placeholder={t.placeholder}
      overrides={mergeOverrides(customOverrides({ ...props, size, t }), overrides)}
      getOptionLabel={({ option }) => <div className="w-100 line-height-small">{option.label}</div>}
    />
  );
});
