
//البرجر 
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.navlist');

hamburger.addEventListener('click', () => {
    navList.classList.toggle('active');
});

// 1. التحكم في الكمية (زيادة ونقصان)
function handleQuantity() {
    document.querySelectorAll('.quantity-controls').forEach(control => {
        const minusBtn = control.querySelector('.minus');
        const plusBtn = control.querySelector('.plus');
        const qtyNumber = control.querySelector('.qty-number');

        minusBtn.onclick = () => {
            let currentQty = parseInt(qtyNumber.innerText);
            if (currentQty > 1) qtyNumber.innerText = currentQty - 1;
        };

        plusBtn.onclick = () => {
            let currentQty = parseInt(qtyNumber.innerText);
            qtyNumber.innerText = currentQty + 1;
        };
    });
}

// 2. إضافة المنتج للسلة وتخزينه في المتصفح
function handleAddToCart() {
    document.querySelectorAll('.add-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.cards');
            const productId = card.getAttribute('data-id');
            const productName = card.querySelector('h4').innerText;
            const quantity = parseInt(card.querySelector('.qty-number').innerText);
            const imageSrc = card.querySelector('img').src;

            let price = 0;
            let sizeName = "Standard";

            // 1. تشييك: هل فيه Radio Buttons (زي الكيك والبيتزا)؟
            const selectedRadio = card.querySelector('input[type="radio"]:checked');
            
            if (selectedRadio) {
                // لو فيه راديو، ناخد السعر من النص اللي جنبه
                price = selectedRadio.parentElement.innerText.match(/\d+/)[0];
                sizeName = selectedRadio.value == "1" ? "Piece" : "Full";
            } else {
                // 2. لو مفيش راديو (زي الكوكيز)، ناخد السعر من تاغ الـ p
                const priceText = card.querySelector('p')?.innerText || "0";
                price = priceText.match(/\d+/)[0];
            }

            const productData = {
                id: productId,
                name: productName,
                image: imageSrc,
                price: parseInt(price),
                sizeName: sizeName,
                qty: quantity
            };

            let cart = JSON.parse(localStorage.getItem('myCart')) || [];

                    // 🔍 نشوف هل المنتج موجود قبل كده
            const existingItem = cart.find(item => 
               item.id === productData.id && item.sizeName === productData.sizeName
            );

            if (existingItem) {
               // ✅ نزود الكمية
              existingItem.qty += productData.qty;
            } else {
    // ✅ نضيف منتج جديد
              cart.push(productData);
            }

            localStorage.setItem('myCart', JSON.stringify(cart));

            alert(`تم إضافة ${productName} للسلة!`);
            
            // اختياري: تصغير الـ Alert بشكل أشيك
            console.log("Cart Updated:", cart);
        });
    });
}

// تشغيل الوظائف عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    handleQuantity();
    handleAddToCart();
});

/*تعديل الاوردر*/

// دالة لعرض المنتجات في صفحة الأوردر
function displayCart() {
    const container = document.getElementById('cart-items-container');
    const subtotalElement = document.getElementById('subtotal');
    const finalTotalElement = document.getElementById('final-total');
    
    if (!container) return; // عشان الكود ميضربش لو مش في صفحة الأوردر

    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    container.innerHTML = ''; // مسح أي بيانات قديمة
    let subtotal = 0;

    if (cart.length === 0) {
    container.innerHTML = '<p style="padding: 20px; text-align: center;">Your cart is empty!</p>';
    
    subtotalElement.innerText = '0 EGP';      // ✅ تصفير subtotal
    finalTotalElement.innerText = '0 EGP';    // ✅ تصفير النهائي

    return;
   }

    cart.forEach((item, index) => {
        // حساب السعر (تعديل بسيط: يفضل تخزين السعر مع المنتج عند الإضافة)
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span>${item.price} EGP (${item.sizeName})</span>
                </div>
                <div class="qty">x${item.qty}</div>
                <button class="remove-item-btn" onclick="removeItem(${index})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
    });

    subtotalElement.innerText = `${subtotal} EGP`;
    finalTotalElement.innerText = `${subtotal + 20} EGP`; // الـ 20 هي خدمة التوصيل
}

// دالة لمسح منتج من السلة
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];

    if (cart[index].qty > 1) {
        cart[index].qty -= 1; // ينقص واحدة بس
    } else {
        cart.splice(index, 1); // يمسح المنتج لو بقى 1
    }

    localStorage.setItem('myCart', JSON.stringify(cart));
    displayCart();
}

// تشغيل الدالة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    displayCart();
});

/*تعديل الاوردر*//*لازم يكون اليوزر عامل اكونت عشان يقدر يعمل اوردر*/
function placeOrder(event) {
  event.preventDefault();

  const token = localStorage.getItem("token");
  const cart = JSON.parse(localStorage.getItem("myCart")) || [];

  // ✅ 1. تحقق من تسجيل الدخول
  if (!token) {
    alert("You must create an account or login first ❌");
    window.location.href = "login.html";
    return;
  }

  // ✅ 2. تحقق من الكارت
  if (cart.length === 0) {
    alert("Cart is empty ❌");
    return;
  }

  fetch("http://127.0.0.1:5000/api/orders/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      items: cart
    })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Order failed");
    }
    return res.text();
  })
  .then(data => {
    alert("Order placed successfully 🎉");

    localStorage.removeItem("myCart");
    window.location.href = "index.html";
  })
  .catch(err => {
    console.log(err);
    alert("Order failed ❌ (Please login again)");
  });
}



  console.log("TOKEN:", token);
  fetch("http://127.0.0.1:5000/api/orders/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      items: cart
    })
  })
  .then(res => res.text())
  .then(data => {
    alert("Order placed successfully 🎉");

    // 🧹 نفرغ الكارت بعد الأوردر
    localStorage.removeItem("myCart");

    // نرجع للهوم أو صفحة تانية
    window.location.href = "index.html";
  })
  .catch(err => {
    console.log(err);
    alert("Error placing order ❌");
  });


/*Login Function*/

function login(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("http://127.0.0.1:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  })
  .then(res => res.json())
  .then(data => {

    // 🔥 مهم جدًا
    localStorage.setItem("token", data.token);

    alert("Login successful ✅");

    window.location.href = "index.html";
  })
  .catch(err => {
    console.log(err);
    alert("Login failed ❌");
  });
}

/*Signup Function*/

function register(event) {
  event.preventDefault();

  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const phone = document.getElementById("regPhone").value;
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.querySelectorAll("input")[4].value;

  // ⚠️ check password match
  if (password !== confirmPassword) {
    alert("Passwords do not match ❌");
    return;
  }

  fetch("http://127.0.0.1:5000/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      email,
      phone,
      password
    })
  })
  .then(res => res.text())
  .then(data => {
    alert("Account created successfully ✅");
    window.location.href = "login.html";
  })
  .catch(err => {
    console.log(err);
    alert("Error ❌");
  });
}
 