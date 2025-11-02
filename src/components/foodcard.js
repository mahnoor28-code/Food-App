import Link from 'next/link'
import React from 'react'

function Foodcard({ id, image, title }) {

    return (
        <Link href={"/events/" + id} className="bg-white rounded-xl shadow-md transition-shadow duration-200 p-6 flex flex-col items-center text-center">
            <img src={image} className="w-24 h-24 rounded-full mx-auto" />
            <h3 className="mt-3 text-black font-semibold">{title}</h3>
        </Link>
    )
}

export default Foodcard