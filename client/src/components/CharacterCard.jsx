import styles from './CharacterCard.module.css';
import CharacterImage from './CharacterImage';
import Button from './Button';
import { useState } from 'react';
import ConfirmBox from './ConfirmBox';
import AddCharacterForm from './AddCharacterForm';

// Display information about a single character
export default function CharacterCard({
    character,
    onToggle,
    onDelete,
    onEdit
}) {

    const [showConfirm, setShowConfirm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Open the editing form
    function startEditing() {
        setShowConfirm(false);
        setIsEditing(true);
    }

    // Save character changes
    function saveCharacter(updatedCharacter) {
        onEdit(updatedCharacter);
        setIsEditing(false);
    }

    // Cancel editing
    function cancelEditing() {
        setIsEditing(false);
    }

    return (
        <article
            className={`${styles.card} ${
                character.favorite ? styles.favorite : ""
            }`}
        >

            {/* Character portrait */}
            <CharacterImage
                portrait={character.portrait}
                name={character.name}
            />

            {isEditing ? (

                <AddCharacterForm
                    character={character}
                    onEdit={saveCharacter}
                    onCancel={cancelEditing}
                />

            ) : (

                <>
                    <h3>{character.name}</h3>

                    <p>Category: {character.category}</p>

                    <p>Power: {character.power}</p>

                    <div className={styles.actions}>

                        {/* Favorite button */}
                        <Button
                            onClick={() => onToggle(character.id)}
                        >
                            {character.favorite ? "★" : "☆"}
                        </Button>

                        {/* Edit button */}
                        <Button onClick={startEditing}>
                            Edit
                        </Button>

                        {/* Delete button */}
                        <Button
                            onClick={() => setShowConfirm(true)}
                        >
                            Delete
                        </Button>

                    </div>

                    {/* Delete confirmation */}
                    {showConfirm && (
                        <ConfirmBox
                            name={character.name}
                            onConfirm={() => onDelete(character.id)}
                            onCancel={() => setShowConfirm(false)}
                        />
                    )}
                </>
            )}

        </article>
    );
}