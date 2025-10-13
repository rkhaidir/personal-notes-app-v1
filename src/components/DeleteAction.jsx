import { FiTrash } from "react-icons/fi";
import { J, validateProps } from "../utils/validation";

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

  return (
    <button
      type="button"
      className="action"
      title="Hapus"
      onClick={() => onDelete(id)}
    >
      <FiTrash />
    </button>
  );
}

export default DeleteAction;
