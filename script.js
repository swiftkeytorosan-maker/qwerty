const containsChar = (str, char) => {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return true;
        }
    }
    return false;
};
//2
const reverse = (str1) => {
    let result = '';
    for (let i = str1.length - 1; i >= 0; i--) {
        result += str1[i];
    }
    return result;
};
//3
const wordsToRegister = (str2) => {
    let result = '';
    for (let i = 0; i < str2.length; i++) {
        result += i % 2 === 0 ? str2[i].toLowerCase() : str2[i].toUpperCase();
    }
    return result;
};
//4
const sumOfDigitsInString = (str3) => {
    let sum = 0;
    for (let i = 0; i < str3.length; i++) {
        const char = str3[i];
        if (char >= '0' && char <= '9') {
            sum += parseInt(char, 10);
        }
    }
    return sum;
};
//5
const checkChars = (str4, targett, replacement) => {
    if (!str.includes(targett)) {
        return 'Error';
    }
    
    let result = '';
    for (let i = 0; i < str4.length; i++) {
        result += str4[i] === targett ? replacement : str4[i];
    }
    return result;
};
//qWSAQWSAQAQAAwergwer
