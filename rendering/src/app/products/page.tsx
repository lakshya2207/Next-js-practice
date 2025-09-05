import Link from 'next/link';

const products = [
    { id: 1, name: 'Product One' },
    { id: 2, name: 'Product Two' },
    { id: 3, name: 'Product Three' },
    { id: 31, name: 'Product 31' },
    { id: 32, name: 'Product 32' },
];

export default function ProductsPage() {
    return (
        <main>
            <h1>Products</h1>
            <ul>
                {products.map(product => (
                    <li key={product.id}>
                        <Link href={`/products/${product.id}`}>
                            {product.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}