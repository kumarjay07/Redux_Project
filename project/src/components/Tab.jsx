import { useDispatch, useSelector } from "react-redux"
import { setActiveTabs } from "../redux/features/searchSlice"


const Tab = () => {

    const tabs = ['photos', 'videos', 'gifs']

    const dispatch = useDispatch()

    const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className="flex gap-6 p-8 ">
        {tabs.map((elem,idx)=>{
            return (
                <button 
                className={`${activeTab === elem? 'bg-blue-700': 'bg-gray-600'} transition cursor-pointer active:scale-95 border px-4 py-1 uppercase  rounded`}
                key={idx}
                onClick={()=>{
                    dispatch(setActiveTabs(elem))
                }}
                >
                    {elem}
                </button>
            )
        })}
    </div>
  )
}

export default Tab
