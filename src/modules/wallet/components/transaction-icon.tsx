import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { getTransactionIcon } from '../constants';

interface TransactionIconProps {
  color: string;
  icon: string;
  size?: 'small' | 'large';
}

const SIZE_CLASSES = {
  small: { container: 'h-12 w-12', icon: 'text-lg' },
  large: { container: 'h-14 w-14', icon: 'text-xl' },
};

const LIGHT_THRESHOLD = 180;

function isLightColor(hex: string): boolean {
  const cleanHex: string = hex.replace('#', '');
  const red: number = parseInt(cleanHex.substring(0, 2), 16);
  const green: number = parseInt(cleanHex.substring(2, 4), 16);
  const blue: number = parseInt(cleanHex.substring(4, 6), 16);
  const brightness: number = (red * 299 + green * 587 + blue * 114) / 1000;
  return brightness > LIGHT_THRESHOLD;
}

export const TransactionIcon = ({
  color,
  icon,
  size = 'small',
}: TransactionIconProps) => {
  const { container, icon: iconSize } = SIZE_CLASSES[size];
  const iconDefinition = getTransactionIcon(icon);
  const iconColor: string = isLightColor(color)
    ? 'text-gray-700'
    : 'text-white';

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-lg ${container}`}
      style={{ backgroundColor: color }}
    >
      <FontAwesomeIcon
        icon={iconDefinition}
        className={`${iconColor} ${iconSize}`}
      />
    </div>
  );
};
