import React, { useEffect, useState } from "react";
import { getActiveNotes } from "../utils/network-data";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import AddAction from "../components/AddAction";
import { useSearchParams } from "react-router-dom";
import LocaleContext from "../contexts/LocaleContext";

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = React.useState(() => {
    return searchParams.get("keyword") || "";
  });

  const [notes, setNotes] = React.useState([]);
  const [filteredNotes, setFilteredNotes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const { locale } = React.useContext(LocaleContext);

  React.useEffect(() => {
    const fetchNotes = async () => {
      const { error, data } = await getActiveNotes();
      if (!error && data) {
        setNotes(data);
      }
      setLoading(false);
    };

    fetchNotes();
  }, []);

  React.useEffect(() => {
    setFilteredNotes(() =>
      notes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLocaleLowerCase())
      )
    );
  }, [keyword, notes]);

  return (
    <section className="homepage">
      <SearchBar
        keyword={keyword}
        keywordChange={(event) => {
          setSearchParams({ keyword: event.target.value });
          setKeyword(event.target.value);
        }}
      />
      <h2>{locale === "id" ? "Catatan Aktif" : "Active Notes"}</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <NoteList notes={keyword ? filteredNotes : notes} />
      )}
      <AddAction />
    </section>
  );
}

export default HomePage;
