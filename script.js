const menuData = [
    {
        name: "Paneer Tikka",
        type: "veg",
        bread: "Multigrain / Oregano Parmesan",
        protein: {
            "6inch": "6 Pieces (approx. 85g)",
            "footlong": "12 Pieces (approx. 170g)",
            "wrap": "12 Pieces (approx. 170g)",
            "salad": "6 Pieces (approx. 85g)"
        },
        cheese: {
            "6inch": "2 Triangles (1 Slice)",
            "footlong": "4 Triangles (2 Slices)",
            "wrap": "4 Triangles (2 Slices)",
            "salad": "2 Triangles (Optional)"
        },
        veggies: {
            "6inch": ["Lettuce: 21g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 4-5 rings", "Capsicum: 3-4 strips", "Olives/Jalapeno: 3 pcs"],
            "footlong": ["Lettuce: 42g", "Tomato: 6 slices", "Cucumber: 6 slices", "Onion: 8-10 rings", "Capsicum: 6-8 strips", "Olives/Jalapeno: 6 pcs"],
            "wrap": ["Lettuce: 28g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 5 rings", "Capsicum: 4 strips", "Jalapeno: 4 pcs"],
            "salad": ["Lettuce: 98g", "Tomato: 4 slices", "Cucumber: 4 slices", "Onion: 6 rings", "Capsicum: 5 strips", "Olives/Jalapeno: 4 pcs"]
        },
        sauces: {
            "6inch": "Mint Mayo + Tandoori Mayo (2-3 thin lines)",
            "footlong": "Mint Mayo + Tandoori Mayo (3-4 thin lines)",
            "wrap": "Mint Mayo + Tandoori Mayo (3 lines)",
            "salad": "Mint Mayo + Tandoori Mayo (3-4 lines)"
        },
        prepNote: "Toast bread with Paneer & Cheese before adding cold veggies."
    },
    {
        name: "Aloo Patty",
        type: "veg",
        bread: "Italian / Honey Oat",
        protein: {
            "6inch": "1 Full Patty",
            "footlong": "2 Full Patties",
            "wrap": "2 Full Patties",
            "salad": "1 Full Patty (cut into pieces)"
        },
        cheese: {
            "6inch": "2 Triangles (1 Slice)",
            "footlong": "4 Triangles (2 Slices)",
            "wrap": "4 Triangles (2 Slices)",
            "salad": "2 Triangles (Optional)"
        },
        veggies: {
            "6inch": ["Lettuce: 21g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 4-5 rings", "Capsicum: 3-4 strips", "Pickle: 3 pcs"],
            "footlong": ["Lettuce: 42g", "Tomato: 6 slices", "Cucumber: 6 slices", "Onion: 8-10 rings", "Capsicum: 6-8 strips", "Pickle: 6 pcs"],
            "wrap": ["Lettuce: 28g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 5 rings", "Pickle: 4 pcs"],
            "salad": ["Lettuce: 98g", "Tomato: 4 slices", "Cucumber: 4 slices", "Onion: 6 rings", "Capsicum: 5 strips", "Pickle: 4 pcs"]
        },
        sauces: {
            "6inch": "Sweet Onion + Chipotle South West (2-3 lines)",
            "footlong": "Sweet Onion + Chipotle South West (3-4 lines)",
            "wrap": "Sweet Onion + Chipotle South West (3 lines)",
            "salad": "Sweet Onion + Chipotle South West (3-4 lines)"
        },
        prepNote: "Heat patty first, place on bread with cheese, and toast."
    },
    {
        name: "Mexican Patty",
        type: "veg",
        bread: "Parmesan Oregano / Multigrain",
        protein: {
            "6inch": "1 Full Patty",
            "footlong": "2 Full Patties",
            "wrap": "2 Full Patties",
            "salad": "1 Full Patty"
        },
        cheese: {
            "6inch": "2 Triangles (1 Slice)",
            "footlong": "4 Triangles (2 Slices)",
            "wrap": "4 Triangles (2 Slices)",
            "salad": "2 Triangles"
        },
        veggies: {
            "6inch": ["Lettuce: 21g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 4-5 rings", "Capsicum: 3-4 strips", "Jalapeno: 3 pcs"],
            "footlong": ["Lettuce: 42g", "Tomato: 6 slices", "Cucumber: 6 slices", "Onion: 8-10 rings", "Capsicum: 6-8 strips", "Jalapeno: 6 pcs"],
            "wrap": ["Lettuce: 28g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 5 rings", "Jalapeno: 4 pcs"],
            "salad": ["Lettuce: 98g", "Tomato: 4 slices", "Cucumber: 4 slices", "Onion: 6 rings", "Jalapeno: 4 pcs"]
        },
        sauces: {
            "6inch": "Chipotle South West + Red Chilli (2-3 lines)",
            "footlong": "Chipotle South West + Red Chilli (3-4 lines)",
            "wrap": "Chipotle South West + Red Chilli (3 lines)",
            "salad": "Chipotle South West + Red Chilli (3-4 lines)"
        },
        prepNote: "Heat patty, place on bread with cheese, and toast."
    },
    {
        name: "Chicken Tikka",
        type: "non-veg",
        bread: "Parmesan Oregano / Multigrain",
        protein: {
            "6inch": "1 Scoop (approx. 85g)",
            "footlong": "2 Scoops (approx. 170g)",
            "wrap": "2 Scoops (approx. 170g)",
            "salad": "1 Scoop (approx. 85g)"
        },
        cheese: {
            "6inch": "2 Triangles (1 Slice)",
            "footlong": "4 Triangles (2 Slices)",
            "wrap": "4 Triangles (2 Slices)",
            "salad": "2 Triangles"
        },
        veggies: {
            "6inch": ["Lettuce: 21g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 4-5 rings", "Capsicum: 3-4 strips", "Jalapeno: 3 pcs"],
            "footlong": ["Lettuce: 42g", "Tomato: 6 slices", "Cucumber: 6 slices", "Onion: 8-10 rings", "Capsicum: 6-8 strips", "Jalapeno: 6 pcs"],
            "wrap": ["Lettuce: 28g", "Tomato: 3 slices", "Cucumber: 3 slices", "Onion: 5 rings", "Capsicum: 4 strips", "Jalapeno: 4 pcs"],
            "salad": ["Lettuce: 98g", "Tomato: 4 slices", "Cucumber: 4 slices", "Onion: 6 rings", "Capsicum: 5 strips", "Jalapeno: 4 pcs"]
        },
        sauces: {
            "6inch": "Mint Mayo + Chipotle South West (2-3 lines)",
            "footlong": "Mint Mayo + Chipotle South West (3-4 lines)",
            "wrap": "Mint Mayo + Chipotle South West (3 lines)",
            "salad": "Mint Mayo + Chipotle South West (3-4 lines)"
        },
        prepNote: "Toast bread with Chicken Tikka & Cheese."
    }
];

