/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    let negative = nums.filter(e=> e<0);
    negative = negative.map(e=> e*e);
    negative.reverse();
    let positive = nums.filter(e=> e>=0);
    positive = positive.map(e=> e*e);

    let ans = [];
    let m = negative.length;
    let n = positive.length;

    let p1 = p2 = 0;

    while (p1 < m && p2 < n ){
        if (negative[p1] < positive[p2]){
            ans.push(negative[p1]);
            p1++;
        }else{
            ans.push(positive[p2]);
            p2++;
        }
    }
    while (p1 < m){
        ans.push(negative[p1]);
        p1++;
    }
    while (p2 < n){
        ans.push(positive[p2]);
        p2++;
    }

    return ans;
};