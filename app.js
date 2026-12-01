// W02: ทดลอง console.log และตัวแปร
// W03: สร้าง products (Array of Objects) ตาม README
// W04: calculateTotal(), checkStock(), for...of
// W05-W06: renderProducts() ด้วย DOM และ textContent
// W07-W08: submit event, อ่านค่า, push และ render
// W09: updateSummary()
// W10: นับสินค้าใกล้หมดด้วยตนเอง


/*console.log("JavaScript Ready : Phurin Reabroi");
const productName = "Keyboard";
const price = 450;
let quantity = 3;
console.log(productName);
console.log(price);
console.log(quantity);
*/



const products = [
    {id:1,name:"Keyboard",price:450,quantity:3},
    {id:2,name:"Mouse",price:250,quantity:5},
    {id:3,name:"Monitor",price:3500,quantity:2},

];
console.table(products);


function calculateTotal(price,quantity){
    return price * quantity;
}
function checkStock(quantity){
    if(quantity === 0) return 'Out of Stock';
    if(quantity < 5) return 'Low on Stock';
    return 'Stock Available';
}

for(const product of products){
    const total = calculateTotal(product.price,product.quantity);
    console.log(product.name,total,checkStock(product.quantity));


};


const list = document.querySelector('#productList');
function renderProduct(){
    list.replaceChildren();
    for(const product of products){
        const row = document.createElement('tr');
        for(const value of [
            product.name,
            product.price,
            product.quantity,
            calculateTotal(product.price,product.quantity),
            checkStock(product.quantity)
        ]){
            const cell = document.createElement('td');
            cell.textContent = value;
            row.appendChild(cell);
        }
        list.appendChild(row);
    }
}


const form = document.querySelector('#productForm');
const message = document.querySelector('#message');
form.addEventListener('submit', Event => {
    Event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const price = Number(data.get('price'));
    const quantity = Number(data.get('quantity'));

    if(!name || !Number.isFinite(price) ||
    price <= 0 || ! Number.isInteger(quantity) ||
    quantity < 0){
        message.textContent = 'Invalid Input';
        return;
    }
    products.push({id:products.length + 1,
        name,price,quantity
    });
    renderProduct();
    updateSummary();
    form.reset();
    message.textContent = 'Submited!!'

    console.log(name,price*quantity,checkStock());
})

function updateSummary(){
    let total = 0, units = 0, lowStock = 0;
    for(const p of products){
        total += calculateTotal(p.price,p.quantity);
        units += p.quantity;
        if(p.quantity >= 1 && p.quantity <= 4){
            lowStock++;
        }
    }
    document.querySelector('#count').textContent = products.length;
    document.querySelector('#units').textContent = units;
    document.querySelector('#total').textContent = total.toLocaleString('en-US',{maximumFractionDigits : 2});
    document.querySelector('#lowStock').textContent = lowStock;
}

renderProduct();
updateSummary();