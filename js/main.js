/* ========================================
   tidyhomehacks.com - JavaScript 主文件
   处理导航、搜索、移动端菜单等交互
   ======================================== */

// 文章数据
const articlesData = [
    {
        id: 'kitchen-cabinet-organization',
        title: '15 Clever Kitchen Cabinet Organization Ideas',
        category: 'Kitchen',
        icon: '🍳',
        description: 'Transform your cluttered cabinets into an organized dream with these clever storage solutions.',
        readTime: '12 min',
        date: '2025-05-15'
    },
    {
        id: 'under-kitchen-sink-organization',
        title: 'How to Organize Under the Kitchen Sink',
        category: 'Kitchen',
        icon: '🚰',
        description: 'Turn the most challenging space in your kitchen into a functional storage area.',
        readTime: '10 min',
        date: '2025-05-14'
    },
    {
        id: 'pantry-organization-mistakes',
        title: 'Pantry Organization Mistakes You\'re Probably Making',
        category: 'Kitchen',
        icon: '🥫',
        description: 'Avoid these common pantry pitfalls and create a perfectly organized food storage area.',
        readTime: '11 min',
        date: '2025-05-13'
    },
    {
        id: 'small-bedroom-storage-hacks',
        title: 'Small Bedroom Storage Hacks That Actually Work',
        category: 'Bedroom',
        icon: '🛏️',
        description: 'Maximize every inch of your compact bedroom with these proven storage strategies.',
        readTime: '13 min',
        date: '2025-05-12'
    },
    {
        id: 'under-bed-storage-solutions',
        title: 'Under-Bed Storage Solutions for Tiny Bedrooms',
        category: 'Bedroom',
        icon: '🗄️',
        description: 'Unlock the hidden storage potential beneath your bed with these smart solutions.',
        readTime: '9 min',
        date: '2025-05-11'
    },
    {
        id: 'maximize-closet-space',
        title: 'How to Maximize Closet Space Without Renovating',
        category: 'Closet',
        icon: '👔',
        description: 'Double your closet capacity with these brilliant organization hacks.',
        readTime: '14 min',
        date: '2025-05-10'
    },
    {
        id: 'closet-systems-compared',
        title: 'Closet Organization Systems Compared: IKEA vs Container Store',
        category: 'Closet',
        icon: '🏪',
        description: 'A detailed comparison of the top closet organization systems on the market.',
        readTime: '15 min',
        date: '2025-05-09'
    },
    {
        id: 'konmari-wardrobe',
        title: 'The KonMari Method for Your Wardrobe: Step by Step',
        category: 'Closet',
        icon: '✨',
        description: 'Transform your closet and your life with this revolutionary decluttering approach.',
        readTime: '12 min',
        date: '2025-05-08'
    },
    {
        id: 'bathroom-cabinet-organization',
        title: 'Bathroom Cabinet Organization on a Budget',
        category: 'Bathroom',
        icon: '🛁',
        description: 'Create a spa-like organized bathroom without breaking the bank.',
        readTime: '10 min',
        date: '2025-05-07'
    },
    {
        id: 'small-bathroom-no-storage',
        title: 'How to Organize a Small Bathroom With No Storage',
        category: 'Bathroom',
        icon: '🚿',
        description: 'Creative solutions for bathrooms that seem to have no place for anything.',
        readTime: '11 min',
        date: '2025-05-06'
    },
    {
        id: 'medicine-cabinet-tips',
        title: 'Medicine Cabinet Organization Tips and Tricks',
        category: 'Bathroom',
        icon: '💊',
        description: 'Safely and efficiently organize your medications and first aid supplies.',
        readTime: '8 min',
        date: '2025-05-05'
    },
    {
        id: 'garage-organization-weekend',
        title: 'Garage Organization: From Clutter to Clean in a Weekend',
        category: 'Garage',
        icon: '🔧',
        description: 'A complete guide to transforming your chaotic garage in just two days.',
        readTime: '16 min',
        date: '2025-05-04'
    },
    {
        id: 'best-garage-storage-systems',
        title: 'Best Garage Storage Systems for Heavy Tools',
        category: 'Garage',
        icon: '🪚',
        description: 'Heavy-duty storage solutions designed to handle your toughest equipment.',
        readTime: '13 min',
        date: '2025-05-03'
    },
    {
        id: 'functional-mudroom',
        title: 'How to Create a Functional Mudroom in Any Space',
        category: 'Living Room',
        icon: '👟',
        description: 'Even the smallest entryway can become an efficient mudroom with these ideas.',
        readTime: '11 min',
        date: '2025-05-02'
    },
    {
        id: 'studio-apartment-living-room',
        title: 'Small Apartment Living Room Storage Ideas',
        category: 'Small Spaces',
        icon: '🏠',
        description: 'Maximize your living space with these clever storage and organization tips.',
        readTime: '12 min',
        date: '2025-05-01'
    },
    {
        id: 'studio-apartment-like-pro',
        title: 'How to Organize a Studio Apartment Like a Pro',
        category: 'Small Spaces',
        icon: '📐',
        description: 'Expert strategies for making the most of your studio apartment.',
        readTime: '14 min',
        date: '2025-04-30'
    },
    {
        id: 'entryway-organization-small',
        title: 'Entryway Organization Ideas for Small Spaces',
        category: 'Living Room',
        icon: '🚪',
        description: 'Create a welcoming and organized entryway even in the tightest spaces.',
        readTime: '9 min',
        date: '2025-04-29'
    },
    {
        id: 'spring-cleaning-checklist',
        title: 'Spring Cleaning and Decluttering Checklist',
        category: 'Seasonal',
        icon: '🌸',
        description: 'Your complete room-by-room guide to a thorough spring refresh.',
        readTime: '15 min',
        date: '2025-04-28'
    },
    {
        id: 'holiday-decoration-storage',
        title: 'Holiday Decoration Storage Solutions',
        category: 'Seasonal',
        icon: '🎄',
        description: 'Store your decorations safely and find them easily next year.',
        readTime: '11 min',
        date: '2025-04-27'
    },
    {
        id: 'seasonal-clothing-rotation',
        title: 'How to Organize Seasonal Clothing Rotation',
        category: 'Seasonal',
        icon: '🧥',
        description: 'A system for swapping clothes with the seasons without the stress.',
        readTime: '10 min',
        date: '2025-04-26'
    },
    {
        id: 'minimalist-home-organization',
        title: 'Minimalist Home Organization: A Beginner\'s Guide',
        category: 'Small Spaces',
        icon: '🌿',
        description: 'Embrace minimalism and create a calm, organized home environment.',
        readTime: '13 min',
        date: '2025-04-25'
    },
    {
        id: 'best-storage-bins-containers',
        title: 'Best Storage Bins and Containers for Every Room',
        category: 'Small Spaces',
        icon: '📦',
        description: 'The ultimate guide to choosing the right storage containers for your needs.',
        readTime: '12 min',
        date: '2025-04-24'
    }
];

