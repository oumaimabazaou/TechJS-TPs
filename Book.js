export default class Book {
    constructor(title, author, pages, pagesRead, status, price, format, suggestedBy) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.pagesRead = pagesRead;
        this.status = status;
        this.price = price;
        this.format = format;
        this.suggestedBy = suggestedBy;

       
        this.finished = (pagesRead === pages);
    }

    currentlyAt() {
        return (this.pagesRead / this.pages) * 100;
    }
}
