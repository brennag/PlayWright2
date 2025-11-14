class RemoveNewline {
    async removenewline(inputstring: string): Promise<string> {
        const outputstring = inputstring.replace(/[\n\r]+/g, ' ');
        return outputstring;
    }

    async normalizeText(text: string): Promise<string> {
        return text.replace(/\s+/g, ' ').trim();
      }
}
export {RemoveNewline}