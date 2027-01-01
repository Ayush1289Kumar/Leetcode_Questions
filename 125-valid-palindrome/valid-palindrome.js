/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let str = "";
    for(let i=0;i<s.length;i++){
        if (s.charCodeAt(i)>=65 && s.charCodeAt(i)<=90){
            str+=s[i].toUpperCase();
        }if(s.charCodeAt(i)>=97 && s.charCodeAt(i)<=122){
            str+=s[i].toUpperCase();
        }if(s.charCodeAt(i)>=48 && s.charCodeAt(i)<=57){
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