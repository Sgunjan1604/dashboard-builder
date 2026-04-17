function Toolbar({ addElement }) {
  return (
    <div className="toolbar">
      <button onClick={() => addElement("text")}>Text</button>
      <button onClick={() => addElement("image")}>Image</button>
      <button onClick={() => addElement("chart")}>Chart</button>
    </div>
  );
}

export default Toolbar;