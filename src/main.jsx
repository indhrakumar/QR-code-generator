import { createRoot } from "react-dom/client";
import "./index.css";
import { QrCode } from "./QrCode";

createRoot(document.getElementById("root")).render(
  <>
    <QrCode />
  </>,
);
