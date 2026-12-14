/**
 * @param {string} s
 * @return {string}
 */
function removeOuterParentheses(s) {
    let result = "";
    let depth = 0;

    for (const char of s) {
        if (char === "(") {
            if (depth > 0) {
                result += char;
            }
            depth++;
        } else {
            depth--;
            if (depth > 0) {
                result += char;
            }
        }
    }

    return result;
}