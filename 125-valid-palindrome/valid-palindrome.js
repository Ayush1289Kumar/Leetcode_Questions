/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let left = 0;
    let right = s.length -1;

    while(left < right){
        let l = s.charCodeAt(left);
        let r = s.charCodeAt(right);

        // if l or r not an alphanumeric skipping it.

        if (!((l >= 65 && l <= 90) ||
             (l >= 97 && l <= 122)||
             (l >= 48 && l <= 57))) {
                left++;
                continue;
             }
        if (!((r >= 65 && r <= 90) ||
             (r >= 97 && r <= 122)||
             (r >= 48 && r <= 57))) {
                right--;
                continue;
             }

        // comparing and checking character non case sensitive
        if (s[left].toUpperCase() !== s[right].toUpperCase()){
            return false;
        }

        left++;
        right--;
    }

    return true;
    
};