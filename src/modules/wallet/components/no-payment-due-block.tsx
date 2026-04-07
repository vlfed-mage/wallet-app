import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export const NoPaymentDueBlock = () => (
  <div className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm">
    <div className="flex flex-col gap-1">
      <span className="text-sm font-semibold text-gray-900">
        No Payment Due
      </span>
      <span className="text-sm leading-snug text-gray-500">
        You&apos;ve paid your September balance.
      </span>
    </div>
    <div className="mt-3 flex h-14 w-14 items-center justify-center self-end rounded-full bg-gray-200">
      <FontAwesomeIcon icon={faCheck} className="text-2xl text-gray-900" />
    </div>
  </div>
);
