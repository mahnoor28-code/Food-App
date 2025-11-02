import React from 'react';
import Foodsection from '../components/foodsection';

async function Food() {

  // console.log(params.id);
  let response = await fetch("https://dummyjson.com/recipes");
  let res = await response.json();
  console.log(res.recipes);

  return (
    <div >
      
      <Foodsection recipes={res.recipes}/>
      
    </div>
  );
}

export default Food;