import Button from './Button';
import styles from './CharacterNavigation.module.css';

// Display navigation buttons between characters
export default function CharacterNavigation({ previous, first, next }) {
    return (
        <div className={styles.buttons}>

            <Button onClick={previous}>
                Previous
            </Button>

            <Button onClick={first}>
                First
            </Button>

            <Button onClick={next}>
                Next
            </Button>

        </div>
    );
}