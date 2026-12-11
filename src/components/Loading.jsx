import { LoaderCircle } from "lucide-react";

function Loading(){
    return (
        <div className="flex gap-1 items-center justify-center my-3">
            <LoaderCircle className="animate-spin"/>
            <p>Carregando...</p>
        </div>
    )
}

export default Loading;