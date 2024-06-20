import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useState, useEffect, useRef, useImperativeHandle } from 'react';
import { Button } from '../../../Button';
import { CorporateHeaderSearchProps } from '../../types';
import { rootStyles, buttonStyles, activeStyles, inactiveStyles, inputStyles, inputWrapperStyles } from './style';
import { CorporateHeaderSearchDropdown, CorporateHeaderSearchDropdownOption } from './Dropdown';

export const CorporateHeaderSearch = React.forwardRef(
	(props: CorporateHeaderSearchProps, ref: ForwardedRef<HTMLElement>) => {
		const { placeholder, onSearchEnter, onInputChange, children, className = '', ...rest } = props;
		const [css] = useStyletron();
		const containerRef = useRef<HTMLDivElement>(null);
		const inputRef = useRef<HTMLInputElement>(null);

		const [isActive, setIsActive] = useState(true);
		const [inputValue, setInputValue] = useState('');

		const searchButtonFunction = () => {
			if (!isActive) {
				setIsActive(true);
			} else {
				onSearchEnter?.(inputValue);
			}
		};

		const handleClickOutside = (event: MouseEvent) => {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setIsActive(false);
			}
		};

		const handleKeyDown = (event: React.KeyboardEvent) => {
			if (event.key === 'Enter') {
				onSearchEnter?.((event.target as HTMLInputElement).value);
			}
		};

		const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
			setInputValue(event.target.value);
			onInputChange?.(event.target.value);
		};

		useEffect(() => {
			document.addEventListener('mousedown', handleClickOutside);
			return () => {
				document.removeEventListener('mousedown', handleClickOutside);
			};
		}, []);

		useEffect(() => {
			if (isActive && inputRef.current) {
				inputRef.current.focus();
			}
		}, [isActive]);

		useImperativeHandle(ref, () => containerRef.current as HTMLElement);

		return (
			<div className={`${className} ${css({ ...rootStyles })}`} {...rest} ref={containerRef}>
				<div className={css({ ...buttonStyles })}>
					<Button theme="minimal" onlyIcon iconBefore="search" onClick={searchButtonFunction} />
				</div>

				<div className={css({ ...inputWrapperStyles, ...(isActive ? activeStyles : inactiveStyles) })}>
					<CorporateHeaderSearchDropdown>
						<CorporateHeaderSearchDropdownOption>Website</CorporateHeaderSearchDropdownOption>
						<CorporateHeaderSearchDropdownOption value="Menu Item 1 value">
							Menu Item 1
						</CorporateHeaderSearchDropdownOption>
						<CorporateHeaderSearchDropdownOption value="Menu Item 2 value">
							Menu Item 2
						</CorporateHeaderSearchDropdownOption>
						<CorporateHeaderSearchDropdownOption value="Menu Item 3 value">
							Menu Item 3
						</CorporateHeaderSearchDropdownOption>
					</CorporateHeaderSearchDropdown>

					<input
						ref={inputRef}
						className={`${css({ ...inputStyles })}`}
						placeholder={placeholder}
						value={inputValue}
						onChange={handleInputChange}
						onKeyDown={handleKeyDown}
					/>
				</div>
			</div>
		);
	},
);
