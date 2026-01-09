import { action } from '@storybook/addon-actions';
import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState, useRef } from 'react';
import { CorporateHeader, MobileMenuLayout, HideInItems, MobileHeaderSectionItems } from '../index';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';
import { DropdownSelectorOptionObject } from '../../DropdownSelector/types';
import { CorporateHeaderLogoSection, CorporateHeaderSearch, CorporateHeaderHamburgerButton } from '../Subcomponents';
import { CorporateHeaderStandardProps } from '../types';
import { focusRing } from '../../../Themes/base/focusRing';
import useScreenSize from '@epo/epods-react-components/lib/Utilities/hooks/useScreenSize';
import { DropdownButton } from '../../DropdownButton';
import { MegaMenuItem, MegaMenuBackButton, MobileMegaMenu } from '../../MegaMenu/Components';
import { IconButton } from '../../IconButton';
import { EMobileView } from '../MobileMenuLayout/types';
import { itemsLevel3, InFocus } from '../../MegaMenu/storybook/mockData';
import { Heading } from '../../MegaMenu/storybook/_Playground.docs.stories';
import { CorporateHeaderMDBreakpoint } from '../styles';
import { MegaMenu } from '../../MegaMenu';
export default {
  title: 'Navigation/Corporate Header',
  component: CorporateHeader,
  argTypes: {
    overrides: { table: { disable: false } },
  },
};

const languages = [
  { shortLabel: 'EN', id: 'en_EN', label: 'English' },
  { shortLabel: 'DE', id: 'de_DE', label: 'Deutsch' },
  { shortLabel: 'FR', id: 'fr_FR', label: 'Français' },
];

const LanguageSelector = () => {
  const [css] = useStyletron();
  const [selectedValue, setSelectedValue] = useState<DropdownSelectorOptionObject[]>([]);

  const languageContext = useContext(LanguageContext);
  if (!languageContext) {
    throw new Error('LanguageContext is not provided');
  }

  const { language, setLanguage } = languageContext;

  useEffect(() => {
    if (language !== selectedValue?.[0]?.id) {
      const selectedLanguage: DropdownSelectorOptionObject[] = [];
      const languageObject = languages.find((languageItem) => languageItem.id === language);
      if (languageObject) {
        selectedLanguage.push({
          id: languageObject?.id,
          label: languageObject?.label,
          closedDisplayValue: languageObject?.shortLabel,
        });
      }
      setSelectedValue(selectedLanguage);
    }
  }, [language]);

  const onSelectHandler = (value) => {
    setSelectedValue(value);
    setLanguage(value?.[0]?.id);
  };

  return (
    <div className="w-fitcontent">
      <DropdownSelector value={selectedValue} onSelect={onSelectHandler} listPlacement="bottomRight">
        {languages.map((language) => (
          <DropdownSelectorOption key={language.id} value={language.id} closedDisplayValue={language.shortLabel}>
            {language.label}
          </DropdownSelectorOption>
        ))}
      </DropdownSelector>
    </div>
  );
};

const LanguageSelectorList = () => {
  const [css] = useStyletron();
  const languageContext = useContext(LanguageContext);

  if (!languageContext) {
    throw new Error('LanguageContext is not provided');
  }

  const { setLanguage } = languageContext;

  return (
    <ul
      className={`d-flex flex-column p-0 mt-s mb-0 mx-0 ${css({
        gap: '8px',
        listStyle: 'none',
      })}`}
    >
      {languages.map((lang) => {
        return <MegaMenuItem key={lang.id} id={lang.id} label={lang.label} onClick={() => setLanguage(lang.id)} />;
      })}
    </ul>
  );
};
const LanguageButton = ({ onClick }) => {
  const languageContext = useContext(LanguageContext);
  if (!languageContext) {
    throw new Error('LanguageContext is not provided');
  }

  const { language } = languageContext;

  const currentLangShort = languages.find((l) => l.id === language)?.shortLabel || 'EN';
  return (
    <Button size="medium" theme="minimal" aria-label={'lang'} onClick={onClick}>
      {currentLangShort}
    </Button>
  );
};

