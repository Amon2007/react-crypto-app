import AppLaout from "./components/layout/AppLaout";
import { CryptoContextProvider } from "./context/crypto-context";

export default function App() {
  return (
    <CryptoContextProvider>
      <AppLaout />
    </CryptoContextProvider>
  );
}
