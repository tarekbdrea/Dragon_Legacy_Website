import Header from './components/Header';
import Footer from './components/Footer';
import styles from './App.module.css';
import { useState } from 'react';
import startingCharacters from './data/characters';
import CharacterList from './components/CharacterList';
import { sortCharacters, filterCharacters } from './utils/catalog';
import SearchInput from './components/SearchInput';
import CategoryFilter from './components/CategoryFilter';
import SortFilter from './components/SortFilter';
import AddCharacterForm from './components/AddCharacterForm';

// Display the main page and manage character data
export default function App() {

    const [characters, setCharacters] = useState(startingCharacters);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("nameAsc");

    // Filter and sort characters
    const filteredCharacters = filterCharacters(
        characters,
        search,
        category
    );

    const sortedCharacters = sortCharacters(
        filteredCharacters,
        sort
    );

    // Count favorite characters
    const favoriteCount = characters.filter(character =>
        character.favorite
    ).length;

    // Toggle the favorite status of a character
    function toggleFavorite(id) {
        const updatedCharacters = characters.map(character => {

            if (character.id === id) {
                return {
                    ...character,
                    favorite: !character.favorite
                };
            }

            return character;
        });

        setCharacters(updatedCharacters);
    }

    // Delete a character by ID
    function deleteCharacter(id) {
        const updatedCharacters = characters.filter(character =>
            character.id !== id
        );

        setCharacters(updatedCharacters);
    }

    // Add a new character
    function addCharacter(newCharacter) {
        const updatedCharacters = [...characters, newCharacter];

        setCharacters(updatedCharacters);
    }

    // Edit an existing character
    function editCharacter(updatedCharacter) {
        const updatedCharacters = characters.map(character => {

            if (character.id === updatedCharacter.id) {
                return {
                    ...character,
                    ...updatedCharacter
                };
            }

            return character;
        });

        setCharacters(updatedCharacters);
    }

    return (
        <>
            <Header />

            <main>

                {/* Dragon Legacy hero banner */}
                <section className={styles.hero}>

                    <div className={`container ${styles.heroContent}`}>

                        {/* Dragon Legacy logo */}
                        <img
                            src="/logo.svg"
                            alt="Dragon Legacy"
                            className={styles.heroLogo}
                        />

                        {/* Character archive information */}
                        <div className={styles.heroText}>

                            <div className={styles.kicker}>
                                Field guide
                            </div>

                            <h1>Character Archive</h1>

                            <p>
                                Meet the riders, dragons and adversaries of the Rift.
                            </p>

                            <p>
                                Total characters: {characters.length}
                            </p>

                            <p>
                                Favorites: {favoriteCount}
                            </p>

                        </div>

                    </div>

                </section>

                <div className={`container ${styles.catalog}`}>

                    {/* Search and filters */}
                    <section className={styles.panel}>

                        <h2>Filters</h2>

                        <SearchInput
                            search={search}
                            setSearch={setSearch}
                        />

                        <CategoryFilter
                            category={category}
                            setCategory={setCategory}
                        />

                        <SortFilter
                            sort={sort}
                            setSort={setSort}
                        />

                    </section>

                    {/* Character list */}
                    <section className={styles.panel}>

                        <h2>Characters</h2>

                        <p>
                            Showing {sortedCharacters.length} of {characters.length} characters
                        </p>

                        <CharacterList
                            key={`${search}-${category}-${sort}-${sortedCharacters.length}`}
                            characters={sortedCharacters}
                            onToggle={toggleFavorite}
                            onDelete={deleteCharacter}
                            onEdit={editCharacter}
                        />

                    </section>

                    {/* Add character form */}
                    <section className={styles.panel}>

                        <h2>Add character</h2>

                        <AddCharacterForm
                            onAdd={addCharacter}
                        />

                    </section>

                </div>

            </main>

            <Footer />
        </>
    );
}