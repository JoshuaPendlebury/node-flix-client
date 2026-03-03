import Link from "next/link";

export default function Movies() {
    return (
        <main>
            <h1>Register</h1>
            <form>
                <label htmlFor="username">Username</label><br/>
                <input type="text" id="username" className="textInput"></input><br/>
                <label htmlFor="password">Password</label><br/>
                <input type="text" id="password" className="textInput"></input><br/>
                <label htmlFor="confirmPassword">Confirm Password</label><br/>
                <input type="text" id="confirmPassword" className="textInput"></input><br/>
                <button>Register</button>
            </form>
        </main>
    );
}