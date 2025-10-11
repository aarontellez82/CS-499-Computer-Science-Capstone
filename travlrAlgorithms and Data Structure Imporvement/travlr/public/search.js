document.addEventListener("DOMContentLoaded", () => {
    // Get the search form and input
    const form = document.querySelector("#header-search form");
    const input = form.querySelector("input[name='q']");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent page reload
        const query = input.value.trim();

        if (!query) {
            alert("Please type something to search.");
            return;
        }

        // Redirect to the search results page with the query in the URL
        window.location.href = `/search-results.html?q=${encodeURIComponent(query)}`;
    });
});
