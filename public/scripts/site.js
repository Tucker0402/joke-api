(async () => {
    const jokeButton = document.querySelector('button')
    const h2 = document.querySelector('h2')
    const h3 = document.querySelector('h3')
    const url = 'http://localhost:3000/api/v1/random-joke'

    jokeButton.addEventListener('click', async () => { 
        // change the text content to show the joke. This way they dont need
        // to navigate back to the original page to hit the button again.

        const result = await fetch(url)
        const { joke, punchline } = await result.json()

        h2.textContent = joke,
        h3.textContent = punchline
    })
})()