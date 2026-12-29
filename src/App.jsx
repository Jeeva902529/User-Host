import { MotionConfig } from "framer-motion";
import "./App.css";
import Routes from "./components/Routes";
import { ToastProvider } from "./components/ToastProvider";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Routes />
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
