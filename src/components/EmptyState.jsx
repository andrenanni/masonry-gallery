import { SearchX } from "lucide-react";

function EmptyState({nameSearch}){

    return (
        <div className="flex flex-col items-center justify-center gap-3">
            <SearchX className="w-10 h-auto"/>
            <p className="text-center">Não foram encontrados resultados para "{nameSearch}"</p>
        </div>
    )
}

export default EmptyState;