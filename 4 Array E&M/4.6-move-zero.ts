function moveZeroes(nums: number[]): void {
    let p1 = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      let temp = nums[i];
      nums[i] = nums[p1];
      nums[p1] = temp
      p1++
    }
  }
  return nums
};
console.log(moveZeroes([1,0,1]))
