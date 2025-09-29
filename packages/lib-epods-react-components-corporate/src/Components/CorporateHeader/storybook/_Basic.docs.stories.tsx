import { action } from '@storybook/addon-actions';
import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState, useRef } from 'react';
import { CorporateHeader, MobileMenuLayout, HideInItems, MobileHeaderSectionItems } from '../index';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Card, CardImage } from '../../Card';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';
import { DropdownSelectorOptionObject } from '../../DropdownSelector/types';
import { CorporateHeaderLogoSection, CorporateHeaderSearch, CorporateHeaderHamburgerButton } from '../Subcomponents';
import { CorporateHeaderStandardProps } from '../types';
import { Link } from '../../Link';
import useScreenSize from '@epo/epods-react-components/lib/Utilities/hooks/useScreenSize';
import { DropdownButton } from '../../DropdownButton';
import { MegaMenuItem, MegaMenuBackButton, MobileMegaMenu } from '../../MegaMenu/Components';
import { IconButton } from '../../IconButton';
import { EMobileView } from '../MobileMenuLayout/types';
import { itemsLevel3 } from '../../MegaMenu/storybook/mockData';
import { Heading } from '../../MegaMenu/storybook/_Playground.docs.stories';
import { CorporateHeaderMDBreakpoint } from '../styles';

export default {
  title: 'Navigation/Corporate Header',
  component: CorporateHeader,
  argTypes: {
    overrides: { table: { disable: false } },
  },
};

const cardData = Array(21).fill({
  title: 'Report on e-GCC meeting',
});

const renderContentCards = () =>
  cardData.map((data, index) => (
    <Card shadow={false} key={index}>
      <CardImage url="https://picsum.photos/600/300"></CardImage>
      <div className="mt-m d-flex flex-column gap-xs">
        <h5 className="my-0">{data.title}</h5>
      </div>
    </Card>
  ));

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
    <div className={css({ width: 'fit-content' })}>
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
      className={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        listStyle: 'none',
        margin: 0,
        marginTop: '8px',
        padding: 0,
      })}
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
    marginLeft: 'var(--epods--space-inset-m)',
    marginRight: 'var(--epods--space-inset-m)',
    display: 'flex',
    alignItems: 'center',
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
    lineHeight: 'var(--epods--line-height-h6)',
    ':hover': {
      color: 'var(--epods--color-corporate-cool-grey-15) !important',
      textDecorationLine: 'none !important',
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
    <span className={css(wrapperLinkStyle)}>
      <Link href={link.href} className={css(linkStyle)}>
        {link.label}
      </Link>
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
  const [css] = useStyletron();
  const { width: viewportWidth } = useScreenSize();

  const linksContainerStyle = {
    fontSize: 'var(--epods--font-size-h6)',
    lineHeight: 'var(--epods--line-height-h6)',
    display: 'flex',
    justifyContent: 'center',
  };

  const shouldDropdownMenuBeDisplayed = React.useMemo(() => {
    return links.some((item) => viewportWidth < (item.labelDisplayBreakpoint ?? 0));
  }, [viewportWidth]);

  const dropdownMenuItemsDisplayed = React.useMemo(() => {
    return links.filter((item) => item.labelDisplayBreakpoint && viewportWidth < item.labelDisplayBreakpoint);
  }, [viewportWidth]);

  return (
    <div className={`flex-grow-1 ${css(linksContainerStyle)}`}>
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
  const ulStyle = css({ listStyle: 'none', margin: 0, padding: 0 });

  return (
    <ul className={ulStyle}>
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
  const burgerButtonRef = useRef<HTMLButtonElement>(null);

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
      placeholder="Search here"
      searchButtonLabel="Search button"
      onSearchEnter={(query) => action('searchInput')(query)}
      variant={variant}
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
          heading={<Heading />}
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

      <div
        className={`p-l d-flex justify-content-between flex-wrap ${css({
          gap: 'var(--epods--space-inset-m)',
        })}`}
      >
        {renderContentCards()}
      </div>
    </>
  );
};
