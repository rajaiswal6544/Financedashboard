import { DashboardPage } from './pages/DashboardPage';
import { useThemeEffect } from './hooks/useThemeEffect';

const App = () => {
  useThemeEffect();

  return <DashboardPage />;
};

export default App;
