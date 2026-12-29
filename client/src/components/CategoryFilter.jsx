import styles from './CategoryFilter.module.css';

// Select a character category
export default function CategoryFilter({ category, setCategory }) {
    return (
        <select
            className={styles.category}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
        >
            //option           
            <option value="all">All Categories</option>
            <option value="Rider">Rider</option>
            <option value="Dragon">Dragon</option>
            <option value="Adversary">Adversary</option>
        </select>
    );
}