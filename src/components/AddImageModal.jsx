import { X, ImagePlus } from 'lucide-react';
import { useState } from 'react';

function AddImageModal({openModal, newImage}){

    // Guarda o objeto da img que o usario subiu
    const [selectedImage, setSelectedImage] = useState(null);
    const [descriptionImg, setDescriptionImg] = useState("");

    function ImageChange(e){
        const file = e.target.files[0];

        if (file) {
            setSelectedImage(file);
  }
    }

    return (
      <div className="bg-black/30 backdrop-blur-sm flex inset-0 justify-center items-center w-full h-full max-w-[2000px] m-auto fixed z-20 p-5 md:p-25">
        <div className="bg-[#f4f4f5] shadow-lg w-full h-auto rounded-4xl p-7 flex flex-col gap-5">
            <div className='flex justify-between'>
                <div className='flex flex-col gap-3 w-full'>
                    <h3 className='font-semibold'>Adicionar imagem</h3>
                    <p className='text-[#767676]'>Adicione uma nova imagem à sua galeria.</p>
                    <span className='border-b border-[#C8C8C8] bg-amber-200 flex gap-10'/>
                </div>
                <button className="w-fit h-fit cursor-pointer" onClick={openModal}><X /></button>
            </div>
            <div className='flex flex-col justify-center items-center border border-[#C8C8C8] border-dashed rounded-4xl w-full h-full'>
                {selectedImage ? <div className='flex items-center justify-center w-full h-full gap-5 flex-col p-5'>
                                    <img className='w-auto max-h-60 object-cover' src={URL.createObjectURL(selectedImage)} alt="minha imagem" />
                                    <p className='text-xs md:text-base text-center text-[#767676]'>{selectedImage.name}</p>
                                </div> 
                    :
                        <label className='cursor-pointer min-h-40 p-5 flex items-center justify-center flex-col gap-3'>
                            <input className='hidden' type="file" accept="image/*" onChange={ImageChange} />
                            <ImagePlus color='#111' size={40}/>
                            <p className='text-center font-semibold text-[#111]'>Escolha uma imagem</p>
                            <p className='text-center text-[#767676]'>Clique para procurar um arquivo</p>
                            <p className='p-1 px-5 bg-[#e9e9e9] text-[#767676] rounded-full text-xs'>JPG, PNG ou WEBP</p>
                            </label>
                }
            </div>
            <div className='flex justify-center md:items-end gap-5 max-md:flex-wrap'>
                <div className='flex flex-col w-full h-auto gap-2'>
                    <p>Descrição da imagem</p>
                    <input type="text" className="border border-[#C8C8C8] w-full rounded-xl p-2 pl-4 focus:outline-none focus:border-black hover:bg-[#e9e9e9] hover:border-[#e9e9e9] placeholder:text-[#767676]" placeholder="Ex.: Uma paisagem incrível durante o pôr do sol.... (opcional)" value={descriptionImg} onChange={(e) => setDescriptionImg(e.target.value)}/>
                </div>
                <div className='flex justify-end gap-3'>
                    <button className='border border-[#C8C8C8] hover:bg-[#e9e9e9] hover:border-[#e9e9e9] p-2 px-5 rounded-xl cursor-pointer' onClick={openModal}>Cancelar</button>
                    <button className='bg-[#111] hover:bg-[#222] text-white p-2 px-5 rounded-xl cursor-pointer' onClick={() => newImage(selectedImage, descriptionImg)}>Enviar</button>
                </div>
            </div>
        </div>  
      </div>
    )
}

export default AddImageModal;
