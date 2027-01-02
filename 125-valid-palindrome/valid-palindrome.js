/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    s = s.toLowerCase();
    s = s.replace(/[^a-z0-9]/g,"");

    let left = 0;
    let right = s.length -1;

    while(left < right){

        // comparing and checking character non case sensitive
        if (s[left] !== s[right]){
            return false;
        }

        left++;
        right--;
    }

    return true;
    
};