window.onload = function() {
    createQuickButtons();
    renderSubs(menuData);
};

function createQuickButtons() {
    const btnArea = document.getElementById("quickButtons");
    let html = `<button class="q-btn" onclick="resetFilter()">All Subs</button>`;
    menuData.forEach(item => {
        html += `<button class="q-btn" onclick="quickSelect('${item.name}')">${item.name}</button>`;
    });
    btnArea.innerHTML = html;
}

function quickSelect(subName) {
    document.getElementById("searchInput").value = subName;
    filterSubs();
}

function resetFilter() {
    document.getElementById("searchInput").value = "";
    filterSubs();
}

function filterSubs() {
    const searchText = document.getElementById("searchInput").value.toLowerCase().trim();
    const filteredList = menuData.filter(item => 
        item.name.toLowerCase().includes(searchText) ||
        item.bread.toLowerCase().includes(searchText)
    );
    renderSubs(filteredList);
}

function renderSubs(list) {
    const container = document.getElementById("resultsContainer");
    const portion = document.getElementById("portionSelect").value;
    
    const portionLabels = {
        "6inch": "6-Inch Sub",
        "footlong": "Footlong (12-Inch)",
        "wrap": "Signature Wrap",
        "salad": "Salad Bowl"
    };

    if (list.length === 0) {
        container.innerHTML = `<div class="empty-msg">No matching sub found. Check spelling or add new item in script.js.</div>`;
        return;
    }

    container.innerHTML = list.map(sub => {
        const vegItemsHTML = sub.veggies[portion]
            .map(v => `<li>${v}</li>`)
            .join("");

        return `
            <div class="recipe-card ${sub.type}">
                <div class="card-top">
                    <h2>${sub.name} <small style="font-size:13px; color:#555;">(${portionLabels[portion]})</small></h2>
                    <span class="tag ${sub.type}">${sub.type.toUpperCase()}</span>
                </div>
                <table class="details-table">
                    <tr>
                        <th>Bread / Base</th>
                        <td><strong>${portion === 'wrap' ? 'Tortilla Wrap (12-inch)' : portion === 'salad' ? 'Salad Bowl (No Bread)' : sub.bread}</strong></td>
                    </tr>
                    <tr>
                        <th>Main Protein / Patty</th>
                        <td>${sub.protein[portion]}</td>
                    </tr>
                    <tr>
                        <th>Cheese</th>
                        <td>${sub.cheese[portion]}</td>
                    </tr>
                    <tr>
                        <th>Veggies Standard</th>
                        <td>
                            <ul class="veg-list">
                                ${vegItemsHTML}
                            </ul>
                        </td>
                    </tr>
                    <tr>
                        <th>Sauces</th>
                        <td>${sub.sauces[portion]}</td>
                    </tr>
                    <tr>
                        <th>Prep Instruction</th>
                        <td>${sub.prepNote}</td>
                    </tr>
                </table>
            </div>
        `;
    }).join("");
}