const LanguageContext = createContext<{
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
} | null>(null);

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState('fr_FR');

  const value = useMemo(() => ({ language, setLanguage }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

const LinkMenu = ({ link }) => {
  const [css] = useStyletron();
  const viewPortSize = useScreenSize();

  const wrapperLinkStyle = {
    borderBottom: '2px solid transparent',
    height: '36px',
    ':hover': {
      borderBottom: '2px solid var(--epods--color-corporate-cool-grey-15)',
    },
    ':active': {
      borderBottom: '2px solid var(--epods--color-corporate-red)',
    },
  };
  const linkStyle = {
    color: 'var(--epods--color-corporate-cool-grey-15)',
    ':hover': {
      textDecorationLine: 'none !important',
    },
    ':focus-visible': {
      ...focusRing,
    },
    ':active': {
      color: 'var(--epods--color-corporate-red) !important',
      textDecorationLine: 'none',
    },
  };

  if (link?.labelDisplayBreakpoint && viewPortSize.width < link.labelDisplayBreakpoint) {
    return null;
  }

  return (
    <span className={`d-flex align-items-center mx-m ${css(wrapperLinkStyle)}`}>
      <a href={link.href} className={`rounded h6 ${css(linkStyle)}`}>
        {link.label}
      </a>
    </span>
  );
};

const LinksMenuDropdown = ({ links }) => {
  return (
    <DropdownButton
      buttonComponent={<IconButton icon="more_horiz" size="medium" theme="minimal" />}
      items={links}
      onClick={({ item }) => {
        console.log('selected item ', item);
      }}
    />
  );
};

const links = [
  { label: 'Home', href: 'javascript:void(0)' },
  { label: 'Searching for patents', labelDisplayBreakpoint: 660, href: 'javascript:void(0)' },
  { label: 'Apply for a patent', labelDisplayBreakpoint: 800, href: 'javascript:void(0)' },
  { label: 'Law & practise', labelDisplayBreakpoint: 960, href: 'javascript:void(0)' },
  { label: 'News & events', labelDisplayBreakpoint: 1060, href: 'javascript:void(0)' },
  { label: 'Learning', labelDisplayBreakpoint: 1150, href: 'javascript:void(0)' },
  { label: 'About us', labelDisplayBreakpoint: 1280, href: 'javascript:void(0)' },
];

const LinksMenu = () => {
  const { width: viewportWidth } = useScreenSize();

  const shouldDropdownMenuBeDisplayed = React.useMemo(() => {
    return links.some((item) => viewportWidth < (item.labelDisplayBreakpoint ?? 0));
  }, [viewportWidth]);

  const dropdownMenuItemsDisplayed = React.useMemo(() => {
    return links.filter((item) => item.labelDisplayBreakpoint && viewportWidth < item.labelDisplayBreakpoint);
  }, [viewportWidth]);

  return (
    <div className="d-flex justify-content-center flex-grow-1">
      {links.map((link) => (
        <LinkMenu link={link} />
      ))}
      {shouldDropdownMenuBeDisplayed && <LinksMenuDropdown links={dropdownMenuItemsDisplayed} />}
    </div>
  );
};
interface LinksMenuMobileProps {
  onClick: (view: EMobileView) => void;
}

const LinksMenuMobile: React.FC<LinksMenuMobileProps> = ({ onClick }) => {
  const [css] = useStyletron();

  return (
    <ul className={`p-0 m-0 ${css({ listStyle: 'none' })}`}>
      {links.map((link, index) => (
        <MegaMenuItem
          key={index}
          id={index}
          label={link.label}
          onClick={() => onClick(EMobileView.MegaMenu)}
          hasSubItems
        />
      ))}
    </ul>
  );
};
export const Example = ({ ...args }: CorporateHeaderStandardProps) => {
  const [mobileView, setMobileView] = useState<EMobileView>(EMobileView.Root);
  const [mobileMenuOpen, setMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(true);
  const burgerButtonRef = useRef<HTMLButtonElement>(null);

  const [isActive, setIsActive] = useState(false);
  const overlaySearchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (overlaySearchRef.current && !overlaySearchRef.current.contains(event.target as Node)) {
        setIsActive(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { width: viewportWidth } = useScreenSize();
  const [css] = useStyletron();

  const handleChangeMobileView = (view: typeof mobileView) => () => setMobileView(view);

  const handleOpenMenu = (val: boolean) => () => {
    setMenuOpen(val);

    if (!val && burgerButtonRef.current) {
      burgerButtonRef.current.focus();
    }
  };

  const renderSearchInput = (variant: 'overlay' | 'inline') => (
    <CorporateHeaderSearch
      ref={variant === 'overlay' ? overlaySearchRef : undefined}
      placeholder="Search here"
      searchButtonLabel="Search button"
      onSearchEnter={(query) => action('searchInput')(query)}
      variant={variant}
      isActive={variant === 'overlay' ? isActive : undefined}
      onActiveChange={variant === 'overlay' ? setIsActive : undefined}
    >
      <DropdownSelectorOption selected>Website</DropdownSelectorOption>
      <DropdownSelectorOption value="Patents">Patents</DropdownSelectorOption>
    </CorporateHeaderSearch>
  );

  const content = useMemo<{ [key in EMobileView]: () => React.JSX.Element }>(
    () => ({
      root: () => (
        <>
          {renderSearchInput('inline')}
          <LinksMenuMobile onClick={handleChangeMobileView(EMobileView.MegaMenu)} />
        </>
      ),
      megaMenu: () => (
        <MobileMegaMenu
          items={itemsLevel3}
          onRootBackClick={handleChangeMobileView(EMobileView.Root)}
          heading={<Heading mobileView />}
        />
      ),
      language: () => (
        <>
          <MegaMenuBackButton onClick={handleChangeMobileView(EMobileView.Root)} label="Back" id="back" />
          <LanguageSelectorList />
        </>
      ),
    }),
    [itemsLevel3, handleChangeMobileView, renderSearchInput]
  );

  return (
    <>
      <LanguageProvider>
        <CorporateHeader menuButtonLabel="Open menu" {...args}>
          <CorporateHeaderLogoSection logoLabel="Logo icon" onClick={(event) => action('logoClick')(event)} />
          <HideInItems>
            <LinksMenu />
            {renderSearchInput('overlay')}
            <LanguageSelector />
          </HideInItems>
          {viewportWidth < CorporateHeaderMDBreakpoint && (
            <IconButton icon="search" theme="minimal" onClick={handleOpenMenu(true)} />
          )}
          <CorporateHeaderHamburgerButton ariaLabel="menu" onClick={handleOpenMenu(true)} ref={burgerButtonRef} />
          <MobileMenuLayout
            isOpen={mobileMenuOpen}
            view={mobileView}
            onClose={handleOpenMenu(false)}
            onHome={handleChangeMobileView(EMobileView.Root)}
            content={content}
          >
            <MobileHeaderSectionItems>
              <LanguageButton onClick={handleChangeMobileView(EMobileView.Language)} />
            </MobileHeaderSectionItems>
          </MobileMenuLayout>
        </CorporateHeader>
      </LanguageProvider>

      {megaMenuOpen ? (
        <MegaMenu
          heading={<Heading />}
          onClose={() => setMegaMenuOpen(false)}
          containerClassname="w-auto h-auto"
          inFocusClassname={css({ maxWidth: `${CorporateHeaderMDBreakpoint}px` })}
          inFocusContainer={<InFocus />}
          items={itemsLevel3}
        />
      ) : (
        <Button className="m-l" onClick={() => setMegaMenuOpen(true)}>
          Open Menu
        </Button>
      )}
    </>
  );
};
