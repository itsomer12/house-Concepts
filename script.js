document.addEventListener('DOMContentLoaded', () => {

    // Loader
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1200);

    // Custom Cursor
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');

    if (dot && outline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            dot.style.left = `${posX}px`;
            dot.style.top = `${posY}px`;
            
            outline.style.left = `${posX}px`;
            outline.style.top = `${posY}px`;

            if(!dot.classList.contains('visible')) {
                dot.classList.add('visible');
                outline.classList.add('visible');
            }
        });

        document.querySelectorAll('a, button, .menu-card').forEach(el => {
            el.addEventListener('mouseenter', () => outline.classList.add('hover'));
            el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
        });
    }

    // Navbar Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // Mobile Menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Scroll Reveal
    const reveals = document.querySelectorAll('.reveal-up');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('is-revealed');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // Expanded Menu Data (15+ Items)
    const menuItems = [
        { id: 1, name: 'House Classic Cold Brew', price: 850, category: 'coffee', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=600' },
        { id: 2, name: 'Hazelnut Praline Latte', price: 950, category: 'coffee', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600' },
        { id: 3, name: 'Premium Flat White', price: 750, category: 'coffee', img: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=600' },
        { id: 4, name: 'Tiramisu Slice', price: 1200, category: 'desserts', img: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&q=80&w=600' },
        { id: 5, name: 'Basque Cheesecake', price: 1400, category: 'desserts', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600' },
        { id: 6, name: 'Avocado Toast', price: 1100, category: 'snacks', img: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&q=80&w=600' },
        
        { id: 7, name: 'Double Espresso', price: 500, category: 'coffee', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600' },
        { id: 8, name: 'Nitro Cold Brew', price: 1050, category: 'coffee', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600' },
        { id: 9, name: 'Vanilla Bean Macchiato', price: 800, category: 'coffee', img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=600' },
        { id: 10, name: 'Chocolate Lava Cake', price: 1500, category: 'desserts', img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=600' },
        { id: 11, name: 'Pistachio Croissant', price: 850, category: 'desserts', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600' },
        { id: 12, name: 'Truffle Fries', price: 750, category: 'snacks', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600' },
        
        { id: 13, name: 'Spanish Latte', price: 900, category: 'coffee', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=600' },
        { id: 14, name: 'Matcha Cream Frappe', price: 1100, category: 'coffee', img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=600' },
        { id: 15, name: 'Berry Pavlova', price: 1300, category: 'desserts', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600' },
        { id: 16, name: 'Grilled Chicken Panini', price: 1600, category: 'snacks', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600' }
    ];

    const menuGrid = document.getElementById('menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const showMoreBtn = document.getElementById('show-more-btn');
    const showMoreContainer = document.getElementById('show-more-container');
    
    let currentFilter = 'all';
    let isShowingAll = false;
    const INITIAL_LIMIT = 6;

    const renderMenu = () => {
        menuGrid.innerHTML = '';
        
        // Filter logic
        const filtered = currentFilter === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === currentFilter);
            
        // Limit logic
        const itemsToDisplay = isShowingAll ? filtered : filtered.slice(0, INITIAL_LIMIT);
        
        // Toggle Show More button visibility
        if (filtered.length > INITIAL_LIMIT && !isShowingAll) {
            showMoreContainer.style.display = 'block';
        } else {
            showMoreContainer.style.display = 'none';
        }
        
        itemsToDisplay.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            // Stagger animation delay
            card.style.animationDelay = `${index * 0.05}s`;
            
            card.innerHTML = `
                <div class="card-img-wrap">
                    <img src="${item.img}" class="card-img" alt="${item.name}">
                </div>
                <div class="card-info">
                    <div class="card-details">
                        <h3>${item.name}</h3>
                        <p>Rs ${item.price}</p>
                    </div>
                    <button class="order-icon-btn" onclick="openModal('${item.name}', ${item.price})">+</button>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    };

    renderMenu();

    // Filter Click
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentFilter = btn.dataset.filter;
            isShowingAll = false; // reset limit on filter change
            renderMenu();
        });
    });
    
    // Show More Click
    if(showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {
            isShowingAll = true;
            renderMenu();
        });
    }

    // Modal Logic
    const modalOverlay = document.getElementById('modal-overlay');
    const closeModal = document.getElementById('close-modal');
    
    // Global function to open modal
    window.openModal = (name, price) => {
        document.getElementById('preview-name').innerText = name;
        document.getElementById('preview-price').innerText = `Rs ${price}`;
        document.getElementById('m-product-name').value = name;
        document.getElementById('m-product-price').value = price;
        modalOverlay.classList.add('active');
    };

    closeModal.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });

    // Quantity Stepper
    let qty = 1;
    const qtyVal = document.getElementById('qty');
    document.getElementById('qty-plus').addEventListener('click', () => {
        qty++; qtyVal.innerText = qty;
    });
    document.getElementById('qty-minus').addEventListener('click', () => {
        if(qty > 1) { qty--; qtyVal.innerText = qty; }
    });

    // WhatsApp Order Submission
    document.getElementById('submit-order').addEventListener('click', () => {
        const name = document.getElementById('m-name').value;
        const phone = document.getElementById('m-phone').value;
        const address = document.getElementById('m-address').value;
        
        if(!name || !phone || !address) {
            alert('Please fill out Name, Phone, and Address.');
            return;
        }

        const product = document.getElementById('m-product-name').value;
        const price = document.getElementById('m-product-price').value;
        const flavor = document.getElementById('m-flavor').value;
        const sugar = document.getElementById('m-sugar').value;
        const notes = document.getElementById('m-notes').value;

        const total = price * qty;

        const message = `*New Order - House Concepts*%0A%0A` +
            `*Customer Details:*%0AName: ${name}%0APhone: ${phone}%0AAddress: ${address}%0A%0A` +
            `*Order Details:*%0AItem: ${product} (x${qty})%0AFlavor: ${flavor}%0ASugar: ${sugar}%0ANotes: ${notes || 'None'}%0A%0A` +
            `*Total: Rs ${total}*`;

        window.open(`https://wa.me/923008455221?text=${message}`, '_blank');
        modalOverlay.classList.remove('active');
    });

    // FAQ Accordion
    document.querySelectorAll('.accordion-header').forEach(button => {
        button.addEventListener('click', () => {
            const accordionItem = button.parentElement;
            const content = button.nextElementSibling;
            
            accordionItem.classList.toggle('active');
            if (accordionItem.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = 0;
            }
        });
    });

});
