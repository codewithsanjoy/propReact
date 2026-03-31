function Btn1({ value, setValue }) {
  return (
    <div>
      <button
        onClick={() => {
          setValue(value + 1);
          console.log("hi");
        }}
      >
        click1
      </button>
    </div>
  );
}
export default Btn1;
