import styles from './CharacterImage.module.css';

// Display the character portrait
export default function CharacterImage({ portrait, name }) {
    return (
        <img
            className={styles.image}
            src={`/art/${portrait}.webp`}
            alt={name}
        />
    );
}