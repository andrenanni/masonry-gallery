import { useLocation, useNavigate, useParams} from "react-router-dom";
import { useEffect } from "react";
import { X, Download, Image, ExternalLink } from 'lucide-react';

import avatar from "../assets/avatar.jpeg"

function ImgDetails(){

// Usado para retornar uma pagina quando clicar em fechar
const navigate = useNavigate();

// Tras atravez do imgcard os dados da foto clicada
const location = useLocation()
const photo = location.state?.data;

// Bloqueia o scrool da gallery quando ImgDetails for montado
useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
        document.body.style.overflow = "";
    };
}), [];


    return (
        <div className="bg-black/50 md:flex inset-0 md:justify-center md:items-center w-full h-full max-w-[2000px] m-auto fixed z-20 md:px-20 md:p-5 overflow-y-auto">
            <div className="bg-[#f4f4f5] w-full h-auto md:h-full md:rounded-4xl p-5 md:flex">
                <div>
                    <button className="cursor-pointer" onClick={() => navigate(-1)}><X /></button>
                </div>
                <div className="w-full h-full flex items-center justify-center md:pr-5">
                    <img className="h-auto w-auto max-w-full max-h-full object-contain" src={photo.urls?.full || photo.img} alt={photo?.alt_description || "Sua imagem"}/>
                </div>
                <div className="bg-white w-full md:max-w-110 min-h-90 p-5 md:ml-5 md:rounded-4xl mt-5 md:m-0 flex flex-col gap-7">
                    <div className="flex items-center gap-3">
                        <img className=" border border-[#E0E0E0] rounded-full w-15 h-15" src={photo.user?.profile_image.large || avatar} alt={photo.user?.first_name || "imagem de perfil"} />
                        <div>
                            <p className="font-bold -mb-1">{photo.user?.name || "Guardião da Galeria"}</p>
                            <p>{photo.user?.username || "oguardiaodagaleria"}</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-10">
                        <p className="font-medium">{photo?.alt_description || photo.description}</p>
                        <div className="flex items-center justify-center gap-10 flex-wrap">
                            <p className="flex items-center gap-2"><Image />{photo?.width || "-"} x {photo?.height || "-"}</p>
                            <a className="cursor-pointer flex gap-2 bg-[#111] text-white p-3 px-5 rounded-xl hover:bg-[#222]" href={photo.links?.download || photo.img} target="_blank" rel="noopener noreferrer"><Download />donwload</a>
                        </div>
                        {photo.links?.html
                            ?
                                <a className="cursor-pointer border-2 border-[#d1d1d1] bg-[#f4f4f5] p-3 flex justify-center gap-2 rounded-xl w-50 text-[#979797] hover:text-[#111] hover:border-[#111] transition-all duration-300" href={photo.links.html} target="_blank" rel="noopener noreferrer"><ExternalLink />Ver no Unsplash</a>
                            :
                            ""
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ImgDetails;