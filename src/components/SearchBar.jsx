import { J, validateProps } from "../utils/validation";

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

  return (
    <section className="search-bar">
      <input
        type="text"
        placeholder="Cari catatan berdasarkan judul..."
        keyword={keyword}
        onChange={(event) => keywordChange(event.target.value)}
      />
    </section>
  );
}

export default SearchBar;
