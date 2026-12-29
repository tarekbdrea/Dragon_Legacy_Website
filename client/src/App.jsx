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

// Display the main page and manage character data
export default function App() {

    const [characters, setCharacters] = useState(startingCharacters);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("nameAsc");

    const filteredCharacters = filterCharacters(characters, search, category);
    const sortedCharacters = sortCharacters(filteredCharacters, sort);

    return (
        <>
            <Header />

            <main>
                <section className={styles.hero}>
                    <div className="container">

                        <div className={styles.kicker}>
                            Field guide
                        </div>

                        <h1>Character Archive</h1>

                        <p>
                            Meet the riders, dragons and adversaries of the Rift.
                        </p>

                        <p>Total characters: {characters.length}</p>

                    </div>
                </section>

                <div className={`container ${styles.catalog}`}>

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

                    <section className={styles.panel}>
                        <h2>Characters</h2>

                        <p>
                            Showing {sortedCharacters.length} of {characters.length} characters
                        </p>

                        <CharacterList
                            key={`${search}-${category}-${sort}`}
                            characters={sortedCharacters}
                        />
                    </section>

                    <section className={styles.panel}>
                        <h2>Add character</h2>
                    </section>

                </div>
            </main>

            <Footer />
        </>
    );
}