/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let alloted = 0;
    let curr = 1;
    let n = nums.length;

    while (curr < n){
        //duplicate or not
        if (nums[curr] === nums[curr-1]){
            // duplicate
            curr++;
        }else{
            // unique
            nums[++alloted] = nums[curr];
            curr++;
        }
    }
    return alloted+1;


};