const books = [
    {title:"healthy food",author:"someone",price:"$444"},
    {title:"diet discipline",author:"someone",price:"$333"},
    {title:"fat losss",author:"someone",price:"$777"},
    {title:"fit slim",author:"someone",price:"$999"},
    {title:"fat to fit",author:"someone",price:"$999"},
    {title:"air fat",author:"someone",price:"$999"},
    {title:"calsthetic",author:"someone",price:"$999"},
    {title:"home gym",author:"someone",price:"$999"}
];

function displayBooks(list) {
    const store = document.getElementById("storage");
    store.innerHTML = "";
    list.forEach(book => {
        store.innerHTML += `
        <div class="card" style="width: 18rem;">
  <div class="card-body">
    <h2 class="card-title">${book.title}</h2>
    <p class="card-text">${book.author}</p>
    <p class="card-price">${book.price}</p>
   <button> <a href=".#" class="btn btn-primary">GET BOOOK</a></button>
  </div>
</div>`          
    })
};
displayBooks(books);

document.getElementById("input").oninput = () => {
    const keyword = document.getElementById("input").value.toLowerCase();
    const filtered = books.filter(book =>
        book.title.toLowerCase().includes(keyword)
    );
    displayBooks(filtered);
};