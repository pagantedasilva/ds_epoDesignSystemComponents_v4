import React from 'react';
import { Calendar, CalendarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Contributions } from '../../../Icons/Contributions';
import { OpenInNew } from '../../../Icons/OpenInNew';

export default {
  title: 'Experimental/Calendar',
  component: Calendar,
  parameters: {
    epo: 'drupal-playground',
    docs: {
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

export const PlaygroundLite = ({ ...args }: CalendarProps) => {
  const [value, setValue] = React.useState([]);
  const [css]: any = useStyletron();

  const _teleworkData = {
    '2022-02-17': {
      vacation: true,
    },
    '2022-02-16': {
      vacation: true,
    },
    '2022-02-15': {
      vacation: true,
    },
    '2022-02-22': {
      option: 'Telework',
    },
    '2022-02-23': {
      option: 'Telework',
      vacation: true,
    },
    '2022-02-25': {
      option: 'Telework',
    },
    '2022-03-04': {
      option: 'Telework',
    },
    '2022-03-02': {
      option: 'Telework',
    },
  };

  const buildYear = (_date: Date) => {
    const _year = _date.getFullYear();
    const _month = ('0' + (+_date.getMonth() + 1)).slice(-2);
    const _day = ('0' + _date.getDate()).slice(-2);
    return _year + '-' + _month + '-' + _day;
  };

  const DayLayout = (propsDayLayout: any) => {
    return (
      <>
        {_teleworkData[buildYear(propsDayLayout.$date)]?.option && (
          <div>
            <Button
              theme="primary"
              size="large"
              className={
                'mb-xs ' +
                css({
                  backgroundColor: 'var(--epods--color-signal-error-border) !important',
                })
              }
              onClick={() => {
                console.log('propsDay :: ', propsDayLayout.$date);
              }}
              isSelected={isToday(propsDayLayout.$date)}
            >
              <Contributions size="large" />
            </Button>
          </div>
        )}
        {_teleworkData[buildYear(propsDayLayout.$date)]?.vacation && (
          <div>
            <Button
              theme="primary"
              size="large"
              className={
                'mb-s ' +
                css({
                  backgroundColor: 'var(--epods--color-signal-info-border) !important',
                })
              }
              onClick={() => {
                console.log('propsDay :: ', propsDayLayout.$date);
              }}
              isSelected={isToday(propsDayLayout.$date)}
            >
              <OpenInNew size="large" />
            </Button>
          </div>
        )}
      </>
    );
  };

  const isToday = (someDate) => {
    const today = new Date();
    return (
      someDate.getDate() == today.getDate() &&
      someDate.getMonth() == today.getMonth() &&
      someDate.getFullYear() == today.getFullYear()
    );
  };

  return (
    <div className="p-m my-0">
      <Calendar
        monthsShown={2}
        dateLabel={(propsDay: Date) => {
          return <DayLayout $date={propsDay} />;
        }}
        {...args}
        overrides={{
          WeekdayHeader: {
            style: ({ $theme }: any) => ({
              width: '90px',
            }),
          },
          /* Week: {
						style: ({ $theme }: any) => ({
							width: '80px'
						}),
					}, */
          Day: {
            style: {
              width: '90px',
              height: '120px',
            },
          },
        }}
        trapTabbing
        value={value}
        onDayClick={({ date }: any) => {
          console.log(`${date} was clicked`);
        }}
        onChange={({ date }: { date: any }) => {
          setValue(date);
        }}
      />
    </div>
  );
};
export const PlaygroundLite2 = ({ ...args }: CalendarProps) => {
  const [value, setValue] = React.useState([]);
  const [css]: any = useStyletron();

  const _teleworkData = {
    '2022-02-17': {
      vacation: true,
    },
    '2022-02-16': {
      vacation: true,
    },
    '2022-02-15': {
      vacation: true,
    },
    '2022-02-22': {
      option: 'Telework',
    },
    '2022-02-23': {
      option: 'Telework',
      vacation: true,
    },
    '2022-02-25': {
      option: 'Telework',
    },
    '2022-03-04': {
      option: 'Telework',
    },
    '2022-03-02': {
      option: 'Telework',
    },
  };

  const buildYear = (_date: Date) => {
    const _year = _date.getFullYear();
    const _month = ('0' + (+_date.getMonth() + 1)).slice(-2);
    const _day = ('0' + _date.getDate()).slice(-2);
    return _year + '-' + _month + '-' + _day;
  };

  const DayLayout = (propsDayLayout: any) => {
    return (
      <>
        {_teleworkData[buildYear(propsDayLayout.$date)]?.option && (
          <div>
            <Button
              theme="primary"
              size="large"
              className={
                'mb-xs ' +
                css({
                  backgroundColor: 'var(--epods--color-signal-error-border) !important',
                })
              }
              onClick={() => {
                console.log('propsDay :: ', propsDayLayout.$date);
              }}
              isSelected={isToday(propsDayLayout.$date)}
            >
              <Contributions size="large" />
            </Button>
          </div>
        )}
        {_teleworkData[buildYear(propsDayLayout.$date)]?.vacation && (
          <div>
            <Button
              theme="primary"
              size="large"
              className={
                'mb-s ' +
                css({
                  backgroundColor: 'var(--epods--color-signal-info-border) !important',
                })
              }
              onClick={() => {
                console.log('propsDay :: ', propsDayLayout.$date);
              }}
              isSelected={isToday(propsDayLayout.$date)}
            >
              <OpenInNew size="large" />
            </Button>
          </div>
        )}
      </>
    );
  };

  const isToday = (someDate) => {
    const today = new Date();
    return (
      someDate.getDate() == today.getDate() &&
      someDate.getMonth() == today.getMonth() &&
      someDate.getFullYear() == today.getFullYear()
    );
  };

  return (
    <div className="p-m my-0">
      <Calendar
        monthsShown={2}
        overrides={{
          WeekdayHeader: {
            style: ({ $theme }: any) => ({
              width: '90px',
            }),
          },
          /* Week: {
						style: ({ $theme }: any) => ({
							width: '80px'
						}),
					}, */
          Day: {
            props: ({ onClick, ...propsDay }: any) => {
              return {
                children: (
                  <div>
                    {propsDay.children && (
                      <Button
                        theme="tertiary"
                        shape="pill"
                        className="mb-s"
                        onClick={() => {
                          console.log('propsDay :: ', propsDay.$date, propsDay);
                          console.log('propsDay :: search date 01 :: ', buildYear(propsDay.$date));
                        }}
                        isSelected={isToday(propsDay.$date)}
                      >
                        {propsDay.children}
                      </Button>
                    )}
                    <div /* "#" + ((1 << 24) * Math.random() | 0).toString(16) */>
                      {propsDay.children && <DayLayout {...propsDay} />}
                    </div>
                  </div>
                ),
              };
            },
            style: {
              width: '90px',
              height: '120px',
            },
          },
        }}
        trapTabbing
        value={value}
        onDayClick={({ date }: any) => {
          console.log(`${date} was clicked`);
        }}
        onChange={({ date }) => {
          setValue(date);
        }}
      />
    </div>
  );
};
