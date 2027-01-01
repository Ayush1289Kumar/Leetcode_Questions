/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let alloted = 1;
    let curr = 2;
    let n = nums.length;

    while (curr < n){
        if (nums[curr] === nums[alloted-1]){
            curr++;
        }else{
            nums[++alloted] = nums[curr];
            curr++;
        }
    }

    return alloted+1;

};