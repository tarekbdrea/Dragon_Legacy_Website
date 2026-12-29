import Header from './components/Header';
import Footer from './components/Footer';
import styles from './App.module.css';
import { useState } from 'react';
import startingCharacters from './data/characters';
import CharacterList from './components/CharacterList';
import { sortCharacters } from './utils/catalog';

// Display the main page and manage character data
export default function App() {

    const [characters, setCharacters] = useState(startingCharacters);

    const sortedCharacters = sortCharacters(characters);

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
                    </section>

                    <section className={styles.panel}>
                        <h2>Characters</h2>

                        <CharacterList characters={sortedCharacters} />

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