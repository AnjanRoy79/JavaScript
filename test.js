let numbers = [10, 25, 43, 87, 3, 99, 56];
function findLargest(arr)
 {
    

    let max = arr[0]; // Assume first element is the largest initially
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]; // Update max if a larger value is found
        }
    }
    return max;
}
console.log("Largest number is:", findLargest(numbers));

let input = "Hello World!";
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU"; // Including uppercase vowels too

    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}
console.log("Number of vowels:", countVowels(input));

function countWords(str) {
    // Remove extra spaces and split the string by spaces
    let words = str.trim().split(/\s+/);
    
    // Handle empty string case
    if (words[0] === "") return 0;

    return words.length;
}


let input1 = "  This is   a sample   sentence.  ";
console.log("Number of words:", countWords(input1));