import Link from "next/link";

export default function Header() {
    return (
        <header style={{ padding: "20px", background: "#ef5350", color: "white"}}>
            <h1>PokeExplorer</h1>

            <nav style={{ marginTop: "10px" }}>
                <Link href="/">Home</Link> {" | "}
                <Link href="/sobre">Sobre</Link>
            </nav>
        </header>  
    );
}