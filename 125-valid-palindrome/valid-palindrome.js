/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let str = "";
    for(let i=0;i<s.length;i++){
        let ascii = s.charCodeAt(i);

        if ((ascii>=65 && ascii<=90) || 
            (ascii>=97 && ascii<=122)||
            (ascii>=48 && ascii<=57)
            ){
            str+=s[i].toUpperCase();
        }
    }

    let left = 0;
    let right = str.length -1;

    while(left <= right){
        if(str[left] !== str[right]){
            return false;
        }
        left++;
        right--;
    }

    return true;

};