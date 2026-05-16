var popupoverlay = document.querySelector('.popup-overlay');
var popup = document.querySelector('.popup');
var addPopupButton = document.getElementById('addpopupbutton');
var closePopupButton = document.getElementById('close-popup-button');

addPopupButton.addEventListener('click', function(event) {
    event.preventDefault();
    popupoverlay.style.display = 'block';
    popup.style.display = 'block';
});

closePopupButton.addEventListener('click', function(event) {
    event.preventDefault();
    popupoverlay.style.display = 'none';
    popup.style.display = 'none';
});

var container = document.querySelector('.container');
var addBookButton = document.getElementById('add-book-button'); 
var title = document.getElementById('book-title');  
var author = document.getElementById('book-author');
var description = document.getElementById('book-description');

addBookButton.addEventListener('click', function(event) {
    event.preventDefault();
    var div = document.createElement('div');
    div.setAttribute('class', 'book-container');
    div.innerHTML = `<h2>${title.value}</h2><p>Author: ${author.value}</p><p>Description: ${description.value}</p>`;
    div.innerHTML += '<button onclick="deleteBook(event)" class="delete-button">Delete</button>';
    container.append(div);
    popup.style.display = 'none';
    popupoverlay.style.display = 'none';
});

function deleteBook(event) {
    event.target.parentElement.remove();
}
