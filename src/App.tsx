import { useRoutes } from 'react-router-dom';

import { ROUTES } from './router';

export const App = () => {
  return useRoutes(ROUTES);
};
