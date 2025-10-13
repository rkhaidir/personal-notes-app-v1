import React from "react";
import { FiCheck } from "react-icons/fi";
import { J, validateProps } from "../utils/validation";

const noteInputPropsSchema = J.object({
  addNote: J.func().required(),
});

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    const validatedProps = validateProps(
      noteInputPropsSchema,
      props,
      "NoteInput"
    );

    this.state = {
      title: "",
      body: "",
      validatedProps,
    };
  }

  onTitleChangeEventHandler = (event) => {
    this.setState({ title: event.target.value });
  };

  onBodyChangeEventHandler = (event) => {
    this.setState({ body: event.target.innerHTML });
  };

  onSubmitEventHandler = (event) => {
    event.preventDefault();
    this.state.validatedProps.addNote({
      title: this.state.title,
      body: this.state.body,
    });
  };

  render() {
    return (
      <section className="add-new-page">
        <div className="add-new-page__input">
          <input
            type="text"
            className="add-new-page__input__title"
            placeholder="Judul Catatan"
            value={this.state.title}
            onChange={(e) => this.onTitleChangeEventHandler(e)}
          />
          <div
            className="add-new-page__input__body"
            contentEditable
            data-placeholder="Isi Catatan"
            onInput={(e) => this.onBodyChangeEventHandler(e)}
          ></div>
        </div>
        <div className="add-new-page__action">
          <button
            type="button"
            className="action"
            title="Simpan"
            onClick={this.onSubmitEventHandler}
          >
            <FiCheck />
          </button>
        </div>
      </section>
    );
  }
}

export default NoteInput;
