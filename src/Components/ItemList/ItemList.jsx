import Item from "../Item/Item"
import LoaderSpinner from "../LoaderSpinner/LoaderSpinner"
import "./ItemList.css"

const ItemList = ({ items, loading }) => {
  if(loading) return <LoaderSpinner />
  return (
    <div className="items-container">
      {items.map(item => (
        <Item
          key={item.id}
          id={item.id}
          name={item.name}
          image={item.image}
          price={item.price}
          category={item.category}
        />
      ))}
    </div>
  )
}

export default ItemList