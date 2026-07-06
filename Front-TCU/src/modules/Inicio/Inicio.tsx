import { useState } from "react"
import Cards from "../../layouts/Dashboard/components/Cards"
import GraficoBarra from "../../layouts/Dashboard/components/GraficoBarra"
import GraficoDonut from "../../layouts/Dashboard/components/GraficoDonut"
import { CardsInicio } from "./utils/CardsInicio"
import { PinOff } from "lucide-react"



const Inicio = () => {
    const [filtroMonths, setFiltroMonths] = useState<string>("Todos")


    const chartOptions = [
        {
            name: 'Ingresos',
            data: [520, 640, 430, 710, 560, 780],
        },
        {
            name: 'Egresos',
            data: [380, 420, 300, 360, 330, 460],
        },
    ]
    const chartOptions4m = [
        {
            name: 'Ingresos',
            data: [520, 640, 430, 710, 560, 780],
        },
        {
            name: 'Egresos',
            data: [380, 420, 300, 360, 330, 460],
        },
    ]
    const chartOptions6m = [
        {
            name: 'Ingresos',
            data: [320, 640, 120, 710, 960, 1200],
        },
        {
            name: 'Egresos',
            data: [280, 900, 700, 600, 500, 400],
        },
    ]
    const chartOptions1año = [
        {
            name: 'Ingresos',
            data: [1520, 1640, 1430, 1710, 1560, 180],
        },
        {
            name: 'Egresos',
            data: [380, 420, 300, 360, 330, 460],
        },
    ]
    const categories = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']


    const info = [
        { nombre: "Ana Jiménez", metodo: "SINPE", monto: "₡25K", estado: "confirmado" },
        { nombre: "Luis Mora", metodo: "PayPal", monto: "₡50K", estado: "confirmado" },
        { nombre: "Carla Vega", metodo: "SINPE", monto: "₡10K", estado: "pendiente" },
        { nombre: "Diego Soto", metodo: "PayPal", monto: "₡30K", estado: "confirmado" },
    ]

    const otraInfo = [
        { fecha: "02 Jul", nombre: "Taller de apoyo" },
        { fecha: "05 Jul", nombre: "Charla legal" },
        { fecha: "09 Jul", nombre: "Día comunitario" },
    ]

    const infoChart = ["Todos", "4 meses", "6 meses", "1 año"] as const


    return (
        <>
            <div>
                <Cards CardsExpo={CardsInicio} />
            </div>
            <div className="flex flex-wrap justify-end gap-2 mt-5">
                {
                    (infoChart).map((opcion) => (
                        <button
                            type="button"
                            key={opcion}
                            className={`border border-[#A888D0] rounded-md px-4 py-2 font-semibold text-sm transition-all duration-200 ease-in-out ${filtroMonths === opcion ? "bg-[#A888D0] text-white" : "text-[#A888D0] hover:bg-[#A888D0] hover:text-white"}`}
                            onClick={() => setFiltroMonths(opcion)}
                        >
                            {opcion}
                        </button>
                    )
                    )
                }
            </div>
            {
                filtroMonths === "Todos" &&
                <div className="grid grid-cols-1 gap-4  lg:grid-cols-3 md:gap-2 my-5">
                    <div className="border border-gray-200  rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6 lg:col-span-2">
                        <GraficoBarra chartOptions={chartOptions} categories={categories} title="Ingresos vs Egresos" />
                    </div>
                    <div className="border border-gray-200 rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6">
                        <GraficoDonut />
                    </div>
                </div>
            }
            {
                filtroMonths === "4 meses" &&
                <div className="grid grid-cols-1 gap-4  lg:grid-cols-3 md:gap-2 my-5">
                    <div className="border border-gray-200  rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6 lg:col-span-2">
                        <GraficoBarra chartOptions={chartOptions4m} categories={categories} title="Ingresos vs Egresos · 4 meses" />
                    </div>
                    <div className="border border-gray-200 rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6">
                        <GraficoDonut />
                    </div>
                </div>
            }
            {
                filtroMonths === "6 meses" &&
                <div className="grid grid-cols-1 gap-4  lg:grid-cols-3 md:gap-2 my-5">
                    <div className="border border-gray-200  rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6 lg:col-span-2">
                        <GraficoBarra chartOptions={chartOptions6m} categories={categories} title="Ingresos vs Egresos · 6 meses" />
                    </div>
                    <div className="border border-gray-200 rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6">
                        <GraficoDonut />
                    </div>
                </div>
            }
            {
                filtroMonths === "1 año" &&
                <div className="grid grid-cols-1 gap-4  lg:grid-cols-3 md:gap-2 my-5">
                    <div className="border border-gray-200  rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6 lg:col-span-2">
                        <GraficoBarra chartOptions={chartOptions1año} categories={categories} title="Ingresos vs Egresos · 1 año" />
                    </div>
                    <div className="border border-gray-200 rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6">
                        <GraficoDonut />
                    </div>
                </div>
            }
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 my-5">
                <div className="border border-gray-200 rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6 md:col-span-2">
                    <h2 className="text-[#7B5FA8] font-semibold text-lg mb-4">Donaciones recientes</h2>
                    <ul className="divide-y divide-gray-100">
                        {
                            info.length > 0 && info.map((d, i) => (
                                <li key={i} className="flex items-center justify-between py-3">
                                    <span className="text-gray-700 text-sm">{d.nombre} · <span className="text-gray-400">{d.metodo}</span></span>
                                    <span className={`text-sm font-semibold flex items-center gap-1 ${d.estado === "pendiente" ? "text-orange-400" : "text-emerald-500"}`}>
                                        {d.monto}
                                        {d.estado === "pendiente"
                                            ? <span title="Pendiente">⏳</span>
                                            : <span title="Confirmado">✓</span>
                                        }
                                    </span>
                                </li>
                            ))
                        }
                        {info.length === 0 &&
                            <li className="flex items-center justify-start gap-3">
                                <PinOff size={20} /> <span className="text-gray-700 text-sm"> No hay donaciones recientes actualmente</span>
                            </li>
                        }
                    </ul>
                </div>
                <div className="border border-gray-200 rounded-2xl bg-white p-5 shadow-theme-xs transition-shadow duration-200 hover:shadow-theme-md md:p-6">
                    <h2 className="text-[#7B5FA8] font-semibold text-lg mb-4">Próximas actividades</h2>
                    <ul className="space-y-3">
                        {
                            otraInfo.map((a, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <span className="text-xs font-semibold text-[#A888D0] bg-purple-50 rounded-lg px-2 py-1 w-14 text-center shrink-0">{a.fecha}</span>
                                    <span className="text-gray-700 text-sm">{a.nombre}</span>
                                </li>
                            )
                            )
                        }
                        {otraInfo.length === 0 &&
                            <li className="flex justify-start items-center gap-3">
                                <PinOff size={20} /> <span className="text-gray-700 text-sm"> No hay próximas actividades actualmente</span>
                            </li>
                        }
                    </ul>
                </div>
            </div>

        </>
    )
}

export default Inicio