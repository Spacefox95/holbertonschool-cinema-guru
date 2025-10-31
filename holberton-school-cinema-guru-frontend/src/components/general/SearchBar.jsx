import "./general.css";

export default function SearchBar({ title, setTitle }) {
	const handleInput = (e) => {
		setTitle?.(e.target.value);
	};
	return (
		<div className="searchBar-wrapper">
			<input
				type="text"
				className="searchbar-input"
				value={title ?? ""}
				onChange={handleInput}
				placeholder="Search movies"
				aria-label="Search movies"
			/>
		</div>
	);
}
