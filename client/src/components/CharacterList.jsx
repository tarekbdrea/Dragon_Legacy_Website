import { useState } from 'react';
import CharacterCard from './CharacterCard';
import CharacterCounter from './CharacterCounter';
import CharacterNavigation from './CharacterNavigation';
import styles from './CharacterList.module.css';

// Display all characters and navigate between them
export default function CharacterList({
    characters,
    onToggle,
    onDelete,
    onEdit
}) {

    const [index, setIndex] = useState(0);

    // Select the first character
    function first() {
        setIndex(0);
    }

    // Select the next character
    function next() {
        if (index === characters.length - 1) {
            setIndex(0);
        } else {
            setIndex(index + 1);
        }
    }

    // Select the previous character
    function previous() {
        if (index === 0) {
            setIndex(characters.length - 1);
        } else {
            setIndex(index - 1);
        }
    }

    // Display a message when no characters match
    if (characters.length === 0) {
        return <p>No characters found.</p>;
    }

    return (
        <div className={styles.list}>

            <CharacterNavigation
                previous={previous}
                first={first}
                next={next}
            />

            <CharacterCounter
                index={index}
                total={characters.length}
            />

            <div className={styles.grid}>

                {characters.map((character, i) => (
                    <div
                        key={character.id}
                        className={
                            i === index
                                ? styles.selected
                                : styles.normal
                        }
                    >
                        <CharacterCard
                            character={character}
                            onToggle={onToggle}
                            onDelete={onDelete}
                            onEdit={onEdit}
                        />
                    </div>
                ))}

            </div>

        </div>
    );
}