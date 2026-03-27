let products = [
    {id: 1, name: "Laptop Dell XPS 13", price: 28500000, quantity: 12},
    {id: 2, name: "Chuột Logitech MX Master", price: 1850000, quantity: 34},
    {id: 3, name: "bàn phím Keychoron K2", price: 1200000, quantity: 7},
    {id: 4, name: "Áo thun Basic Uniqlo", price: 390000, quantity: 0},
    {id: 5, name: "Cà phê rang xay 500g", price: 185000, quantity: 58},
];


// localStorage.setItem("products", JSON.stringify(products));

let productList = JSON.parse(localStorage.getItem("products")) || [];

let tbody = document.getElementById("tbody");

let addBtn = document.getElementById("btnSubmit");
let iName = document.getElementById("iName");
let iPrice = document.getElementById("iPrice");
let iStock = document.getElementById("iStock");

let totalBadge = document.getElementById("totalBadge");

let countProducts = document.getElementById("countProducts");
let totalProducts = document.getElementById("totalProducts");
let productElement = document.getElementById("productElement");

let formTitle = document.getElementById("formTitle");

let searchInput = document.getElementById("searchInput");

let sortSelect = document.getElementById("sortSelect");

let formatVND = (price) => {
    return price.toLocaleString('vi', { style: 'currency', currency: 'VND' });
}
//Hien thi
let renderListProduct = (list = productList) => {
    if(list.length === 0){
        tbody.innerHTML = `
        <div id="emptyState" class="empty">
            <div class="empty-ico">📭</div>
            <p>Chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!</p>
          </div>`;
    }else{
        if(Array.isArray(list)){
            let html = "";
            list.forEach((element, index) => {
                html += `
                <tr id="row-SPJ806NEC">
                    <td>${element.id}</td>
                    <td class="td-name">${element.name}</td>
                    <td class="td-price">${formatVND(element.price)}</td>
                    <td class="center" style="font-weight: 700">${element.quantity}</td>
                    <td>
                    <div class="td-actions">
                        <button class="btn btn-sm btn-edit" onclick = "handleEdit(${index})">✏ Sửa</button>
                        <button class="btn btn-sm btn-del" onclick="handleDelete(${index})">✕ Xóa</button>
                    </div>
                    </td>
                </tr>`
            });
            tbody.innerHTML = html;
        }    
    }
    totalheader();
    
}


//Them
let editIndex = -1;

let currentId = JSON.parse(localStorage.getItem("currentId"));
let getNextId = () => {
    currentId++;
    localStorage.getItem("currentId", JSON.stringify(productList));
    return currentId;
}

addBtn.addEventListener("click", () => {
    let name = iName.value.trim();

    if(!name || name === ""){
        alert("Tên Không được để trống!");
        return;
    }else{
        if(productList.some((element) => {
           return element.name.trim() === name; 
        })){
            alert("Tên sản phẩm đã tồn tại!");
            return;
        }
    }

    let price = iPrice.value.trim();
    if(price === ""){
        alert("Giá không được bỏ trống!");
        return;
    }
    price = Number(price);
    if(!price || price < 0){
        alert("Giá nhập không hợp lệ!");
        return;
    }

    let quantity = iStock.value.trim();
    if(quantity=== ""){
        alert("Số lượng nhập không được để trống!");
        return;
    }
    quantity = Number(quantity);
    if(!quantity || quantity < 0){
        alert("Số lượng nhập không hợp lệ!");
        return;
    }

    if(editIndex !== -1){
        productList[editIndex].name = iName.value;
        productList[editIndex].price = iPrice.value;
        productList[editIndex].quantity = iStock.value;

        addBtn.textContent = "Thêm sản phẩm";

        formTitle.textContent = "Thêm sản phẩm mới"

        editIndex = -1;

        alert("Cập nhật thành công!");
    }else{
        let newProduct = {
            id: getNextId(),
            name,
            price,
            quantity,
        }

        productList.push(newProduct);  
        
        alert("Thêm sản phẩm thành công!");
    }

    localStorage.setItem("products", JSON.stringify(productList));

    renderListProduct();

    iName.value = "";
    iPrice.value = "";
    iStock.value = "";
});

//xoa
let handleDelete = (index) => {
    let check = confirm(`Bạn có chắc chắn muốn xóa "${productList[index].name}"`);
    if(check){
        productList.splice(index, 1);

        localStorage.setItem("products", JSON.stringify(productList));

        renderListProduct();
    }
}

//
let totalheader = () => {
    totalBadge.textContent = productList.length + ` sản phẩm`;
    
    countProducts.textContent = productList.length;
}

//Sua
let handleEdit = (index) => {
    iName.value = productList[index].name;
    iPrice.value = productList[index].price;
    iStock.value = productList[index].quantity;

    formTitle.textContent = "Chỉnh sửa sản phẩm";
    addBtn.textContent = "Lưu thay đổi";

    editIndex = index;
}

//tim kiem
searchInput.addEventListener("input", () => {
    let keyInput = searchInput.value.trim();

    let result = productList.filter((element) => {
        return element.name.toLowerCase().includes(keyInput.toLowerCase());
    });

    renderListProduct(result);
})


//sap xep
sortSelect.addEventListener("change", (e) => {
    let choice = e.target.value;
    let result = [...productList];

    switch (choice) {
        case "price_asc":
            result.sort((a, b) => {
                return a.price - b.price;
            })
            break;
        case "price_desc":
            result.sort((a, b) => {
                return b.price - a.price;
            });
            break;
    
        default:
            break;
    }
    renderListProduct(result);
})


renderListProduct();