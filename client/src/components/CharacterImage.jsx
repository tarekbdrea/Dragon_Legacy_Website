import styles from './CharacterImage.module.css';

// Display character portrait or default image
export default function CharacterImage({ portrait, name }) {
    return (
        <img
            className={styles.image}
            src={portrait ? `/art/${portrait}.webp` : "/crest.svg"}
            alt={name}
        />
    );
}