export function controllers() {
    function testPost({ req, res }) {
        console.log(req.body);
        return res.writeHead(201).end("Sucesso");
    }

    return {
        testPost
    }
}