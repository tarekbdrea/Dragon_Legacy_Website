import styles from './SearchInput.module.css';

// Search characters by name
export default function SearchInput({ search, setSearch }) {
    return (
        <input
            type="text"
            placeholder="Search characters..."
            className={styles.search}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
        />
    );
}