/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let left = 0;
    let right = height.length - 1;
    let max_area = 0;

    while (left <= right) {
        let area = Math.min(height[left],height[right]) * (right-left);

        max_area = Math.max(area,max_area);

        if (height[left] < height[right]){
            left++;
        }else{
            right--;
            
        }  

    }
    return max_area;
};