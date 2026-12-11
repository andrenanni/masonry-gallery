import { useEffect, useState } from 'react'
import Header from '../components/Header'
import ImgCard from '../components/ImgCard'
import SearchImg from '../components/SearchImg'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'
import AddImageModal from '../components/AddImageModal'

function Gallery() {

// Salva o array com os dados de busca e geral carregado no inicio da aplicação
  const [dataAPI, setDataAPI] = useState([])
  const [loading, setLoading] = useState(true)

// Salva o nome da busca para o EmptyState
  const [nameSearch, setNameSearch] = useState("")

// Salva o numero da pagina
  const [page, setPage] = useState(1)

  const [isAddModal, setIsAddModal] = useState(false)
  
// Faz um fetch passando o valor digitado pelo usuario ou caso tenha a busca cancelada traz a galeria inicial
  async function searchImg(nameSearch){
      setLoading(true)
      setPage(1)
      try{
        if (nameSearch){
        const response = await fetch(`/api/photos?query=${nameSearch}&page=1`)
        const data = await response.json();
        setDataAPI(data.results);
        setNameSearch(nameSearch)
    }
      else {
        setNameSearch("")
        const response = await fetch(`/api/photos?page=1`)
        const data = await response.json();
        setDataAPI(data);
    }
      } catch (error){
        console.error("Erro ao buscar imagens", error );
      }
      finally {
        setLoading(false)
      }
  }

// carrega a galeria inicial quando a pagina é montada
  useEffect(() => {
    async function inicialGallery() {
      try{
        setPage(1)
        const response = await fetch(`/api/photos?page=${page}`)
        const data = await response.json();
        setDataAPI(data)
      } catch (error) {
        console.error("Erro ao buscar imagens", error );
      } finally{
      setLoading(false)
    }
  }
    inicialGallery();
  }, []);

  // Incrementa um valor na contagem de pagina e tras novos resultados
  async function loadMore(){
    const nextPage = page + 1;
    setPage(nextPage)
    if (nameSearch) {
        const response = await fetch(`/api/photos?query=${nameSearch}&page=${nextPage}`)
        const data = await response.json();
        setDataAPI((prev) => [...prev, ...data.results])
    }
    else {
      const response = await fetch(`/api/photos?page=${nextPage}`)
      const data = await response.json();
      setDataAPI((prev) => [...prev, ...data])
    }
  }

  // adiciona a imagem que o usuario escolheu
  function addImage(Img, description){
    const previewImg = URL.createObjectURL(Img)

    // cria um objeto para a nova img
    const newImg = {
      id: crypto.randomUUID(),
      img: previewImg,
      description: description,
    };

    setDataAPI((prev) => [newImg, ...prev])
    setIsAddModal(false)
  }

  return (
    <div className="min-h-screen max-w-screen">
      <div className='border-b border-[#E0E0E0]'>
          <div className='max-w-[2000px] m-auto'>
              <Header />
          </div>
      </div>
      <div className='flex flex-col max-w-[2000px] m-auto px-15 pb-15 max-md:p-5'> 
          <SearchImg onSearchImg={searchImg} openModal={() => setIsAddModal(true)}/>
          {isAddModal && <AddImageModal openModal={() => setIsAddModal(false)} newImage={addImage} />}
          {loading ? <Loading /> : dataAPI.length === 0 ? <EmptyState nameSearch={nameSearch}/>  :
            <div className='columns-1 md:columns-2 lg:columns-4 columns-fill-auto'>
              {dataAPI.map((data) => (<ImgCard data={data}/>))}
            </div>
          }
      </div>
      { loading || dataAPI.length < 1 ? "" : <div className='flex justify-center my-7'><button onClick={loadMore} className='bg-[#111] text-white font-medium cursor-pointer p-3 px-10 rounded-xl hover:text-[#767676] hover:bg-[#EEEEEE] transition-all duration-300'>MOSTRAR MAIS</button></div>
      }
    </div>
  

)}

export default Gallery