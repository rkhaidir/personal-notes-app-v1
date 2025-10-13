import DeleteAction from "./DeleteAction";
import { J, validateProps } from "../utils/validation";
import ArchiveAction from "./ArchiveAction";

const detailNoteActionPropsSchema = J.object({
  id: J.string().required(),
  archived: J.bool().required(),
  onArchived: J.func().required(),
  onDelete: J.func().required(),
});

function DetailNoteAction(props) {
  const { id, archived, onDelete, onArchived } = validateProps(
    detailNoteActionPropsSchema,
    props,
    "DetailNoteAction"
  );

  return (
    <div className="detail-page__action">
      <DeleteAction id={id} onDelete={onDelete} />
      <ArchiveAction id={id} archived={archived} onArchived={onArchived} />
    </div>
  );
}

export default DetailNoteAction;
