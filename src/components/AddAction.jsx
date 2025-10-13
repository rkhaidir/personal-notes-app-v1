import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";

function AddAction() {
  const navigate = useNavigate();
  return (
    <div className="homepage__action">
      <button
        type="button"
        className="action"
        title="Tambah"
        onClick={() => navigate("/notes/new")}
      >
        <FiPlus />
      </button>
    </div>
  );
}

export default AddAction;
