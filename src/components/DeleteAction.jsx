import { FiTrash } from "react-icons/fi";
import { J, validateProps } from "../utils/validation";
import React from "react";
import LocaleContext from "../contexts/LocaleContext";

const deleteActionPropsSchema = J.object({
  id: J.string().required(),
  onDelete: J.func().required(),
});

function DeleteAction(props) {
  const { id, onDelete } = validateProps(
    deleteActionPropsSchema,
    props,
    "DeleteAction"
  );
  const { locale } = React.useContext(LocaleContext);

  return (
    <button
      type="button"
      className="action"
      title={locale === "id" ? "Hapus" : "Delete"}
      onClick={() => onDelete(id)}
    >
      <FiTrash />
    </button>
  );
}

export default DeleteAction;
