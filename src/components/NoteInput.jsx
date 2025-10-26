import React, { useState } from "react";
import useInput from "../hooks/useInput";
import { FiCheck } from "react-icons/fi";
import { J, validateProps } from "../utils/validation";
import LocaleContext from "../contexts/LocaleContext";

const noteInputPropsSchema = J.object({
  addNote: J.func().required(),
});

function NoteInput(props) {
  const { addNote } = validateProps(noteInputPropsSchema, props, "NoteInput");
  const [title, onTitleChange] = useInput("");
  const [body, setBody] = useState("");
  const { locale } = React.useContext(LocaleContext);

  function onBodyChangeHandler(event) {
    setBody(event.target.innerHTML);
  }

  function onSubmitEventHandler() {
    addNote({ title, body });
  }

  return (
    <section className="add-new-page">
      <div className="add-new-page__input">
        <input
          type="text"
          className="add-new-page__input__title"
          placeholder={locale === "id" ? "Judul Catatan" : "Title Note"}
          value={title}
          onChange={onTitleChange}
        />
        <div
          className="add-new-page__input__body"
          contentEditable
          data-placeholder={locale === "id" ? "Isi Catatan" : "Note Contents"}
          onInput={(e) => onBodyChangeHandler(e)}
        ></div>
      </div>
      <div className="add-new-page__action">
        <button
          type="button"
          className="action"
          title={locale === "id" ? "Simpan" : "Save"}
          onClick={onSubmitEventHandler}
        >
          <FiCheck />
        </button>
      </div>
    </section>
  );
}

export default NoteInput;
