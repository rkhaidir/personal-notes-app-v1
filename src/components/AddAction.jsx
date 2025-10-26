import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import React from "react";
import LocaleContext from "../contexts/LocaleContext";

function AddAction() {
  const navigate = useNavigate();
  const { locale } = React.useContext(LocaleContext);

  return (
    <div className="homepage__action">
      <button
        type="button"
        className="action"
        title={locale === "id" ? "Tambah" : "Add"}
        onClick={() => navigate("/notes/new")}
      >
        <FiPlus />
      </button>
    </div>
  );
}

export default AddAction;
