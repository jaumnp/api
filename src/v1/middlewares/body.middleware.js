export async function bodyMiddleware({ req, res }) {
    const buffer = [];

    for await(let chunk of req) {
        buffer.push(chunk);
    }

    req.body = JSON.parse(Buffer.concat(buffer).toString());
}