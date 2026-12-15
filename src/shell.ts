/*
** EPITECH PROJECT, 2026
** Organized Shell
** File description:
** shell.ts, the workshop shell provided to BACH students
*/

// It behaves like libshell.a, the shell of the C version: same prompt, same
// splitting of the commands into words, same messages.

export type Command<T> = (data: T, args: string[]) => number;

export interface Commands<T> {
    add: Command<T>;
    del: Command<T>;
    sort: Command<T>;
    disp: Command<T>;
}

const PROMPT = '\x1b[1;33mWorkshop >> \x1b[1;0m';

// Words are made of printable ASCII characters, other than ' ' and ','
function isWordChar(c: string): boolean {
    const code = c.charCodeAt(0);

    return code >= 32 && code <= 126 && c !== ' ' && c !== ',';
}

function splitWords(line: string): string[] {
    const words: string[] = [];
    let word = '';

    for (const c of line) {
        if (isWordChar(c)) {
            word += c;
        } else if (word !== '') {
            words.push(word);
            word = '';
        }
    }
    if (word !== '') {
        words.push(word);
    }
    return words;
}

// Each byte is read as one character (latin1): a byte that is not printable
// ASCII then simply separates two words.
async function* readLines(): AsyncGenerator<string> {
    let pending = '';

    process.stdin.setEncoding('latin1');
    for await (const chunk of process.stdin as AsyncIterable<string>) {
        pending += chunk;
        let start = 0;
        let end = pending.indexOf('\n');
        while (end !== -1) {
            yield pending.slice(start, end);
            start = end + 1;
            end = pending.indexOf('\n', start);
        }
        pending = pending.slice(start);
    }
    if (pending !== '') {
        yield pending;
    }
}

function findCommand<T>(name: string, commands: Commands<T>): Command<T> | undefined {
    switch (name) {
        case 'add':
            return commands.add;
        case 'del':
            return commands.del;
        case 'sort':
            return commands.sort;
        case 'disp':
            return commands.disp;
        default:
            return undefined;
    }
}

// Runs the command of a line: undefined to keep going, or the status the
// shell must return
function runLine<T>(line: string, data: T, commands: Commands<T>): number | undefined {
    if (line === '' || line[0] === ' ' || line[0] === ',') {
        return undefined;
    }
    const words = splitWords(line);
    if (words.length === 0) {
        return undefined;
    }
    const name = words[0];
    const args = words.slice(1);
    if (name === 'exit') {
        return 0;
    }
    const command = findCommand(name, commands);
    if (command === undefined) {
        process.stdout.write(`${name}: Command not found.\n`);
        return undefined;
    }
    const status = command(data, args);
    return status !== 0 ? status : undefined;
}

// Reads the commands on the standard input until "exit" or its end, and calls
// the matching function for each of them. Resolves with 0, or with the first
// non-zero value returned by a command.
export async function workshopShell<T>(data: T, commands: Commands<T>): Promise<number> {
    const lines = readLines();

    try {
        for (;;) {
            process.stdout.write(PROMPT);
            const next = await lines.next();
            if (next.done === true) {
                return 0;
            }
            const status = runLine(next.value, data, commands);
            if (status !== undefined) {
                return status;
            }
        }
    } finally {
        await lines.return(undefined);
    }
}
