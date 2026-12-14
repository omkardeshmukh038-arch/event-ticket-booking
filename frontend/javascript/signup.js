async function connectBackend() {
    const response = await fetch(
        "http://localhost:8080/api/test"
    );

    const data = await response.text();
    console.log(data);
}

connectBackend();

console.log("JavaScript is working");