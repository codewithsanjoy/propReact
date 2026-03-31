function Btn1({ value, setValue }) {
  return (
    <div>
      <button
        onClick={() => {
          setValue(value + 1);
        }}
      >
        click2
      </button>
    </div>
  );
}
export default Btn1;
