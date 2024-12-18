import React from 'react';
import { useStyletron } from 'styletron-react';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { ListItem } from '../../ListItem';
import { Truncated } from '@epo/epods-react-components/lib/Components/Typography';

export default {
  title: 'Navigation/Megamenu',
  argTypes: {},
};

const firstColumStyles = {
  background: 'var(--epods--color-corporate-cool-grey-97)',
};

const secondColumStyles = {
  background: 'var(--epods--color-corporate-cool-grey-94)',
};

const items = [
  {
    title: 'Download title',
    description: (
      <Truncated truncate={3} styles="C5s">
        PDF 1,2MB I Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the
        public space
      </Truncated>
    ),
    image: <img src="https://picsum.photos/180/100" />,
    simpleIcon: 'navigate_next',
  },
  {
    title: 'Download title',
    description: (
      <Truncated truncate={3} styles="C5s">
        PDF 1,2MB I Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the
        public space
      </Truncated>
    ),
    image: <img src="https://picsum.photos/180/100" />,
    simpleIcon: 'navigate_next',
  },
  {
    title: 'Download title',
    description: (
      <Truncated truncate={3} styles="C5s">
        PDF 1,2MB I Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the
        public space
      </Truncated>
    ),
    image: <img src="https://picsum.photos/180/100" />,
    simpleIcon: 'navigate_next',
  },
];

export const Playground = () => {
  const [css] = useStyletron();
  return (
    <div className="container">
      <div className="row">
        <div className={`${css(firstColumStyles)} col-1 d-none d-lg-block`}></div>
        <div className={`${css(firstColumStyles)} col-12 col-md-4 col-lg-3 py-l`}>
          <div className="my-l px-s d-flex flex-column">
            <div className="mb-l">
              <h3>Title</h3>
              <p>Paragraph</p>
              <Button theme="secondary">Button label</Button>
            </div>
            <div className="mt-l">
              <Link className="d-block text-primary py-xs mb-xs">Technology</Link>
              <Link className="d-block text-primary py-xs pr-m mb-xs d-flex align-items-center justify-content-between">
                <span>Link</span>
                <MIcon icon="navigate_next" />
              </Link>
              <Link className="d-block text-primary py-xs pr-m mb-xs d-flex align-items-center justify-content-between">
                <span>Link</span>
                <MIcon icon="navigate_next" />
              </Link>
              <Link className="d-block text-primary py-xs pr-m mb-xs d-flex align-items-center justify-content-between">
                <span>Link</span>
                <MIcon icon="navigate_next" />
              </Link>
            </div>
          </div>
        </div>
        <div className={`${css(secondColumStyles)} col-12 col-md-8 col-lg-7 py-l`}>
          <div className="my-l px-s d-flex flex-column">
            <h5>In focus:</h5>
            <div>
              {items.map((item, index) => {
                return (
                  <>
                    <ListItem
                      title={item.title}
                      description={item.description}
                      image={item.image}
                      simpleIcon={item.simpleIcon}
                      className={`border-0 m-0 ${css({
                        cursor: 'pointer',
                      })}`}
                      mainContentClassName="align-self-center"
                      imageClassName={css({
                        height: '100px !important',
                      })}
                      rootClassName="align-items-center"
                    />
                    {index < items.length - 1 && <hr className="m-0 border-0 border-top" />}
                  </>
                );
              })}
            </div>
          </div>
        </div>
        <div className={`${css(secondColumStyles)} col-1 d-none d-lg-block`}></div>
      </div>
    </div>
  );
};
