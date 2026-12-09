
// TODO: Store the API's base URL in a constant
const API_BASE_URL = 'https://matthew-dean-brown.github.io/lifechoices_api/';


// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(`${API_BASE_URL}books`)
    .then(function(res) {
        if (!res.ok) {
            throw new Error('Failed to fetch books');
        }
        return res.json();
    })
    .then(function(data) {
        console.log(data);
    })
    .catch(function(error) {
        console.log('Error:', error.message);
    });


// TODO: Rewrite the same request as an async function using async/await
async function fetchBooks() {
    try {
        let res = await fetch(`${API_BASE_URL}books`);

        if (!res.ok) {
            throw new Error('Failed to fetch books');
        }

        let data = await res.json();
        console.log(data);

    } catch(error) {
        console.log('Error:', error.message);
    }
}

fetchBooks();


// TODO: Fetch a single book by its id and log its title and year using a template literal
async function fetchSingleBook() {
    try {
        let res = await fetch(`${API_BASE_URL}books/1`);

        if (!res.ok) {
            throw new Error('Book not found');
        }

        let book = await res.json();

        console.log(`Book Title: ${book.title}, Year: ${book.year}`);

    } catch(error) {
        console.log('Error:', error.message);
    }
}

fetchSingleBook();


// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function testError() {
    try {
        let res = await fetch(`${API_BASE_URL}books/999`);

        if (!res.ok) {
            throw new Error('Book not found or request failed');
        }

        let data = await res.json();
        console.log(data);

    } catch(error) {
        console.log('Friendly Error:', error.message);
    }
}

testError();


// TODO: Wrap your requests in try...catch and log a friendly error message
async function fetchData() {
    try {
        let res = await fetch(`${API_BASE_URL}books`);

        if (!res.ok) {
            throw new Error('Unable to retrieve data from the API');
        }

        let data = await res.json();
        console.log(data);

    } catch(error) {
        console.log('Sorry, something went wrong:', error.message);
    }
}

fetchData();


// TODO: Fetch the authors and the members at the same time using Promise.all()
async function fetchAuthorsAndMembers() {
    try {
        let [authorsRes, membersRes] = await Promise.all([
            fetch(`${API_BASE_URL}authors`),
            fetch(`${API_BASE_URL}members`)
        ]);

        if (!authorsRes.ok || !membersRes.ok) {
            throw new Error('Failed to fetch authors or members');
        }

        let authors = await authorsRes.json();
        let members = await membersRes.json();

        console.log('Authors:', authors);
        console.log('Members:', members);

    } catch(error) {
        console.log('Sorry, something went wrong:', error.message);
    }
}

fetchAuthorsAndMembers();
