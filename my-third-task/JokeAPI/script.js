const jokeText = document.getElementById('joke-text');
const getJokeBtn = document.getElementById('getJokeBtn');

// Asynchronous function to fetch data
async function fetchJoke() {
    try {
        jokeText.textContent = 'Loading joke...'; // Show a loading message
        const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=single');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        jokeText.textContent = data.joke;
    } catch (error) {
        console.error('Error fetching the joke:', error);
        jokeText.textContent = 'Failed to fetch a joke. Please try again later.';
    }
}

// Event listener for the button click
getJokeBtn.addEventListener('click', fetchJoke);

// Optional: Fetch a joke on initial page load
fetchJoke();