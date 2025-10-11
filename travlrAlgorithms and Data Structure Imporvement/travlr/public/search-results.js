document.addEventListener("DOMContentLoaded", () => {
    const resultsDiv = document.getElementById("results");

    // Get query from URL
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q")?.toLowerCase();

    if (!query) {
        resultsDiv.textContent = "No search query provided.";
        return;
    }

    // Find matches
    const results = searchData.filter(item =>
        item.name.toLowerCase().includes(query) ||
        (item.keywords && item.keywords.some(k => k.toLowerCase().includes(query)))
    );

    if (results.length === 0) {
        resultsDiv.textContent = "No results found.";
    } else {
        results.forEach(item => {
            const link = document.createElement("a");
            link.href = item.url;
            link.textContent = item.name;
            link.style.display = "block";   // one per line
            link.style.marginBottom = "10px";
            resultsDiv.appendChild(link);
        });
    }
});
