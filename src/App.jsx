import { AppRouter } from './routes/AppRouter.jsx';
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx';

export default function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}