// 分类数据
const categoriesData = [
    { id: 'kitchen', name: 'Kitchen', icon: '🍳', count: 3 },
    { id: 'bedroom', name: 'Bedroom', icon: '🛏️', count: 2 },
    { id: 'bathroom', name: 'Bathroom', icon: '🛁', count: 3 },
    { id: 'closet', name: 'Closet', icon: '👔', count: 3 },
    { id: 'living-room', name: 'Living Room', icon: '🛋️', count: 2 },
    { id: 'garage', name: 'Garage', icon: '🔧', count: 2 },
    { id: 'small-spaces', name: 'Small Spaces', icon: '🏠', count: 4 },
    { id: 'seasonal', name: 'Seasonal', icon: '🌿', count: 3 }
];

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSearch();
    initScrollEffects();
    initFadeInAnimation();
    
    // 根据页面加载对应数据
    const path = window.location.pathname;
    if (path.includes('index.html') || path.endsWith('/') || path.endsWith('tidyhomehacks')) {
        renderFeaturedArticles();
        renderCategories();
        renderLatestArticles();
    } else if (path.includes('guides.html')) {
        renderAllArticles();
        initFilters();
    }
});

/* ========================================
   移动端汉堡菜单
   ======================================== */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!hamburger || !navLinks) return;
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // 点击导航链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // 点击页面其他地方关闭菜单
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

/* ========================================
   搜索功能
   ======================================== */
function initSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (!searchInput) return;
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim().toLowerCase();
            if (query) {
                window.location.href = `guides.html?search=${encodeURIComponent(query)}`;
            }
        }
    });
}

