import { BiArchiveIn, BiArchiveOut } from "react-icons/bi";
import { J, validateProps } from "../utils/validation";
import React from "react";
import LocaleContext from "../contexts/LocaleContext";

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
  const { locale } = React.useContext(LocaleContext);

  const archive = locale === "id" ? "Arsip" : "Archived";
  const active = locale === "id" ? "Aktif" : "Active";

  return (
    <button
      type="button"
      className="action"
      title={archived ? active : archive}
      onClick={() => onArchived(id)}
    >
      {archived ? <BiArchiveIn /> : <BiArchiveOut />}
    </button>
  );
}

export default ArchiveAction;
