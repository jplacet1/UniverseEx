import Link from "next/link";

export default function NotFound() {
    return(
        <div className="flex flex-col items-center justify-center">
        <h1 className="text-center font-bold">404 Página não encontrada</h1>
            <Link href='/'>
            Voltar para Home
            </Link>
        </div>
    )
}