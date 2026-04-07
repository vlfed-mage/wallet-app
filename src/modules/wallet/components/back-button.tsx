import { useNavigate } from 'react-router-dom';

import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { ROUTE_PATHS } from '@/router';

export const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = (): void => {
    navigate(ROUTE_PATHS.transactionsList);
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="mb-4 flex items-center gap-2 text-[13px] text-blue-500"
    >
      <FontAwesomeIcon icon={faArrowLeft} />
      <span>Back</span>
    </button>
  );
};
