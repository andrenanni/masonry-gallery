export default async function handler(req, res) {

    // Busca a ache de na variáveis de ambiente no servidor a chave de acesso
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    const {query, page} = req.query;

    let url;

    // pagina atual
    let currentPage = parseInt(page) || 1;

    if (!query) {
        url = `https://api.unsplash.com/photos?page=${currentPage}&per_page=30`
    } else {
        url = `https://api.unsplash.com/search/photos?query=${query}&page=${currentPage}&per_page=20`
    }

    
    // Faz um GET para API passando a chave de acesso
    const response = await fetch(url, {
        headers: {
            Authorization: `Client-ID ${accessKey}`
        },
    });

    // Pega a responta JSON da API e converte em valores JS
    const data = await response.json();


    res.status(200).json(data)
    
}

