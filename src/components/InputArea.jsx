import React, { useState } from "react";

function InputArea(props) {
  const [inputText, setInputText] = useState("");
  function addSingleItem() {
    props.addItem(inputText);
    setInputText("");
  }

  function handleChange(event) {
    setInputText(event.target.value);
  }

  return (
    <div className="form">
      <input onChange={handleChange} type="text" value={inputText} />
      <button onClick={addSingleItem}>
        <span>Add</span>
      </button>
    </div>
  );
}

export default InputArea;
