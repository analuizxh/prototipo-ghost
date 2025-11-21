const samplePosts = [
    {
        id: "1",
        author: {
            name: "thoughtkick",
            username: "thoughtkick",
            avatar: "https://api.dicebear.com/7.x/croodles/svg?seed=thoughtkick",
        },
        content: "Descobri que crescer significa ser honesto. Sobre o que eu quero. O que eu preciso. O que eu sinto. Quem eu sou.",
        category: "Epiphany",
        tags: [
            "#Epifania",

            "#motivação",

            "#citações",

            "#poesia",

            "#literatura",

            "#citações sobre relacionamentos",

            "#escrita",

            "#original",
            
            "#palavras",
        ],
        stats: {
            comments: 0,
            reblogs: 311,
            likes: 716,
        },
        liked: false
    },
    {
        id: "2",
        author: {
            name: "miliowo",
            username: "miliowo",
            avatar: "https://api.dicebear.com/7.x/croodles/svg?seed=miliowo",
        },
        content: "A vida é muito curta pra se importar com o que os outros pensam.",
        tags: [],
        stats: {
            comments: 26,
            reblogs: 15000,
            likes: 24000,
        },
        liked: false
    },
    {
        id: "3",
        author: {
            name: "quotespile",
            username: "quotespile",
            avatar: "https://api.dicebear.com/7.x/croodles/svg?seed=quotespile",
        },
        content: "A vida sem luta é um mar morto no centro do organismo universal.",
        category: "Machado de Assis, Memórias póstumas de Brás Cubas (1881).",
        tags: [],
        stats: {
            comments: 0,
            reblogs: 892,
            likes: 3245,
        },
        liked: false
    },
    {
        id: "4",
        author: {
            name: "serenadeformice",
            username: "serenadeformice",
            avatar: "https://api.dicebear.com/7.x/croodles/svg?seed=serenadeformice",
        },
        content: "Bom dia",
        tags: [],
        stats: {
            comments: 12,
            reblogs: 2341,
            likes: 8923,
        },
        liked: false
    },
];

let posts = [...samplePosts];
let currentPostType = 'text';

const modal = document.getElementById('modal');
const btnText = document.getElementById('btnText');
const btnQuote = document.getElementById('btnQuote');
const btnCloseModal = document.getElementById('btnCloseModal');
const btnCancel = document.getElementById('btnCancel');
const btnPost = document.getElementById('btnPost');
const postTitle = document.getElementById('postTitle');
const postContent = document.getElementById('postContent');
const postTags = document.getElementById('postTags');
const feed = document.getElementById('feed');

function formatNumber(num) {
    if (num >= 1000) {
        return `${Math.floor(num / 1000)} mil`;
    }
    return num.toString();
}

function openModal(type) {
    currentPostType = type;
    modal.classList.add('active');
    
    if (type === 'text') {
        postTitle.style.display = 'block';
        postContent.placeholder = 'Experimenta! Coloca qualquer coisa.';
        postContent.classList.remove('quote');
    } else {
        postTitle.style.display = 'none';
        postContent.placeholder = 'Coloque aqui alguma coisa que alguém alguma vez disse.';
        postContent.classList.add('quote');
    }
}

function closeModal() {
    modal.classList.remove('active');
    postTitle.value = '';
    postContent.value = '';
    postTags.value = '';
}

function createPost() {
    const content = postContent.value.trim();
    if (!content) return;

    const tags = postTags.value
        .split(' ')
        .filter(tag => tag.trim())
        .map(tag => tag.startsWith('#') ? tag : `#${tag}`);

    const newPost = {
        id: Date.now().toString(),
        author: {
            name: "voce",
            username: "voce",
            avatar: "https://api.dicebear.com/7.x/croodles/svg?seed=voce",
        },
        content: content,
        category: postTitle.value || undefined,
        tags: tags,
        stats: {
            comments: 0,
            reblogs: 0,
            likes: 0,
        },
        liked: false
    };

    posts.unshift(newPost);
    renderFeed();
    closeModal();
}

function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.stats.likes += post.liked ? 1 : -1;
        renderFeed();
    }
}

function renderFeed() {
    feed.innerHTML = '';
    
    posts.forEach(post => {
        const article = document.createElement('article');
        article.className = 'post';
        
        const categoryHTML = post.category ? `
            <div class="post-category">${post.category}</div>
        ` : '';
        
        const tagsHTML = post.tags.length > 0 ? `
            <div class="post-tags">
                ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        ` : '';
        
        article.innerHTML = `
            <div class="post-header">
                <div class="post-author">
                    <img src="${post.author.avatar}" alt="${post.author.username}" class="avatar">
                    <span class="post-username">${post.author.username}</span>
                </div>
                <button class="btn-more">
                    <svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                    </svg>
                </button>
            </div>
            <div class="post-content">${post.content}</div>
            ${categoryHTML}
            ${tagsHTML}
            <div class="post-actions">
                <button class="btn-action">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    ${post.stats.comments > 0 ? post.stats.comments : ''}
                </button>
                <button class="btn-action">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    ${post.stats.reblogs > 0 ? formatNumber(post.stats.reblogs) : ''}
                </button>
                <button class="btn-action ${post.liked ? 'liked' : ''}" onclick="toggleLike('${post.id}')">
                    <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="${post.liked ? 'currentColor' : 'none'}">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    ${post.stats.likes > 0 ? formatNumber(post.stats.likes) : ''}
                </button>
                <button class="btn-action btn-share">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                </button>
            </div>
        `;
        
        feed.appendChild(article);
    });
}

btnText.addEventListener('click', () => openModal('text'));
btnQuote.addEventListener('click', () => openModal('quote'));
btnCloseModal.addEventListener('click', closeModal);
btnCancel.addEventListener('click', closeModal);
btnPost.addEventListener('click', createPost);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

postContent.addEventListener('input', () => {
    btnPost.disabled = !postContent.value.trim();
});

renderFeed();
