const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
});


const orderList = document.getElementById('orderList');
const orderTotal = document.getElementById('orderTotal');

if (orderList){
    const saved = JSON.parse(localStorage.getItem('order'));

    if (saved && saved.order.length){
        saved.order.forEach(i => {
            orderList.innerHTML += `
                <div class="summary-row">
                    <span>${i.name} × ${i.qty}</span>
                    <span>₦${(i.price * i.qty).toLocaleString()}</span>
                </div>`;
        });
        orderTotal.textContent = '₦' + saved.total.toLocaleString();
    } else {
        orderList.innerHTML = '<p>No items yet. Pick items on the Pricing page.</p>';
    }
}

const bookForm = document.getElementById('bookForm');
if (bookForm){
        bookForm.addEventListener('submit', e => {
    e.preventDefault();

    const btn = bookForm.querySelector('button[type="submit"]');
    const msg = document.getElementById('formSuccess');

    btn.disabled = true;
    btn.textContent = 'Booking...';

    // wait 3 seconds, then show the message
    setTimeout(() => {
        msg.classList.add('show');
        localStorage.removeItem('order');
        bookForm.reset();
        orderList.innerHTML = '<p>No items yet.</p>';
        orderTotal.textContent = '₦0';

        btn.disabled = false;
        btn.textContent = 'Confirm Pickup';

        // keep the message for 5 seconds, then hide it
        setTimeout(() => {
            msg.classList.remove('show');
        }, 5000);
    }, 3000);
});
}



const priceItems = document.querySelectorAll('.price-item');
const totalItems = document.getElementById('totalItems');
const totalPrice = document.getElementById('totalPrice');

if (priceItems.length){
    const saved = JSON.parse(localStorage.getItem('order'));
    if (saved){
        saved.order.forEach(o => {
            priceItems.forEach(item => {
                if (item.dataset.name === o.name){
                    item.querySelector('.count').textContent = o.qty;
                }
            });
        });
    }

    function updateTotals(){
        const order = [];
        let items = 0;
        let total = 0;

        priceItems.forEach(item => {
            const qty = Number(item.querySelector('.count').textContent);
            const price = Number(item.dataset.price);

            if (qty > 0){
                order.push({ name: item.dataset.name, price: price, qty: qty });
                items += qty;
                total += price * qty;
            }
        });

        totalItems.textContent = items;
        totalPrice.textContent = '₦' + total.toLocaleString();
        localStorage.setItem('order', JSON.stringify({ order: order, total: total }));
    }

    priceItems.forEach(item => {
        const count = item.querySelector('.count');

        item.querySelector('.plus').addEventListener('click', () => {
            count.textContent = Number(count.textContent) + 1;
            updateTotals();
        });

        item.querySelector('.minus').addEventListener('click', () => {
            const current = Number(count.textContent);
            if (current > 0){
                count.textContent = current - 1;
                updateTotals();
            }
        });
    });

    updateTotals();
}


const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        faqItems.forEach(other => {
            other.classList.remove('open');
            other.querySelector('.faq-answer').style.maxHeight = null;
        });

        if (!isOpen){
            item.classList.add('open');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});