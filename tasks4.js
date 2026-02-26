const items = [
    { category: 'electronics', value: 100 },
    { category: 'books', value: 20 },
    { category: 'electronics', value: 50 },
    { category: 'books', value: 30 }
];

const result = items.reduce((acc, item) => {
    if (!acc[item.category]) {
        acc[item.category] = 0;
    }
    acc[item.category] += item.value;
    return acc;
}, {});

console.log(result); 