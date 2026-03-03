import Link from "next/link";

export default function Movies() {
    return (
        <main>
            <h1>Login</h1>
            <form>
                <label htmlFor="username">Username</label><br/>
                <input type="text" id="username" className="textInput"></input><br/>
                <label htmlFor="password">Password</label><br/>
                <input type="text" id="password" className="textInput"></input><br/>
            </form>
            <Link href="/login/register" className="standardLink">Register</Link>
        </main>
    );
}