import type { ICONS_WIDGET } from '../services/icons';

export type WidgetKey = keyof typeof ICONS_WIDGET;

export type props_widget = {
  type_icon: WidgetKey;
};
