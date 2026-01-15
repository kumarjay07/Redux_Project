import { useState } from "react"
import { useDispatch } from "react-redux"
import { setQuery } from "../redux/features/searchSlice"


const Search = () => {
    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const submitHandler = (e)=>{
        e.preventDefault()
        dispatch(setQuery(text))
        setText('')  
    }

return (
    <div>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }}
         className="bg-gray-900 flex gap-5 px-8 py-6">
            <input required
            value = {text}
            onChange={(e)=>{
                setText(e.target.value)
            }}
             className="w-full border-2 rounded text-lg px-5 py-2 outline-none" type="text" placeholder="Search Here Something..."/>
            <button className="cursor-pointer active:scale-95 border-2 rounded text-lg px-6 py-2 outline-none">Search</button>
        </form>
    </div>
  )
}

export default Search
