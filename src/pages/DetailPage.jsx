import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import DetailNoteBody from "../components/DetailNoteBody";
import DetailNoteAction from "../components/DetailNoteAction";
import NotFoundPage from "./NotFoundPage";
import {
  archiveNote,
  deleteNote,
  getNote,
  unarchiveNote,
} from "../utils/network-data";

function DetailPage() {
  const { id } = useParams();
  const [note, setNote] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const navigate = useNavigate();

  React.useEffect(() => {
    const fetchNote = async () => {
      const { error, data } = await getNote(id);
      if (!error && data) {
        setNote(data);
      }
      setLoading(false);
    };

    fetchNote();
  }, []);

  async function onDeleteNoteHandler() {
    await deleteNote(id);
    navigate("/");
  }

  async function onArchivedNoteHandler() {
    await archiveNote(id);
    navigate("/");
  }

  async function onUnArchiveNoteHandler() {
    await unarchiveNote(id);
    navigate("/archive");
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return note ? (
    <section className="detail-page">
      <DetailNoteBody note={note} />
      <DetailNoteAction
        id={note.id}
        archived={note.archived}
        onArchived={
          note.archived ? onUnArchiveNoteHandler : onArchivedNoteHandler
        }
        onDelete={onDeleteNoteHandler}
      />
    </section>
  ) : (
    <NotFoundPage />
  );
}

export default DetailPage;
