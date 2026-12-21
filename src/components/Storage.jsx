export default function Storage() {
    localStorage.setItem("local", "my local");
    const localName = localStorage.getItem("local");
    sessionStorage.setItem("session", "my session");
    const sessionName = sessionStorage.getItem("session");

    return (
        <div>
            <h1>Local Storage: {localName}</h1>
            <h1>Session Storage: {sessionName}</h1>
        </div>
    );
}