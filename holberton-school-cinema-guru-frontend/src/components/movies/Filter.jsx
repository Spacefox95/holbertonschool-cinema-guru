import "./movies.css";
import SearchBar from "../general/SearchBar";
import Input from "../general/Input";
import SelectInput from "../general/SelectInput";
import Tag from "./Tag";

const genresList = [
  "action",
  "drama",
  "comedy",
  "biography",
  "romance",
  "thriller",
  "war",
  "history",
  "sport",
  "sci-fi",
  "documentary",
  "crime",
  "fantasy",
];

export default function Filter({
  minYear,
  setMinYear,
  maxYear,
  setMaxYear,
  sort,
  setSort,
  genres,
  setGenres,
  title,
  setTitle,
}) {
  return (
    <div className="filter-container">
      <SearchBar title={title} setTitle={setTitle} />

      <div className="sort-container">
        <div className="years-inputs">
          <Input
            label="Min Year:"
            type="number"
            value={minYear}
            setValue={setMinYear}
            className="year-field"
          />
          <Input
            label="Max Year:"
            type="number"
            value={maxYear}
            setValue={setMaxYear}
            className="year-field"
          />
        </div>
        <SelectInput
          label="Sort:"
          options={[
            { value: "latest", label: "Latest" },
            { value: "oldest", label: "Oldest" },
            { value: "highestrated", label: "Highest Rated" },
            { value: "lowestrated", label: "Lowest Rated" },
          ]}
          value={sort}
          setValue={setSort}
          className="sort-select"
        />

        <ul className="genre-list">
          {genresList.map((g) => (
            <Tag key={g} genre={g} filter genres={genres} setGenres={setGenres} />
          ))}
        </ul>
      </div>

    </div>
  );
}
