import React from "react";
import { getActiveNotes } from "../utils/local-data";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import AddAction from "../components/AddAction";
import { useSearchParams } from "react-router-dom";

function HomePageWrapper() {
  const [serachParams, setSearchParams] = useSearchParams();

  const keyword = serachParams.get("keyword");

  function changeSearchParams(keyword) {
    setSearchParams({ keyword });
  }

  return (
    <HomePage defaultKeyword={keyword} keywordChange={changeSearchParams} />
  );
}

class HomePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getActiveNotes(),
      keyword: props.defaultKeyword || "",
    };
  }

  onKeywordChangeHandler = (keyword) => {
    this.setState(() => {
      return {
        keyword,
      };
    });

    this.props.keywordChange(keyword);
  };

  render() {
    const notes = this.state.notes.filter((note) => {
      return note.title
        .toLocaleLowerCase()
        .includes(this.state.keyword.toLocaleLowerCase());
    });

    return (
      <section className="homepage">
        <SearchBar
          keyword={this.state.keyword}
          keywordChange={this.onKeywordChangeHandler}
        />
        <h2>Catatan Aktif</h2>
        <NoteList notes={notes} />
        <AddAction />
      </section>
    );
  }
}

export default HomePageWrapper;
