import { useNavigate, useLocation } from "react-router-dom";

import avatar from "../assets/avatar.jpeg"

function ImgCard({data}){

// Guarda o ID da foto clicada para o react router
const navigate = useNavigate();

const location = useLocation();

    return (
        <div className="relative group mb-4 break-inside-avoid cursor-zoom-in overflow-hidden rounded-4xl" onClick={() => navigate(`/image/${data.id}`, {state: {paginaAnterior: location, data: data}})}>
            <img className=" w-full h-auto transition duration-200 md:hover:brightness-75 md:hover:scale-105 bg-linear-to-t" src={data.urls?.regular || data.img} alt={data?.alt_description || "Sua imagem"} />
            <div className="max-md:absolute max-md:inset-0 max-md:bg-linear-to-t from-black/70 to-transparent"></div>
            <div className="flex items-center gap-2 absolute bottom-5 left-6 md:opacity-0 group-hover:opacity-100">
                <img className="rounded-full w-10 h-10 bg-white object-cover" src={data.user?.profile_image.medium || avatar } alt={data.user?.first_name || "imagem de perfil"}/>
                <p className=" text-white font-medium text-md md:text-sm md:mr-10 mr-0">{data.user?.name || "Guardião da Galeria"}</p>
            </div>
        </div>
    )
}

export default ImgCard;