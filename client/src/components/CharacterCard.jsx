import styles from './CharacterCard.module.css';
import CharacterImage from './CharacterImage';

// Display information about a single character
export default function CharacterCard({ character }) {
    return (
        <article className={styles.card}>

            <CharacterImage
                portrait={character.portrait}
                name={character.name}
            />

            <h3>{character.name}</h3>

            <p>Category: {character.category}</p>

            <p>Power: {character.power}</p>

        </article>
    );
}