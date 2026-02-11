let nums = [3, 2, 2, 3]
let val = 3

var removeElement = function (nums, val) {
    return nums.filter(n => n !== val)
};

const result = removeElement(nums, val)

console.log(result)