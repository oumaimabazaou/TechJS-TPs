document.getElementById("bookForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        title: title.value,
        author: author.value,
        pages: Number(pages.value),
        pagesRead: Number(pagesRead.value),
        status: status.value,
        price: Number(price.value),
        format: format.value,
        suggestedBy: suggestedBy.value
    };

    await fetch("http://localhost:3000/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    alert("Book saved!");
});
