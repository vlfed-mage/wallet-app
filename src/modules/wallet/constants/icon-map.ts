import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

import { faAmazon, faApple } from '@fortawesome/free-brands-svg-icons';
import {
  faBullseye,
  faCouch,
  faCreditCard,
  faFilm,
} from '@fortawesome/free-solid-svg-icons';

const ICON_MAP: Record<string, IconDefinition> = {
  'apple': faApple,
  'credit-card': faCreditCard,
  'couch': faCouch,
  'bullseye': faBullseye,
  'film': faFilm,
  'amazon': faAmazon,
};

const DEFAULT_ICON: IconDefinition = faCreditCard;

export const getTransactionIcon = (iconName: string): IconDefinition =>
  ICON_MAP[iconName] ?? DEFAULT_ICON;
