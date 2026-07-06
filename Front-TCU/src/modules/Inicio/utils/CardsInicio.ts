import { ClipboardClock, Heart, Scale, Users } from "lucide-react";

export const CardsInicio : Card[] =
[
    {
        titulo: "Usuarios Activos",
        contenido: 10,
        descripcion: "Usuarios activos en el sistema",
        color: "bg-[#E0F2EB]",
        icon: Users
    },
    {
        titulo: "Donaciones del mes",
        contenido: 100,
        descripcion: "Ingresos",
        color: "bg-[#E0F2EB]",
        icon: Heart,
        moneda: true
    },
    {
        titulo: "Balance del mes",
        contenido: 1000,
        descripcion: "Ingresos",
        color: "bg-[#E0F2EB]",
        icon: Scale,
        moneda: true
    },
    {
        titulo: "Citas Pendientes",
        contenido: 10,
        descripcion: "esta semana",
        color: "bg-[#E0F2EB]",
        icon: ClipboardClock
    }
]