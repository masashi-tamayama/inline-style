import { Emotion } from "./components/Emotion";
import { CssModules } from "./components/CssModules";
import { InlineStyle } from "./components/InlineStyle";
import { StyledComponent } from "./components/StyledComponent";
import { StyledJsx } from "./components/StyledJsx";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <div>
        <InlineStyle />
        <CssModules />
        <StyledJsx />
        <StyledComponent />
        <Emotion />
      </div>
    </div>
  );
}