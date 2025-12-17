import {useState} from 'react'
import HeaderApp from "./HeaderApp.jsx";
import FeedNode from "./Feed/FeedNode.jsx";
import {PurchaseProvider} from "./context/PurchaseContext.jsx";

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Test',
      price: 500,
      collection_medias: ['media1', 'media2', 'media3'],
      meta: {
        view: 1500,
        comment: 100,
        like: 50,
      },
      user: {
        id: 1,
        full_name: 'Alex Alex Alex',
      },
    },

    {
      id: 2,
      name: 'Test 3',
      price: 5000,
      collection_medias: ['media1'],
      meta: {
        view: 200,
        comment: 1,
        like: 25,
      },
      user: {
        id: 2,
        full_name: 'Palex Palex Palex',
      },
    },
  ])

  return (
    <PurchaseProvider>
      <div className="p-6 container mx-auto">
        <HeaderApp />
        <div className="grid grid-cols-2 gap-6">
          {products.map((product) => (
            <FeedNode key={product.id} product={product} />
          ))}
        </div>
      </div>
    </PurchaseProvider>
  )
}

export default App
