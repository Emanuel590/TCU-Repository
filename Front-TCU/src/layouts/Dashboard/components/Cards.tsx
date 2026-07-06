import React from 'react'

const formatoColones = new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 0
})


type CardsInfo = {
    CardsExpo : Card[],
}
const Cards = ({ CardsExpo }: CardsInfo) => {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {CardsExpo.map((card) => (
                <div
                    key={card.titulo}
                    className="rounded-2xl border border-gray-200 border-t-[#7B5FA8] border-t-8  bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6"
                >
                    <div className="flex items-center gap-3">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}>
                            <card.icon className="h-6 w-6 text-[#3F9E7E]" />
                        </div>
                        <span className="text-sm text-[#7A7372]">{card.titulo}</span>
                    </div>

                    <div className="mt-4">
                        <h4 className="font-bold text-[#3A3636] text-title-sm">
                            {card.moneda ? formatoColones.format(card.contenido as number) : card.contenido}
                        </h4>
                        {card.descripcion && (
                            <p className="mt-1 text-xs text-gray-500">{card.descripcion}</p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Cards