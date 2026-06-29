export function cleanInput(input: string): string[] {
    console.log(input.trim());
    return input.split(" ").filter(word => word.trim().length > 0);
}
