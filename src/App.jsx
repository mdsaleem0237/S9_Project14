import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [products, setProducts] = useState([])

  useEffect(
     () => {
      fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .then((err) => console.error(err))
     }, []
      )

  return (
    <>
       <h2>Price  =  10</h2>
      <table border="2">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
             <th>Price In Rupees</th>
             <th>Rating</th>
             <th>shippingInformation</th>
            <th>Return policy</th>
            <th>Thumbnail</th>
          </tr>
        </thead>

        <tbody>
          {products
          .filter((prod) => prod.price >= 10)
          .map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td>{prod.price}</td>
              <td>{prod.rating}</td>
              <td>{prod.shippingInformation}</td>
              <td>{prod.returnPolicy}</td>
              <td>
                <img src={prod.thumbnail} alt={prod.title} width="50" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App
