import { Providers } from './src/app/providers';
import { RootNavigator } from './src/navigation/RootNavigator';
import './src/global.css';

export default function App() {
  return (
    <Providers>
      <RootNavigator />
    </Providers>
  );
}
