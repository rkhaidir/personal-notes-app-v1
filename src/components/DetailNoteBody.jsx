import parser from "html-react-parser";
import { showFormattedDate } from "../utils";
import { J, validateProps } from "../utils/validation";

const detailNoteBodyPropsSchema = J.object({
  note: J.object({
    id: J.string().required(),
    title: J.string().required(),
    createdAt: J.string().required(),
    body: J.string().required(),
    archived: J.boolean().required(),
  }).required(),
});

function DetailNoteBody(props) {
  const { note } = validateProps(
    detailNoteBodyPropsSchema,
    props,
    "DetailNoteBody"
  );

  return (
    <section>
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">
        {showFormattedDate(note.createdAt)}
      </p>
      <div className="detail-page__body">{parser(note.body)}</div>
    </section>
  );
}

export default DetailNoteBody;
