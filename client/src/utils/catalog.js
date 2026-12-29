// Sort characters by name and alphabet
export function sortCharacters(characters) {
    const sortedArray = [...characters];

    sortedArray.sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    return sortedArray;
}