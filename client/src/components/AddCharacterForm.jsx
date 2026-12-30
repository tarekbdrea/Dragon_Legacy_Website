import { useState } from 'react';
import styles from './AddCharacterForm.module.css';
import Button from './Button';

// Add a new character to the archive
export default function AddCharacterForm({ onAdd }) {

    const [name, setName] = useState("");
    const [power, setPower] = useState("");
    const [category, setCategory] = useState("");
    const [errors, setErrors] = useState({});

    // Validate character information
    function validateForm() {
        const newErrors = {};

        // Validate character name
        if (name.trim().length < 2) {
            newErrors.name = "Name must contain at least 2 characters.";
        }

        // Validate character power
        const powerNumber = Number(power);

        if (
            power === "" ||
            Number.isNaN(powerNumber) ||
            powerNumber < 1 ||
            powerNumber > 100
        ) {
            newErrors.power = "Power must be a number between 1 and 100.";
        }

        // Validate character category
        if (!["Rider", "Dragon", "Adversary"].includes(category)) {
            newErrors.category = "Please select a valid category.";
        }

        return newErrors;
    }

    // Handle form submission
    function handleSubmit(e) {
        e.preventDefault();

        const validationErrors = validateForm();

        setErrors(validationErrors);

        // Stop submission if errors exist
        if (Object.keys(validationErrors).length > 0) {
            return;
        }
        // Create a new character
const newCharacter = {
    //generates a unique id
    id: crypto.randomUUID(),
    name: name.trim(),
    power: Number(power),
    category: category,
    favorite: false

    
};
// Add character to the list
onAdd(newCharacter);

// Reset form fields
setName("");
setPower("");
setCategory("");
setErrors({});
       
    }

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
        >

            {/* Character name */}
            <label htmlFor="name">Character Name</label>

            <input
                id="name"
                type="text"
                placeholder="Enter character name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            {/* Name error */}
            {errors.name && (
                <p className={styles.error}>{errors.name}</p>
            )}

            {/* Character power */}
            <label htmlFor="power">Character Power</label>

            <input
                id="power"
                type="number"
                placeholder="Enter character power"
                min="1"
                max="100"
                value={power}
                onChange={(e) => setPower(e.target.value)}
            />

            {/* Power error */}
            {errors.power && (
                <p className={styles.error}>{errors.power}</p>
            )}

            {/* Character category */}
            <label htmlFor="category">Character Category</label>

            <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">Select a category</option>
                <option value="Rider">Rider</option>
                <option value="Dragon">Dragon</option>
                <option value="Adversary">Adversary</option>
            </select>

            {/* Category error */}
            {errors.category && (
                <p className={styles.error}>{errors.category}</p>
            )}

            {/* Add character button */}
            <Button type="submit">
                Add Character
            </Button>

        </form>
    );
}