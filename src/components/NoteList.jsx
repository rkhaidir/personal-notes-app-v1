import NoteItem from "./NoteItem";
import { J, validateProps } from "../utils/validation";

const noteListPropsSchema = J.object({
  notes: J.array()
    .items(
      J.object({
        id: J.string().required(),
        title: J.string().required(),
        createdAt: J.string().required(),
        body: J.string().required(),
        archived: J.boolean().required(),
      })
    )
    .required(),
});

function NoteList(props) {
  const { notes } = validateProps(noteListPropsSchema, props, "NoteList");

  return (
    <div>
      {!notes.length ? (
        <section className="notes-list-empty">
          <p className="notes-list__empty">Tidak ada catatan</p>
        </section>
      ) : (
        <section className="notes-list">
          {notes.map((note) => (
            <NoteItem
              key={note.id}
              id={note.id}
              title={note.title}
              createdAt={note.createdAt}
              body={note.body}
            />
          ))}
        </section>
      )}
    </div>
  );
}

export default NoteList;
