import styles from './CharacterCounter.module.css';

// Display the current character position and total
export default function CharacterCounter({ index, total }) {
    return (
        <p className={styles.counter}>
            Character {index + 1} of {total}
        </p>
    );
}