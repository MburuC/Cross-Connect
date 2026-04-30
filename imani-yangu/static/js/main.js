document.addEventListener('DOMContentLoaded', () => {
    // Utility functions
    const fetchJson = async (url) => {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    };

    // Load Saint of the Day (Index Page)
    const sotdContainer = document.getElementById('sotd-container');
    if (sotdContainer) {
        fetchJson('/api/saint-of-the-day').then(saint => {
            if (saint && !saint.error) {
                // Determine a fallback image if image format goes wrong, assuming paths are correct
                sotdContainer.innerHTML = `
                    <div style="display: flex; flex-wrap: wrap; gap: 2rem; align-items: stretch; cursor: pointer;" onclick="window.location.href='/saints'">
                        <img src="${saint.image}" alt="${saint.name}" style="width: 200px; height: 200px; object-fit: cover; border-radius: 15px; margin:0;" onerror="this.src='https://via.placeholder.com/200?text=Saint'">
                        <div style="flex: 1; min-width: 250px;">
                            <h3 class="card-title" style="font-size: 1.8rem;">${saint.name}</h3>
                            <p class="card-subtitle" style="font-size: 1.1rem;">Feast Day: ${saint.feast_day}</p>
                            <p style="font-size: 1.1rem; color: #555;">${saint.short_bio}</p>
                        </div>
                    </div>
                `;
            } else {
                sotdContainer.innerHTML = '<p>Could not load Saint of the Day.</p>';
            }
        });
    }

    // Load Eucharistic Miracles (Eucharist Page)
    const miraclesGrid = document.getElementById('miracles-grid');
    if (miraclesGrid) {
        fetchJson('/api/miracles').then(miracles => {
            if (miracles) {
                miraclesGrid.innerHTML = miracles.map((m, index) => `
                    <div class="card fade-in" style="animation-delay: ${index * 0.1}s; cursor: default;">
                        <img src="${m.image}" alt="${m.title}" onerror="this.src='https://via.placeholder.com/400x250?text=Miracle'">
                        <h3 class="card-title">${m.title}</h3>
                        <p class="card-subtitle">${m.location}, ${m.country} (${m.year})</p>
                        <p>${m.description}</p>
                    </div>
                `).join('');
            }
        });
    }

    // Saints Page & Modal
    const saintsGrid = document.getElementById('saints-grid');
    const modal = document.getElementById('saint-modal');
    const modalBody = document.getElementById('modal-body');
    if (saintsGrid) {
        fetchJson('/api/saints').then(saints => {
            if (saints) {
                saintsGrid.innerHTML = saints.map((s, index) => `
                    <div class="card fade-in" style="animation-delay: ${index * 0.1}s;" onclick="openSaintModal(${s.id})">
                        <img src="${s.image}" alt="${s.name}" onerror="this.src='https://via.placeholder.com/400x250?text=Saint'">
                        <h3 class="card-title">${s.name}</h3>
                        <p class="card-subtitle">${s.birth_year} - ${s.death_year}</p>
                        <p>${s.short_bio}</p>
                    </div>
                `).join('');
            }
        });

        // Close modal setup
        const closeBtn = document.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.onclick = () => modal.style.display = "none";
        }
        window.onclick = (event) => {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    // Globals for onclick attributes
    window.openSaintModal = (id) => {
        fetchJson(`/api/saints/${id}`).then(saint => {
            if (saint && !saint.error && modalBody) {
                modalBody.innerHTML = `
                    <div style="text-align:center;">
                        <img src="${saint.image}" alt="${saint.name}" style="width: 100%; max-height: 350px; object-fit: cover; border-radius: 10px; margin-bottom: 1.5rem;" onerror="this.src='https://via.placeholder.com/600x350?text=Saint'">
                        <h2 style="color: var(--primary-color); font-size: 2rem; margin-bottom: 0.5rem;">${saint.name}</h2>
                        <p class="card-subtitle" style="font-size: 1.1rem; color:#666;">Feast Day: ${saint.feast_day} &bull; Patron of: ${saint.patron_of}</p>
                    </div>
                    <p style="margin-top:1.5rem; font-size: 1.1rem; line-height: 1.7; color: #444;">${saint.full_story}</p>
                    <blockquote style="margin-top:2rem;">
                        "${saint.quote}"
                    </blockquote>
                `;
                modal.style.display = "block";
            }
        });
    };

    // Load Rosary Mysteries
    const rosaryMysteries = document.getElementById('rosary-mysteries');
    if (rosaryMysteries) {
        fetchJson('/api/rosary').then(mysteries => {
            if (mysteries) {
                rosaryMysteries.innerHTML = mysteries.map((m, index) => `
                    <div class="card fade-in" style="animation-delay: ${index * 0.1}s; display: flex; gap: 2rem; align-items: start; margin-bottom: 2rem; flex-wrap:wrap; cursor: default;">
                        <img src="${m.image}" alt="${m.title}" style="width: 200px; height: 200px; border-radius: 15px; margin:0; object-fit: cover;" onerror="this.src='https://via.placeholder.com/200?text=Mystery'">
                        <div style="flex: 1; min-width: 250px;">
                            <h3 class="card-title" style="font-size: 1.5rem;">Mystery ${index + 1}: ${m.title}</h3>
                            <p class="card-subtitle" style="font-size: 1.1rem;">${m.scripture_reference}</p>
                            <p style="font-size: 1.15rem; color: #555;">${m.meditation}</p>
                        </div>
                    </div>
                `).join('');
            }
        });
    }
});
