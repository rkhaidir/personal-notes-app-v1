import React from "react";
import { getArchivedNotes } from "../utils/network-data";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import { useSearchParams } from "react-router-dom";
import LocaleContext from "../contexts/LocaleContext";

function ArchivePage() {
  const [serachParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = React.useState(
    serachParams.get("keyword") || ""
  );
  const [archiveNotes, setArchiveNotes] = React.useState([]);
  const [filteredNotes, setFilteredNotes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const { locale } = React.useContext(LocaleContext);

  React.useEffect(() => {
    const fetchArchiveNotes = async () => {
      const { error, data } = await getArchivedNotes();
      if (!error && data) {
        setArchiveNotes(data);
      }
      setLoading(false);
    };

    fetchArchiveNotes();
  }, []);

  React.useEffect(() => {
    setFilteredNotes(() =>
      archiveNotes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLocaleLowerCase())
      )
    );
  }, [keyword, archiveNotes]);

  return (
    <section className="homepage">
      <SearchBar
        keyword={keyword}
        keywordChange={(event) => {
          setSearchParams({ keyword: event.target.value });
          setKeyword(event.target.value);
        }}
      />
      <h2>{locale === "id" ? "Catatan Arsip" : "Archived Notes"}</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <NoteList notes={keyword ? filteredNotes : archiveNotes} />
      )}
    </section>
  );
}

export default ArchivePage;
