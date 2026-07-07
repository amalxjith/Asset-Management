const e = require("express");

exports.getAssetsData = async (req, res) => {
    res.render('assets/assets', {title:'Assets'});
}

exports.getAssetsData = async (req, res) => {
    let dummyAssets = [
        { id: 1, name: 'Laptop', category: 'Electronics', quantity: 10 },
        { id: 2, name: 'Desk', category: 'Furniture', quantity: 5 },
        { id: 3, name: 'Chair', category: 'Furniture', quantity: 8 }
    ];

    if(req.query.search) {
        const searchTerm = req.query.search.toLowerCase();
        dummyAssets = dummyAssets.filter(asset => 
            asset.name.toLowerCase().includes(searchTerm) ||
            asset.category.toLowerCase().includes(searchTerm)
        );
    }

    res.json({ data: dummyAssets });
}

exports.getAssetStock = async (req, res) => {
    let dummyAssets = [
        { id: 1, name: 'Laptop', Branch:'Bengaluru', category: 'Electronics', quantity: 10, value: 10000 },
        { id: 2, name: 'Desk', Branch:'Hyderabad', category: 'Furniture', quantity: 5, value: 5000 },
        { id: 3, name: 'Chair', Branch:'Bengaluru', category: 'Furniture', quantity: 8, value: 8000 },
        { id: 4, name: 'Smartphone', Branch:'Chennai', category: 'Electronics', quantity: 7, value: 7000 },
        { id: 5, name: 'Bookshelf', Branch:'Chennai', category: 'Furniture', quantity: 3, value: 3000 },
        { id: 6, name: 'Monitor', Branch:'Bengaluru', category: 'Electronics', quantity: 6, value: 6000 }
    ];

    res.render('assets/stock', { data: dummyAssets });
}

exports.getAssetCategories = async (req, res) => {
    let dummyCategories = [
        { id: 1, name: 'Electronics', status: 'Active' },
        { id: 2, name: 'Furniture', status: 'Active' },
        { id: 3, name: 'Stationery', status: 'Active' }
    ];

    res.render('assets/categories', { data: dummyCategories });
}