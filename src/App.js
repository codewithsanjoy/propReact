import { useState } from "react";
import Btn1 from "./Btn1";
import Btn2 from "./Btn2";
function App() {
  const [value, setValue] = useState(0);

  return (
    <>
      <p>{value}</p>
      <Btn1 value={value} setValue={setValue} />
      <Btn2 value={value} setValue={setValue} />
    </>
  );
}
export default App;
