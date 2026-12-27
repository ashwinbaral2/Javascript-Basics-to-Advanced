'use client'
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const Page = () => {
  let [count, setCount] = useState(0)
  return (
    <div className="flex justify-center items-center bg-black text-white min-h-screen  ">
      <div className="border-2 border-white rounded-2xl p-15">
      <h1 className="text-fw-bold text-5xl text-amber-300">Counter</h1>
      <div className="text-yellow-400 text-8xl flex justify-center">{count}</div>
      <div className="flex flex-row gap-5 justify-between">
      <Button variant={"secondary"} onClick={()=>{setCount(prev => prev + 1)}}> <Plus /> </Button>
      <Button variant={"secondary"} onClick={()=>{setCount(prev => prev - 1)}}> <Minus /> </Button>
      </div>
      
      </div>
      

    </div>
  )
}

export default Page