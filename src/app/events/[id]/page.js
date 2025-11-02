import React from "react";
import Link from "next/link";

async function EventDetail({ params }) {

  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/recipes/${id}`);
  const recipe = await response.json();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <img src={recipe.image} alt={recipe.name} className="rounded-lg shadow-md w-full h-[450px] max-w-5xl object-cover mb-6" />

      <div className="max-w-4xl w-full p-8 rounded-xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-gray-800">
            {recipe.name}
          </h1>
          <Link href={"/"} >
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
              Go Back
            </button>
          </Link>
        </div>

        <h2 className="text-lg font-semibold mb-3 text-gray-700">Ingredients</h2>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
          {recipe.ingredients?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h2 className="text-lg font-semibold mb-3 text-gray-700">Instructions</h2>
        <ol className="list-decimal list-inside text-gray-700 space-y-2">
          {recipe.instructions?.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default EventDetail;