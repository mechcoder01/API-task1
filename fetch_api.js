// TODO: Store the API's base URL in a constant
const Base_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Use fetch() with .then() to get all books and log them to the console

fetch(`${Base_URL}/books`)
.then((response) => {
    if (!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();

})
.then((books) => {
    console.log("All books (.then):" , books);
})

.catch((error) => {
    console.error("Could not fetch books:", error.message);
});

// TODO: Rewrite the same request as an async function using async/await

async function getAllBooks(){
    try{
        const response = await fetch(`${Base_URL}/books`);
        if (!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const books = await response.json();
        console.log("All books (async/await):", books);
    } catch (error) {
        console.error("Could not fetch books:", error.message);
    }
}
getAllBooks();

// TODO: Fetch a single book by its id and log its title and year using a template literal

async function getBookById(id) {
    try {
        const response = await fetch(`${Base_URL}/books/${id}`);
// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const book = await response.json();
        console.log(`Book: ${book.title} (${book.year})`);
 // TODO: Wrap your requests in try...catch and log a friendly error message
    } catch (error) {
        console.error("Could not fetch book:", error.message);
    }
}
getBookById(1);

// TODO: Fetch the authors and the members at the same time using Promise.all()

async function getAuthorsAndMembers(){
    try {
        const [authorsResponse, membersResponse] = await Promise.all([
            fetch(`${Base_URL}/authors`),
            fetch(`${Base_URL}/members`)
        ]);
        if (!authorsResponse.ok || !membersResponse.ok) {
            throw new Error(`HTTP error! Status: ${authorsResponse.status} or ${membersResponse.status}`);
        }
        const authors = await authorsResponse.json();
        const members = await membersResponse.json();
        console.log("Authors:", authors);
        console.log("Members:", members);
    }   
catch (error) {
        console.error("Could not fetch authors or members:", error.message);
    }
}
getAuthorsAndMembers();
