function printConcentric(n) {
    let size = 2 * n - 1;
    for (let i = 0; i < size; i++) {
        let line = "";
        for (let j = 0; j < size; j++) {
            let min = Math.min(i, j, size - 1 - i, size - 1 - j);
            line += (n - min) + " ";
        }
        console.log(line.trimEnd());
    }
}

printConcentric(4);
