import { Readable } from "stream";

class NumberStream extends Readable {
    index = 1;

    _read() {
        if (this.index > 50) this.push(null);

        setTimeout(() => {
            this.push(Buffer.from(String(this.index)));
            this.index++;
        }, 20);
    }
}

fetch('http://localhost:3000/', {
    method: 'POST',
    body: new NumberStream(),
    duplex: 'half'
});