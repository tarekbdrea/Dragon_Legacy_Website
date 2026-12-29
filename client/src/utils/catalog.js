// Sort characters by name or power
export function sortCharacters(characters, sort) {

    const sortedArray = [...characters];
    //sorted by 
    if (sort === "nameAsc") {
        sortedArray.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    else if (sort === "nameDesc") {
        sortedArray.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    else if (sort === "powerDesc") {
        sortedArray.sort((a, b) =>
            b.power - a.power
        );
    }

    else if (sort === "powerAsc") {
        sortedArray.sort((a, b) =>
            a.power - b.power
        );
    }

    return sortedArray;
}

// Filter characters by name and category
export function filterCharacters(characters, search, category) {

    const searchText = search.trim().toLowerCase();

    const filteredArray = characters.filter(character =>
        character.name.toLowerCase().includes(searchText) &&
        (category === "all" || character.category === category)
    );

    return filteredArray;
}