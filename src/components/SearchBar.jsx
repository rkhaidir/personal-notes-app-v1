import React from "react";
import { J, validateProps } from "../utils/validation";
import LocaleContext from "../contexts/LocaleContext";

const searchBarPropsSchema = J.object({
  keyword: J.string().allow("").required(),
  keywordChange: J.func().required(),
});

function SearchBar(props) {
  const { keyword, keywordChange } = validateProps(
    searchBarPropsSchema,
    props,
    "SearchBar"
  );
  const { locale } = React.useContext(LocaleContext);

  return (
    <section className="search-bar">
      <input
        type="text"
        placeholder={
          locale === "id"
            ? "Cari catatan berdasarkan judul..."
            : "Search by title ..."
        }
        keyword={keyword}
        onChange={keywordChange}
      />
    </section>
  );
}

export default SearchBar;
