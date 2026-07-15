const generateProducts = () => {
    const categories = ['Necklace', 'Ring', 'Earrings', 'Bracelet'];
    const adjectives = ['Ethereal', 'Royal', 'Vintage', 'Minimalist', 'Luxurious', 'Classic', 'Modern', 'Bohemian', 'Art-Deco', 'Celestial'];
    const materials = ['Diamond', 'Sapphire', 'Emerald', 'Ruby', 'Pearl', 'Gold', 'Rose Gold', 'Platinum', 'Silver', 'Opal'];

    
    const uniqueImages = [
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop', // Gold necklace
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop', // Emerald ring
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop', // Pearl earrings
        'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop', // Gold bracelet
        'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop', // Sapphire pendant
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop', // Floral ring
        'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop', // Silver hoops
        'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop', // Diamond bracelet
        'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSYsNb8dcAJscxyrrOl6hjXwajAIbj4BeXSKrdDZTDaEL-EC1uORQRYP0XIjhlQPPsjJqpYW1LhADU9_vv5_fYtRFMxtSQH', // Luxury display
        'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800&auto=format&fit=crop', // Gems close up
        'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop', // Gold necklace
        'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTDWLaTbKnlvzWbr3ogs0SfTuP9-nlXxPxm_Z3SSKFC1n9ISOkiUNGBFQhK6P2rOtgV4cTTWQ6tr1KqLX-rV-8gMGfEZDNMY7pqBrEq1pLueZGhYDVPFpYDYQ&usqp=CAc', // Emerald ring
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXMuct93TVXEOluOcAUb-jA4-a9nlY1KYYeifx6vfKsg&s=10', // Pearl earrings
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYmLdL9rJIKc0JuX4rMxCt802W_M1woWIspTBX6nxg-Q&s=10', // Gold bracelet
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOCSU6ghGRWtGy83gaKg9KUZ_SEJfS-muuAq_F8sUb1Q&s=10', // Sapphire pendant
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3Z3nRH3uYljpNkzNQM5F4k1cHoc32wWzl4yNUKQVNbg&s=10', // Floral ring
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRks1Gj08JbJqnFcFIszoCbIta_GM36TiXX4Ql-6Lb3pg&s=10', // Silver hoops
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwuMWIMYP0B90aJb3OBVdq-AqyzaEF9ODOEVF6yH27qw&s=10', // Diamond bracelet
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOCSU6ghGRWtGy83gaKg9KUZ_SEJfS-muuAq_F8sUb1Q&s=10', // Luxury display
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFSaxrWo7ykRac7S8CfbRpkIJwsK2S4hlGo61gtPkTuA&s=10', // Gems close up
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE4eKHV_DxMYTLdXQuqDd38xy5UM_4t8oLRmbSaNzhcg&s=10', // Silver jewelry set
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzHc74nbgE3xtU-0SqSM1ZdUnf7LPOGoKZcppVCFgw9A&s=10'  // Rose gold rings
    ];

    const products = [];

    for (let i = 1; i <= 30; i++) {
        const cat = categories[i % 4];
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const mat = materials[Math.floor(Math.random() * materials.length)];
        
        // Pick a unique image by cycling through the 12 images based on the loop index
        const imageUrl = uniqueImages[i % uniqueImages.length];
        
        products.push({
            id: i,
            name: `${adj} ${mat} ${cat}`,
            price: Math.floor(Math.random() * 5000) + 500, // Price between 500 and 5500
            category: cat,
            image: imageUrl // Uses the cycling unique image
        });
    }
    return products;
};

export default generateProducts();