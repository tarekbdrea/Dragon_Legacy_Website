import styles from './CharacterCard.module.css';
import CharacterImage from './CharacterImage';
import Button from './Button';
import { useState } from 'react';
import ConfirmBox from './ConfirmBox';

// Display information about a single character
export default function CharacterCard({ character, onToggle, onDelete }) {

    const [showConfirm, setShowConfirm] = useState(false);

    return (
        <article className={`${styles.card} ${character.favorite ? styles.favorite : ""}`}>

            <CharacterImage
                portrait={character.portrait}
                name={character.name}
            />

            <h3>{character.name}</h3>

            <p>Category: {character.category}</p>

            <p>Power: {character.power}</p>

            {/* Favorite button */}
            <Button onClick={() => onToggle(character.id)}>
                {character.favorite ? "★" : "☆"}
            </Button>

            {/* Delete button */}
            <Button onClick={() => setShowConfirm(true)}>
                Delete
            </Button>

            {/* Display confirmation box */}
            {showConfirm && (
                <ConfirmBox
                    name={character.name}
                    onConfirm={() => onDelete(character.id)}
                    onCancel={() => setShowConfirm(false)}
                />
            )}

        </article>
    );
}