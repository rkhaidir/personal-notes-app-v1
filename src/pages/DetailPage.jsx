import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import DetailNoteBody from "../components/DetailNoteBody";
import {
  archiveNote,
  deleteNote,
  getNote,
  unarchiveNote,
} from "../utils/local-data";
import DetailNoteAction from "../components/DetailNoteAction";

function DetailPageWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();

  return <DetailPage id={id} navigate={navigate} />;
}

class DetailPage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      note: getNote(props.id),
    };
  }

  onArchivedNoteHandler = (id) => {
    if (this.state.note.archived) {
      unarchiveNote(id);
      this.props.navigate("/");
    } else if (!this.state.note.archived) {
      archiveNote(id);
      this.props.navigate("/");
    }
  };

  onDeleteNoteHandler = (id) => {
    deleteNote(id);
    this.props.navigate("/");
  };

  render() {
    return (
      <section className="detail-page">
        <DetailNoteBody note={this.state.note} />
        <DetailNoteAction
          id={this.props.id}
          archived={this.state.note.archived}
          onArchived={this.onArchivedNoteHandler}
          onDelete={this.onDeleteNoteHandler}
        />
      </section>
    );
  }
}

export default DetailPageWrapper;
