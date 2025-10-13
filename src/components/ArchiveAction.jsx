import { BiArchiveIn, BiArchiveOut } from "react-icons/bi";
import { J, validateProps } from "../utils/validation";

const archiveActionPropsSchema = J.object({
  id: J.string().required(),
  archived: J.bool().required(),
  onArchived: J.func().required(),
});

function ArchiveAction(props) {
  const { id, archived, onArchived } = validateProps(
    archiveActionPropsSchema,
    props,
    "ArchiveAction"
  );

  return (
    <button
      type="button"
      className="action"
      title={archived ? "Arisp" : "Aktif"}
      onClick={() => onArchived(id)}
    >
      {archived ? <BiArchiveIn /> : <BiArchiveOut />}
    </button>
  );
}

export default ArchiveAction;
