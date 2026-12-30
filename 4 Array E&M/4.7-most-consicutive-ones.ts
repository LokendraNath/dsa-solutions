// 485. Max Consecutive Ones
function findMaxConsecutiveOnes(nums: number[]): number {
  let max = 0
  let tempMax = 0
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 1) {
      max = Math.max(max, tempMax);
      tempMax = 0
    }
    else tempMax++
  }
  return Math.max(max, tempMax)
};


console.log(findMaxConsecutiveOnes([1,1,1,0,1,1,1,1]))
