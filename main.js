let data_list_books = localStorage.getItem("data_list_books");
if (data_list_books != null && data_list_books != undefined) {
    data_list_books = JSON.parse(localStorage.getItem("data_list_books"));
    data_list_books = data_list_books.length + 1;
} else {
    data_list_books = 1;
}



document.addEventListener('DOMContentLoaded', function () {
    formSubmit();
    generateList();
    searchBook();
});

function formSubmit() {
    document.getElementById('inputBook').addEventListener('submit', function (event) {
        let inputBookTitle = document.getElementById('inputBookTitle').value;
        let inputBookAuthor = document.getElementById('inputBookAuthor').value;
        let inputBookYear = document.getElementById("inputBookYear").value;
        let checkBox = document.getElementById("inputBookIsComplete");
        let isChecked = checkBox.checked;
        let value_check = false;

        if (isChecked) {
            value_check = true;
        }
        let data_form = {
            id: Math.floor(Math.random() * 3600) * 1000,
            title: `${inputBookTitle}`,
            author: `${inputBookAuthor}`,
            year: parseInt(inputBookYear),
            isComplete: value_check,
        };
        if (parseInt(data_list_books) > 1) {
            let data_list_last = JSON.parse(localStorage.getItem("data_list_books"));
            data_list_last.push(data_form);
            localStorage.setItem("data_list_books", JSON.stringify(data_list_last));

        } else {

            let data_new = [];
            data_new.push(data_form);
            localStorage.setItem("data_list_books", JSON.stringify(data_new));

        }
        generateList();
        clear_form();


    });
}

function searchBook(){
 //  mager min hahaha terlalu ez foreach cari berdasarkan  name text.search(searchText); jika di temukan tampilkan berdasarkan status
}

function generateList() {
    var completeBookshelfList = document.getElementById("completeBookshelfList");
    completeBookshelfList.innerHTML = ''; 
    var incompleteBookshelfList = document.getElementById("incompleteBookshelfList");
    incompleteBookshelfList.innerHTML = ''; 

    let data_list_books = localStorage.getItem("data_list_books");
    let content_read = ``;
    let content_unread = ``;
    if (data_list_books != null && data_list_books != undefined) {
        JSON.parse(data_list_books).forEach(element => {
            let { id, title, author, year, isComplete } = element;
            if (isComplete) {
                content_read += `<article class="book_item">
                <h3>${title}</h3>
                <p>Penulis: ${title}</p>
                <p>Tahun: ${year}</p>
                <div class="action">
                  <button class="green" onclick="change_status(${id})">Belum selesai di Baca</button>
                  <button class="red" onclick="delete_item(${id})">Hapus buku</button>
                </div>
              </article>`;
            } else {
                content_unread += `<article class="book_item">
                <h3>${title}</h3>
                <p>Penulis: ${title}</p>
                <p>Tahun: ${year}</p>
           
                <div class="action">
                  <button class="green" onclick="change_status(${id})">Selesai dibaca</button>
                  <button class="red" onclick="delete_item(${id})">Hapus buku</button>
                </div>
              </article>`;
            }
        });

        var container1 = document.getElementById("completeBookshelfList");
        container1.innerHTML = content_read;
        var container2 = document.getElementById("incompleteBookshelfList");
        container2.innerHTML = content_unread;
    }
}

function delete_item(id) {
     let data_list_books = localStorage.getItem("data_list_books");

    let arrayData = JSON.parse(data_list_books);
    var filteredArray = arrayData.filter(function(value, index) {
        return value.id !== id;
      });
    localStorage.setItem("data_list_books", JSON.stringify(filteredArray));
    generateList();
}

function change_status(id) {
    let data_list_books = localStorage.getItem("data_list_books");

    let arrayData = JSON.parse(data_list_books);
    // Cari indeks objek dengan id 2
    var index = arrayData.findIndex(function (obj) {
        return obj.id == id;
    });

    // Jika indeks ditemukan, perbarui nilai name
    if (index !== -1) {
        arrayData[index].isComplete = arrayData[index].isComplete ? false : true;
    }
    localStorage.setItem("data_list_books", JSON.stringify(arrayData));
    generateList();

}

function clear_form() {
    document.getElementById('inputBookTitle').value = "";
    document.getElementById('inputBookAuthor').value = "";
    document.getElementById("inputBookYear").value = "";
    document.getElementById("inputBookIsComplete").value = "";
}

