/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParity = function(nums) {
    let n = nums.length;
    let left = 0;
    let right = n-1;

    while(left <= right){
        
        if (nums[left]%2 === 0){
            left++;
        }else if(nums[right]%2 !== 0){
            right--;
        }else{
            // swap them
            let temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right--;
        }

        
    }
    return nums;
};