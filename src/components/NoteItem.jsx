import { Link } from "react-router-dom";
import parser from "html-react-parser";
import { showFormattedDate } from "../utils";
import { J, validateProps } from "../utils/validation";

const noteItemPropsSchema = J.object({
  id: J.string().required(),
  title: J.string().required(),
  createdAt: J.string().required(),
  body: J.string().required(),
});

function NoteItem(props) {
  const { id, title, createdAt, body } = validateProps(
    noteItemPropsSchema,
    props,
    "NoteItem"
  );

  return (
    <article className="note-item">
      <h3 className="note-item__title">
        <Link to={`/notes/${id}`}>{title}</Link>
      </h3>
      <p className="note-item__createdAt">{showFormattedDate(createdAt)}</p>
      <p className="note-item__body">{parser(body)}</p>
    </article>
  );
}

export default NoteItem;
