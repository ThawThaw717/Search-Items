import { useState } from "react"
import "./searchItems.css"
export default function SearchItems(){
    const [query, setQuery] = useState("")
    const [category, setCategory] = useState("fruit")

    const data = [
        {name:"Apple",category:"fruit"},
        {name:"Banana",category:"fruit"},
        {name:"Carrot",category:"vegetable"},
        {name:"Broccoli",category:"vegetable"},
        {name:"Mango",category:"fruit"}
    ]

    /*const checking = data.filter((item)=>item.name.toLowerCase().includes(""))
    console.log(checking)*/

    const search = data.filter((item)=> {
        const matchName = item.name
        .toLowerCase()
        .includes(query.toLowerCase())
        
        const matchCategory = 
        category === "all" || item.category === category

        return matchName && matchCategory;
    })
    console.log(search)

    return(
        <div className=" border border-green-300 p-5 rounded-lg bg-green-200 shadow-lg">
            <h1 className="font-bold text-4xl text-center text-blue-700 mb-4 text-shadow-md">Search</h1>
            <div className="flex items-center">
                <input 
                type="text" 
                placeholder="Search..."
                value={query}
                onChange={(e)=> setQuery(e.target.value)}
                className="border rounded border-gray-400 bg-gradient-to-r from-gray-400 via-gray-300 via-gray-300 to-gray-400 
                w-75 h-8 p-3 text-sm text-gray-700 shadow  focus:ring-2 focus:outline-none focus:ring-indigo-500 focus:border-transparent"
                />

                <select value={category} onChange={(e)=> setCategory(e.target.value)}
                className="border border-blue-500 bg-blue-400 ml-5 rounded w-20 h-8 text-gray-600 "    
                >
                    <option value="all" className="bg-gray-300">All</option>
                    <option value="fruit" className="bg-gray-300">Fruit</option>
                    <option value="vegetable" className="bg-gray-300">Vegetable</option>
                </select>
            </div>

            {search.length ===0 ? (
                <p className="text-red-400 font-bold mt-7 text-center text-lg text-shadow-sm ">No results</p>
            ): (
            <div className="mt-5">
                {search.map((item)=>(
                    <div
                        key={item.name}
                        className="flex justify-between items-center border rounded border-green-400 bg-green-500
                        w-75 h-8 p-3 text-md text-gray-700 shadow mt-3"
                    >
                        <span >
                            {item.name}
                        </span>
                        <span className="">{item.category}</span>
                    </div>
                ))}
            </div>)}
                
            
        </div>
    )
}