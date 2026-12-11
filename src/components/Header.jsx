import { Menu } from 'lucide-react';
import { useState } from "react";

function Header(){

const [menuOpen, SetMenuOpen] = useState(false)


    return (
        <div className="w-full flex justify-between items-center p-3 px-5 relative">
            <h1 className="font-bold text-[#3D3D3D]">MasonryGallery</h1>
            <div className="hidden md:flex flex-row items-center gap-5">
                <p className="text-[#727272] text-xs">Developed and coded with ☕ by André Nanni – Creative Dev</p>
                <div className="flex items-center justify-center font-bold bg-[#DEECFE] text-[#0088FF] rounded-full p-2 text-xs min-w-52">Powered by Unsplash API</div>
            </div>
            <button className={`md:hidden ${menuOpen ? "text-[#000000]" : "text-[#727272]"}`} onClick={() => SetMenuOpen(!menuOpen)}>
                <Menu />
            </button>
            {menuOpen && (<div className='max-w-80 flex items-center flex-col bg-white shadow-xl border border-[#E0E0E0] absolute ml-3 right-3 top-full md:hidden mt-3 p-3 rounded-2xl gap-3 z-10'>
                    <p className="text-[#727272] text-xs text-center">Developed and coded with ☕ by André Nanni – Creative Dev</p>
                    <div className="flex items-center justify-center font-bold bg-[#DEECFE] text-[#0088FF] rounded-full p-2 text-xs w-52 max-w-52">Powered by Unsplash API</div>
            </div>)}
        </div>
    )
}

export default Header;