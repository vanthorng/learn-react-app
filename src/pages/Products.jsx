import PageHeader from '../components/PageHeader'
import Card from '../components/ui/Card'
import { products } from '../data/capstoneData'

function Products() {
  return (
    <>
      <PageHeader eyebrow="Product List App" title="Products">
        Product cards are rendered by mapping over an array of data.
      </PageHeader>

      <div className="project-grid">
        {products.map((product) => (
          <Card title={product.name} key={product.id}>
            <p>{product.category}</p>
            <p><strong>${product.price}</strong> · ⭐ {product.rating}</p>
          </Card>
        ))}
      </div>
    </>
  )
}

export default Products
