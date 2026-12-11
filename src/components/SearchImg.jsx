import { Search, SquareExclamationPoint, X} from "lucide-react";
import { useState } from "react";

function SearchImg({onSearchImg, openModal}){

const [search, SetSearch] = useState("")
const [error, setError] = useState("")

// Envia o formulario com a pesquisa ou apresenta o erro na busca
function onSearch(e){
    if (!search.trim()){
        setError("Preencha esse campo.")
        e.preventDefault();
        return;
    }
    e.preventDefault();
    onSearchImg(search)
}

// Limpa a busca e passa para a função da API um valor vazio 
function cleanSearch(){
    SetSearch("")
    setError("")
    onSearchImg("")
}

    return (
            <div className="flex flex-col w-full md:sticky top-0 py-5 bg-white z-9">
                <h3 className="text-2xl mb-5 text-[#3D3D3D] font-light"><span className="font-semibold">Explore por imagens</span> fornecidas por criadores de todo o mundo!</h3>
                {error && <div className="flex ml-2 mb-2 gap-1 text-red-500"><SquareExclamationPoint/><p>{error}</p></div>}
                <div className="flex gap-5 max-md:flex-wrap justify-center">
                    <form className="w-full" onSubmit={onSearch}>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#767676]"/>
                            {search ? <X className="absolute left-full -translate-x-10 top-1/2 -translate-y-1/2 cursor-pointer" onClick={cleanSearch}/> : ""}
                            <input className="border-2 border-[#EEEEEE] bg-[#EEEEEE] w-full rounded-full p-2 pl-10 focus:outline-none focus:border-[#EEEEEE] focus:bg-white hover:bg-[#e9e9e9] hover:border-[#e9e9e9] placeholder:text-[#767676]" type="text" placeholder="Pesquise fotos, ilustrações..." value={search} onChange={(e) => {SetSearch(e.target.value), setError("")}}/>
                        </div>
                        
                    </form>
                        <div className=" flex justify-center">
                            <button onClick={openModal} className=" bg-[#EEEEEE] w-70 min-h-11 rounded-full text-xs font-semibold text-[#767676] hover:bg-[#e9e9e9] cursor-pointer ">+ Enviar uma imagem</button>
                        </div>
                </div>
            </div>
    )
}

export default SearchImg;