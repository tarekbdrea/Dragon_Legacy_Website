import styles from './SortFilter.module.css';

// Select how characters are sorted
export default function SortFilter({ sort, setSort }) {
    return (
        <select
            className={styles.sort}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort characters"
        >
            <option value="nameAsc">Name (A-Z)</option>
            <option value="nameDesc">Name (Z-A)</option>
            <option value="powerDesc">Power (Highest to Lowest)</option>
            <option value="powerAsc">Power (Lowest to Highest)</option>
        </select>
    );
}