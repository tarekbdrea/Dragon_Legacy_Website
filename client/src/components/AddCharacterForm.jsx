import { useState } from 'react';
import styles from './AddCharacterForm.module.css';
import Button from './Button';

// Add a new character or edit an existing character
export default function AddCharacterForm({
    onAdd,
    character,
    onEdit,
    onCancel
}) {

    const [name, setName] = useState(character?.name ?? "");
    const [power, setPower] = useState(character?.power ?? "");
    const [category, setCategory] = useState(character?.category ?? "");
    const [errors, setErrors] = useState({});

    const isEditing = Boolean(character);

    const formId = isEditing
        ? `edit-${character.id}`
        : "add";

    // Validate character information
    function validateForm() {

        const newErrors = {};

        // Validate character name
        if (name.trim().length < 2) {
            newErrors.name =
                "Name must contain at least 2 characters.";
        }

        // Validate character power
        const powerNumber = Number(power);

        if (
            power === "" ||
            !Number.isFinite(powerNumber) ||
            powerNumber < 1 ||
            powerNumber > 100
        ) {
            newErrors.power =
                "Power must be a number between 1 and 100.";
        }

        // Validate character category
        if (!["Rider", "Dragon", "Adversary"].includes(category)) {
            newErrors.category =
                "Please select a valid category.";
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

        // Edit an existing character
        if (isEditing) {

            const updatedCharacter = {
                ...character,
                name: name.trim(),
                power: Number(power),
                category: category
            };

            onEdit(updatedCharacter);

        } else {

            // Create a new character
            const newCharacter = {
                id: crypto.randomUUID(),
                name: name.trim(),
                power: Number(power),
                category: category,
                favorite: false
            };

            onAdd(newCharacter);

            // Reset form fields
            setName("");
            setPower("");
            setCategory("");
            setErrors({});
        }
    }

    return (
        <form
            className={`${styles.form} ${
                isEditing ? styles.editForm : ""
            }`}
            onSubmit={handleSubmit}
            noValidate
        >

            {/* Character name */}
            <label htmlFor={`${formId}-name`}>
                Character Name
            </label>

            <input
                id={`${formId}-name`}
                type="text"
                placeholder="Enter character name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            {/* Name error */}
            {errors.name && (
                <p className={styles.error}>
                    {errors.name}
                </p>
            )}

            {/* Character power */}
            <label htmlFor={`${formId}-power`}>
                Character Power
            </label>

            <input
                id={`${formId}-power`}
                type="number"
                placeholder="Enter character power"
                min="1"
                max="100"
                value={power}
                onChange={(e) => setPower(e.target.value)}
            />

            {/* Power error */}
            {errors.power && (
                <p className={styles.error}>
                    {errors.power}
                </p>
            )}

            {/* Character category */}
            <label htmlFor={`${formId}-category`}>
                Character Category
            </label>

            <select
                id={`${formId}-category`}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">
                    Select a category
                </option>

                <option value="Rider">
                    Rider
                </option>

                <option value="Dragon">
                    Dragon
                </option>

                <option value="Adversary">
                    Adversary
                </option>

            </select>

            {/* Category error */}
            {errors.category && (
                <p className={styles.error}>
                    {errors.category}
                </p>
            )}

            {/* Form action buttons */}
            <div className={styles.actions}>

                <Button type="submit">
                    {isEditing ? "Save" : "Add Character"}
                </Button>

                {isEditing && (
                    <Button
                        type="button"
                        onClick={onCancel}
                    >
                        Cancel
                    </Button>
                )}

            </div>

        </form>
    );
}