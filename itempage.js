
var categoryItems
const truncateString = (str, maxLength) => {
    if (str.length > maxLength) {
        return str.slice(0, maxLength - 3) + '...';
    }
    return str;
}
const getRandFromArr = (arr) => arr[Math.floor(Math.random() * arr.length)];
const loadHomeImgs = (data) => {
    categories = []
    data.categories.toSorted((a, b) => a.id - b.id).forEach(category => {
        categories.push({ id: category.id, title: category.title.replaceAll(" & ", "-").replaceAll(" ", "-").toLowerCase() })
    })
    console.log(categories)
    console.log(window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1).split('.')[0])
    thisCategory = categories.filter(cat => cat.title == window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1).split('.')[0])
    categoryItems = data.items.filter(item => item.cat == thisCategory[0].id)
    categoryItems.forEach((item, itemIndex) => {
        document.querySelector(".item-gallery").innerHTML += `
                <div class="gallery-item">
                    <div class="card mb-4 box-shadow h-100">
                        <img class="card-img-top" onclick="showItem(${itemIndex})" src="https://harborjewelers.nyc3.cdn.digitaloceanspaces.com/img/${item.imgs[0]}">
                        <div class="card-body d-flex flex-column justify-content-between">
                            <p style="font-weight:bold">${item.title}</p>
                            <p class="card-text">${truncateString(item.desc, 160)}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <div class="btn-group">
                                    <button type="button" class="btn btn-sm btn-outline-secondary" onclick="showItem(${itemIndex})">View</button>
                                    <a href="connect.html" class="btn btn-sm btn-outline-secondary">Contact</a>
                                </div>
                                <small class="text-muted">${(!isNaN(parseFloat(item.price)) && item.price.indexOf('$') < 0) ? ("$" + item.price) : item.price}</small>
                            </div>
                        </div>
                    </div>
                </div>
                `
    })
}
const showItem = itemIndex => {
    item = categoryItems[itemIndex]
    document.querySelector('.modal-title').innerHTML = item.title
    document.querySelector('.modal-description').innerHTML = item.desc
    document.querySelector('.modal-price').innerHTML = (!isNaN(parseFloat(item.price)) && item.price.indexOf('$') < 0) ? ("$" + item.price) : item.price
    document.querySelector('.modal-images').innerHTML = ""
    item.imgs.forEach(img => {
        document.querySelector('.modal-images').innerHTML += `<img src="https://harborjewelers.nyc3.cdn.digitaloceanspaces.com/img/${img}" style="display:inline;height:36vw;">`
    })
    $('#myModal').modal('show');
}
fetch('https://harborjewelers.nyc3.digitaloceanspaces.com/data.json')
    .then(response => response.json())
    .then(data => loadHomeImgs(data))
    .catch(err => console.error(err));
