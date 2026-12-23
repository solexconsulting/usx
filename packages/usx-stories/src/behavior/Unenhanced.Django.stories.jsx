import React from 'react';
import * as AccordionDjangoStories from '../../../usx-components/src/accordion/stories/Accordion.Django.stories.jsx';
import * as BannerDjangoStories from '../../../usx-components/src/banner/stories/Banner.Django.stories.jsx';
import * as CharacterCountDjangoStories from '../../../usx-components/src/character-count/stories/CharacterCount.Django.stories.jsx';
import * as ComboboxDjangoStories from '../../../usx-components/src/combobox/stories/Combobox.Django.stories.jsx';
import * as DatePickerDjangoStories from '../../../usx-components/src/date-picker/stories/DatePicker.Django.stories.jsx';
import * as DateRangePickerDjangoStories from '../../../usx-components/src/date-range-picker/stories/DateRangePicker.Django.stories.jsx';
import * as HeaderDjangoStories from '../../../usx-components/src/header/stories/Header.Django.stories.jsx';
import * as InPageNavDjangoStories from '../../../usx-components/src/in-page-nav/stories/InPageNav.Django.stories.jsx';
import * as LanguageSelectorDjangoStories from '../../../usx-components/src/language-selector/stories/LanguageSelector.Django.stories.jsx';
import * as ModalDjangoStories from '../../../usx-components/src/modal/stories/Modal.Django.stories.jsx';
import * as RangeSliderDjangoStories from '../../../usx-components/src/range-slider/stories/RangeSlider.Django.stories.jsx';
import * as TableDjangoStories from '../../../usx-components/src/table/stories/Table.Django.stories.jsx';
import * as TimePickerDjangoStories from '../../../usx-components/src/time-picker/stories/TimePicker.Django.stories.jsx';
import * as CarouselDjangoStories from '../../../usx-components/src/carousel/stories/Carousel.Django.stories.jsx';
import * as DataTableDjangoStories from '../../../usx-components/src/data-table/stories/DataTable.Django.stories.jsx';
import * as DrawerDjangoStories from '../../../usx-components/src/drawer/stories/Drawer.Django.stories.jsx';
import * as FileInputDjangoStories from '../../../usx-components/src/file-input/stories/FileInput.Django.stories.jsx';
import * as LayoutDjangoStories from '../../../usx-components/src/layout/stories/Layout.Django.stories.jsx';
import * as PopoverDjangoStories from '../../../usx-components/src/popover/stories/Popover.Django.stories.jsx';
import * as ThemePickerDjangoStories from '../../../usx-components/src/theme-picker/stories/ThemePicker.Django.stories.jsx';

export default {
  id: 'states-unenhanced-django-components', title: 'Behavior/Unenhanced',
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

export const AccordionDjango = { ...moved(AccordionDjangoStories, 'Unenhanced'), name: 'Accordion' };
export const BannerDjango = { ...moved(BannerDjangoStories, 'Unenhanced'), name: 'Banner' };
export const CarouselDjango = { ...moved(CarouselDjangoStories, 'Unenhanced'), name: 'Carousel' };
export const CharacterCountDjango = { ...moved(CharacterCountDjangoStories, 'Unenhanced'), name: 'CharacterCount' };
export const ComboboxDjango = { ...moved(ComboboxDjangoStories, 'Unenhanced'), name: 'Combobox' };
export const DataTableDjango = { ...moved(DataTableDjangoStories, 'Unenhanced'), name: 'DataTable' };
export const DatePickerDjango = { ...moved(DatePickerDjangoStories, 'Unenhanced'), name: 'DatePicker' };
export const DateRangePickerDjango = { ...moved(DateRangePickerDjangoStories, 'Unenhanced'), name: 'DateRangePicker' };
export const DrawerDjango = { ...moved(DrawerDjangoStories, 'Unenhanced'), name: 'Drawer' };
export const FileInputUSWDSDjango = { ...moved(FileInputDjangoStories, 'UnenhancedUSWDS'), name: 'FileInput: USWDS unavailable' };
export const FileInputUSXDjango = { ...moved(FileInputDjangoStories, 'UnenhancedUSX'), name: 'FileInput: USX unavailable' };
export const HeaderDjango = { ...moved(HeaderDjangoStories, 'Unenhanced'), name: 'Header' };
export const InPageNavDjango = { ...moved(InPageNavDjangoStories, 'Unenhanced'), name: 'InPageNav' };
export const LanguageSelectorDjango = { ...moved(LanguageSelectorDjangoStories, 'Unenhanced'), name: 'LanguageSelector' };
export const LayoutDjango = { ...moved(LayoutDjangoStories, 'Unenhanced'), name: 'Layout' };
export const ModalDjango = { ...moved(ModalDjangoStories, 'Unenhanced'), name: 'Modal' };
export const PopoverDjango = { ...moved(PopoverDjangoStories, 'Unenhanced'), name: 'Popover' };
export const RangeSliderDjango = { ...moved(RangeSliderDjangoStories, 'Unenhanced'), name: 'RangeSlider' };
export const TableDjango = { ...moved(TableDjangoStories, 'Unenhanced'), name: 'Table' };
export const ThemePickerDjango = { ...moved(ThemePickerDjangoStories, 'Unenhanced'), name: 'ThemePicker' };
export const TimePickerDjango = { ...moved(TimePickerDjangoStories, 'Unenhanced'), name: 'TimePicker' };
