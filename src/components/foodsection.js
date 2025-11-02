import React from 'react'
import Foodcard from './foodcard'

async function Foodsection({recipes}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-white">
      {recipes.map((recipe) => {
        return (
          <Foodcard
          key={recipe.id}
          id={recipe.id}
          image={recipe.image}
          title={recipe.name}
          />
        );
      })}      
    </div>
  )
}

export default Foodsection