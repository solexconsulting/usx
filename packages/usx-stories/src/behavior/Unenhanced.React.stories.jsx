import React from 'react';
import * as AccordionReactStories from '../../../usx-components/src/accordion/stories/Accordion.React.stories.jsx';
import * as BannerReactStories from '../../../usx-components/src/banner/stories/Banner.React.stories.jsx';
import * as CharacterCountReactStories from '../../../usx-components/src/character-count/stories/CharacterCount.React.stories.jsx';
import * as ComboboxReactStories from '../../../usx-components/src/combobox/stories/Combobox.React.stories.jsx';
import * as DatePickerReactStories from '../../../usx-components/src/date-picker/stories/DatePicker.React.stories.jsx';
import * as DateRangePickerReactStories from '../../../usx-components/src/date-range-picker/stories/DateRangePicker.React.stories.jsx';
import * as HeaderReactStories from '../../../usx-components/src/header/stories/Header.React.stories.jsx';
import * as InPageNavReactStories from '../../../usx-components/src/in-page-nav/stories/InPageNav.React.stories.jsx';
import * as LanguageSelectorReactStories from '../../../usx-components/src/language-selector/stories/LanguageSelector.React.stories.jsx';
import * as ModalReactStories from '../../../usx-components/src/modal/stories/Modal.React.stories.jsx';
import * as RangeSliderReactStories from '../../../usx-components/src/range-slider/stories/RangeSlider.React.stories.jsx';
import * as TableReactStories from '../../../usx-components/src/table/stories/Table.React.stories.jsx';
import * as TimePickerReactStories from '../../../usx-components/src/time-picker/stories/TimePicker.React.stories.jsx';
import * as CarouselReactStories from '../../../usx-components/src/carousel/stories/Carousel.React.stories.jsx';
import * as DataTableReactStories from '../../../usx-components/src/data-table/stories/DataTable.React.stories.jsx';
import * as DrawerReactStories from '../../../usx-components/src/drawer/stories/Drawer.React.stories.jsx';
import * as FileInputReactStories from '../../../usx-components/src/file-input/stories/FileInput.React.stories.jsx';
import * as LayoutReactStories from '../../../usx-components/src/layout/stories/Layout.React.stories.jsx';
import * as PopoverReactStories from '../../../usx-components/src/popover/stories/Popover.React.stories.jsx';
import * as ThemePickerReactStories from '../../../usx-components/src/theme-picker/stories/ThemePicker.React.stories.jsx';

export default {
  id: 'states-unenhanced-react-components', title: 'Behavior/Unenhanced',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'These stories show how components behave when JavaScript cannot enhance their markup. This can happen when an application misses an initializer or loads it too early, when a script fails to load, when JavaScript is disabled, or when a browser lacks a needed capability. Each example retains its rendered content and shows which interactions depend on enhancement.',
      },
    },
  },
};

// Reuse each component story's renderer and initializer along with its own description.
const moved = (module, key) => {
  const meta = module.default;
  const story = module[key];
  return {
    ...story,
    argTypes: { ...meta.argTypes, ...story.argTypes },
    decorators: [...(meta.decorators || []), ...(story.decorators || [])],
    parameters: {
      ...(meta.parameters?.layout ? { layout: meta.parameters.layout } : {}),
      ...story.parameters,
    },
    render: story.render ?? meta.render ?? ((args) => React.createElement(meta.component, args)),
  };
};

export const AccordionReact = { ...moved(AccordionReactStories, 'Unenhanced'), name: 'Accordion' };
export const BannerReact = { ...moved(BannerReactStories, 'Unenhanced'), name: 'Banner' };
export const CarouselReact = { ...moved(CarouselReactStories, 'Unenhanced'), name: 'Carousel' };
export const CharacterCountReact = { ...moved(CharacterCountReactStories, 'Unenhanced'), name: 'CharacterCount' };
export const ComboboxReact = { ...moved(ComboboxReactStories, 'Unenhanced'), name: 'Combobox' };
export const DataTableReact = { ...moved(DataTableReactStories, 'Unenhanced'), name: 'DataTable' };
export const DatePickerReact = { ...moved(DatePickerReactStories, 'Unenhanced'), name: 'DatePicker' };
export const DateRangePickerReact = { ...moved(DateRangePickerReactStories, 'Unenhanced'), name: 'DateRangePicker' };
export const DrawerReact = { ...moved(DrawerReactStories, 'Unenhanced'), name: 'Drawer' };
export const FileInputUSWDSReact = { ...moved(FileInputReactStories, 'UnenhancedUSWDS'), name: 'FileInput: USWDS unavailable' };
export const FileInputUSXReact = { ...moved(FileInputReactStories, 'UnenhancedUSX'), name: 'FileInput: USX unavailable' };
export const HeaderReact = { ...moved(HeaderReactStories, 'Unenhanced'), name: 'Header' };
export const InPageNavReact = { ...moved(InPageNavReactStories, 'Unenhanced'), name: 'InPageNav' };
export const LanguageSelectorReact = { ...moved(LanguageSelectorReactStories, 'Unenhanced'), name: 'LanguageSelector' };
export const LayoutReact = { ...moved(LayoutReactStories, 'Unenhanced'), name: 'Layout' };
export const ModalReact = { ...moved(ModalReactStories, 'Unenhanced'), name: 'Modal' };
export const PopoverReact = { ...moved(PopoverReactStories, 'Unenhanced'), name: 'Popover' };
export const RangeSliderReact = { ...moved(RangeSliderReactStories, 'Unenhanced'), name: 'RangeSlider' };
export const TableReact = { ...moved(TableReactStories, 'Unenhanced'), name: 'Table' };
export const ThemePickerReact = { ...moved(ThemePickerReactStories, 'Unenhanced'), name: 'ThemePicker' };
export const TimePickerReact = { ...moved(TimePickerReactStories, 'Unenhanced'), name: 'TimePicker' };