/* ========================================
   滚动效果
   ======================================== */
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 添加阴影效果
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(74, 144, 184, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

/* ========================================
   淡入动画
   ======================================== */
function initFadeInAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    });
    
    // 为卡片添加动画
    document.querySelectorAll('.hack-card, .category-card, .guide-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// 添加淡入动画样式
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

/* ========================================
   渲染精选文章
   ======================================== */
function renderFeaturedArticles() {
    const container = document.getElementById('featuredArticles');
    if (!container) return;
    
    const featured = articlesData.slice(0, 6);
    
    container.innerHTML = featured.map(article => `
        <a href="guides/${article.id}.html" class="hack-card">
            <div class="hack-card-image">${article.icon}</div>
            <div class="hack-card-content">
                <span class="category-tag">${article.category}</span>
                <h3>${article.title}</h3>
                <p>${article.description}</p>
                <span class="read-more">Read More →</span>
            </div>
        </a>
    `).join('');
}

/* ========================================
   渲染分类导航
   ======================================== */
function renderCategories() {
    const container = document.getElementById('categoriesGrid');
    if (!container) return;
    
    container.innerHTML = categoriesData.map(cat => `
        <a href="guides.html?category=${cat.id}" class="category-card">
            <span class="cat-icon">${cat.icon}</span>
            <h3>${cat.name}</h3>
            <p>${cat.count} articles</p>
        </a>
    `).join('');
}

/* ========================================
   渲染最新文章
   ======================================== */
function renderLatestArticles() {
    const container = document.getElementById('latestArticles');
    if (!container) return;
    
    const latest = articlesData.slice(6, 10);
    
    container.innerHTML = latest.map(article => `
        <a href="guides/${article.id}.html" class="hack-card" style="display: flex; gap: 1rem;">
            <div class="hack-card-image" style="flex-shrink: 0; width: 120px; height: auto; min-height: 120px; border-radius: var(--radius-lg) 0 0 var(--radius-lg);">${article.icon}</div>
            <div class="hack-card-content">
                <span class="category-tag">${article.category}</span>
                <h3>${article.title}</h3>
                <p style="margin-bottom: 0.5rem;">${article.readTime} read</p>
                <span class="read-more">Read More →</span>
            </div>
        </a>
    `).join('');
}

/* ========================================
   渲染所有文章
   ======================================== */
function renderAllArticles() {
    const container = document.getElementById('allArticles');
    if (!container) return;
    
    // 获取URL参数
    const params = new URLSearchParams(window.location.search);
    const categoryFilter = params.get('category');
    const searchQuery = params.get('search')?.toLowerCase();
    
    let filtered = articlesData;
    
    if (categoryFilter) {
        filtered = filtered.filter(a => a.category.toLowerCase().replace(' ', '-') === categoryFilter);
    }
    
    if (searchQuery) {
        filtered = filtered.filter(a => 
            a.title.toLowerCase().includes(searchQuery) || 
            a.description.toLowerCase().includes(searchQuery)
        );
    }
    
    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 3rem; color: var(--text-muted);">No articles found matching your criteria.</p>';
        return;
    }
    
    container.innerHTML = filtered.map(article => `
        <a href="${article.id}.html" class="hack-card">
            <div class="hack-card-image">${article.icon}</div>
            <div class="hack-card-content">
                <span class="category-tag">${article.category}</span>
                <h3>${article.title}</h3>
                <p>${article.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                    <span style="font-size: 0.85rem; color: var(--text-muted);">${article.readTime} read</span>
                    <span class="read-more">Read More →</span>
                </div>
            </div>
        </a>
    `).join('');
}

/* ========================================
   初始化筛选器
   ======================================== */
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            if (category === 'all') {
                window.location.href = 'guides.html';
            } else {
                window.location.href = `guides.html?category=${category}`;
            }
        });
    });
    
    // 高亮当前筛选
    const params = new URLSearchParams(window.location.search);
    const currentCategory = params.get('category');
    
    filterBtns.forEach(btn => {
        if (currentCategory && btn.dataset.category === currentCategory) {
            btn.classList.add('active');
        } else if (!currentCategory && btn.dataset.category === 'all') {
            btn.classList.add('active');
        }
    });
}
